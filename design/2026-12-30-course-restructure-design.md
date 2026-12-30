# Physics 511 tutorial restructure: design

Status: approved by Harlan on 2026-12-30, with two additions: teach each idea when it is
needed, building figures one line at a time; and link terms, functions and data types to
places to learn more.

## Why

The site is a SAXS tutorial. Physics 511 needs something more pedagogical: students
who have never used Python, a terminal or Git should end up with a working setup and
be able to start homework 1. Brian worked through the current version and got stuck in
several places, and those are the problems to fix. Much of the content already exists in the old
"Google Colab Tutorial" Google Doc and moves here, adapted to VS Code and uv.

## Goals

- A beginner on Windows, macOS or Linux gets from nothing to a pushed notebook without
  help from an instructor.
- The Python pages cover the skills homework 1 needs: plotting for problems 1 and 2,
  importing data for the next problem, interpolation for problem 5.
- Students can close VS Code, come back another day, and pick up where they left off.

## Not in this round

- GIWAXS lessons. Chapter 2 is a scaffold only.
- Rewriting the SAXS lessons.
- The rest of the Google Doc: data cleaning, masking, peak finding, integration and
  `ezfit`. These are listed as planned topics in the GIWAXS scaffold.

It would be a failure if students could copy homework answers off the page, or if a
class session stalled because an outside website was down.

## Structure

### Chapter 1: Onboarding and Python

**Getting set up**

1. **Install the tools**: VS Code, uv, Git; what a terminal is and how to open one.
2. **Create your project**: `uv init`, adding packages, and a table saying what every
   generated file is for (`src/`, `pyproject.toml`, `uv.lock`, `.python-version`,
   `.gitignore`, `README.md`, `.venv`), plus `LICENSE`, which uv does not create.
3. **VS Code and notebooks**: in this order: open the folder, install the Python and
   Jupyter extensions, select the interpreter, create a notebook, choose the kernel,
   run hello world. Covers what a kernel is and why there may be several. Ends with
   closing VS Code, reopening it and running the notebook again. Notebook advice: one
   per class period, one per analysis.
4. **How Git works**: flow chart and a one-line description of `git status`,
   `git add`, `git commit` and `git push`, before any of them are used.
5. **Connect to GitHub**: account, name and email, SSH key, test the connection.
6. **Your first commit**: create an empty GitHub repository, connect it, commit and
   push the hello-world notebook. **First commit.**
7. **When Git goes wrong**: error message → what it means → commands that fix it.

**Python basics**

1. **Making and checking data**: `linspace` and `logspace`, range and density, computing
   `sin(x)` and `x**2`, printing a small table as a reality check.
2. **Functions**: `p_pol`, arguments and `return`, and the constant-function pitfall.
3. **Plotting**: multiple traces, colors and line styles, labels, legends, annotations,
   linear and log axes, saving a figure. **Second commit**; ready for problems 1 and 2.
4. **Importing data**: reading a file from `data/`, then loading atomic form factors
   from CXRO in code.
5. **Interpolating data**: putting elements on a shared energy grid and combining them
   into a compound. Ends with a commit; ready for problem 5.

### Chapter 2: GIWAXS Analysis

One overview page, clearly marked as in progress, listing the planned topics.

### Chapter 3: SAXS Analysis

The current Sections 2 to 5 and the appendix. The science and code stay as they are.
Only labels, links, project and notebook names, and terminal commands change to match
Chapter 1. One exception: two Gaussian bilayer pages ("Form Factor from a Profile" and
"Asymmetric Bilayer") call `np.trapz`, which current NumPy has removed, so their code
fails in a fresh install. Those calls become `np.trapezoid`.

## Approaches

**How to reorganize the files**

- **A. Rename the folders to match the chapters (chosen).** `docs/onboarding/`,
  `docs/python/`, `docs/giwaxs/`, `docs/saxs/`. Page addresses change, but the new site
  address currently returns 404, so there are no working links to break.
- **B. Change only the menu.** Smaller change, but SAXS pages would stay in folders
  called `section2` to `section5` inside Chapter 3, which keeps the label confusion.

**How to get CXRO data**

- **A. Download in code, save a copy in `data/`, reuse the copy (chosen).** Teaches
  programmatic access, and works offline after the first run. The course site also hosts
  the few files the lesson uses, as a backup.
- **B. Read from CXRO every time.** Shortest code, but every page on CXRO returned
  error 522 when checked on 2026-12-30. An outage during class would stop everyone.
- **C. Use the `periodictable` package.** Reliable, but it hides the file reading and
  interpolation the homework is meant to teach.

## Decided by Harlan

