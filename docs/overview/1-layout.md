# File Layout and Scripts

<p class="need recommended" markdown>**Recommended** Not required, but it saves you from copying functions between notebooks.</p>

!!! goal "Learning goal"
    By the end of this page you will know where each file goes, and you will have a script that any
    of your notebooks can use. You do not need to know how to write functions yet.

A tidy project has one place for each kind of file. By March you will have dozens of them, and
you will want to find things without searching.

## Where things go

```text
phys-511/
├── data/                 measurements, exactly as you got them
├── notebooks/            your work: code, plots and explanations
├── src/
│   └── phys_511/         scripts: code that several notebooks share
├── README.md             what this project is
└── pyproject.toml        the packages you use
```

| You have | Put it in |
|---|---|
| A file from an instrument or a website | `data/` |
| Work for a class, a lab or homework | `notebooks/` |
| A function you need in more than one notebook | `src/phys_511/` |

**Do not edit your raw data.** Load it, clean it in a notebook, and save the result under a new
name. If you make a mistake, you can always start again from the original.

[Create Your Project](../onboarding/2-create-project.md#what-is-everything-in-this-folder)
explains the other files.

## Why use a script?

A **script** is a plain text file of Python code. Its name ends in `.py`.

Suppose you write a function in Monday's notebook and need it again on Wednesday. You could copy
it. Then you find a mistake in it, and have to fix every copy. If the function is in a script,
there is one copy, and every notebook uses it.

A good rule: **the second time you need a function, move it to a script.**

## Make your first script

You do not need to know how to write functions yet. That comes in
[Functions](../python/3-functions.md). Here you will move one that you have already used, in
[your first plot](../onboarding/3-vscode-notebooks.md#your-first-plot).

<div class="photo-steps" markdown>

1. In the left panel of VS Code, open `src`, then right-click the `phys_511` folder and choose
   **New File**.

    ![The Explorer panel with the right-click menu open on src/phys_511, and New File at the top of the menu](../images/overview/layout-script-1-new-file.png)

2. Type `scattering.py` and press **Enter**.

    ![The Explorer panel with scattering.py typed in the name box, below src/phys_511](../images/overview/layout-script-2-name.png)

</div>

Copy this into the file:

```python
"""Scattering functions that I use in more than one notebook."""

import numpy as np


def p_pol(theta):
    """Relative p-polarized scattering. theta is in degrees."""
    theta_rad = np.deg2rad(theta)
    return np.cos(theta_rad) ** 2
```

**Save it** with `Ctrl+S` or `Cmd+S`.

The script imports NumPy itself. It cannot see what your notebook has imported.

## Use it in a notebook

Make a new notebook in `notebooks`, called `script-test.ipynb`, and choose the `.venv` kernel. In
the first cell, type:

```python
from phys_511.scattering import p_pol
```

Read it as "from the file `scattering.py` in the folder `phys_511`, get `p_pol`". Now it works as
if you had written it in the notebook:

```python
print(p_pol(60))
```

```text
0.2500000000000001
```

![The notebook with the import in the first cell, print(p_pol(60)) in the second, and 0.2500000000000001 below it](../images/overview/layout-script-3-import.png)

??? info "Why is it `phys-511` in one place and `phys_511` in another?"
    The project folder has a hyphen. Python would read a hyphen as a minus sign, so uv gave the
    code folder an underscore. Use underscores in the names of your scripts too, and no spaces.

## When you change a script

A notebook reads a script once, when it first imports it. If you edit the script afterwards, the
notebook keeps using the old version. Put these two lines at the top of any notebook that uses
your scripts, and run them before you import:

```python
%load_ext autoreload
%autoreload 2
```

Now the notebook picks up your changes each time you run a cell. You still have to save the script
first. Lines that start with `%` are
[instructions to the notebook](https://ipython.readthedocs.io/en/stable/config/extensions/autoreload.html),
not Python.

If something still looks out of date, click **Restart** at the top of the notebook, then
**Run All**.

## Notebook or script?

| Keep in the notebook | Move to a script |
|---|---|
| Loading this data set | Functions you use again |
| Plots and what they mean | Constants you use everywhere |
| Trying things out | Code that works and rarely changes |

Start in a notebook, where you can see results as you go. Move a function out when it works.

## If the import fails

??? failure "`No module named 'phys_511'`"
    Check that the kernel at the top right is `.venv`. If it is, run this in the terminal, then
    restart the notebook:

    ```bash
    uv sync
    ```

??? failure "`No module named 'phys_511.scattering'`"
    The file is in the wrong folder or has a different name. It should be
    `src/phys_511/scattering.py`.

??? failure "`cannot import name 'p_pol'`"
    Check the spelling, and check that you saved the script. A dot next to its name means that it
    is not saved. Then click **Restart** and run the cells again.

??? failure "`name 'np' is not defined`"
    The script needs its own `import numpy as np` at the top, even if the notebook has one.

## Try it yourself

The wavelength of an X-ray in angstroms is 12.398 divided by its energy in keV. Add this function
to the end of `scattering.py`:

```python
def wavelength(energy):
    """X-ray wavelength in angstrom. energy is in keV."""
    return 12.398 / energy
```

Then use it in your notebook to find the wavelength of copper X-rays, which have an energy of
8.048 keV.

??? success "Solution"
    Save the script first. Then, in the notebook:

    ```python
    from phys_511.scattering import wavelength

    print(wavelength(8.048))
    ```

    ```text
    1.5405069582504969
    ```

---

**What's next:** [Organizing Your Notebooks](2-notebooks.md)
