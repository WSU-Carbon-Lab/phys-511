# Organizing Your Notebooks

<p class="need optional" markdown>**Optional** Useful information. Nothing here is required.</p>

!!! goal "Learning goal"
    By the end of this page you will know when to start a new notebook, what to call it, and how to
    check that it works from top to bottom.

Give each notebook one job. Short notebooks are easier to read, faster to run, and easier to
fix.

## Which notebook should I use?

| You are working on | Make | Example name |
|---|---|---|
| Tasks in class | One notebook per class period | `2027-01-14-functions.ipynb` |
| Homework | One notebook per assignment | `homework-1.ipynb` |
| A lab | One notebook per type of analysis | `lab1-2-find-peaks.ipynb` |

Keep them all directly in `notebooks`. The names keep them in order:

```text
notebooks/
├── 2027-01-12-storing-data.ipynb
├── 2027-01-14-functions.ipynb
├── homework-1.ipynb
├── lab1-1-clean-data.ipynb
├── lab1-2-find-peaks.ipynb
└── lab1-3-fit-peaks.ipynb
```

- **Write dates as year-month-day.** Then the order of the alphabet is also the order in time.
- **Use hyphens, not spaces.** Spaces cause trouble in the terminal.
- **Say what is inside.** `untitled-3.ipynb` will mean nothing to you next month.

??? info "Can I make folders inside `notebooks`?"
    Yes. The lessons use the [full path](../python/5-importing-data.md#3-tell-python-where-it-is) of
    your `data` folder, which works from anywhere. A short path such as `../data/au.nff` does not:
    from `notebooks/lab1`, it would have to be `../../data/au.nff`.

## Class: one per period

Start a new notebook at the beginning of class, even if you are continuing from last time. Put a
title and the date in the first cell, as text:

```markdown
# Functions

2027-01-14. Writing functions for polarized scattering.
```

At the end of class, save it and commit it. If you need a function from an earlier class, move it
to [a script](1-layout.md#why-use-a-script) instead of copying it.

## Labs: a series

A lab usually has several steps, and each one is a different type of analysis. One long notebook
gets slow and hard to follow, so make a short one for each step:

1. `lab1-1-clean-data.ipynb` loads the raw data, removes bad points, and saves a clean table.
2. `lab1-2-find-peaks.ipynb` loads the clean table and finds the peaks.
3. `lab1-3-fit-peaks.ipynb` fits them and makes the final figure.

Notebooks do not share variables. **Pass results along as files in `data`.** The last cell of the
first notebook saves the table, here called `clean`:

```python
clean.to_csv(data_folder / "lab1-clean.csv", index=False)
```

The first cell of the next one loads it:

```python
from pathlib import Path

import pandas as pd

data_folder = Path.home() / "phys-511" / "data"
clean = pd.read_csv(data_folder / "lab1-clean.csv")
```

You will learn these commands, and what `data_folder` is, in
[Importing Data](../python/5-importing-data.md). For now, remember
the idea. If you change the fit, you do not have to clean the data again.

## What goes in a notebook

A notebook that someone else can follow has these parts, in this order:

1. **A title** and one sentence that says what it is for.
2. **All the imports** in one cell.
3. **The data** it uses.
4. **The analysis**, in small cells. Above each one, say in a text cell what it does and why.
5. **The result**, in words. What did you find?

## Before you call it finished

Cells can be run in any order, so a notebook can look right and still be broken. For example, you
may have deleted a cell that the rest depends on. To check:

<div class="photo-steps" markdown>

1. Click **Restart** at the top of the notebook. This clears the kernel's memory.

    ![The buttons at the top of a notebook, with Restart highlighted](../images/overview/notebook-finish-1-restart.png)

2. Click **Run All**.

    ![The buttons at the top of a notebook, with Run All highlighted](../images/overview/notebook-finish-2-run-all.png)

</div>

Then scroll to the end. If there are no errors, it works from top to bottom. Save it.

Do this before you hand in homework, and before you commit a finished lab.

## Check yourself

1. You have a lab with three types of analysis. How many notebooks do you make?
2. Your second lab notebook says `name 'clean' is not defined`. Why?

??? success "Answers"
    1. Three, numbered in the order you run them.
    2. `clean` is a variable in the first notebook, and notebooks do not share variables. Save it
       to a file there, and load the file here.

---

**What's next:** [Writing Commit Messages](3-commit-messages.md)
