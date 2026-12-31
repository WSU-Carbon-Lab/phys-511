# Quick Reference

<p class="need optional" markdown>**Optional** Look things up here. There is nothing to memorize.</p>

Everything from the Python pages in one place. Each name links to its official
documentation.

!!! tip "Help without leaving your notebook"
    Hover over a function in VS Code, or put a question mark after its name in a cell and run
    it: `np.linspace?`

## Data types

| Type | Example | What it is | First used |
|---|---|---|---|
| [`int`](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex) | `5` | A whole number | [Storing data](1-storing-data.md#kinds-of-data) |
| [`float`](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex) | `1.54` | A number with a decimal point | [Storing data](1-storing-data.md#kinds-of-data) |
| [`str`](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str) | `"gold"` | Text | [Storing data](1-storing-data.md#kinds-of-data) |
| [f-string](https://docs.python.org/3/tutorial/inputoutput.html#formatted-string-literals) | `f"{element}.nff"` | Text with values filled in | [Importing](5-importing-data.md#any-element) |
| [`bool`](https://docs.python.org/3/library/stdtypes.html#boolean-type-bool) | `True` | True or false | [Storing data](1-storing-data.md#kinds-of-data) |
| [`complex`](https://docs.python.org/3/library/functions.html#complex) | `3 + 4j` | A complex number | [Storing data](1-storing-data.md#values-with-labels-dictionaries) |
| [`list`](https://docs.python.org/3/tutorial/introduction.html#lists) | `[1, 2, 3]` | Several things in order | [Storing data](1-storing-data.md#several-values-in-one-place-lists) |
| [`dict`](https://docs.python.org/3/tutorial/datastructures.html#dictionaries) | `{"sr": 1, "o": 3}` | Names matched to values | [Storing data](1-storing-data.md#values-with-labels-dictionaries) |
| [NumPy array](https://numpy.org/doc/stable/user/absolute_beginners.html) | `np.linspace(0, 1, 5)` | Many numbers that you can do math on | [Storing data](1-storing-data.md#numbers-to-calculate-with-numpy-arrays) |
| [DataFrame](https://pandas.pydata.org/docs/user_guide/dsintro.html#dataframe) | `pd.read_csv(path)` | A table with named columns | [Importing](5-importing-data.md) |

??? info "List or array?"
    Math works on arrays, not on lists. `[1, 2] * 2` gives `[1, 2, 1, 2]`, but
    `np.array([1, 2]) * 2` gives `[2 4]`. Turn a list into an array with
    [`np.array`](https://numpy.org/doc/stable/reference/generated/numpy.array.html).

## Python itself

| Write | To |
|---|---|
| [`print(x)`](https://docs.python.org/3/library/functions.html#print) | Show a value |
| [`len(x)`](https://docs.python.org/3/library/functions.html#len) | Count the items |
| [`type(x)`](https://docs.python.org/3/library/functions.html#type) | See what type it is |
| `x**2` | Raise to a power |
| `x[0]`, `x[-1]`, `x[0:3]` | Get the first item, the last item, or the first three |
| [`def name(x):`](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) | Define a function |
| [`if condition:`](https://docs.python.org/3/tutorial/controlflow.html#if-statements) | Do something only when it is true |
| [`for item in items:`](https://docs.python.org/3/tutorial/controlflow.html#for-statements) | Repeat for each item |
| `# note` | Write a note that Python ignores |

## NumPy

`import numpy as np`

| Function | What it does |
|---|---|
| [`np.array(list)`](https://numpy.org/doc/stable/reference/generated/numpy.array.html) | Turn a list into an array |
| [`x.dtype`](https://numpy.org/doc/stable/user/basics.types.html) | The type of data in an array |
| [`np.linspace(start, stop, n)`](https://numpy.org/doc/stable/reference/generated/numpy.linspace.html) | `n` evenly spaced numbers |
| [`np.logspace(a, b, n)`](https://numpy.org/doc/stable/reference/generated/numpy.logspace.html) | `n` numbers from 10ᵃ to 10ᵇ |
| [`np.sin`, `np.cos`, ...](https://numpy.org/doc/stable/reference/routines.math.html) | Math functions. Angles are in radians. |
| [`np.deg2rad(x)`](https://numpy.org/doc/stable/reference/generated/numpy.deg2rad.html) | Degrees to radians |
| [`np.pi`](https://numpy.org/doc/stable/reference/constants.html) | π |
| [`np.ones_like(x)`](https://numpy.org/doc/stable/reference/generated/numpy.ones_like.html) | Ones, as many as there are in `x` |
| [`np.column_stack((x, y))`](https://numpy.org/doc/stable/reference/generated/numpy.column_stack.html) | Put arrays side by side |
| [`np.interp(new_x, x, y)`](https://numpy.org/doc/stable/reference/generated/numpy.interp.html) | Estimate values between known points |
| [`np.sqrt(x)`](https://numpy.org/doc/stable/reference/generated/numpy.sqrt.html) | Square root |
| [`np.trapezoid(y, x)`](https://numpy.org/doc/stable/reference/generated/numpy.trapezoid.html) | Area under a curve |
| [`np.random.default_rng(seed)`](https://numpy.org/doc/stable/reference/random/generator.html) | Make random numbers, for example to imitate noise |

## Matplotlib

`import matplotlib.pyplot as plt`

| With `plt` | With `ax` | What it does |
|---|---|---|
| | [`ax.twinx()`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.twinx.html) | Add a second y axis |
| | [`fig, ax = plt.subplots()`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplots.html) | Make a figure and axes |
| [`plt.plot(x, y)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.plot.html) | [`ax.plot(x, y)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.plot.html) | Draw a line |
| [`plt.xlabel("...")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.xlabel.html) | [`ax.set_xlabel("...")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.set_xlabel.html) | Label the x axis |
| [`plt.xscale("log")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.xscale.html) | [`ax.set_xscale("log")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.set_xscale.html) | Use a logarithmic axis |
| [`plt.xlim(0, 180)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.xlim.html) | [`ax.set_xlim(0, 180)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.set_xlim.html) | Set the range shown |
| [`plt.legend()`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.legend.html) | [`ax.legend()`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.legend.html) | Show the labels |
| [`plt.axvline(x)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.axvline.html) | [`ax.axvline(x)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.axvline.html) | Draw a vertical line |
| [`plt.text(x, y, "...")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.text.html) | [`ax.text(x, y, "...")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.text.html) | Write on the plot |
| [`plt.fill_between(x, y)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.fill_between.html) | [`ax.fill_between(x, y)`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.fill_between.html) | Shade the area under a curve |
| [`plt.savefig("name.png")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.savefig.html) | [`fig.savefig("name.png")`](https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.savefig.html) | Save to a file |

## pandas

`import pandas as pd`

| Write | To |
|---|---|
| [`Path.home() / "phys-511" / "data"`](5-importing-data.md#3-tell-python-where-it-is) | Get the full path of your `data` folder. Needs `from pathlib import Path` |
| [`pd.read_csv(path)`](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html) | Load a table from a file or web address |
| [`table.head()`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.head.html), [`table.tail()`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.tail.html) | See the first or last rows |
| [`table["f1"]`](https://pandas.pydata.org/docs/user_guide/indexing.html#basics) | Pick out one column |
| [`table.describe()`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.describe.html) | Summarize each column |
| [`pd.DataFrame({"x": x})`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html) | Build a table from a dictionary |
| [`table.query("4 < x < 6")`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.query.html) | Keep some of the rows |
| [`table.loc[rows, "y"]`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.loc.html) | Pick rows and a column, to read or to change |
| [`table.copy()`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.copy.html) | Copy it before you change it |
| [`table.isna()`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.isna.html), [`table.dropna()`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.dropna.html), [`table.fillna(0)`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.fillna.html) | Find, remove or fill missing values |
| [`table.plot(x="x", y="y")`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.plot.html) | Plot it quickly |
| [`table.to_csv(path, index=False)`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html) | Save to a file |

## SciPy and ezfit

| Function | What it does |
|---|---|
| [`argrelmax(y)`, `argrelmin(y)`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.argrelmax.html) | Find peaks or dips in smooth data |
| [`find_peaks(y)`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.find_peaks.html) | Find peaks, with rules for what counts |
| [`gaussian_filter1d(y, sigma)`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.gaussian_filter1d.html) | Smooth noisy data |
| [`curve_fit(f, x, y)`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.curve_fit.html) | Fit an equation to data |
| [`table.fit(f, "x", "y", "error")`](10-fitting-data.md#fit-it) | The same, from a DataFrame, with a plot (ezfit) |

## Common errors

| Error | What it usually means |
|---|---|
| `NameError: name 'x' is not defined` | The cell that makes `x` has not been run, or the name is misspelled. Try **Run All**. |
| `ModuleNotFoundError: No module named 'numpy'` | The wrong kernel. Choose the `.venv` one. |
| `FileNotFoundError` | The path is wrong, or the file is somewhere else. [Check it](5-importing-data.md#3-tell-python-where-it-is). |
| `IndentationError` | The spaces at the start of a line do not match the lines around it |
| `SyntaxError` | A missing bracket, quotation mark or colon, often on the line *above* |
| `ValueError: x and y must have same first dimension` | You are plotting two arrays of different lengths. Check both with `len`. |
| `KeyError: 'f1'` | The table has no column with that name. Look at `table.columns`. |

The [Python tutorial on errors](https://docs.python.org/3/tutorial/errors.html) explains
how to read the longer messages.

## Places to learn more

- [The official Python tutorial](https://docs.python.org/3/tutorial/)
- W3Schools, with short exercises: [Python](https://www.w3schools.com/python/),
  [NumPy](https://www.w3schools.com/python/numpy/default.asp),
  [Matplotlib](https://www.w3schools.com/python/matplotlib_intro.asp) and
  [pandas](https://www.w3schools.com/python/pandas/default.asp)
- [Scientific Python Lectures](https://lectures.scientific-python.org/), a free course
- [NumPy](https://numpy.org/doc/stable/user/absolute_beginners.html),
  [Matplotlib](https://matplotlib.org/stable/tutorials/index.html) and
  [pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/) for beginners
- [How to cite SciPy](https://scipy.org/citing-scipy/) and
  [NumPy](https://numpy.org/citing-numpy/) when you use them in a paper
