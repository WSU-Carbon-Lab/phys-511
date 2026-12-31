# Finding Peaks

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will be able to find the peaks in noisy data and measure their
    areas. You need to know how to [make a plot](4-plotting.md).

The position of a peak tells you a spacing, and its area tells you how much of something
there is. You will start with clean data, and then add noise.

Create a new notebook called `finding-peaks.ipynb`:

```python
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
```

## Make a signal

This one is a sine wave that fades as x increases:

```python
signal = pd.DataFrame({"x": np.linspace(0, 6 * np.pi, 1000)})
signal["y"] = 10 * np.sin(signal["x"]) * (20 - signal["x"])
signal.plot(x="x", y="y")
```

![A sine wave that shrinks from left to right, with three peaks and three dips](../images/output/python-9-finding-peaks-1.png)

You can see three peaks and three dips. The goal is for Python to find them.

## The highest and lowest points

These are the easy ones:

```python
print(signal["y"].max())
print(signal["y"].min())
```

```text
184.55770742531888
-153.19937851173427
```

That gives one peak and one dip. We want all of them.

## Every peak

A peak is a point that is higher than its neighbors. [SciPy](https://docs.scipy.org/doc/scipy/tutorial/)
has a function that looks for them,
[`argrelmax`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.argrelmax.html):

```python
from scipy.signal import argrelmax

peaks = argrelmax(signal["y"].values)[0]
print(peaks)
```

```text
[ 80 412 741]
```

These are not x values. They are **row numbers**. The name is short for "*arg*uments of the
*rel*ative *max*ima", where the argument is the position in the array. The `[0]` is there
because the function can also search images, and returns one set of positions per dimension.

Use the row numbers to look up the peaks:

```python
signal.loc[peaks]
```

| | x | y |
|---:|---:|---:|
| 80 | 1.509474 | 184.557707 |
| 412 | 7.773791 | 121.869195 |
| 741 | 13.981502 | 59.457263 |

**Check it with a plot.** `"o"` draws dots with no line between them:

```python
signal.plot(x="x", y="y")
plt.plot(signal.loc[peaks, "x"], signal.loc[peaks, "y"], "o", color="red")
```

![The wave with a red dot on each of its three peaks](../images/output/python-9-finding-peaks-2.png)

!!! example "Try it yourself"
    [`argrelmin`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.argrelmin.html)
    works the same way. Mark the dips in green.

??? success "Solution"
    ```python
    from scipy.signal import argrelmin

    dips = argrelmin(signal["y"].values)[0]
    signal.plot(x="x", y="y")
    plt.plot(signal.loc[dips, "x"], signal.loc[dips, "y"], "o", color="green")
    ```

    ![The wave with a green dot on each of its three dips](../images/output/python-9-finding-peaks-3.png)

## Now with noise

Real data is not this smooth. Add some noise and look again:

```python
rng = np.random.default_rng(511)
signal["noisy"] = signal["y"] + rng.normal(0, 5, len(signal))
signal.plot(x="x", y="noisy")
```

![The wave with noise added, so the line is fuzzy](../images/output/python-9-finding-peaks-4.png)

You can still see three peaks. Can Python?

```python
peaks = argrelmax(signal["noisy"].values)[0]
print(len(peaks))
```

```text
317
```

Every small wiggle is higher than its neighbors, so every wiggle counts as a peak:

```python
signal.plot(x="x", y="noisy")
plt.plot(signal.loc[peaks, "x"], signal.loc[peaks, "noisy"], ".", color="red")
```

![The noisy wave covered in red dots, because every wiggle counts as a peak](../images/output/python-9-finding-peaks-5.png)

The function did what we asked. We asked the wrong question.

## Smooth it first

**Smoothing** replaces each point with an average of the points around it, so small wiggles
cancel. [`gaussian_filter1d`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.gaussian_filter1d.html)
gives nearby points more weight. `sigma` says how many points wide the average is:

```python
from scipy.ndimage import gaussian_filter1d

signal["smooth"] = gaussian_filter1d(signal["noisy"], sigma=20)
signal.plot(x="x", y=["noisy", "smooth"])
```

![The noisy wave with the smooth version drawn over it](../images/output/python-9-finding-peaks-6.png)

Search the smooth version:

```python
peaks = argrelmax(signal["smooth"].values)[0]
signal.loc[peaks]
```

| | x | y | noisy | smooth |
|---:|---:|---:|---:|---:|
| 81 | 1.528342 | 184.550140 | 178.054345 | 172.024653 |
| 413 | 7.792659 | 121.843955 | 118.424322 | 113.181219 |
| 741 | 13.981502 | 59.457263 | 55.749010 | 55.364066 |

```python
signal.plot(x="x", y=["noisy", "smooth"])
plt.plot(signal.loc[peaks, "x"], signal.loc[peaks, "smooth"], "o", color="red")
```

![The smooth version with one red dot on each of the three peaks](../images/output/python-9-finding-peaks-7.png)

Three peaks, close to where they were before we added noise.

!!! warning "Smoothing changes your data"
    Too little leaves false peaks. Too much flattens real ones and can merge two into one. Use
    the smooth version to **find** peaks, and the original data to **measure** them.

!!! example "Try it yourself"
    Change `sigma` to 2, then to 100. What happens to the number of peaks, and to their height?

??? success "Solution"
    ```python
    for sigma in [2, 20, 100]:
        smooth = gaussian_filter1d(signal["noisy"], sigma=sigma)
        print(sigma, len(argrelmax(smooth)[0]), round(smooth.max(), 1))
    ```

    ```text
    2 37 185.0
    20 3 172.0
    100 2 101.1
    ```

    Each row shows sigma, the number of peaks, and the height of the tallest. With 2, many
    false peaks remain. With 100, the tallest peak has lost nearly half of its height, and one
    of the three peaks has disappeared.

??? info "A more powerful peak finder"
    [`find_peaks`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.find_peaks.html)
    lets you say what counts as a peak, such as a minimum height, or how far it must stand
    out from its surroundings:

    ```python
    from scipy.signal import find_peaks

    peaks, details = find_peaks(signal["smooth"], prominence=50)
    print(peaks)
    ```

    ```text
    [ 81 413 741]
    ```

## Measure the area

The area under a peak is an integral.
[`np.trapezoid`](https://numpy.org/doc/stable/reference/generated/numpy.trapezoid.html) adds up
thin slices under the curve. First, keep only the first peak, which runs from 0 to π:

```python
first = signal.query("0 < x < 3.1416")
area = np.trapezoid(first["noisy"], first["x"])
print(area)
```

```text
369.63082863492093
```

**Reality check:** the exact answer, from calculus, is $10(40 - \pi) \approx 369$. We are
close, even with the noise.

Shade it, to be sure that you measured what you meant to. `alpha` makes the color see-through,
and `:.0f` rounds the number to no decimals:

```python
signal.plot(x="x", y="noisy")
plt.fill_between(first["x"], first["noisy"], color="red", alpha=0.3)
plt.text(4, 150, f"Area = {area:.0f}")
```

![The first peak shaded in red and labeled Area = 370](../images/output/python-9-finding-peaks-8.png)

### Every peak at once

There are six regions, each π wide. A
[`for` loop](https://docs.python.org/3/tutorial/controlflow.html#for-statements) repeats its
indented lines, and `range(6)` counts from 0 to 5:

```python
for i in range(6):
    print(i)
```

```text
0
1
2
3
4
5
```

Use that number to work out where each region starts and ends:

```python
for i in range(6):
    start = i * np.pi
    end = (i + 1) * np.pi
    region = signal[(signal["x"] >= start) & (signal["x"] < end)]
    area = np.trapezoid(region["noisy"], region["x"])
    print(i, round(area))
```

```text
0 370
1 -303
2 242
3 -180
4 117
5 -59
```

The areas alternate between positive and negative, and shrink as the signal fades. Now shade
each one in the same loop:

```python hl_lines="1 7 8"
signal.plot(x="x", y="noisy", color="gray", legend=False)
for i in range(6):
    start = i * np.pi
    end = (i + 1) * np.pi
    region = signal[(signal["x"] >= start) & (signal["x"] < end)]
    area = np.trapezoid(region["noisy"], region["x"])
    plt.fill_between(region["x"], region["noisy"], alpha=0.4, label=f"{area:.0f}")
plt.legend(title="Area", ncol=2)
```

![All six regions shaded in different colors, with their areas in the legend](../images/output/python-9-finding-peaks-9.png)

!!! note "Give credit"
    SciPy and NumPy are made by volunteers and scientists. When you use them in a report, cite
    them: [SciPy](https://scipy.org/citing-scipy/), [NumPy](https://numpy.org/citing-numpy/).

---

**What's next:** [Fitting Data](10-fitting-data.md)
