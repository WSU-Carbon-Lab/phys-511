# Interpolating Data

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have combined the form factors of three elements into those of
    a compound, strontium titanate (SrTiO₃). You need `load_form_factors` from
    [Importing Data](5-importing-data.md).

You can now load the form factors of any element. Most real samples are compounds, so you
need to add elements together.

Keep working in `form-factors.ipynb`.

## The idea

A compound's form factor is the sum over its atoms. SrTiO₃ has one strontium, one titanium
and **three** oxygens:

$$f = f_\mathrm{Sr} + f_\mathrm{Ti} + 3 f_\mathrm{O}$$

Load the three tables:

```python
sr = load_form_factors("sr")
ti = load_form_factors("ti")
o = load_form_factors("o")
```

## The problem

Can we just add the columns? First, check that the tables match:

```python
print(len(sr), len(ti), len(o))
```

```text
508 530 502
```

They have different numbers of rows. Compare the energy in row 100 of two of them:

```python
print(sr["E(eV)"][100])
print(ti["E(eV)"][100])
```

```text
49.7528
48.9675
```

Row 100 is a different energy in each table. CXRO puts extra points near each element's
absorption edges, and the edges are in different places.

!!! warning "Python will not stop you"
    `sr["f1"] + ti["f1"]` runs without an error. It adds row 100 to row 100, even though
    they are at different energies. The answer is wrong, and nothing tells you so.

We need all three elements at the **same** energies.

## Interpolation

**Interpolation** estimates a value between points that you know. Try it on numbers you can
check in your head. At x = 1, 2, 3 we have y = 10, 20, 30. What is y at 2.5?

```python
x_known = [1, 2, 3]
y_known = [10, 20, 30]
print(np.interp(2.5, x_known, y_known))
```

```text
25.0
```

