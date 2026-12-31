# Physics 511: Python for X-ray Scattering

Source of the [course site](https://wsu-carbon-lab.github.io/phys-511/), which teaches students
with no programming experience to analyze X-ray scattering data with Python.

The pages are [Markdown](https://www.markdownguide.org/cheat-sheet/) files in `docs/`.
[MkDocs](https://www.mkdocs.org/) turns them into the site, using the menu and settings in
`mkdocs.yml`.

## Contents

- [Quick start](#quick-start)
- [What is where](#what-is-where)
- [Preview your changes](#preview-your-changes)
    - [When to restart the server](#when-to-restart-the-server)
    - [If the preview does not work](#if-the-preview-does-not-work)
- [Edit a page](#edit-a-page)
    - [Boxes, tabs, equations and code](#boxes-tabs-equations-and-code)
    - [Links](#links)
    - [Images](#images)
    - [Screenshot steps](#screenshot-steps)
    - [Required, recommended and optional](#required-recommended-and-optional)
    - [Learning goals](#learning-goals)
    - [Style](#style)
- [Add a page](#add-a-page)
- [Rename or move a page](#rename-or-move-a-page)
- [Add a chapter](#add-a-chapter)
- [Hide content](#hide-content)
- [Lessons with Python code](#lessons-with-python-code)
- [Check and publish](#check-and-publish)
- [Make commands](#make-commands)
    - [Install make](#install-make)
- [Data source](#data-source)

## Quick start

You need Git, uv and a GitHub connection. The course pages
[Install the Tools](https://wsu-carbon-lab.github.io/phys-511/onboarding/1-install-tools/) and
[Connect to GitHub](https://wsu-carbon-lab.github.io/phys-511/onboarding/5-connect-github/) show
how to set them up.

```bash
git clone git@github.com:WSU-Carbon-Lab/phys-511.git
```

```bash
cd phys-511
```

```bash
uv run mkdocs serve
```

Open <http://localhost:8000/phys-511/>, edit a file in `docs/`, and save. The page updates by
itself. Run every command in this README from the `phys-511` folder.

## What is where

```
phys-511/
├── mkdocs.yml            # menu, home page cards, site settings
├── docs/
│   ├── index.md          # home page
│   ├── onboarding/       # chapter 1: getting set up
│   ├── overview/         # chapter 1: working in your project
│   ├── python/           # chapter 2: Python lessons, quick reference
│   ├── giwaxs/           # chapter 3: outline only
│   ├── saxs/             # chapter 4: one folder per section
│   ├── images/
│   │   ├── onboarding/   # screenshots
│   │   └── output/       # figures made by the lesson code, do not edit
│   ├── files/            # CXRO data tables used in the lessons
│   ├── stylesheets/      # extra.css
│   └── javascripts/      # katex.js, for equations
├── scripts/              # check_code_blocks.py, runs the lesson code
└── .github/workflows/    # docs.yml, publishes the site
```

A file's path is its address: `docs/python/4-plotting.md` becomes `/phys-511/python/4-plotting/`.
The `index.md` in a folder is that section's overview page.

## Preview your changes

```bash
uv run mkdocs serve
```

Press `Ctrl+C` to stop it. Watch the terminal for `WARNING` lines, which name broken links and
images.

### When to restart the server

| Change | Restart? |
|---|---|
| Edit a page, `mkdocs.yml` or `extra.css` | No |
| Add a page or an image | No |
| **Rename, move or delete a page** | **Yes** |
| Switch branch or pull, if that renames or deletes pages | **Yes** |
| Update the theme or another package | **Yes** |

To restart, press `Ctrl+C` and run the command again.

### If the preview does not work

| Problem | Fix |
|---|---|
| The page never loads, and the error mentions `mkdocs.yml` | Fix the typing mistake, often the indentation, and save |
| The page never loads, and the error is `No such file or directory` | Restart the server |
| `Address already in use` | Stop the other preview, or run `uv run mkdocs serve -a localhost:8001` |

## Edit a page

### Boxes, tabs, equations and code

````markdown
!!! tip "An open box"
    Indent by four spaces. Other kinds: note, warning, info, example.

??? success "A closed box"
    The reader clicks to open it.

=== "Windows"
    Tabs, for steps that differ between computers.

=== "macOS"
    The second tab.

An equation: $q = 4\pi \sin(\theta) / \lambda$

```python hl_lines="2"
x = 1
y = 2  # this line is highlighted
```
````

### Links

Link to the `.md` file, starting from the page you are writing. `../` goes up one folder.

```markdown
[Same folder](4-plotting.md)
[Another folder](../python/4-plotting.md)
[A heading](../onboarding/1-install-tools.md#install-git)
```

To get the name of a heading, click the `¶` next to it on the site and copy the end of the address.

### Images

Put images in `docs/images/<chapter>/`, with lower case names and no spaces. The text in `[ ]`
describes the image for people who cannot see it.

```markdown
![A detector image with two bright rings](../images/giwaxs/detector-image.png)
```

Pages in `docs/saxs/sphere/` and other folders at that depth need `../../images/`.

Crop screenshots to the thing to click, about 700 to 800 pixels wide, with no names or email
addresses showing.

### Screenshot steps

This makes the numbered cards with arrows on the onboarding pages. Keep the empty lines and the
four spaces before each image.

```markdown
<div class="photo-steps" markdown>

1. Click **Open Folder**.

    ![The Open Folder button](../images/onboarding/vscode-folder-2-open.png)

2. Click **Yes, I trust the authors**.

    ![The button that trusts the folder](../images/onboarding/vscode-folder-1-trust.png)

</div>
```

For wide screenshots, use `class="photo-steps one-column"`.

### Required, recommended and optional

Put one of these under the title of a page or section. A page without a label follows the label of
its section. Add `(optional)` to the name of an optional section in `nav:`.

```markdown
<p class="need required" markdown>**Required** Do these in order.</p>

<p class="need recommended" markdown>**Recommended** Not required, but worth your time.</p>

<p class="need optional" markdown>**Optional** Useful information. Nothing here is required.</p>
```

### Learning goals

Every lesson and section overview has one, under the label. Say what the reader will be able to do,
then what they need first. On an overview, use the title `"Learning goals"` and write "this section".
The chapter goals are on the home page, in `docs/index.md`.

```markdown
!!! goal "Learning goal"
    By the end of this page you will be able to load a data file. You need the notebook from
    [the previous page](4-plotting.md).
```

### Style

- Open each page with a [learning goal](#learning-goals).
- Introduce one idea per step, where the reader needs it.
- Start a figure as one line of code and add to it. Highlight new lines with `hl_lines`.
- Do not put `$` or `>` in front of commands. Students copy them.
- Link a function or data type to its documentation the first time it appears, and add it to
  `docs/python/reference.md`.
- Put extra detail in a closed box.

## Add a page

1. Create the file, such as `docs/giwaxs/1-loading-an-image.md`. Start it with one `# Title`.
2. Add it to `nav:` in `mkdocs.yml`. The order here is the order in the menu:

    ```yaml
      - GIWAXS Analysis:
        - Overview: giwaxs/index.md
        - Loading an Image: giwaxs/1-loading-an-image.md
    ```

3. Add it to the list of lessons in the section's `index.md`, if there is one.
4. Update the **What's next** link at the bottom of the page before it, and add one to yours.
5. If it has Python code, add it to [the code check](#lessons-with-python-code), and add new
   functions to `docs/python/reference.md`.
6. Run the [strict build](#check-and-publish).

## Rename or move a page

Change its line in `mkdocs.yml`, every link to it, and its name in `NOTEBOOKS` if it is listed
there. Then restart the server. The strict build lists links you missed. The page's address
changes, so old bookmarks stop working.

## Add a chapter

1. Create a folder in `docs/` with an `index.md`.
2. In `mkdocs.yml`, add it to `nav:` at the same level as `SAXS Analysis`. This makes its card on the
   home page.
3. In `mkdocs.yml`, add the card's text under `home:`, `chapters:`. The name must match `nav:`
   exactly.
4. Add it to `docs/index.md` and to [What is where](#what-is-where).

## Hide content

| To hide | Do this | Can students still see it? |
|---|---|---|
| An unfinished page or folder | List it under `draft_docs` | No, only your preview shows it |
| A page from the menu only | Remove it from `nav:`, or put `#` in front of its line | Yes, by link and in search |
| A whole chapter | Put `#` in front of all its lines in `nav:`, and list its folder under `draft_docs` | No |
| A solution or extra detail | Put it in a closed box, `???` | Yes, by opening the box |
| Text within a page | Put it between `<!--` and `-->` | Only in the page source |

`draft_docs` goes at the top level of `mkdocs.yml`. A path that ends in `/` is a folder:

```yaml
draft_docs: |
  giwaxs/3-calibration.md
  saxs/new-section/
```

Do not link to a draft from a published page, because the link will be dead. To publish a draft,
delete its line here and add it to `nav:`.

The build lists pages that are missing from `nav:`. That is a reminder, not an error.

**Nothing here is secret.** The repository is public, so do not put exam solutions in it.

## Lessons with Python code

This runs the code on the pages and compares the results with the text, tables and figures stored
there:

```bash
make check
```

After you change code, store the new results. Then replace any `TODO` with a description of the new
figure:

```bash
make outputs
```

- **New page:** add it to `NOTEBOOKS` in `scripts/check_code_blocks.py`, or it is not checked. Pages
  in the same list share variables, like cells in one notebook. Numbered pages in the four SAXS
  model and fitting folders are found automatically.
- **Skip a block:** put `<!-- no-check -->` on the line before it.
- **Test the real CXRO download:** run `uv run scripts/check_code_blocks.py --live`. Otherwise the
  check uses `docs/files/`.

## Check and publish

> **Every push to `main` goes live** in about a minute, even with broken links.

Check first. This fails if a link to a page, an image or a menu entry is broken:

```bash
uv run mkdocs build --strict
```

Work on a branch, so that nothing goes live until you are ready:

```bash
git switch main
git pull
git switch -c my-change
```

Edit and preview, then send it to GitHub:

```bash
git add .
git commit -m "describe the change"
git push -u origin my-change
```

Open the [repository](https://github.com/WSU-Carbon-Lab/phys-511), click **Compare & pull request**,
and create it. Merging it publishes the change. The
[Actions page](https://github.com/WSU-Carbon-Lab/phys-511/actions) shows when it is live. You need
write access to push.

To update the [site theme](https://github.com/WSU-Carbon-Lab/mkdocs-wsu), run this and commit
`uv.lock`:

```bash
uv sync --upgrade-package mkdocs-wsu
```

## Make commands

`make` is optional. Each command is short for another one:

| With make | Without make |
|---|---|
| `make install` | `uv sync --all-groups` |
| `make docs-serve` | `uv run mkdocs serve` |
| `make docs` | `uv run mkdocs build` |
| `make check` | `uv run scripts/check_code_blocks.py` |
| `make outputs` | `uv run scripts/check_code_blocks.py --write` |
| `make clean` | Delete the `site/` folder |

### Install make

Run `make --version` to see whether you have it. If not:

| System | Command |
|---|---|
| Windows, in PowerShell | `winget install --id ezwinports.make -e --source winget` |
| macOS | `xcode-select --install` |
| Ubuntu or Debian | `sudo apt install make` |
| Fedora | `sudo dnf install make` |

Open a new terminal afterwards. `make clean` does not work in PowerShell.

## Data source

The tables in `docs/files/` are from the
[Center for X-Ray Optics](https://henke.lbl.gov/optical_constants/asf.html). Cite B. L. Henke,
E. M. Gullikson and J. C. Davis, *Atomic Data and Nuclear Data Tables* **54**, 181-342 (1993).
