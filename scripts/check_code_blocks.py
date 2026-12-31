# /// script
# requires-python = ">=3.13"
# dependencies = ["numpy", "scipy", "pandas", "matplotlib", "ezfit>=0.5"]
# ///
"""Run the lessons the way a student would, and keep the outputs on the pages current.

Pages that share a notebook run in one namespace, in reading order. The outputs of a
`python` block follow it on the page, in the order a notebook shows them:

- printed text, in a `text` block
- a DataFrame, as a Markdown table whose first heading is empty
- a figure, as an image in docs/images/output/

The default is to check that the page matches the code. `--write` updates the page and the
images. A new figure gets the description TODO, which the check rejects until you write one.
Put `<!-- no-check -->` on the line before a block to skip it.

Requests to CXRO are answered from docs/files/, so this works when the site is down. Use
`--live` to download from CXRO instead.
"""

import argparse
import ast
import contextlib
import html
import io
import os
import re
import sys
import tempfile
import textwrap
import traceback
import urllib.error
import urllib.request
import warnings
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from typing import ClassVar

import matplotlib

matplotlib.use("Agg")
import matplotlib.image as mpimg
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

DOCS = Path(__file__).resolve().parent.parent / "docs"
FILES = DOCS / "files"
IMAGES = DOCS / "images" / "output"
NOTEBOOKS = {
    "hello": ["onboarding/3-vscode-notebooks.md"],
    "python-basics": [
        "python/1-storing-data.md",
        "python/2-making-data.md",
        "python/3-functions.md",
        "python/4-plotting.md",
        "python/7-more-plots.md",
    ],
    "form-factors": ["python/5-importing-data.md", "python/6-interpolating-data.md"],
    "cleaning-data": ["python/8-cleaning-data.md"],
    "finding-peaks": ["python/9-finding-peaks.md"],
    "fitting-data": ["python/10-fitting-data.md"],
    "saxs": [
        str(page.relative_to(DOCS))
        for section in ("sphere", "fitting", "shells", "gaussian")
        for page in sorted((DOCS / "saxs" / section).glob("[0-9]*.md"))
    ],
}
# on these pages only the figures are stored, the text describes the rest
FIGURES_ONLY = {"saxs"}
# files the page asks the student to download by hand
DOWNLOADS = {"form-factors": ["au.nff"]}

BLOCK = re.compile(
    r"^(?P<indent> *)```python[^\n]*\n(?P<body>.*?)^(?P=indent)```[ ]*\n",
    re.MULTILINE | re.DOTALL,
)
IMAGE = re.compile(r"!\[(?P<alt>[^\]]*)\]\((?P<path>[^)]+)\)")


class Response(io.BytesIO):
    headers: ClassVar[dict[str, str]] = {}

    def info(self) -> dict[str, str]:
        return self.headers


def offline_urlopen(request, *args, **kwargs) -> Response:
    url = request if isinstance(request, str) else request.full_url
    path = FILES / url.rsplit("/", 1)[-1]
    if "henke.lbl.gov" not in url or not path.exists():
        raise urllib.error.URLError(f"no local copy of {url}")
    return Response(path.read_bytes())


def tidy(text: str) -> str:
    return "\n".join(line.rstrip() for line in text.strip("\n").splitlines())


