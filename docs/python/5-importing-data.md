# Importing Data

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will be able to load a data file from your computer, and download
    the atomic form factors of any element with one line of code.

So far you have made your own numbers. Now you will load real ones: first from a file on
your computer, then straight from a website.

Start a new notebook called `form-factors.ipynb` in the `notebooks` folder, and choose the
`.venv` kernel. New notebooks start empty, so import what you need:

```python
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
```

The new one is [pandas](https://pandas.pydata.org/docs/getting_started/), which works with
tables.

## What is an atomic form factor?

It describes how strongly one atom scatters and absorbs X-rays. It has two parts, and both
change with energy:

- **f1** describes scattering. Far from an absorption edge, it is close to the number of
  electrons in the atom.
- **f2** describes absorption.

The [Center for X-Ray Optics](https://henke.lbl.gov/optical_constants/asf.html) (CXRO) at
Berkeley Lab publishes tables of both for every element from hydrogen to uranium.

## Load a file from your computer

### 1. Download it

Download the table for gold: **[au.nff from CXRO](https://henke.lbl.gov/optical_constants/sf/au.nff)**.
If your browser shows the numbers instead of saving them, right-click the page and choose
**Save As**.

!!! tip "If the CXRO website is down"
    Use our copies: [au.nff](../files/au.nff), [sr.nff](../files/sr.nff),
    [ti.nff](../files/ti.nff) and [o.nff](../files/o.nff). Put them in `data`, and all the
    code on this page and the next will work without CXRO.

### 2. Put it in your `data` folder

Data files go in `data`, the folder you made when you
[created your project](../onboarding/2-create-project.md#add-folders-for-your-work).

<div class="photo-steps" markdown>

1. Drag `au.nff` from your **Downloads** folder onto `data` in the left panel of VS Code.

    ![The file au.nff being dragged from a Downloads window onto the data folder in the left panel of VS Code](../images/python/python-data-1-drag.png)

2. Click `data` to open it, if it is closed. Check that `au.nff` is inside.

    ![The left panel of VS Code with the data folder open and au.nff inside it](../images/python/python-data-2-in-folder.png)

</div>

Your project should now look like this:

```text
phys-511/
├── data/
│   └── au.nff                the file you just downloaded
└── notebooks/
    ├── form-factors.ipynb    the notebook you are in
    └── ...
```

??? failure "I do not have a `data` folder"
    Right-click in the empty white space in the left pannel under `pyproject.toml`, choose **New Folder**, and call it `data`. It
    should be next to `notebooks`, not inside it.

??? failure "My file is called `au.nff.txt`"
    Some browsers add `.txt`. Right-click the file in VS Code, choose **Rename**, and change it to
    `au.nff`.

### 3. Tell Python where it is

The address of a file on your computer is its **path**. A **full path** starts at the top of your
computer and names every folder on the way down:

=== "Windows"

    ```text
    C:\Users\your-name\phys-511\data\au.nff
    ```

=== "macOS"

    ```text
    /Users/your-name/phys-511/data/au.nff
    ```

=== "Linux"

    ```text
    /home/your-name/phys-511/data/au.nff
    ```

The first part is different for everyone, so let Python fill it in.
[`Path.home()`](https://docs.python.org/3/library/pathlib.html#pathlib.Path.home) is your home
folder, and each `/` goes one folder deeper:

```python
from pathlib import Path

data_folder = Path.home() / "phys-511" / "data"
```

Print it. You should see the full path of your own `data` folder:

<!-- no-check -->
```python
print(data_folder)
```

```text
/Users/your-name/phys-511/data
```

Now add the name of the file, and ask Python whether it is there:

```python
gold_file = data_folder / "au.nff"
print(gold_file.exists())
```

```text
True
```

`True` means that Python can find your file. Do this check whenever you load something new.

??? failure "I got `False`"
    Python looked in that folder and the file was not there. In VS Code, right-click `au.nff` and
    choose **Copy Path**. Paste it into a text cell, and compare it with what this prints:

    <!-- no-check -->
    ```python
    print(gold_file)
    ```

    - **The end is different:** the file has another name or is in another folder. Go back to
      step 2.
    - **The beginning is different:** your project is not in your home folder. Right-click the
      `data` folder, choose **Copy Path**, and paste it between the quotation marks here. Keep the
      `r`, because Windows paths need it:

    <!-- no-check -->
    ```python
    data_folder = Path(r"paste the path here")
    ```

    Then run the check again.

??? info "The short way: `../data/au.nff`"
    You will also see paths that start from the folder your notebook is in. These are called
    **relative paths**:

    ```python
    gold = pd.read_csv("../data/au.nff")
    ```

    `..` means "go up one folder". From `notebooks`, that is `phys-511`, and then `data/au.nff` goes
    down into `data`. It is shorter, and it still works if you move or share the whole project. It
    stops working if you move the notebook to a different folder. Both ways are fine.

### 4. Load it

Give the path to pandas:

```python
gold = pd.read_csv(gold_file)
gold.head(3)
```

| | E(eV)\tf1\tf2 |
|---:|---:|
| 0 | 10.0000\t-9999.\t1.73645\t |
| 1 | 10.1617\t-9999.\t1.81425\t |
| 2 | 10.3261\t-9999.\t1.89553\t |

[`head(3)`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.head.html) shows
the first 3 rows.

??? failure "I got `FileNotFoundError`"
    The path does not lead to a file. Go back to [step 3](#3-tell-python-where-it-is) and run the
    check.

### Look before you go on

The table is wrong. Everything is in *one* column, with `\t` between the numbers. That
symbol is a **tab**, a kind of space. [`pd.read_csv`](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)
expects commas unless you say otherwise.

Use `sep` to tell it what **separates** the columns. `r"\s+"` means "any amount of blank
space":

```python hl_lines="1"
gold = pd.read_csv(gold_file, sep=r"\s+")
gold.head(3)
```

| | E(eV) | f1 | f2 |
|---:|---:|---:|---:|
| 0 | 10.0000 | -9999.0 | 1.73645 |
| 1 | 10.1617 | -9999.0 | 1.81425 |
| 2 | 10.3261 | -9999.0 | 1.89553 |

Three columns. This table is called a **DataFrame**.

### Look again

Can f1 really be −9999? No. It is CXRO's way of writing "we have no value here". If you
leave it in, it will ruin your plots and your math. Tell pandas that it means *not
available*:

```python hl_lines="1"
gold = pd.read_csv(gold_file, sep=r"\s+", na_values=[-9999])
gold.head(3)
```

| | E(eV) | f1 | f2 |
|---:|---:|---:|---:|
| 0 | 10.0000 | NaN | 1.73645 |
| 1 | 10.1617 | NaN | 1.81425 |
| 2 | 10.3261 | NaN | 1.89553 |

`NaN` means "not a number". Plots skip it. Now check the other end of the table with
[`tail`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.tail.html):

```python
gold.tail(3)
```

| | E(eV) | f1 | f2 |
|---:|---:|---:|---:|
| 503 | 29052.6 | 78.6259 | 3.82980 |
| 504 | 29522.5 | 78.6286 | 3.72639 |
| 505 | 30000.0 | 78.5768 | 3.62565 |

**Reality check:** gold has 79 electrons, and f1 is close to 79 at high energy.

## Use one column

Put a column's name in square brackets to pick it out. It behaves like an array, so you can
plot it:

```python
plt.plot(gold["E(eV)"], gold["f2"])
```

![Gold f2 against energy, with most of the detail squashed to the left](../images/output/python-5-importing-data-1.png)

Most of the detail is squashed against the left side, because the energies cover several
powers of ten. You know what to do about that:

```python hl_lines="2 3"
plt.plot(gold["E(eV)"], gold["f2"])
plt.xscale("log")
plt.yscale("log")
```

![Gold f2 on logarithmic axes, with sharp jumps at the absorption edges](../images/output/python-5-importing-data-2.png)

The sudden jumps are **absorption edges**, where the X-rays gain enough energy to remove a
more tightly bound electron. Add labels to finish it:

```python hl_lines="4 5 6"
plt.plot(gold["E(eV)"], gold["f2"])
plt.xscale("log")
plt.yscale("log")
plt.xlabel("Energy (eV)")
plt.ylabel("f2")
plt.title("Gold")
```

![The same plot with axis labels and the title Gold](../images/output/python-5-importing-data-3.png)

## Load it straight from the website

`read_csv` accepts a web address in place of a path. This saves you from downloading by
hand:

```python hl_lines="1"
url = "https://henke.lbl.gov/optical_constants/sf/au.nff"
gold = pd.read_csv(url, sep=r"\s+", na_values=[-9999])
print(len(gold))
```

```text
506
```

### Any element

Look at the end of the address: `au.nff`. Titanium is `ti.nff`. Only the symbol changes, so
let Python fill it in. An **f-string** is text with an `f` in front, and Python replaces
whatever is in curly braces:

```python
element = "ti"
print(f"https://henke.lbl.gov/optical_constants/sf/{element}.nff")
```

```text
https://henke.lbl.gov/optical_constants/sf/ti.nff
```

You have an instruction that you want to repeat with one thing changed. That calls for a
[function](3-functions.md):

```python
def load_form_factors(element):
    """Table of f1 and f2 against energy in eV. element is a symbol, like "au"."""
    url = f"https://henke.lbl.gov/optical_constants/sf/{element}.nff"
    return pd.read_csv(url, sep=r"\s+", na_values=[-9999])
```

```python
titanium = load_form_factors("ti")
titanium.tail(1)
```

| | E(eV) | f1 | f2 |
|---:|---:|---:|---:|
| 529 | 30000.0 | 22.1294 | 0.157321 |

**Reality check:** titanium has 22 electrons.

### Keep a copy

This function downloads the table every time you run it. That is slow, it is impolite to
the website, and it fails when you are offline. It is better to download once and keep the
file.

You already know how to ask whether a file exists. You need one new tool:
[`urlretrieve`](https://docs.python.org/3/library/urllib.request.html#urllib.request.urlretrieve)
saves a web page to a file:

```python
from urllib.request import urlretrieve
```

An [`if`](https://docs.python.org/3/tutorial/controlflow.html#if-statements) runs its
indented lines only when something is true. Here: *if the file is not there yet, download
it.*

```python hl_lines="3 4 5 6 7"
def load_form_factors(element):
    """Table of f1 and f2 against energy in eV. element is a symbol, like "au"."""
    path = data_folder / f"{element}.nff"
    if not path.exists():
        url = f"https://henke.lbl.gov/optical_constants/sf/{element}.nff"
        urlretrieve(url, path)
    return pd.read_csv(path, sep=r"\s+", na_values=[-9999])
```

```python
titanium = load_form_factors("ti")
titanium.tail(1)
```

| | E(eV) | f1 | f2 |
|---:|---:|---:|---:|
| 529 | 30000.0 | 22.1294 | 0.157321 |

Look in your `data` folder. `ti.nff` is there, and next time Python will use it.

??? failure "I got `HTTPError` or `URLError`"
    Python could not reach CXRO. Check your internet connection. If the website is down, use
    the copies in the tip near the top of this page. Once they are in `data`, this function
    finds them.

## A quick look at any table

A DataFrame can plot itself. Name the column for the x axis, and it draws all the others:

```python
strontium = load_form_factors("sr")
strontium.plot(x="E(eV)", loglog=True)
```

![Strontium f1 and f2 against energy, drawn by pandas](../images/output/python-5-importing-data-4.png)

This is a good way to see what you have just loaded. You can still add to it with `plt`:

```python hl_lines="2"
strontium.plot(x="E(eV)", loglog=True)
plt.text(10000, 4, "K edge")
```

![The strontium plot with the note K edge beside the last jump](../images/output/python-5-importing-data-5.png)

The **K edge** is the energy that frees one of the innermost electrons. For strontium it is
at 16,105 eV.

## Try it yourself

Plot f2 for gold **and** titanium on the same axes, with a legend. Then find the highest
energy at which titanium has an absorption edge. Compare it with the K edge in the
[X-Ray Data Booklet](https://xdb.lbl.gov/).

??? success "Solution"
    ```python
    plt.plot(gold["E(eV)"], gold["f2"], label="Gold")
    plt.plot(titanium["E(eV)"], titanium["f2"], label="Titanium")
    plt.xscale("log")
    plt.yscale("log")
    plt.xlabel("Energy (eV)")
    plt.ylabel("f2")
    plt.legend()
    ```

    ![f2 for gold and titanium together, with the last titanium jump near 5000 eV](../images/output/python-5-importing-data-6.png)

    The last jump for titanium is just below 5000 eV. Its K edge is at 4966 eV.

!!! note "Give credit"
    When you use these tables in a report, cite their source: B. L. Henke, E. M. Gullikson
    and J. C. Davis, *Atomic Data and Nuclear Data Tables* **54**, 181–342 (1993).

??? info "Learn more"
    - [Ten minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)
    - [pandas for people who know spreadsheets](https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_spreadsheets.html)
    - [pandas cheat sheet](https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf)

---

**What's next:** [Interpolating Data](6-interpolating-data.md)
