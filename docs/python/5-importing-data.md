# Importing Data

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

Download the table for gold: **[au.nff from CXRO](https://henke.lbl.gov/optical_constants/sf/au.nff)**.
If your browser shows the numbers instead of saving them, right-click the page and choose
**Save As**. Move the file into your project's `data` folder, and check that it is still
called `au.nff`.

!!! tip "If the CXRO website is down"
    Use our copies: [au.nff](../files/au.nff), [sr.nff](../files/sr.nff),
    [ti.nff](../files/ti.nff) and [o.nff](../files/o.nff). Put them in `data`, and all the
    code on this page and the next will work without CXRO.

To load it, tell pandas where it is:

```python
gold = pd.read_csv("../data/au.nff")
gold.head(3)
```

| | E(eV)\tf1\tf2 |
|---:|---:|
| 0 | 10.0000\t-9999.\t1.73645\t |
| 1 | 10.1617\t-9999.\t1.81425\t |
| 2 | 10.3261\t-9999.\t1.89553\t |

`"../data/au.nff"` is a **path**. Your notebook is in `notebooks`, so `..` goes up to
`phys-511`, and `data/au.nff` goes down into `data`.
[`head(3)`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.head.html) shows
the first 3 rows.

??? failure "I got `FileNotFoundError`"
    Python looked and the file was not there. Check that the file is in `data`, and that the
    name matches exactly. Browsers sometimes save it as `au.nff.txt`.

### Look before you go on

The table is wrong. Everything is in *one* column, with `\t` between the numbers. That
symbol is a **tab**, a kind of space. [`pd.read_csv`](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)
expects commas unless you say otherwise.

Use `sep` to tell it what **separates** the columns. `r"\s+"` means "any amount of blank
space":

```python hl_lines="1"
gold = pd.read_csv("../data/au.nff", sep=r"\s+")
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
gold = pd.read_csv("../data/au.nff", sep=r"\s+", na_values=[-9999])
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

You need two new tools. A
[`Path`](https://docs.python.org/3/library/pathlib.html) can tell you whether a file
exists, and
[`urlretrieve`](https://docs.python.org/3/library/urllib.request.html#urllib.request.urlretrieve)
saves a web page to a file:

```python
from pathlib import Path
from urllib.request import urlretrieve
```

An [`if`](https://docs.python.org/3/tutorial/controlflow.html#if-statements) runs its
indented lines only when something is true. Here: *if the file is not there yet, download
it.*

```python hl_lines="3 4 5 6 7"
def load_form_factors(element):
    """Table of f1 and f2 against energy in eV. element is a symbol, like "au"."""
    path = Path(f"../data/{element}.nff")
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
