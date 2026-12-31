# Notebook to PDF

<p class="need recommended" markdown>**Recommended** Not required, but it helps when you need to hand in a notebook as a PDF.</p>

!!! goal "Learning goal"
    By the end of this page you will have a PDF of a notebook that is ready to hand in. You need a
    finished notebook, and a browser such as Chrome or Edge.

This is one way to make a PDF. There are two steps: turn the notebook into a web page, then print
the web page to a PDF.

The examples use `homework-1.ipynb`. To practice now, use `hello.ipynb`.

## 1. Get the notebook ready

The PDF shows the notebook exactly as you last saved it, so:

1. Put your name and the assignment in a text cell at the top.
2. Click **Restart**, then **Run All**. Check that there are no errors and that every plot is
   there.
3. **Save it.**

!!! warning "Break up long lines of code"
    A PDF page cannot scroll sideways, so long lines are **cut off at the right edge** and your
    grader cannot see the rest. Keep lines shorter than about 75 characters. Inside parentheses, you
    can start a new line after any comma:

    ```python
    plt.plot(
        theta,
        p_data,
        label="p-polarized",
    )
    ```

## 2. Install the converter

You do this only once. In the terminal, in your `phys-511` folder:

```bash
uv add nbconvert
```

[nbconvert](https://nbconvert.readthedocs.io/) turns notebooks into other kinds of files.

## 3. Turn the notebook into a web page

```bash
uv run jupyter nbconvert --to html notebooks/homework-1.ipynb
```

The last line it prints starts with `Writing` and ends with the name of the new file. You can
ignore a warning about alternative text. The new file, `homework-1.html`, is next to your notebook.

Open it in your browser:

=== "Windows"

    ```powershell
    start notebooks/homework-1.html
    ```

=== "macOS"

    ```bash
    open notebooks/homework-1.html
    ```

=== "Linux"

    ```bash
    xdg-open notebooks/homework-1.html
    ```

If you have equations, wait until they appear. They need an internet connection.

![The web page of a homework notebook, with a title, two code cells and a plot](../images/overview/pdf-1-web-page.png)

## 4. Print it to a PDF

These steps are for Chrome and Edge. Other browsers are similar.

Press `Ctrl+P` (Windows, Linux) or `Cmd+P` (macOS). Then:

<div class="photo-steps" markdown>

1. For **Destination** or **Printer**, choose **Save as PDF**.

    ![The print window with Destination set to Save as PDF](../images/overview/pdf-2-destination.png)

2. Click **Save**.

    ![The Save button at the bottom of the print window](../images/overview/pdf-3-save.png)

</div>

Give it a clear name, such as `homework-1-your-name.pdf`, and choose a folder where you will find it.

## 5. Check the PDF

Open the PDF and look at every page before you hand it in:

- Your name is on it.
- Every plot and every equation is there.
- No line of code is cut off at the right.
- The numbers next to the cells count up from 1: `In [1]`, `In [2]`, `In [3]`. If they do not, the
  cells were run out of order. Go back to step 1.

If something is wrong, fix the **notebook**, save it, and repeat steps 3 and 4.

## Keep the web pages out of Git

You can make the web page again at any time, so there is no need to save it. Add this line to the
end of `.gitignore`, and save the file:

```text
notebooks/*.html
```

Then commit your notebook as usual. The new package changed `pyproject.toml` and `uv.lock`, so
commit those too.

## If something goes wrong

??? failure "`Jupyter command` … `not found`"
    nbconvert is not installed in this project. Check that your terminal is in the `phys-511`
    folder, and run `uv add nbconvert`.

??? failure "I got `matched no files`"
    The name or the folder is wrong. Run the command from `phys-511`, not from `notebooks`, and
    check the spelling.

??? failure "My latest changes are not in the PDF"
    The notebook was not saved. Save it, then repeat steps 3 and 4.

??? failure "The equations show as `$` signs and code"
    The web page could not load the part that draws equations. Check your internet connection,
    reload the page, and wait for them to appear before you print.

??? info "Can I export from VS Code instead?"
    Yes, with **...** at the top of the notebook, then **Export**. Choose **HTML**, and then print it
    as in step 4. The **PDF** choice there needs extra software called LaTeX, which is a large
    download, so the steps on this page avoid it.

---

You know your way around your project now.

**What's next:** [Notebook to PDF](6-notebook-to-pdf.md), or go straight to
[Python Basics](../python/index.md) and come back when you have homework to hand in.