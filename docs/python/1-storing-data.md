# Storing Data

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will be able to store numbers and text in Python, and you will know
    why scientists keep measurements in NumPy arrays. You do not need any programming experience.

Before you can calculate anything, Python needs somewhere to keep your numbers.

Open `phys-511` in VS Code, and open `python-basics.ipynb`, the notebook you made in the
[quick check](index.md#quick-check-is-your-setup-ready). Check that its kernel is `.venv`.

## Python as a calculator

Type this in a new cell and press `Shift+Enter`:

```python
2 * 3 + 1
```

```text
7
```

To keep a result, give it a name. A named value is called a **variable**:

```python
wavelength = 1.54
print(wavelength)
```

```text
1.54
```

The `=` means "store this under that name". Powers use two stars. (Not `^`, which means
something else in Python and gives a wrong answer without an error.)

```python
print(wavelength**2)
```

```text
2.3716
```

Notice that the second cell knew what `wavelength` was. **Cells in a notebook share their
variables**, so you can split your work into small steps.

## Kinds of data

Python treats a number differently from a piece of text. The kind of data is called its
**type**, and [`type`](https://docs.python.org/3/library/functions.html#type) tells you what
you have:

```python
print(type(79))
print(type(1.54))
print(type("gold"))
print(type(True))
```

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
```

| Type | What it holds | Example |
|---|---|---|
| [`int`](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex) | A whole number | `79` |
| [`float`](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex) | A number with a decimal point | `1.54` |
| [`str`](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str) (string) | Text, in quotation marks | `"gold"` |
| [`bool`](https://docs.python.org/3/library/stdtypes.html#boolean-type-bool) | True or false | `True` |

Python works out the type from what you write. You do not have to say it.

### Why does it matter?

The same symbol can do different things. Multiply a number by 2, then multiply text by 2:

```python
print(1.54 * 2)
print("1.54" * 2)
```

```text
3.08
1.541.54
```

The second one repeated the text. This happens for real when a data file is read as text by
mistake. To turn text into a number, use
[`float`](https://docs.python.org/3/library/functions.html#float):

```python
print(float("1.54") * 2)
```

```text
3.08
```

## Several values in one place: lists

A measurement is rarely one number. A [**list**](https://docs.python.org/3/tutorial/introduction.html#lists)
holds several values in order, inside square brackets:

```python
angles = [0, 45, 90]
print(angles)
```

```text
[0, 45, 90]
```

Get one out by its position. Python **counts from 0**:

```python
print(angles[0])
```

```text
0
```

A list can hold anything, even a mixture:

```python
sample = ["gold", 79, 19.3]
print(sample)
```

```text
['gold', 79, 19.3]
```

That is handy for keeping odds and ends together. Now try to double every angle:

```python
print(angles * 2)
```

```text
[0, 45, 90, 0, 45, 90]
```

It repeated the list. A list is a container. It does not know that you want to do math.

## Values with labels: dictionaries

In `sample`, you have to remember that position 2 is the density. A
[**dictionary**](https://docs.python.org/3/tutorial/datastructures.html#dictionaries) uses
names in place of positions:

```python
gold = {"symbol": "Au", "electrons": 79, "density": 19.3}
print(gold["density"])
```

```text
19.3
```

The name on the left of each colon is a **key**, and the thing on the right is its
**value**. You will use dictionaries later to build tables.

??? info "Other types you may meet: complex numbers, tuples and sets"
    A [**complex number**](https://docs.python.org/3/library/functions.html#complex) uses `j`
    for the imaginary part. They describe how materials bend and absorb X-rays:

    ```python
    z = 3 + 4j
    print(z.real, z.imag, abs(z))
    ```

    ```text
    3.0 4.0 5.0
    ```

    A [**tuple**](https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences)
    is like a list that cannot be changed. It uses round brackets:

    ```python
    image_size = (1024, 1024)
    print(image_size[0])
    ```

    ```text
    1024
    ```

    A [**set**](https://docs.python.org/3/tutorial/datastructures.html#sets) keeps only
    different values, so repeats disappear:

    ```python
    print(len({"Au", "Ti", "Au"}))
    ```

    ```text
    2
    ```

## Numbers to calculate with: NumPy arrays

[NumPy](https://numpy.org/doc/stable/user/absolute_beginners.html) adds a container made for
math, called an **array**. NumPy is a package, so **import** it first:

```python
import numpy as np
```

The `as np` gives it a short nickname. Nearly everyone uses `np`, so you will see it in
every example online.

Turn the list into an array with
[`np.array`](https://numpy.org/doc/stable/reference/generated/numpy.array.html), and double
it again:

```python
angle_array = np.array(angles)
print(angle_array * 2)
```

```text
[  0  90 180]
```

This time every number doubled. That is why you will keep measurements in arrays.

### One type for the whole array

A list can mix types. An array has **one type for everything in it**, called its
[**dtype**](https://numpy.org/doc/stable/user/basics.types.html):

```python
print(angle_array.dtype)
```

```text
int64
```

`int64` is a whole number stored in 64 bits of memory. Include one decimal and NumPy makes
them *all* decimals:

```python
print(np.array([0, 45.5, 90]))
print(np.array([0, 45.5, 90]).dtype)
```

```text
[ 0.  45.5 90. ]
float64
```

Knowing that everything is the same type is what makes arrays fast. NumPy does not have to
stop and check each value.

| | Python list | NumPy array |
|---|---|---|
| Holds | Anything, mixed | One type of data |
| `* 2` | Repeats it | Doubles every number |
| Speed on many numbers | Slow | Fast |
| Good for | File names, labels, a few settings | Measurements and calculations |

### The common dtypes

| dtype | What it holds | Where you will see it |
|---|---|---|
| `int64` | Whole numbers | Detector counts |
| `float64` | Decimals, to about 16 digits | Nearly everything |
| `complex128` | Complex numbers | Refractive index, scattering amplitude |
| `bool` | True or false | Choosing which points to keep |

You can choose one yourself:

```python
print(np.array([1, 2, 3], dtype=float))
```

```text
[1. 2. 3.]
```

!!! warning "Whole-number arrays cut off decimals"
    Put 2.7 into an `int64` array, and NumPy keeps only the 2. It does not warn you:

    ```python
    counts = np.array([1, 2, 3])
    counts[0] = 2.7
    print(counts)
    ```

    ```text
    [2 2 3]
    ```

    If your results are mysteriously whole numbers, check the dtype.

??? info "Arrays with rows and columns"
    A detector image is a grid of numbers. An array can have two dimensions, and
    [`shape`](https://numpy.org/doc/stable/reference/generated/numpy.ndarray.shape.html)
    tells you how many rows and columns there are:

    ```python
    image = np.array([[1, 2, 3], [4, 5, 6]])
    print(image)
    print(image.shape)
    ```

    ```text
    [[1 2 3]
     [4 5 6]]
    (2, 3)
    ```

    Give the row first, then the column:

    ```python
    print(image[1, 2])
    ```

    ```text
    6
    ```

## Try it yourself

1. Make a list of three photon energies in keV: 8, 10.5 and 12.
2. Turn it into an array. What dtype do you expect? Check.
3. Convert the energies to eV by multiplying by 1000.

??? success "Solution"
    One of the numbers has a decimal, so the whole array is `float64`.

    ```python
    energies = np.array([8, 10.5, 12])
    print(energies.dtype)
    print(energies * 1000)
    ```

    ```text
    float64
    [ 8000. 10500. 12000.]
    ```

??? info "Learn more"
    - [Python's built-in types](https://docs.python.org/3/library/stdtypes.html)
    - [NumPy for beginners](https://numpy.org/doc/stable/user/absolute_beginners.html)
    - [Data types at W3Schools](https://www.w3schools.com/python/python_datatypes.asp), with
      exercises

---

**What's next:** [Making and Checking Data](2-making-data.md)
