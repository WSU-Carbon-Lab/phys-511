# Fitting Data

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have fitted a line and a peak to data, and you will be able to
    say how certain the results are. You need to know how to write a [function](3-functions.md).

**Fitting** means finding the numbers that make an equation match your data. If the equation
is a line, those numbers are the slope and the intercept. If it is a peak, they are its
position, height and width.

Create a new notebook called `fitting-data.ipynb`:

```python
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
import ezfit
```

[ezfit](https://pypi.org/project/ezfit/) is a package written for this course. It adds a
`fit` command to every DataFrame. You installed it with the others when you
[created your project](../onboarding/2-create-project.md#add-packages).

## Make data with a known answer

The best way to learn a tool is to use it where you already know the answer. This is a line
with a slope of 2 and an intercept of 1, plus noise:

```python
rng = np.random.default_rng(511)
x = np.linspace(0, 10, 50)
data = pd.DataFrame({"x": x, "y": 2 * x + 1 + rng.normal(0, 0.75, 50)})
data["error"] = 0.75
data.head(3)
```

| | x | y | error |
|---:|---:|---:|---:|
| 0 | 0.000000 | 0.584499 | 0.75 |
| 1 | 0.204082 | 0.916457 | 0.75 |
| 2 | 0.408163 | 1.938039 | 0.75 |

The `error` column says how uncertain each y value is.

## Write the model

The equation you fit is an ordinary [function](3-functions.md):

```python
def line(x, slope, intercept):
    return slope * x + intercept
```

!!! warning "x must come first"
    The fit treats the first input as the data, and all the others as numbers to find. If you
    write `line(slope, x, intercept)`, it will try to find the wrong thing.

## Fit it

Give it the function, then the names of the x, y and error columns:

```python
model, ax, ax_residuals = data.fit(line, "x", "y", "error")
```

![Data points with error bars and a fitted line, above a panel of residuals scattered around zero](../images/output/python-10-fitting-data-1.png)

The top panel shows the data and the fitted line. The bottom panel shows the **residuals**,
which are the differences between them. In a good fit they are scattered evenly around zero.
If you see a curve in them, your model is missing something.

## Read the result

```python
print(model)
```

```text
line()

  Parameters:
    Parameter    Value          Error
    ----------------------------------------
    slope             2.02884   ±0.0360147
    intercept        0.988604   ±0.208989

  Statistics:
    𝜒²=63.3479, r𝜒²=1.31975, R²=0.980429, RMSE=0.844194, BIC=-9.11322, AIC=-12.9373

  Covariance Matrix:
                      slope   intercept
    -----------------------------------
    slope        0.00129706 -0.00648529
    intercept   -0.00648529   0.0436765

  Correlation Matrix:
                      slope   intercept
    -----------------------------------
    slope                 1    -0.86164
    intercept      -0.86164           1
```

- **Value and Error** are what you came for. We know the true slope is 2 and the intercept
  is 1. Are they within about one or two errors?
- **r𝜒²**, reduced chi-squared, compares the residuals with your error bars. Close to 1 is
  good. Much larger than 1 means that the model does not fit, or that your errors are too
  small. Much smaller than 1 usually means that your errors are too large.
- The **correlation matrix** shows whether two parameters trade off against each other. Here
  it is negative: a steeper line needs a lower intercept to pass through the same points.

[Chi-Squared and Fitting a Line](../saxs/fitting/1-chi-squared.md) explains where these
numbers come from.

### Use one of the numbers

Ask for a parameter by name:

```python
slope = model["slope"].value
slope_error = model["slope"].err
print(f"slope = {slope:.2f} ± {slope_error:.2f}")
```

```text
slope = 2.03 ± 0.04
```

## Fit part of the data

Combine this with [`query`](8-cleaning-data.md#keep-part-of-the-data) to use only a range:

```python
model, ax, ax_residuals = data.query("x < 5").fit(line, "x", "y", "error")
```

![The same fit using only the data below x = 5](../images/output/python-10-fitting-data-2.png)

```python
print(model["slope"])
```

```text
(value = 2.1 ± 0.1, bounds = (-inf, inf))
```

With half of the data, the error on the slope is larger.

## A harder one: a peak

Here is something like a diffraction peak: a bump on top of a sloping background. Its center
is at 0.35.

```python
q = np.linspace(0.25, 0.45, 120)
true_peak = 1000 * np.exp(-0.5 * ((q - 0.35) / 0.01) ** 2)
background = 500 - 800 * q
counts = rng.poisson(true_peak + background)

scan = pd.DataFrame({"q": q, "counts": counts, "error": np.sqrt(counts)})
scan.plot(x="q", y="counts", kind="scatter", yerr="error")
```

![A peak of about 1200 counts at q = 0.35 on a gently sloping background](../images/output/python-10-fitting-data-3.png)

[`rng.poisson`](https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.poisson.html)
gives the kind of noise you get from counting, where the uncertainty is the square root of the
count.

### Build the model from parts

ezfit has common shapes ready to use. A **pseudo-Voigt** is a peak shape used often in
diffraction. Add a straight line for the background:

```python
from ezfit.functions import linear, pseudo_voigt


def peak(x, height, center, fwhm, eta, m, b):
    return pseudo_voigt(x, height, center, fwhm, eta) + linear(x, m, b)
```

| Parameter | What it is |
|---|---|
| `height` | How tall the peak is |
| `center` | Where it is |
| `fwhm` | Its full width at half its maximum height |
| `eta` | Its shape, from 0 (Gaussian) to 1 (Lorentzian) |
| `m`, `b` | Slope and intercept of the background |

### Give it a starting point

A fit improves a guess, one small step at a time. For a line, any guess works. For a peak, a
guess in the wrong place may never find it. **Read your guesses off the plot**, and set limits
where something would be impossible:

```python
model, ax, ax_residuals = scan.fit(
    peak,
    "q",
    "counts",
    "error",
    height={"value": 900, "min": 0},
    center={"value": 0.34, "min": 0.3, "max": 0.4},
    fwhm={"value": 0.02, "min": 0.001},
    eta={"value": 0.5, "min": 0, "max": 1},
    m={"value": 0},
    b={"value": 200},
)
```

![The peak with the fitted curve passing through the points, above evenly scattered residuals](../images/output/python-10-fitting-data-4.png)

```python
print(model["center"])
```

```text
(value = 0.3502 ± 0.00011, bounds = (0.3, 0.4))
```

The true center was 0.35. What spacing does that peak correspond to? Use $d = 2\pi/q$:

```python
print(2 * np.pi / model["center"].value)
```

```text
17.943875967079986
```

About 18 Å.

## If a fit does not work

1. **Plot your starting guess** before you fit. If it is nowhere near the data, fix that first.
2. **Check that x is the first input** of your function.
3. **Fit a smaller range** that contains only one feature.
4. **Use fewer parameters.** Add more only when the residuals show that you need them.

## Try it yourself

Make data for a parabola, $y = 3x^2 + 5$, with noise of your choice. Fit it, and check that you
get 3 and 5 back. Then fit a **line** to the same data. How can you tell that it is the wrong
model?

??? success "Solution"
    ```python
    def parabola(x, a, c):
        return a * x**2 + c


    curve = pd.DataFrame({"x": x, "y": 3 * x**2 + 5 + rng.normal(0, 4, 50)})
    curve["error"] = 4.0
    model, ax, ax_residuals = curve.fit(parabola, "x", "y", "error")
    ```

    ![A parabola fitted to curved data, with residuals scattered around zero](../images/output/python-10-fitting-data-5.png)

    ```python
    model, ax, ax_residuals = curve.fit(line, "x", "y", "error")
    ```

    ![A straight line fitted to the same curved data, with residuals that make a U shape](../images/output/python-10-fitting-data-6.png)

    ```python
    print(model.rχ2)
    ```

    ```text
    37.08247758459684
    ```

    (The χ is hard to type, so copy that line. The number is also in `print(model)`.) The
    residuals of the line make a clear U shape, and the reduced chi-squared is far above 1.

??? info "What ezfit does for you"
    It uses SciPy's
    [`curve_fit`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.curve_fit.html),
    then makes the plot and the summary. You can call `curve_fit` yourself. It returns the best
    values first, and then the covariance matrix:

    ```python
    from scipy.optimize import curve_fit

    best, covariance = curve_fit(
        line, data["x"], data["y"], sigma=data["error"], absolute_sigma=True
    )
    errors = np.sqrt(np.diag(covariance))
    print(best)
    print(errors)
    ```

    ```text
    [2.02884295 0.98860365]
    [0.0360147  0.20898916]
    ```

    The errors are the square roots of the numbers on the diagonal of that matrix.
    [SAXS Analysis](../saxs/fitting/index.md) uses this way of fitting throughout.

## Save your work

```bash
git add .
```

```bash
git commit -m "feat: add notebooks for cleaning, peaks and fitting"
```

```bash
git push
```

---

**What's next:** Pick the chapter your class is working on: [GIWAXS Analysis](../giwaxs/index.md)
or [SAXS Analysis](../saxs/sphere/index.md).