- Three chapters: onboarding and Python, GIWAXS scaffold, SAXS as it is now.
- Commits both at the end of setup and after Plotting.
- Programmatic CXRO access belongs in Chapter 1.
- No "add README" or "add .gitignore" step on GitHub.

## Calls made while writing this

- **One course project, `phys-511`**, containing `notebooks/`, `data/` and `src/`, in
  place of `saxs-tutorial`. It fits one notebook per class in one repository.
- **`uv init --package --python 3.13 phys-511`.** Naming the layout and Python version
  gives every student the same files whatever their uv version.
- **Packages:** `numpy scipy pandas matplotlib ipykernel`. `ipykernel` is what VS Code
  needs to run notebooks; `jupyterlab` is dropped.
- **No prompt character on commands.** Neither `$` nor `>`: in a Mac or Linux terminal a
  pasted `>` redirects output and can create or overwrite a file. Commands and their
  output go in separate blocks. A short note explains `$` for when students meet it
  elsewhere.
- **Names instead of section numbers** in labels and cross-references, so adding a page
  never makes a label wrong.
- **Windows commands are written for PowerShell**, with tabs only where systems differ.
- **SSH page links straight to `github.com/settings/ssh/new`**, the page with the key
  field, and shows what a public key looks like. The steps must work without screenshots.
- **Flow charts use mermaid**, which the theme draws in light and dark mode.
- **Git fixes never use force-push.** Covered: not a git repository; identity unknown;
  permission denied (publickey); remote origin already exists; src refspec main does not
  match any; no upstream branch; push rejected; nothing to commit; stuck in the commit
  message editor.
- **Compound example is SrTiO₃ with its oxygen:** f = f(Sr) + f(Ti) + 3 f(O). The old doc
  left the oxygen out.
- **Site title:** "Physics 511: Python for X-ray Scattering".

## Facts the pages must respect

Checked on 2026-12-30:

- uv 0.12.6 `uv init` runs `git init` and creates `.gitignore`, `README.md`,
  `.python-version`, `pyproject.toml` and `src/`. It creates no `hello.py` and no
  `LICENSE`. Its `.gitignore` lacks `.ipynb_checkpoints/` and `.DS_Store`, so the
  tutorial adds them.
- CXRO files mark missing `f1` values as `-9999`: 67 rows in the gold file, up to about
  29 eV. The import code must treat them as missing, or they corrupt log plots and
  interpolation.
- `np.trapz` no longer exists in NumPy 2.6; it is `np.trapezoid`.
- `sep='\s+'` from the old doc needs to be a raw string, `r"\s+"`.

## Checking the work

- `mkdocs build --strict` passes (it does today) with no broken links.
- Every Python block in the Python basics pages runs in order in a fresh project made by
  following the setup page.
- The setup commands are run on macOS. Windows and Linux commands are checked against
  official documentation, then need one real run-through on a Windows machine.
- The CXRO download is tested once the site is back; until then only the saved-copy path
  can be verified.

## Needed from people

- GitHub screenshots of the SSH key page and the new-repository page.
- The homework 1 problem set, to check that examples prepare for it without answering it.
- One Windows run-through, ideally by Brian.

## Before the site can go live

`pyproject.toml` installs the theme from `../mkdocs-wsu`, a folder that exists only on
Harlan's Mac, so the GitHub build will fail. The theme's repository has since been pushed,
so this can switch to the GitHub address already written in the comment there, once it is
confirmed that the pushed version builds this site and that GitHub Actions can read it.

## Changes after the first draft

Requested by Harlan on 2026-12-30. These replace anything above that disagrees.

- The site teaches skills and does not walk through homework, so pages no longer refer to
  homework problems.
- Git fixes live on the "Your First Commit" page, in closed boxes under the step where each
  error appears. There is no separate help page.
- Every figure is stored and shown under its code, on the Python and SAXS pages. DataFrames
  are shown as styled tables. `make outputs` generates both from the page's own code, and
  `make check` fails if they are out of date.
- A new page, "Storing Data", compares Python's types with NumPy's.
- Everything in the Google Doc has a place. New pages cover second axes and polar plots,
  cleaning data, finding peaks, and fitting with `ezfit`. Only the Google Colab and Google
  Drive instructions are left out, because VS Code and uv replace them.
- `ezfit>=0.5` is installed with the other packages from the start. It needs NumPy below 2.6
  (through numba). Added later, uv would refuse, or without the `>=0.5` pick a 2025 version
  that works differently.
- SAXS code fixes: `plot_form_factor` accepts `linestyle`, and first minima are found with
  `argrelmin`, because `np.argmin` returns the deepest minimum and not the first.
