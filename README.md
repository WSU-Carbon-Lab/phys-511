# Physics 511: Python for X-ray Scattering

Course site for Physics 511. It takes students from an empty computer to analyzing X-ray
scattering data with Python, with no programming experience assumed.

**Read the site:** <https://wsu-carbon-lab.github.io/phys-511/>

The site is built with [MkDocs](https://www.mkdocs.org/), which turns plain text files into web
pages. The text files are written in [Markdown](https://www.markdownguide.org/cheat-sheet/) and
live in `docs/`. The menu and settings are in `mkdocs.yml`.

This README is for people who edit the site.

- [Quick start](#quick-start)
- [What is where](#what-is-where)
- [Preview your changes](#preview-your-changes)
- [Edit a page](#edit-a-page)
- [Add an image](#add-an-image)
- [Add a new page](#add-a-new-page)
- [Add a new chapter](#add-a-new-chapter)
- [Hide a page or chapter](#hide-a-page-or-chapter)
- [Lessons with Python code](#lessons-with-python-code)
- [Check and publish](#check-and-publish)
- [Install make](#install-make)

## Quick start

You need [Git](https://git-scm.com/) and [uv](https://docs.astral.sh/uv/). If you do not have
them, or have never connected your computer to GitHub, follow these pages of the course first:
[Install the Tools](https://wsu-carbon-lab.github.io/phys-511/onboarding/1-install-tools/) and
[Connect to GitHub](https://wsu-carbon-lab.github.io/phys-511/onboarding/5-connect-github/).

Get a copy of the site, once:

```bash
git clone git@github.com:WSU-Carbon-Lab/phys-511.git
```

Move into the folder. Run every command in this README from here:

```bash
cd phys-511
```

If your own course project is also called `phys-511`, clone into a different place, so that the
two do not mix.

Start the preview:

```bash
uv run mkdocs serve
```

The first run also installs everything the site needs. When it prints `Serving on`, open
<http://localhost:8000/phys-511/>. Then change a file in `docs/`, save it, and watch the page
update.

## What is where

```
phys-511/
├── mkdocs.yml            # menu, home page cards and site settings
├── docs/                 # everything on the site
│   ├── index.md          # home page
│   ├── onboarding/       # chapter 1: getting set up
│   ├── python/           # chapter 1: Python lessons and quick reference
│   ├── giwaxs/           # chapter 2
│   ├── saxs/             # chapter 3
│   │   ├── sphere/       #   one folder for each section
│   │   ├── fitting/
│   │   ├── shells/
│   │   ├── gaussian/
│   │   └── appendix/     #   remote computing, exercise solutions
│   ├── images/
│   │   ├── onboarding/   # screenshots
│   │   └── output/       # figures made by the lessons' own code. Do not edit by hand.
│   ├── files/            # copies of the CXRO tables used in the lessons
│   ├── stylesheets/      # extra.css, small changes to how the site looks
│   └── javascripts/      # katex.js, which draws the equations
├── scripts/              # check_code_blocks.py, which runs the code in the lessons
├── design/               # why the site is organized this way
└── .github/workflows/    # docs.yml, which publishes the site
```

| Chapter | Content | Status |
|---|---|---|
| Onboarding and Python | Installing the tools, Git and GitHub, then loading, plotting, cleaning and fitting data | Written |
| GIWAXS Analysis | Scattering from thin films | Outline only |
| SAXS Analysis | Sphere, shell and lipid bilayer models, and fitting them to data | Written |

The path of a file is its address on the site: `docs/python/4-plotting.md` becomes
`/phys-511/python/4-plotting/`. The `index.md` in a folder is the overview page of that section.

`mkdocs serve` and `mkdocs build` never change your files in `docs/`. The `site/` folder that a
build makes is a copy, so do not edit it. Git ignores it.

## Preview your changes

```bash
uv run mkdocs serve
```

Leave it running while you work. Press `Ctrl+C` in the terminal to stop it. Only you can see the
preview.

Most changes appear by themselves within a few seconds:

| What you did | Restart the server? |
|---|---|
| Edited a page | No |
| Added a page or an image | No |
| Changed `mkdocs.yml`, including the menu | No |
| Changed `extra.css` | No |
| **Renamed, moved or deleted a page** | **Yes** |
| Switched branch, or pulled changes that rename or delete pages | **Yes** |
| Updated the theme or another package | **Yes** |

To restart, press `Ctrl+C`, then run `uv run mkdocs serve` again.

**If the page keeps loading and never appears,** look in the terminal. After an error the server
waits until the problem is fixed.

- If the error mentions `mkdocs.yml`, there is a typing mistake in that file, often in the
  indentation. Fix it and save, and the server carries on.
- If it says `No such file or directory` and names a page you renamed or deleted, restart.

**If it says `Address already in use`,** another preview is still running. Stop that one, or use a
different port and open the address it prints:

```bash
uv run mkdocs serve -a localhost:8001
```

Read the `WARNING` lines too. They name links and images that do not work.

## Edit a page

Find the page in `docs/`, change the text and save. Markdown covers most of it. These extras are
also used on this site:

````markdown
!!! tip "A box that is always open"
    Indent the text by four spaces. Other kinds: note, warning, info, example.

??? success "Solution"
    A box that starts closed. The reader clicks to open it.

=== "Windows"
    Tabs, for steps that differ between computers.

=== "macOS"
    The second tab.

An equation in a line: $q = 4\pi \sin(\theta) / \lambda$

```python hl_lines="2"
x = 1
y = 2  # this line is highlighted
```
````

To link to another page, give the path from the page you are writing to the other **file**, with
its `.md`. `../` means one folder up:

```markdown
[Plotting](4-plotting.md)
[Plotting](../python/4-plotting.md)
[Make a figure](../python/4-plotting.md#some-heading)
```

The first is for a page in the same folder. The second is for a page in a different one. The last
goes to a heading on the page. Its name after `#` is the heading in lower case, with dashes for
spaces. To copy it, move the mouse over the heading on the site and click the `¶`.

### Style of the pages

- Introduce one idea per step, at the point where the reader needs it.
- Start a figure as one line of code and add to it. Highlight new lines with `hl_lines`.
- Do not put `$` or `>` in front of commands. Students copy them.
- Link a function or data type to its documentation the first time it appears, and add it to
  `docs/python/reference.md`.
- Put extra detail in a collapsed box (`???`).

## Add an image

1. Put the file in `docs/images/`, in the folder for its chapter. Make the folder if there is none
   yet, such as `docs/images/giwaxs/`. Do not use `docs/images/output/`, which belongs to the
   lesson code.
2. Use a short name in lower case, with dashes and no spaces: `detector-image.png`.
3. Include it on the page. The words in `[ ]` describe the picture for people who cannot see it:

```markdown
![A detector image with two bright rings](../images/giwaxs/detector-image.png)
```

The path starts from the page you are writing. A page in `docs/python/` or `docs/giwaxs/` needs
`../images/`. A page one folder deeper, such as in `docs/saxs/sphere/`, needs `../../images/`.

Screenshots look best cropped to the one thing the reader should click, and about 700 to 800
pixels wide. Everyone can see them, so leave out names and email addresses.

### A row of steps with screenshots

The onboarding pages show clicks as numbered cards with arrows between them. Write a numbered list
with one line of text and one image per step, inside this `<div>`:

```markdown
<div class="photo-steps" markdown>

1. Click **Open Folder**.

    ![The Open Folder button](../images/onboarding/vscode-folder-2-open.png)

2. Click **Yes, I trust the authors**.

    ![The button that trusts the folder](../images/onboarding/vscode-folder-1-trust.png)

</div>
```

Keep the empty lines, and indent each image by four spaces. The numbers and arrows are added for
you. For wide screenshots, use `class="photo-steps one-column"`.

## Add a new page

As an example, this adds a page called "Loading an Image" to the GIWAXS chapter.

**1. Make the file,** `docs/giwaxs/1-loading-an-image.md`. The name is lower case, with dashes. The
number is the page's place in its section. Start with one title:

```markdown
# Loading an Image

Your text goes here.

---

**What's next:** [The next page](2-next-page.md)
```

**2. Add it to the menu,** at the end of `mkdocs.yml` under `nav:`. The path starts inside `docs/`:

```yaml
  - GIWAXS Analysis:
    - Overview: giwaxs/index.md
    - Loading an Image: giwaxs/1-loading-an-image.md
```

Use spaces, not tabs, and line it up with its neighbors. The menu follows the order of this list,
not the numbers in the file names. The previous and next buttons and the number of pages on the
home page card follow it too.

**3. Update the pages around it:**

| Where | What to change | When |
|---|---|---|
| `index.md` in the same folder | Add the page to the list or table of lessons | If the overview has one |
| The page before it | Point its **What's next** link to your page | Always |
| Your page | Point its **What's next** link to the page after it | If there is one |
| `docs/python/reference.md` | Add the new functions | If you introduce any |
| `NOTEBOOKS` in `scripts/check_code_blocks.py` | Add the page | If it has Python code. See [below](#lessons-with-python-code). |

**4. Check it** with the [strict build](#check-and-publish).

If you **rename** a page, or renumber pages to fit a new one in, change its line in `mkdocs.yml` and
every link to it, then restart the server. The strict build lists the links you missed. A rename
also changes the page's address, so old bookmarks stop working. If the page has Python code, change
its name in `NOTEBOOKS` too.

## Add a new chapter

Make a folder in `docs/` with an `index.md` in it, then change these places:

1. **`mkdocs.yml`, under `nav:`** Add an entry at the same level as `SAXS Analysis`. Each entry at
   that level becomes a card on the home page.
2. **`mkdocs.yml`, under `home:` and `chapters:`** Add the sentence for the card. The name must be
   exactly the same as in `nav:`, or the card has no text.
3. **`docs/index.md`** Add it to "The chapters", and to "Where to start" if readers may begin there.
4. **This README** Add it to the folder list and the table of chapters.

## Hide a page or chapter

Choose by who should be able to see it:

| You want | Do this | In your preview | On the public site |
|---|---|---|---|
| A page that is **not published** yet | List it under `draft_docs` | Yes | No |
| A page that is **not in the menu**, but that you can link to | Leave it out of `nav:` | Yes | Yes, by link and in search |

Neither one is secret. This repository is public, so anyone can read the files on GitHub. Do not
put exam solutions here.

### Not published: a draft

Add this to `mkdocs.yml`, below `site_dir: site`. A path that ends in `/` is a whole folder:

```yaml
draft_docs: |
  giwaxs/3-calibration.md
  saxs/new-section/
```

You see drafts in `mkdocs serve`, marked `DRAFT`, but they are left out of the published site.
Leave drafts out of `nav:`, and do not link to them from published pages, because students would
get a dead link. The strict build does not fail on such a link, but it prints a line that says
`excluded from the built site`.

To publish the page, delete its line and add it to `nav:`.

### Published, but not in the menu

Make the file and do not add it to `nav:`. To hide a page that is already there, put a `#` in front
of its line:

```yaml
    - Overview: giwaxs/index.md
    # - Loading an Image: giwaxs/1-loading-an-image.md
```

The page still has its address, so you can link to it, and search still finds it. The build prints a
reminder that the page is not in `nav`. That is not an error. To silence it, list the page under
`not_in_nav: |`, written the same way as `draft_docs`.

### A whole chapter

Put a `#` in front of every line of the chapter in `nav:`. Its card on the home page goes away with
it. The pages are still published, so add the folder to `draft_docs` as well if students should not
see them. Then look for links to the chapter on other pages, starting with `docs/index.md`.

### Part of a page

Put it in a closed box (`???`) if students may open it, such as a solution. To take text off the page
but keep it in the file, put it between `<!--` and `-->`. It is still in the source of the web page,
so do not use this for anything private.

## Lessons with Python code

`make check` runs the code on the Python and SAXS pages in reading order, and compares the results
with the text, tables and figures stored on each page. It takes a few seconds:

```bash
make check
```

If you change some code, update the stored results:

```bash
make outputs
```

This writes the results into the pages and saves the figures in `docs/images/output/`. A new figure
gets the description `TODO`. Replace it with a description of the figure.

**For a new page with code,** first add it to `NOTEBOOKS`, near the top of
`scripts/check_code_blocks.py`. Pages in the same list share one notebook, so later pages can use
the variables of earlier ones. Numbered pages in the four SAXS section folders are found
automatically. A page that is not in `NOTEBOOKS` is not checked.

To skip one block, put `<!-- no-check -->` on the line before it.

By default the check uses the tables in `docs/files/`. To test the real download from CXRO:

```bash
uv run scripts/check_code_blocks.py --live
```

No `make` on your computer? See [Install make](#install-make).

## Check and publish

> **Anything that reaches the `main` branch is published to students**, about a minute later.
> Nothing checks it first. The site is published even if it has broken links.

So check it yourself before you share your changes. This stops with an error if a link to a page, an
image or a menu entry does not work:

```bash
uv run mkdocs build --strict
```

It does not stop for a link to a heading that does not exist. It only prints a line that says
`does not contain an anchor`. If you changed any Python code, run `make check` too.

Work on a branch, which is your own copy of the site, so that nothing is published until you are
ready:

1. Start from the latest version:

    ```bash
    git switch main
    ```

    ```bash
    git pull
    ```

2. Make a branch, with a name that says what you are doing:

    ```bash
    git switch -c giwaxs-loading-an-image
    ```

3. Make your changes, and look at them in the preview.
4. Save them in Git:

    ```bash
    git add .
    ```

    ```bash
    git commit -m "add a page on loading a GIWAXS image"
    ```

5. Send the branch to GitHub:

    ```bash
    git push -u origin giwaxs-loading-an-image
    ```

6. Open the [repository](https://github.com/WSU-Carbon-Lab/phys-511), click **Compare & pull
   request**, and create the pull request. Someone else can read it there. Click **Merge pull
   request** to publish.

You need write access to the repository for step 5. If GitHub refuses, ask Harlan to add you.

You can follow the publishing on the
[Actions page](https://github.com/WSU-Carbon-Lab/phys-511/actions). A green check mark means that the
site is live. If you do not see your change, reload the page.

The site uses the [`mkdocs-wsu`](https://github.com/WSU-Carbon-Lab/mkdocs-wsu) theme. To get its
latest version, run this and then commit `uv.lock`:

```bash
uv sync --upgrade-package mkdocs-wsu
```

## Install make

[Make](https://www.gnu.org/software/make/) gives short names to the commands of this repository. **You
can work without it.** These do the same thing:

| With make | Without make | What it does |
|---|---|---|
| `make install` | `uv sync --all-groups` | Install what the site needs. `uv run` also does this for you. |
| `make docs-serve` | `uv run mkdocs serve` | Start the preview |
| `make docs` | `uv run mkdocs build` | Build the site into `site/` |
| `make check` | `uv run scripts/check_code_blocks.py` | Run the lessons and compare |
| `make outputs` | `uv run scripts/check_code_blocks.py --write` | Store new results on the pages |
| `make clean` | Delete the `site/` folder by hand | Remove the built site |

To see whether you already have it:

```bash
make --version
```

If you get a version number, you are done. If not, install it, then **open a new terminal** and check
again.

**Windows,** in PowerShell:

```powershell
winget install --id ezwinports.make -e --source winget
```

`make clean` does not work in PowerShell, because it uses `rm -rf`. The others do not need it.

**macOS.** It comes with Apple's command line tools, which also contain Git:

```bash
xcode-select --install
```

**Linux.** On Ubuntu or Debian:

```bash
sudo apt install make
```

On Fedora:

```bash
sudo dnf install make
```

## Data source

The tables in `docs/files/` are from the
[Center for X-Ray Optics](https://henke.lbl.gov/optical_constants/asf.html). Cite B. L. Henke,
E. M. Gullikson and J. C. Davis, *Atomic Data and Nuclear Data Tables* **54**, 181-342 (1993).
