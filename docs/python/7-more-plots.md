# More Ways to Plot

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will be able to make two kinds of plot that come up often in
    scattering: one with two y axes, and one drawn around a circle. You need the functions from
    [Functions](3-functions.md).

Open `python-basics.ipynb` and click **Run All**. You will use its functions here.

## Two quantities, one plot

The scattering vector $q$ tells you the spacing $d$ that you are measuring:

$$d = \frac{2\pi}{q}$$

You already have a function for $q$, so use it inside a new one:

```python
def d_spacing(theta, wavelength):
    """Spacing in angstrom. theta in degrees, wavelength in angstrom."""
    return 2 * np.pi / q_magnitude(theta, wavelength)
```

Check it. For copper X-rays at 30°, $q$ was about 2.11, so $d$ should be near 3:

```python
print(d_spacing(30, 1.54))
```

```text
2.9750515449703308
```

Now calculate both for many angles. Start at 1°, because at 0° $q$ is zero and you cannot
divide by it:

```python
theta = np.linspace(1, 180, 200)
q_data = q_magnitude(theta, 1.54)
d_data = d_spacing(theta, 1.54)
```

Plot them together:

```python
fig, ax = plt.subplots()
ax.plot(theta, q_data, label="q")
ax.plot(theta, d_data, label="d")
ax.set_xlabel("Scattering angle (degrees)")
ax.legend()
```

![q and d on one axis, where d is so tall at small angles that q looks flat](../images/output/python-7-more-plots-1.png)

The d curve is so tall at small angles that q looks flat. They also have different units, so
they should not share an axis.

### Add a second y axis

[`twinx`](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.twinx.html) makes a
new y axis on the right that shares the same x axis. Draw d on that one:

```python hl_lines="4 5"
fig, ax = plt.subplots()
ax.plot(theta, q_data)

right = ax.twinx()
right.plot(theta, d_data)
ax.set_xlabel("Scattering angle (degrees)")
```

![q and d on separate left and right axes, both in the same blue](../images/output/python-7-more-plots-2.png)

Both are visible, but they are the same color, and nothing says which axis belongs to which
line. Give each line a color, and use **the same color for its label**:

```python hl_lines="2 3 6 7"
fig, ax = plt.subplots()
ax.plot(theta, q_data, color="crimson", linestyle="--")
ax.set_ylabel(r"q ($\mathrm{\AA}^{-1}$)", color="crimson")

right = ax.twinx()
right.plot(theta, d_data, color="navy", linestyle=":")
right.set_ylabel(r"d ($\mathrm{\AA}$)", color="navy")
ax.set_xlabel("Scattering angle (degrees)")
```

![q in red with a red left axis, and d in blue with a blue right axis](../images/output/python-7-more-plots-3.png)

Finally, d covers a wide range, so give it a logarithmic axis. The left axis does not change:

```python hl_lines="8"
fig, ax = plt.subplots()
ax.plot(theta, q_data, color="crimson", linestyle="--")
ax.set_ylabel(r"q ($\mathrm{\AA}^{-1}$)", color="crimson")

right = ax.twinx()
right.plot(theta, d_data, color="navy", linestyle=":")
right.set_ylabel(r"d ($\mathrm{\AA}$)", color="navy")
right.set_yscale("log")
ax.set_xlabel("Scattering angle (degrees)")
```

![The same plot with a logarithmic right axis, so d is a clear curve](../images/output/python-7-more-plots-4.png)

!!! tip "Use this sparingly"
    Two y axes are easy to misread. If two plots side by side would do the job, use those.

## A plot around a circle

An angle is a direction, so it makes sense to draw it as one. In a **polar plot**, the angle
goes around the circle and the value is the distance from the center.

Go all the way around this time, and convert to radians, because polar plots need them:

```python
theta_full = np.linspace(0, 360, 400)
theta_rad = np.deg2rad(theta_full)
```

`subplot_kw` passes extra settings to the axes. This one makes them polar:

```python
fig, ax = plt.subplots(subplot_kw={"projection": "polar"})
ax.plot(theta_rad, p_pol(theta_full))
```

![Polar plot with two lobes, pointing to 0 and 180 degrees](../images/output/python-7-more-plots-5.png)

The beam travels toward 0°. The two lobes show that p-polarized light scatters forward and
backward, and never to the side. Add s-polarized light to compare:

```python hl_lines="2 3 4"
fig, ax = plt.subplots(subplot_kw={"projection": "polar"})
ax.plot(theta_rad, p_pol(theta_full), label="p-polarized", color="crimson")
ax.plot(theta_rad, s_pol(theta_full), label="s-polarized", color="black", linestyle="--")
ax.legend(loc="lower right")
```

![Polar plot with the two p-polarized lobes inside the s-polarized circle](../images/output/python-7-more-plots-6.png)

A circle means "the same in every direction".

## Try it yourself

Add your `unpolarized` function to the polar plot. Before you run it, sketch what you expect
at 0° and at 90°.

??? success "Solution"
    It is 1 at 0° and 0.5 at 90°, so it looks like a circle with a narrow waist.

    ```python
    fig, ax = plt.subplots(subplot_kw={"projection": "polar"})
    ax.plot(theta_rad, p_pol(theta_full), label="p-polarized", color="crimson")
    ax.plot(theta_rad, s_pol(theta_full), label="s-polarized", color="black", linestyle="--")
    ax.plot(theta_rad, unpolarized(theta_full), label="unpolarized", color="navy")
    ax.legend(loc="lower right")
    ```

    ![Polar plot with the unpolarized curve added, a circle with a narrow waist](../images/output/python-7-more-plots-7.png)

??? info "Learn more"
    - [Plots with different scales](https://matplotlib.org/stable/gallery/subplots_axes_and_figures/two_scales.html)
    - [Polar plots](https://matplotlib.org/stable/gallery/pie_and_polar_charts/polar_demo.html)
    - [Where to put a legend](https://matplotlib.org/stable/users/explain/axes/legend_guide.html)

---

**What's next:** [Cleaning Data](8-cleaning-data.md)
