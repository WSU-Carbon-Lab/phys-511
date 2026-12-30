# Course Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the SAXS tutorial into the Physics 511 course site: onboarding and Python, a GIWAXS scaffold, and the existing SAXS lessons.

**Architecture:** Markdown pages in `docs/onboarding`, `docs/python`, `docs/giwaxs` and `docs/saxs`, built by MkDocs with the `wsu` theme. A script runs the Python lessons' code blocks in order and compares their printed output with the page.

**Tech Stack:** MkDocs, mkdocs-wsu, mermaid (built into the theme), Python 3.13, NumPy, pandas, Matplotlib.

**Spec:** `design/2026-12-30-course-restructure-design.md`

## Global Constraints

- One new idea per step. A figure starts as one bare line of plotting code and grows; each step highlights only the lines that are new (`hl_lines`).
- Explain a term where it is first needed, not before. Optional detail goes in a collapsed block.
- Link each function, data type and tool to its official documentation at first use; collect them in one reference page.
- Every page ends with "Check yourself" or "Try it yourself", then what comes next.
- No `$` or `>` in front of terminal commands. Commands and output go in separate blocks.
- Windows commands are for PowerShell; use tabs only where systems differ.
- Student project: `uv init --package --python 3.13 phys-511`, with `notebooks/` and `data/`; packages `numpy scipy pandas matplotlib ipykernel`.
- Page and section labels use names, not numbers.
- Nothing is committed to Git until Harlan asks.

## Review Focus

- CXRO is down during class: the page gives backup files that work with the same code.
- `-9999` values reach a plot or an interpolation: the loader turns them into missing values.
- A student ticks "Add a README" on GitHub: the push is rejected and the help page gives a fix that works.
- A student already has an SSH key: the page must not lead them to overwrite it.
- A notebook is reopened the next day and variables are gone: the page explains why and says to run all cells.

---

### Task 1: Code block checker

**Files:** Create `scripts/check_code_blocks.py`; modify `Makefile` (`check` target).

**Produces:** `make check`, which runs pages sharing a notebook in one namespace. A `text` block straight after a `python` block is its expected output. `<!-- no-check -->` before a block skips it. CXRO requests are served from `docs/files/` unless `--live` is given.

- [x] Write the script; confirm it fails on a page with a wrong output block and on a block that raises.

### Task 2: Move files and fix SAXS labels

**Files:** Move `docs/section1-setup` to `docs/onboarding`, and `docs/section2-sphere`, `section3-fitting`, `section4-shells`, `section5-gaussian` to `docs/saxs/{sphere,fitting,shells,gaussian}`; modify `mkdocs.yml`.

- [x] Replace "Section N" with the section's name, notebook names with `saxs_sphere`, `saxs_fitting`, `saxs_shells` and `saxs_gaussian`, `np.trapz` with `np.trapezoid`, and remove `$ ` from console blocks.
- [x] `grep` finds no `Section [0-9]`, `chapter_0`, `saxs-tutorial`, `np.trapz` or `$ ` prompts in `docs/`.

### Task 3: Getting set up

**Files:** Create the seven onboarding pages and overview named in the spec.

- [x] Follow the pages' commands in a scratch folder on macOS; every command succeeds and file lists match.
- [x] Reproduce the Git errors against a local bare repository; every listed fix works.

### Task 4: Python basics

**Files:** Create `docs/python/{index,1-making-data,2-functions,3-plotting,4-importing-data,5-interpolating-data,reference}.md`; add `docs/files/{au,sr,ti,o}.nff`.

**Produces:** `p_pol(theta)`, `s_pol(theta)`, `load_form_factors(element)`.

- [x] `make check` passes.

### Task 5: GIWAXS scaffold, home page, README

**Files:** Create `docs/giwaxs/index.md`; rewrite `docs/index.md`; update `README.md` and mark `PLAN.md` as superseded.

### Task 6: Verify the whole site

- [x] `mkdocs build --strict` passes; every external link responds; `make check` passes.
- [x] Look at the main pages in a browser, light and dark, wide and narrow.
