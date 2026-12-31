# Physics 511: Python for X-ray Scattering

Course site for Physics 511. It takes students from an empty computer to analyzing X-ray
scattering data with Python, with no programming experience assumed.

The site is built with [MkDocs](https://www.mkdocs.org/) and the `mkdocs-wsu` theme. All
content lives in `docs/`.

---

## Chapters

| Chapter | Content | Status |
|---|---|---|
| Onboarding and Python | Installing the tools, Git and GitHub, then loading, plotting, cleaning and fitting data | Written |
| GIWAXS Analysis | Scattering from thin films | Outline only |
| SAXS Analysis | Sphere, shell and lipid bilayer models, and fitting them to data | Written |

## Repository structure

```
phys-511/
├── mkdocs.yml            # site settings and menu
├── design/               # why the site is organized this way
├── scripts/              # check_code_blocks.py, used by `make check`
└── docs/
    ├── index.md          # home page
    ├── onboarding/       # chapter 1: getting set up
    ├── python/           # chapter 1: Python basics and quick reference
    ├── giwaxs/           # chapter 2
    ├── saxs/             # chapter 3 and its appendix
    ├── files/            # backup copies of the CXRO tables used in the lessons
    └── images/output/    # figures made by the lessons' own code
```

---

## Building and previewing the site locally

The site uses the [`mkdocs-wsu`](https://github.com/WSU-Carbon-Lab/mkdocs-wsu) theme, which
is installed along with the other dependencies:

```bash
# From the repository root
make install
make docs-serve
```

Open `http://localhost:8000` in your browser to preview the site.

To build a static copy:

```bash
uv run mkdocs build
```

## Checking the lessons

```bash
make check
```

This runs the code on the Python and SAXS pages in reading order, and compares the results
with the text, tables and figures stored on each page. If you change some code, update the
stored results, then replace any `TODO` with a description of the new figure:

```bash
make outputs
```

By default it uses the tables in `docs/files/`. To test the real download from CXRO:

```bash
uv run scripts/check_code_blocks.py --live
```

## Writing a page

- Introduce one idea per step, at the point where the reader needs it.
- Start a figure as one line of code and add to it. Highlight new lines with `hl_lines`.
- Do not put `$` or `>` in front of commands. Students copy them.
- Link a function or data type to its documentation the first time it appears, and add it to
  `docs/python/reference.md`.
- Put extra detail in a collapsed box (`???`).

## Data source

The tables in `docs/files/` are from the
[Center for X-Ray Optics](https://henke.lbl.gov/optical_constants/asf.html). Cite B. L. Henke,
E. M. Gullikson and J. C. Davis, *Atomic Data and Nuclear Data Tables* **54**, 181-342 (1993).