def to_markdown(table: pd.DataFrame) -> str:
    """The cells that a notebook shows for this table."""
    rows = [
        [html.unescape(c).strip().replace("\t", r"\t") for c in cells]
        for row in re.findall(r"<tr.*?</tr>", table._repr_html_(), re.DOTALL)
        if (cells := re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", row, re.DOTALL))
    ]
    lines = ["| " + " | ".join(row) + " |" for row in rows]
    lines.insert(1, "|" + "---:|" * len(rows[0]))
    return "\n".join(re.sub(r"^\|  \|", "| |", line) for line in lines)


class Cell:
    """Collects outputs in the order a notebook shows them."""

    def __init__(self) -> None:
        self.outputs: list[tuple[str, object]] = []
        self.printed = io.StringIO()

    def flush(self) -> None:
        if text := tidy(self.printed.getvalue()):
            self.outputs.append(("text", text))
        self.printed.seek(0)
        self.printed.truncate()

    def display(self, value: object) -> None:
        if isinstance(value, pd.DataFrame):
            self.flush()
            self.outputs.append(("table", to_markdown(value)))
        elif value is not None and not is_drawing(value):
            print(repr(value), file=self.printed)

    def run(self, source: str, namespace: dict) -> list[tuple[str, object]]:
        namespace["display"] = self.display
        tree = ast.parse(source)
        ends_with_value = tree.body and isinstance(tree.body[-1], ast.Expr)
        last = tree.body.pop() if ends_with_value else None
        with contextlib.redirect_stdout(self.printed), warnings.catch_warnings():
            warnings.simplefilter("ignore")
            exec(compile(tree, "<cell>", "exec"), namespace)
            if last is not None:
                code = compile(ast.Expression(last.value), "<cell>", "eval")
                self.display(eval(code, namespace))
        self.flush()
        self.outputs += [("figure", plt.figure(n)) for n in plt.get_fignums()]
        return self.outputs


def is_drawing(value: object) -> bool:
    if isinstance(value, (list, tuple, np.ndarray)) and len(value):
        return is_drawing(value[0])
    return type(value).__module__.startswith("matplotlib")


def stored_outputs(text: str, start: int, indent: str) -> tuple[list, int]:
    """The outputs on the page after a block, and where they end."""
    patterns = {
        "text": rf"{indent}```text\n(.*?)^{indent}```[ ]*\n",
        "figure": rf"{indent}(!\[[^\]]*\]\([^)]*images/output/[^)]*\))[ ]*\n",
        "table": rf"((?:{indent}\| \|[^\n]*\n)(?:{indent}\|[^\n]*\n)+)",
    }
    found, end = [], start
    while True:
        for kind, pattern in patterns.items():
            regex = re.compile(r"\n*" + pattern, re.MULTILINE | re.DOTALL)
            if match := regex.match(text, end):
                found.append((kind, tidy(textwrap.dedent(match[1]))))
                end = match.end()
                break
        else:
            return found, end


def save(figure, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    figure.savefig(path, dpi=130, bbox_inches="tight", facecolor="white")


def same_image(figure, path: Path) -> bool:
    buffer = io.BytesIO()
    save_to = {"dpi": 130, "bbox_inches": "tight", "facecolor": "white"}
    figure.savefig(buffer, **save_to)
    buffer.seek(0)
    new, old = mpimg.imread(buffer), mpimg.imread(path)
    return new.shape == old.shape and float(np.abs(new - old).mean()) < 0.005


def new_image_path(page: str, text: str) -> str:
    stem = page.removesuffix(".md").replace("/", "-")
    n = 1
    while f"{stem}-{n}.png" in text:
        n += 1
    return f"{'../' * page.count('/')}images/output/{stem}-{n}.png"


def process_page(page: str, namespace: dict, only_figures: bool, write: bool):
    source = DOCS / page
    text = source.read_text()
    position, count, problems = 0, 0, []
    while block := BLOCK.search(text, position):
        position = block.end()
        if text[: block.start()].rstrip().endswith("<!-- no-check -->"):
            continue
        count += 1
        where = f"{page}:{text.count(chr(10), 0, block.start()) + 1}"
        indent = block["indent"]
        try:
            outputs = Cell().run(textwrap.dedent(block["body"]), namespace)
        except Exception:
            problems.append(f"{where} raised\n{traceback.format_exc(limit=-1)}")
            plt.close("all")
            continue
        if only_figures:
            outputs = [o for o in outputs if o[0] == "figure"]
        stored, end = stored_outputs(text, block.end(), indent)
        if only_figures:
            kept = [value for kind, value in stored if kind != "figure"]
            if kept:
                stored, end = [], block.end()

        if write and (outputs or stored):
            tags = [value for kind, value in stored if kind == "figure"]
            parts = []
            for kind, value in outputs:
                if kind == "text":
                    value = f"```text\n{value}\n```"
                elif kind == "figure":
                    tag = tags.pop(0) if tags else None
                    if tag is None:
                        tag = f"![TODO]({new_image_path(page, text + ''.join(parts))})"
                    save(value, (source.parent / IMAGE.match(tag)["path"]).resolve())
                    value = tag
                parts.append("\n" + textwrap.indent(value, indent) + "\n")
            text = text[: block.end()] + "".join(parts) + text[end:]
            position = block.end() + len("".join(parts))
        elif [kind for kind, _ in outputs] != [kind for kind, _ in stored]:
            problems.append(
                f"{where} makes {[k for k, _ in outputs]}, page has {[k for k, _ in stored]}"
            )
        else:
            for (kind, value), (_, expected) in zip(outputs, stored, strict=True):
                if kind != "figure":
                    if value != expected:
                        problems.append(f"{where} gives\n{value}\n-- page has\n{expected}")
                    continue
                image = IMAGE.match(expected)
                path = (source.parent / image["path"]).resolve()
                if not path.exists():
                    problems.append(f"{where}: {path.name} is missing")
                elif not same_image(value, path):
                    problems.append(f"{where}: {path.name} is out of date")
                if "TODO" in image["alt"]:
                    problems.append(f"{where}: describe {path.name}")
        plt.close("all")
    if write:
        source.write_text(text)
    if count == 0 and not only_figures:
        problems.append(f"{page} has no code")
    return count, problems


def process_notebook(name: str, write: bool, live: bool) -> tuple[str, bool]:
    if not live:
        urllib.request.urlopen = offline_urlopen
    report, failed = [], False
    with tempfile.TemporaryDirectory() as home:
        # the lessons find the data folder from the home folder
        os.environ["HOME"] = os.environ["USERPROFILE"] = home
        project = Path(home, "phys-511")
        for folder in ("notebooks", "data"):
            Path(project, folder).mkdir(parents=True)
        for file in DOWNLOADS.get(name, []):
            Path(project, "data", file).write_bytes((FILES / file).read_bytes())
        os.chdir(Path(project, "notebooks"))
        namespace: dict = {"__name__": "__main__"}
        for page in NOTEBOOKS[name]:
            count, problems = process_page(page, namespace, name in FIGURES_ONLY, write)
            failed |= bool(problems)
            report += [f"{page}: {count} blocks, {len(problems)} problems", *problems]
        os.chdir(DOCS)
    return "\n".join(report), failed


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="update the pages")
    parser.add_argument("--live", action="store_true", help="download from CXRO")
    options = parser.parse_args()
    with ProcessPoolExecutor(4) as pool:
        jobs = [
            pool.submit(process_notebook, name, options.write, options.live) for name in NOTEBOOKS
        ]
        results = [job.result() for job in jobs]
    print("\n".join(report for report, _ in results))

    used = {
        Path(image["path"]).name
        for page in DOCS.rglob("*.md")
        for image in IMAGE.finditer(page.read_text())
    }
    unused = [path for path in IMAGES.glob("*.png") if path.name not in used]
    for path in unused:
        print(f"{path.name} is not used on any page")
    return int(any(failed for _, failed in results) or bool(unused))


if __name__ == "__main__":
    sys.exit(main())
