# Functions

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have turned two scattering equations into functions that you
    can use again and again.

A **function** is a calculation with a name. You write the equation once, check it once,
and then use it as often as you like.

Keep working in `python-basics.ipynb`. If you closed VS Code since the last page, open the
notebook and click **Run All** first.

## Why bother?

When X-rays polarized in the scattering plane (**p-polarized**) scatter from an electron,
the intensity depends on the scattering angle $\theta$:

$$I_p \propto \cos^2\theta$$

Here it is for 60 degrees:

```python
print(np.cos(np.deg2rad(60)) ** 2)
```

```text
0.2500000000000001
```

For another angle, you would have to type it all again, with another chance to make a
mistake. A function fixes that.

## Your first function

Start with something simpler, to see the parts:

```python
def square(x):
    return x**2
```

Running this cell prints nothing. You have *taught* Python the function, but not used it.

- [`def`](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) starts a
  function. `square` is its name.
- `x` is the **input**. It stands for whatever number you give the function.
- `return` says what the function hands back.
- The **colon** and the **indent** matter. The indented lines are the function.

Now use it:

```python
print(square(5))
```

```text
25
```

## The scattering function

Build `p_pol` in the same way. It has two steps: convert to radians, then apply the
equation.

```python
def p_pol(theta):
    theta_rad = np.deg2rad(theta)
    return np.cos(theta_rad) ** 2
```

**Check it before you use it.** At 0° the answer should be 1:

```python
print(p_pol(0))
```

```text
1.0
```

At 90° it should be 0:

```python
print(p_pol(90))
```

```text
3.749399456654644e-33
```

That is 0.000…0037 with 32 zeros after the point, which is zero apart from rounding.
Physically, p-polarized light does not scatter at 90°.

## Give it a whole array

The function uses NumPy, so it works on many angles at once:

```python
angles = np.linspace(0, 180, 5)
print(p_pol(angles))
```

```text
[1.00000000e+00 5.00000000e-01 3.74939946e-33 5.00000000e-01
 1.00000000e+00]
```

Read it as 1, 0.5, 0, 0.5, 1. The pattern is symmetric about 90°, as cos² should be.

## Leave a note for later

A string on the first line of a function is a **docstring**. It says what the function
does and which units it expects:

```python hl_lines="2"
def p_pol(theta):
    """Relative p-polarized scattering. theta is in degrees."""
    theta_rad = np.deg2rad(theta)
    return np.cos(theta_rad) ** 2
```

Python ignores it when it runs the function, but VS Code shows it when you hover over
`p_pol`. Always write down the units.

## A function that is constant

When X-rays are polarized perpendicular to the scattering plane (**s-polarized**), the
intensity is the same at every angle. That sounds easy:

```python
def s_pol(theta):
    return 1
```

Check it with the array:

```python
print(s_pol(angles))
```

```text
1
```

You gave it five angles and got one number. To plot this, you need one value *per angle*.
[`np.ones_like`](https://numpy.org/doc/stable/reference/generated/numpy.ones_like.html)
makes an array of ones that matches its input:

```python hl_lines="3"
def s_pol(theta):
    """Relative s-polarized scattering, the same at every angle."""
    return np.ones_like(theta)
```

```python
print(s_pol(angles))
```

```text
[1. 1. 1. 1. 1.]
```

For a constant other than 1, multiply: `3 * np.ones_like(theta)`.

## More than one input

Separate inputs with commas. The size of the scattering vector depends on the angle and on
the wavelength $\lambda$:

$$q = \frac{4\pi}{\lambda}\sin\left(\frac{\theta}{2}\right)$$

```python
def q_magnitude(theta, wavelength):
    """Scattering vector in 1/angstrom. theta in degrees, wavelength in angstrom."""
    half_angle = np.deg2rad(theta) / 2
    return 4 * np.pi / wavelength * np.sin(half_angle)
```

Copper X-ray tubes give a wavelength of 1.54 Å:

```python
print(q_magnitude(30, 1.54))
```

```text
2.1119584693589726
```

The order matters. The first number goes to `theta` and the second to `wavelength`. If you
might mix them up, use the names:

```python
print(q_magnitude(theta=30, wavelength=1.54))
```

```text
2.1119584693589726
```

## Try it yourself

An unpolarized beam is an equal mix of s and p, so its intensity is the average of the two.

1. Write a function `unpolarized(theta)` that **uses** `s_pol` and `p_pol`.
2. What should it give at 0° and at 90°? Decide before you run it.

??? success "Solution"
    At 0° both are 1, so the average is 1. At 90° they are 1 and 0, so it is 0.5.

    ```python
    def unpolarized(theta):
        """Relative unpolarized scattering. theta is in degrees."""
        return (s_pol(theta) + p_pol(theta)) / 2
    ```

    ```python
    print(unpolarized(np.linspace(0, 90, 2)))
    ```

    ```text
    [1.  0.5]
    ```

??? info "Say what a function expects: type hints"
    A function will accept whatever you give it. This version of `s_pol` was given a list
    with text in it, and it did not complain:

    ```python
    def constant(theta):
        return 1


    print(constant([0, 1, 2, "strings", {"a": 1}]))
    ```

    ```text
    1
    ```

    You can write down which types go in and come out. These notes are called
    [type hints](https://docs.python.org/3/library/typing.html):

    ```python
    def constant(theta: np.ndarray) -> np.ndarray:
        return np.ones_like(theta)
    ```

    Read it as "`theta` should be an array, and the result is an array". Python does not
    enforce this. It is for the people who read your code, and it makes a function that
    returns `1` look wrong at a glance.

??? info "Use a function in another notebook"
    Notebooks do not share functions. Put the function in a script, and any notebook can import
    it. [File Layout and Scripts](../overview/1-layout.md#make-your-first-script) shows how.

??? info "Learn more"
    - [Functions in the official Python tutorial](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
    - [Practice with functions at W3Schools](https://www.w3schools.com/python/python_functions.asp)

---

**What's next:** [Plotting](4-plotting.md)
