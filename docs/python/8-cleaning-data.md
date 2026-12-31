# Cleaning Data

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will be able to find bad values in a table, decide what to do about
    them, and add uncertainties to your data. You need to know how to [make a plot](4-plotting.md).

Real measurements have noise, gaps and values that make no sense. You will
make a small table with those problems, so you know what the right answer is, and then clean it.

Create a new notebook called `cleaning-data.ipynb`:

```python
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
```

## Build a table

You can make a DataFrame from a [dictionary](1-storing-data.md#values-with-labels-dictionaries).
Each key becomes a column:

```python
df = pd.DataFrame({"x": np.linspace(0, 10, 50)})
df.head(3)
```

| | x |
|---:|---:|
| 0 | 0.000000 |
| 1 | 0.204082 |
| 2 | 0.408163 |

`df` is short for DataFrame, and a common name for one.

??? info "How is this different from a dictionary?"
    A dictionary can hold anything under each key. A DataFrame is a table, so every column
    has the same number of rows, and each column has one
    [dtype](1-storing-data.md#one-type-for-the-whole-array).

### Add a column

Calculate a new column from an old one by giving it a new name:

```python
df["y"] = df["x"] ** 2
df.head(3)
```

| | x | y |
|---:|---:|---:|
| 0 | 0.000000 | 0.000000 |
| 1 | 0.204082 | 0.041649 |
| 2 | 0.408163 | 0.166597 |

NumPy functions work on columns too. `np.power(df["x"], 2)` gives the same result.

This is the perfect answer. A detector would add noise, so do the same. A **random number
generator** makes the noise, and `normal(0, 1, 50)` asks for 50 values around 0 with a
typical size of 1:

```python
rng = np.random.default_rng(3)
df["measured"] = df["y"] + rng.normal(0, 1, len(df))
df.head(3)
```

| | x | y | measured |
|---:|---:|---:|---:|
| 0 | 0.000000 | 0.000000 | 2.040919 |
| 1 | 0.204082 | 0.041649 | -2.514016 |
| 2 | 0.408163 | 0.166597 | 0.584696 |

The 3 is a **seed**. With the same seed, you get the same "random" numbers as this page.

!!! tip "Add columns, do not overwrite them"
    We put the noisy values in a new column, and `y` is still there to compare with. If you
    overwrite a column and make a mistake, you have to start again.

    Avoid adding *rows* to a table one at a time. It is slow and easy to get wrong. Collect
    all your values first, then make the table once.

## Find the problem

If these were counts on a detector, the uncertainty would be the square root of each one. Try
it:

```python
np.sqrt(df["measured"]).head(3)
```

```text
0    1.428607
1         NaN
2    0.764654
Name: measured, dtype: float64
```

`NaN` means "not a number". Some of the measured values are negative, and they have no square
root. How many are there?

### Ask a question of every row

A comparison gives True or False for each row:

```python
is_negative = df["measured"] < 0
is_negative.head(3)
```

```text
0    False
1     True
2    False
Name: measured, dtype: bool
```

This is called a **mask**. True counts as 1, so its sum is the number of negative values:

```python
print(is_negative.sum())
```

```text
3
```

Put the mask in square brackets to keep only the rows where it is True:

```python
df[is_negative]
```

| | x | y | measured |
|---:|---:|---:|---:|
| 1 | 0.204082 | 0.041649 | -2.514016 |
| 3 | 0.612245 | 0.374844 | -0.192926 |
| 6 | 1.224490 | 1.499375 | -0.520611 |

The symbol `~` means "not", so this keeps all the others:

```python
good = df[~is_negative]
print(len(good))
```

```text
47
```

## Decide what to do

There are three common choices, and **each one changes your results**. Whichever you choose,
write it down in your notebook.

### Choice 1: remove the rows

That is `good`, above. It is simple, but it leaves gaps.

### Choice 2: replace the values

Make a copy first, so the original stays safe. Then
[`loc`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.loc.html) picks the rows
and the column to change:

```python
clean = df.copy()
clean.loc[is_negative, "measured"] = 0
clean.head(3)
```

| | x | y | measured |
|---:|---:|---:|---:|
| 0 | 0.000000 | 0.000000 | 2.040919 |
| 1 | 0.204082 | 0.041649 | 0.000000 |
| 2 | 0.408163 | 0.166597 | 0.584696 |

This says "no counts" where the detector said "less than none".

### Choice 3: mark them as missing

`np.nan` is NumPy's way to write "no value here":

```python
marked = df.copy()
marked.loc[is_negative, "measured"] = np.nan
marked.head(3)
```

| | x | y | measured |
|---:|---:|---:|---:|
| 0 | 0.000000 | 0.000000 | 2.040919 |
| 1 | 0.204082 | 0.041649 | NaN |
| 2 | 0.408163 | 0.166597 | 0.584696 |

pandas has tools for missing values. Count them in each column:

```python
marked.isna().sum()
```

```text
x           0
y           0
measured    3
dtype: int64
```

Later, you can drop those rows with
[`dropna`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.dropna.html), or fill
them with [`fillna`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.fillna.html):

```python
print(len(marked.dropna()))
marked.fillna(0).head(3)
```

```text
47
```

| | x | y | measured |
|---:|---:|---:|---:|
| 0 | 0.000000 | 0.000000 | 2.040919 |
| 1 | 0.204082 | 0.041649 | 0.000000 |
| 2 | 0.408163 | 0.166597 | 0.584696 |

This keeps your options open, and it is honest about what you do not know.

## Check the whole table at once

[`describe`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.describe.html)
summarizes every column. Compare the original with the cleaned version:

```python
df.describe()
```

| | x | y | measured |
|---:|---:|---:|---:|
| count | 50.000000 | 50.000000 | 50.000000 |
| mean | 5.000000 | 33.673469 | 33.698332 |
| std | 2.974975 | 30.763382 | 30.875172 |
| min | 0.000000 | 0.000000 | -2.514016 |
| 25% | 2.500000 | 6.257809 | 6.452164 |
| 50% | 5.000000 | 25.010412 | 25.189255 |
| 75% | 7.500000 | 56.257809 | 56.452040 |
| max | 10.000000 | 100.000000 | 101.111633 |

```python
clean.describe()
```

| | x | y | measured |
|---:|---:|---:|---:|
| count | 50.000000 | 50.000000 | 50.000000 |
| mean | 5.000000 | 33.673469 | 33.762883 |
| std | 2.974975 | 30.763382 | 30.800932 |
| min | 0.000000 | 0.000000 | 0.000000 |
| 25% | 2.500000 | 6.257809 | 6.452164 |
| 50% | 5.000000 | 25.010412 | 25.189255 |
| 75% | 7.500000 | 56.257809 | 56.452040 |
| max | 10.000000 | 100.000000 | 101.111633 |

Look at `min` first. It was negative, and now it is 0. The `mean` hardly moved, so this
choice did not change the overall picture. Make this a habit whenever you load new data.

## Add uncertainties

Now the square root works for every row:

```python
clean["error"] = np.sqrt(clean["measured"])
clean.tail(3)
```

| | x | y | measured | error |
|---:|---:|---:|---:|---:|
| 47 | 9.591837 | 92.003332 | 92.750740 | 9.630719 |
| 48 | 9.795918 | 95.960017 | 96.153832 | 9.805806 |
| 49 | 10.000000 | 100.000000 | 101.111633 | 10.055428 |

## See it

A quick line plot:

```python
clean.plot(x="x", y="measured")
```

![Line plot of the measured values rising to about 100](../images/output/python-8-cleaning-data-1.png)

A line suggests that you know what happens between the points. For measurements, show the
points themselves:

```python
clean.plot(x="x", y="measured", kind="scatter")
```

![The measured values as separate points](../images/output/python-8-cleaning-data-2.png)

And include what you do not know:

```python
clean.plot(x="x", y="measured", kind="scatter", yerr="error")
```

![The measured points with error bars that grow with the value](../images/output/python-8-cleaning-data-3.png)

## Keep part of the data

Often you want only a range, such as one peak. You could use two masks. `&` means "and", and
each comparison needs its own round brackets:

```python
middle = clean[(clean["x"] > 4) & (clean["x"] < 6)]
print(len(middle))
```

```text
10
```

[`query`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.query.html) does the
same and is easier to read:

```python
middle = clean.query("4 < x < 6")
print(len(middle))
```

```text
10
```

If a column's name has spaces or symbols, put backticks around it: `` "`E(eV)` > 100" ``.

## Try it yourself

1. Make a table of only the points where `measured` is greater than 50.
2. How many are there?
3. Plot them with error bars.

??? success "Solution"
    ```python
    high = clean.query("measured > 50")
    print(len(high))
    high.plot(x="x", y="measured", kind="scatter", yerr="error")
    ```

    ```text
    15
    ```

    ![Points above 50 only, with error bars](../images/output/python-8-cleaning-data-4.png)

??? info "Other ways to get data into a table"
    pandas can read [many kinds of file](https://pandas.pydata.org/docs/user_guide/io.html),
    including Excel. It can also read whatever you last copied, which is handy for a table on
    a web page. Copy the table, then run:

    <!-- no-check -->
    ```python
    pd.read_clipboard()
    ```

??? info "Learn more"
    - [Selecting data in pandas](https://pandas.pydata.org/docs/user_guide/indexing.html)
    - [Missing data in pandas](https://pandas.pydata.org/docs/user_guide/missing_data.html)
    - [pandas at W3Schools](https://www.w3schools.com/python/pandas/default.asp)

---

**What's next:** [Finding Peaks](9-finding-peaks.md)
