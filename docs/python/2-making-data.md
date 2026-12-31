# Making and Checking Data

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will be able to make a range of x values, calculate with all of them
    at once, and check that the answers make sense.

To plot an equation, you first need a list of x values to put into it.

Keep working in `python-basics.ipynb`. If you closed VS Code since the last page, open the
notebook and click **Run All** first.

## Evenly spaced numbers

[`np.linspace`](https://numpy.org/doc/stable/reference/generated/numpy.linspace.html) makes
evenly spaced numbers. Give it a start, a stop, and how many you want:

```python
x = np.linspace(0, 10, 5)
print(x)
```

```text
[ 0.   2.5  5.   7.5 10. ]
```

The result is an array, like the ones you made on the last page. Both ends are included.

### Range and density

The first two numbers set the **range**. The third sets the **density**, or how closely
packed the points are. Keep the range and ask for more points:

```python
x_dense = np.linspace(0, 10, 11)
print(x_dense)
```

```text
[ 0.  1.  2.  3.  4.  5.  6.  7.  8.  9. 10.]
```

Too few points make a smooth curve look jagged. A few hundred is a good start for a plot.

!!! example "Try it yourself"
    Make an array from 0 to 180 with a point every 45. How many points do you need?

??? success "Solution"
    Five, because both ends count: 0, 45, 90, 135 and 180.

    ```python
    print(np.linspace(0, 180, 5))
    ```

    ```text
    [  0.  45.  90. 135. 180.]
    ```

## Numbers spaced by powers of ten

Some quantities cover a huge range. X-ray energies can run from 10 eV to 10,000 eV, and
evenly spaced points would nearly all land at the high end.
[`np.logspace`](https://numpy.org/doc/stable/reference/generated/numpy.logspace.html)
spreads points evenly across powers of ten:

```python
energy = np.logspace(1, 4, 4)
print(energy)
```

```text
[   10.   100.  1000. 10000.]
```

!!! warning "The start and stop are exponents"
    `np.logspace(1, 4, 4)` runs from 10¹ to 10⁴, not from 1 to 4.

| Use | When |
|---|---|
| `linspace` | The range is modest, such as an angle from 0 to 180 |
| `logspace` | The range covers several powers of ten, such as energy or $q$ |

## Calculate with the whole array

Math on an array happens to every number in it. Square your first array:

```python
y = x**2
print(y)
```

```text
[  0.     6.25  25.    56.25 100.  ]
```

NumPy has the usual math functions too, such as
[`np.sin`](https://numpy.org/doc/stable/reference/generated/numpy.sin.html):

```python
print(np.sin(x))
```

```text
[ 0.          0.59847214 -0.95892427  0.93799998 -0.54402111]
```

## The reality check

Before you trust a calculation, compare it with something you already know. The sine of 90
degrees is 1, so try it:

```python
print(np.sin(90))
```

```text
0.8939966636005579
```

That is wrong! Python did not complain, because nothing is wrong with the *code*. NumPy
expects angles in **radians**, and we gave it degrees.
[`np.deg2rad`](https://numpy.org/doc/stable/reference/generated/numpy.deg2rad.html)
converts them:

```python
print(np.sin(np.deg2rad(90)))
```

```text
1.0
```

This is why we check. The most dangerous mistakes give an answer and no error.

### Print a small table

To check many values, put x and y side by side with
[`np.column_stack`](https://numpy.org/doc/stable/reference/generated/numpy.column_stack.html):

```python
print(np.column_stack((x, y)))
```

```text
[[  0.     0.  ]
 [  2.5    6.25]
 [  5.    25.  ]
 [  7.5   56.25]
 [ 10.   100.  ]]
```

Each row is one point. Pick an easy one: 5² is 25, and 10² is 100. It works.

### Look at part of an array

You do not want to print 500 numbers. Pick some out with square brackets, as you did with a
list. `-1` means the last one:

```python
print(x[0])
print(x[-1])
print(x[0:3])
```

```text
0.0
10.0
[0.  2.5 5. ]
```

`x[0:3]` starts at position 0 and stops *before* position 3. This is called
[slicing](https://numpy.org/doc/stable/user/basics.indexing.html#slicing-and-striding).
[`len`](https://docs.python.org/3/library/functions.html#len) tells you how many there are:

```python
print(len(x))
```

```text
5
```

## Try it yourself

1. Make an array called `theta` that runs from 0 to 90 with 4 points.
2. Calculate the cosine of each angle. The angles are in degrees.
3. Print the two side by side. Which values can you check in your head?

??? success "Solution"
    ```python
    theta = np.linspace(0, 90, 4)
    cosine = np.cos(np.deg2rad(theta))
    print(np.column_stack((theta, cosine)))
    ```

    ```text
    [[0.00000000e+00 1.00000000e+00]
     [3.00000000e+01 8.66025404e-01]
     [6.00000000e+01 5.00000000e-01]
     [9.00000000e+01 6.12323400e-17]]
    ```

    `8.66e-01` means 8.66 × 10⁻¹, or 0.866. The cosine of 0° is 1, of 60° is 0.5, and of 90°
    is 0. The last one shows `6.12e-17` and not 0, because computers round decimals very
    slightly. Treat a number that small as zero.

---

**What's next:** [Functions](3-functions.md)