[`np.interp`](https://numpy.org/doc/stable/reference/generated/numpy.interp.html) drew a
straight line between the points at 2 and 3, and read off the value halfway. Its inputs
are: where you want the answer, the x values you know, and the y values you know.

### One real value

What is f1 for strontium at 8048 eV, the energy of a copper X-ray tube?

```python
print(np.interp(8048, sr["E(eV)"], sr["f1"]))
```

```text
37.64125046444462
```

**Reality check:** the closest rows in the table are 37.6655 at 7920.68 eV and 37.6411 at
8048.79 eV. Our answer is between them, and very close to the second.

### Many values at once

`np.interp` also accepts an array. Make a set of energies for all three elements to share.
They cover several powers of ten, so which function should you use?

[`np.logspace`](2-making-data.md#numbers-spaced-by-powers-of-ten) needs exponents. To go
from 100 eV (10²) to 10,000 eV (10⁴):

```python
energy = np.logspace(2, 4, 2000)
```

Now put strontium's f1 onto those energies:

```python
sr_f1 = np.interp(energy, sr["E(eV)"], sr["f1"])
print(len(sr_f1))
```

```text
2000
```

**Check it with a plot.** The new points should lie on top of the original curve:

```python
plt.plot(sr["E(eV)"], sr["f1"], label="CXRO table")
plt.plot(energy, sr_f1, linestyle="--", label="interpolated")
plt.xscale("log")
plt.legend()
```

![Interpolated strontium f1 as a dashed line lying on top of the CXRO curve](../images/output/python-6-interpolating-data-1.png)

They do. The dashed line stops earlier because we only asked for 100 to 10,000 eV.

!!! warning "Stay inside the table"
    `np.interp` cannot tell you about energies outside the table. It repeats the last value
    it knows and does not warn you. The CXRO tables end at 30,000 eV, and f1 has no values
    below about 30 eV.

## Build the compound

Do the same for the other two elements:

```python
ti_f1 = np.interp(energy, ti["E(eV)"], ti["f1"])
o_f1 = np.interp(energy, o["E(eV)"], o["f1"])
```

All three now share the same energies, so it is safe to add them:

```python
compound_f1 = sr_f1 + ti_f1 + 3 * o_f1
```

**Reality check:** far from any edge, f1 should be close to the number of electrons. For
SrTiO₃ that is 38 + 22 + 3 × 8 = 84. Look at the last value, at 10,000 eV:

```python
print(compound_f1[-1])
```

```text
83.77568446008571
```

Close to 84, so the sum is right. If you had forgotten the 3, you would be near 68.

### Plot it

```python
plt.plot(energy, compound_f1)
plt.xscale("log")
plt.xlabel("Energy (eV)")
plt.ylabel("f1")
plt.title("SrTiO₃")
```

![f1 for strontium titanate, rising to about 84 with several sharp dips](../images/output/python-6-interpolating-data-2.png)

Each dip is an absorption edge of one of the three elements.

!!! example "Try it yourself"
    Which element causes each dip? Add the three separate elements to the plot, with labels,
    and see where their dips line up.

??? success "Solution"
    ```python
    plt.plot(energy, compound_f1, color="black", label="SrTiO₃")
    plt.plot(energy, sr_f1, label="Sr")
    plt.plot(energy, ti_f1, label="Ti")
    plt.plot(energy, 3 * o_f1, label="3 × O")
    plt.xscale("log")
    plt.xlabel("Energy (eV)")
    plt.ylabel("f1")
    plt.legend()
    ```

    ![f1 for strontium titanate with strontium, titanium and oxygen drawn separately below it](../images/output/python-6-interpolating-data-3.png)

    From left to right: titanium near 450 eV, oxygen near 540 eV, a group from strontium near
    2000 eV, and titanium again near 5000 eV. One element can have several edges.

## Save the result

Put the columns together in a new table. Start from a
[dictionary](1-storing-data.md#values-with-labels-dictionaries), with the column names as
keys:

```python
srtio3 = pd.DataFrame({
    "E(eV)": energy,
    "f1": compound_f1,
})
srtio3.head(3)
```

| | E(eV) | f1 |
|---:|---:|---:|
| 0 | 100.000000 | 36.709577 |
| 1 | 100.230639 | 36.706342 |
| 2 | 100.461810 | 36.703100 |

Then write it to a file with
[`to_csv`](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html).
`index=False` leaves out the row numbers. `data_folder` is the full path of your `data` folder, from
[Importing Data](5-importing-data.md#3-tell-python-where-it-is):

```python
srtio3.to_csv(data_folder / "srtio3.csv", index=False)
```

Open `data` in the left panel of VS Code. `srtio3.csv` is there, next to the tables you downloaded.

## Try it yourself

Calculate **f2** for SrTiO₃ on the same energies, and plot it on log-log axes. Then add it
to the table as a new column: `srtio3["f2"] = compound_f2`.

??? success "Solution"
    ```python
    sr_f2 = np.interp(energy, sr["E(eV)"], sr["f2"])
    ti_f2 = np.interp(energy, ti["E(eV)"], ti["f2"])
    o_f2 = np.interp(energy, o["E(eV)"], o["f2"])
    compound_f2 = sr_f2 + ti_f2 + 3 * o_f2

    srtio3["f2"] = compound_f2

    plt.plot(energy, compound_f2)
    plt.xscale("log")
    plt.yscale("log")
    plt.xlabel("Energy (eV)")
    plt.ylabel("f2")
    ```

    ![f2 for strontium titanate on logarithmic axes, with jumps at the absorption edges](../images/output/python-6-interpolating-data-4.png)

??? info "Another way to choose the energies"
    `np.logspace` picks new energies. You can also keep every energy that CXRO measured, by
    joining the tables' energies together.
    [`np.union1d`](https://numpy.org/doc/stable/reference/generated/numpy.union1d.html)
    removes repeats and sorts them:

    ```python
    all_energies = np.union1d(sr["E(eV)"], ti["E(eV)"])
    print(len(all_energies))
    ```

    ```text
    1036
    ```

    This keeps the sharp detail at each absorption edge. `np.interp` works the same way with
    either one.

??? info "Going further: one function for any compound"
    You wrote nearly the same line for each element. A
    [`for` loop](https://docs.python.org/3/tutorial/controlflow.html#for-statements) repeats
    its indented lines once for each item, so it can do that for you:

    ```python
    def compound_form_factor(formula, energy, part):
        """Sum f1 or f2 over a formula such as {"sr": 1, "ti": 1, "o": 3}."""
        total = np.zeros_like(energy)
        for element, count in formula.items():
            table = load_form_factors(element)
            total = total + count * np.interp(energy, table["E(eV)"], table[part])
        return total
    ```

    Check it against the answer you already trust:

    ```python
    again = compound_form_factor({"sr": 1, "ti": 1, "o": 3}, energy, "f1")
    print(np.allclose(again, compound_f1))
    ```

    ```text
    True
    ```

## Save your work

```bash
git add .
```

```bash
git commit -m "feat: add form factors for SrTiO3"
```

```bash
git push
```

!!! success "You can now build the form factor of any compound"
    The same steps work for any set of tables measured at different points.

??? info "Learn more"
    - [Interpolation in SciPy](https://docs.scipy.org/doc/scipy/tutorial/interpolate.html),
      including smooth curves in place of straight lines
    - [CXRO's calculators](https://henke.lbl.gov/optical_constants/), useful for checking
      your answers

---

**What's next:** [More Ways to Plot](7-more-plots.md)
