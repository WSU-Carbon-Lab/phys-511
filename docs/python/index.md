# Python Basics

!!! goal "Learning goals"
    By the end of this section you will be able to load data, plot it, clean it, and
    fit it. You do not need any programming experience, but you do need the project from
    [Getting Set Up](../onboarding/index.md).

You will learn Python by using it on real scattering problems. Each page adds a few new
ideas, and each idea is something you need for the next step.

These pages teach the tools. How you put them together to solve a problem is up to you.

## Quick check: is your setup ready?

Try these two tasks before the first lesson. Do as much as you can from memory. Nobody grades
this.

1. **Find your work on GitHub.** Open the `phys-511` repository that you made for this course,
   and find `hello.ipynb` in it.
2. **Make your second notebook.** Open your `phys-511` project in VS Code. In the `notebooks`
   folder, create `python-basics.ipynb`, and run a cell that prints your name.

You are ready when you can see `hello.ipynb` on GitHub, and your name below the cell in VS Code.
Keep the new notebook. You will use it in the first lesson.

??? tip "I am stuck on the first task"
    Go to [github.com](https://github.com) and sign in. Click your picture at the top right, then
    **Repositories**, then `phys-511`. Your notebook is inside the `notebooks` folder.

    - **If the repository is not there,** go back to
      [Create an empty repository on GitHub](../onboarding/6-first-commit.md#5-create-an-empty-repository-on-github).
    - **If it is there but empty,** go back to
      [Connect and push](../onboarding/6-first-commit.md#6-connect-and-push).

??? tip "I am stuck on the second task"
    Each step is on the [VS Code and Notebooks](../onboarding/3-vscode-notebooks.md) page:

    1. [Open your project folder](../onboarding/3-vscode-notebooks.md#1-open-your-project-folder)
    2. [Create a notebook](../onboarding/3-vscode-notebooks.md#4-create-a-notebook)
    3. [Choose the kernel](../onboarding/3-vscode-notebooks.md#5-choose-the-kernel), the one with
       `.venv` in its name
    4. [Run a cell](../onboarding/3-vscode-notebooks.md#6-run-your-first-cell)

## Start here

<p class="need required" markdown>**Required** Do these in order.</p>

| Page | You will be able to |
|---|---|
| [Storing Data](1-storing-data.md) | Keep numbers and text in Python, and choose between a list and an array |
| [Making and Checking Data](2-making-data.md) | Create a range of numbers, calculate with it, and check the result |
| [Functions](3-functions.md) | Turn an equation into something you can reuse |
| [Plotting](4-plotting.md) | Make a clear, labeled figure |
| [Importing Data](5-importing-data.md) | Load a file, and download atomic form factors |
| [Interpolating Data](6-interpolating-data.md) | Combine tables measured at different points |
| [More Ways to Plot](7-more-plots.md) | Use two y axes, and draw polar plots |

## Working with measurements

<p class="need required" markdown>**Required** Do these in order, after the pages above.</p>

Your first homework gives you data to work with, and these pages show you what to do with it.
Each page has its own notebook.

| Page | You will be able to |
|---|---|
| [Cleaning Data](8-cleaning-data.md) | Deal with bad and missing values, and add uncertainties |
| [Finding Peaks](9-finding-peaks.md) | Locate peaks in noisy data, and measure their areas |
| [Fitting Data](10-fitting-data.md) | Find the numbers that make an equation match your data |

The [Quick Reference](reference.md) lists the functions and data types from these pages, with
links to learn more. Keep it open while you work.

## How to work through these pages

- **Type the code yourself.** You notice much more than when you paste it.
- **Run every cell and compare.** Below each piece of code is the result you should see.
- **Change something and run it again.** You cannot break anything.
- **Highlighted lines are new.** When a cell grows, edit the one you have instead of
  starting a new one.

---

**What's next:** [Storing Data](1-storing-data.md)
