# Plotting

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have made a clear, labeled figure with several lines on it, and
    saved it as a file. You need `p_pol` and `s_pol` from [Functions](3-functions.md).

You will start with the simplest possible plot and improve it one line at a time. Keep
working in `python-basics.ipynb`.

## The simplest plot

[Matplotlib](https://matplotlib.org/stable/users/explain/quick_start.html) draws the plots.
Import its plotting part, which everyone calls `plt`:

```python
import matplotlib.pyplot as plt
```

You need x values and y values. Use the function from the last page:

```python
theta = np.linspace(0, 180, 200)
p_data = p_pol(theta)
```

In a new cell, plot them:

```python
plt.plot(theta, p_data)
```

![Line plot of p-polarized intensity, falling from 1 at 0 degrees to 0 at 90 and rising back to 1 at 180, with no axis labels](../images/output/python-4-plotting-1.png)

That is a complete plot. **Check it against what you know:** it should be 1 at 0°, zero at
90°, and 1 again at 180°.

??? info "What is the line of text above the plot?"
    Something like `[<matplotlib.lines.Line2D ...>]` is Python telling you what it made. Add
    `plt.show()` as the last line of the cell to hide it.

## Label the axes

A plot without labels means nothing to anyone else. Edit the same cell and add two lines:

```python hl_lines="2 3"
plt.plot(theta, p_data)
plt.xlabel("Scattering angle (degrees)")
plt.ylabel("Relative intensity")
```

![The same curve with labels for scattering angle and relative intensity](../images/output/python-4-plotting-2.png)

Always include the units.

## Add a second line

To compare s and p polarization, call [`plt.plot`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.plot.html)
again in the same cell:

```python hl_lines="1 4"
s_data = s_pol(theta)

plt.plot(theta, p_data)
plt.plot(theta, s_data)
plt.xlabel("Scattering angle (degrees)")
plt.ylabel("Relative intensity")
```

![A second, flat line at 1 added above the first curve](../images/output/python-4-plotting-3.png)

Matplotlib picks a new color for you. But which line is which?

## Say which is which

Give each line a `label`, then ask for a
[legend](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.legend.html):

```python hl_lines="1 2 5"
plt.plot(theta, p_data, label="p-polarized")
plt.plot(theta, s_data, label="s-polarized")
plt.xlabel("Scattering angle (degrees)")
plt.ylabel("Relative intensity")
plt.legend()
```

![Both lines with a legend naming p-polarized and s-polarized](../images/output/python-4-plotting-4.png)

Without `plt.legend()`, the labels stay hidden.

## Choose colors and line styles

```python hl_lines="1 2"
plt.plot(theta, p_data, label="p-polarized", color="crimson")
plt.plot(theta, s_data, label="s-polarized", color="black", linestyle="--")
plt.xlabel("Scattering angle (degrees)")
plt.ylabel("Relative intensity")
plt.legend()
```

![The p-polarized line in red and the s-polarized line dashed in black](../images/output/python-4-plotting-5.png)

Different line styles help readers who cannot tell the colors apart, and they survive
black-and-white printing. See all the
[named colors](https://matplotlib.org/stable/gallery/color/named_colors.html) and
[line styles](https://matplotlib.org/stable/gallery/lines_bars_and_markers/linestyles.html).

## Point something out

Two lines make the zero at 90° easy to see. The first draws a vertical line. The second
writes text at a position you choose, here x = 95 and y = 0.9:

```python hl_lines="3 4"
plt.plot(theta, p_data, label="p-polarized", color="crimson")
plt.plot(theta, s_data, label="s-polarized", color="black", linestyle="--")
plt.axvline(90, color="gray", linestyle=":")
plt.text(95, 0.9, "no p scattering at 90°")
plt.xlabel("Scattering angle (degrees)")
plt.ylabel("Relative intensity")
plt.legend()
```

![A dotted vertical line at 90 degrees with the note: no p scattering at 90 degrees](../images/output/python-4-plotting-6.png)

To draw an arrow as well, see
[`plt.annotate`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.annotate.html).

## Choose the ticks and limits

The numbers along an axis are its **ticks**. Angles are easier to read at 0, 45, 90, 135 and
180, so ask for those. Then trim the empty space at the sides with
[`plt.xlim`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.xlim.html), and
start the y axis at zero:

```python hl_lines="8 9 10"
plt.plot(theta, p_data, label="p-polarized", color="crimson")
plt.plot(theta, s_data, label="s-polarized", color="black", linestyle="--")
plt.axvline(90, color="gray", linestyle=":")
plt.text(95, 0.9, "no p scattering at 90°")
plt.xlabel("Scattering angle (degrees)")
plt.ylabel("Relative intensity")
plt.legend()
plt.xticks([0, 45, 90, 135, 180])
plt.xlim(0, 180)
plt.ylim(bottom=0)
```

```text
(0.0, 1.0499968847379415)
```

![The finished plot, with ticks at 0, 45, 90, 135 and 180 and no empty space at the sides](../images/output/python-4-plotting-7.png)

Look back at the first plot. It took ten lines to get here, and each one did a single job.

## When a normal axis hides your data

Many quantities in scattering fall very quickly. In a new cell, make one that falls as
$q^{-4}$ and plot it:

```python
q = np.logspace(-2, 0, 200)
intensity = q**-4

plt.plot(q, intensity)
```

![An L-shaped curve squashed against both axes](../images/output/python-4-plotting-8.png)

You see an L shape. There are 200 points here, but the largest value is 100 million times
the smallest, so nearly all of them are squashed onto the axis.

Now make the y axis **logarithmic**, so that each step up multiplies by ten:

```python hl_lines="2"
plt.plot(q, intensity)
plt.yscale("log")
```

![The same data with a logarithmic y axis, now a visible curve](../images/output/python-4-plotting-9.png)

Better. Do the same for x:

```python hl_lines="2"
plt.plot(q, intensity)
plt.xscale("log")
plt.yscale("log")
```

![The same data on two logarithmic axes, now a straight line](../images/output/python-4-plotting-10.png)

A straight line! On log-log axes, any power law $q^n$ is straight, and its slope is the
power, here −4. To go back to a normal axis, use `"linear"` or delete the line.

!!! warning "Zero and negative numbers disappear"
    A logarithmic axis has no place for zero or below, so those points cannot be drawn, and
    Matplotlib does not warn you. If part of a curve is missing, check for them.

## Two plots at once: `fig` and `ax`

So far, `plt` has worked out which plot you mean. When you want more control, make the plot
first and give it a name. This is the style you will see in most examples:

```python
fig, ax = plt.subplots()
ax.plot(theta, p_data)
```

![The p-polarized curve drawn with fig and ax](../images/output/python-4-plotting-11.png)

- `fig` is the whole **figure**, like the sheet of paper.
- `ax` is the **axes**, the plot on that sheet.

The commands are the same, but the ones that set something begin with `set_`:

| With `plt` | With `ax` |
|---|---|
| `plt.plot(x, y)` | `ax.plot(x, y)` |
| `plt.xlabel("...")` | `ax.set_xlabel("...")` |
| `plt.yscale("log")` | `ax.set_yscale("log")` |
| `plt.legend()` | `ax.legend()` |

Now you can put two plots side by side. Ask
[`plt.subplots`](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplots.html)
for 1 row and 2 columns:

```python hl_lines="1"
fig, (left, right) = plt.subplots(1, 2)
left.plot(q, intensity)
right.plot(q, intensity)
```

![Two identical L-shaped plots side by side](../images/output/python-4-plotting-12.png)

The two are identical. Change only the right one:

```python hl_lines="4 5"
fig, (left, right) = plt.subplots(1, 2)
left.plot(q, intensity)
right.plot(q, intensity)
right.set_xscale("log")
right.set_yscale("log")
```

![The same data side by side, L-shaped on linear axes and straight on logarithmic axes](../images/output/python-4-plotting-13.png)

The same data, on linear and logarithmic axes.

## Save a figure

[`savefig`](https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.savefig.html)
writes the figure to a file, next to your notebook:

```python hl_lines="5"
fig, ax = plt.subplots()
ax.plot(theta, p_data)
ax.set_xlabel("Scattering angle (degrees)")
ax.set_ylabel("Relative intensity")
fig.savefig("p-polarized.png", dpi=300)
```

![The labeled p-polarized curve that is saved to a file](../images/output/python-4-plotting-14.png)

`dpi` is dots per inch. 300 is sharp enough to print. For a quick copy, you can also
right-click a plot in your notebook and save the image.

## Try it yourself

Build this one step at a time, and run the cell after each step.

1. Plot `q_magnitude` from the last page for angles from 0° to 180° and a wavelength of
   1.54 Å.
2. Label the axes, with units.
3. Add a second line for a wavelength of 0.71 Å (a molybdenum tube), and a legend.
4. Which wavelength reaches larger $q$? Does the equation agree?

??? success "Solution"
    ```python
    plt.plot(theta, q_magnitude(theta, 1.54), label="Cu, 1.54 Å")
    plt.plot(theta, q_magnitude(theta, 0.71), label="Mo, 0.71 Å")
    plt.xlabel("Scattering angle (degrees)")
    plt.ylabel("q (1/Å)")
    plt.legend()
    ```

    ![q against angle for copper and molybdenum X-rays, with molybdenum reaching about twice as high](../images/output/python-4-plotting-15.png)

    The shorter wavelength reaches larger $q$. The equation has $\lambda$ on the bottom, so a
    smaller $\lambda$ gives a larger $q$.

??? info "Symbols like θ and Å⁻¹ in labels"
    Put an `r` before the quotation mark, and write math between dollar signs, as you did in
    text cells:

    ```python
    plt.plot(theta, q_magnitude(theta, 1.54))
    plt.xlabel(r"$\theta$ (degrees)")
    plt.ylabel(r"$q$ ($\mathrm{\AA}^{-1}$)")
    ```

    ![q against angle with a Greek theta and inverse angstroms in the labels](../images/output/python-4-plotting-16.png)

    The `r` stops Python from treating the backslash as something special.
    [Math in Matplotlib](https://matplotlib.org/stable/users/explain/text/mathtext.html).

## Save your work

You have made something worth keeping, so commit it. Save the notebook, then in the
terminal:

```bash
git status
```

```bash
git add .
```

```bash
git commit -m "feat: add functions and plots for polarized scattering"
```

```bash
git push
```

`feat:` marks something new. It is an optional
[format for commit messages](../overview/3-commit-messages.md), and any clear message works.

[Need a reminder of what these do?](../onboarding/4-how-git-works.md#the-routine)

!!! success "You can now make data, write a function and plot it"
    That covers a lot of physics. When you start something of your own, make a new notebook
    and import NumPy and Matplotlib at the top. Notebooks do not share what they have
    imported.

??? info "Learn more"
    - [Matplotlib cheat sheets](https://matplotlib.org/cheatsheets/), worth printing
    - [Matplotlib gallery](https://matplotlib.org/stable/gallery/index.html): find a plot
      you like and copy its code
    - [Seaborn](https://seaborn.pydata.org/tutorial/introduction.html), a package built on
      Matplotlib for statistical plots, and its
      [gallery](https://seaborn.pydata.org/examples/index.html)
    - [More Ways to Plot](7-more-plots.md): second axes, polar plots and more

---

**What's next:** [Importing Data](5-importing-data.md)
