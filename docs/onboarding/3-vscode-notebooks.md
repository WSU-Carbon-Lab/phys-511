# VS Code and Notebooks

The order of the steps on this page matters. In particular, open the folder before you do
anything else, because VS Code looks for your packages inside the open folder.

## 1. Open your project folder

1. Open VS Code. If it was already open, quit it and open it again so that it finds the
   tools you just installed.
2. Choose **File → Open Folder**.
3. Go to your home folder, select `phys-511`, and open it.
4. If VS Code asks whether you trust the authors of the files, choose **Yes**. The author
   is you.

The panel on the left now shows `notebooks`, `data`, `pyproject.toml` and the rest. If you
see only one item called `phys-511`, you opened the folder above it. Open the folder again.

## 2. Install two extensions

VS Code does not know about Python until you add it.

1. Open the Extensions panel with `Ctrl+Shift+X` (Windows, Linux) or `Cmd+Shift+X` (macOS).
2. Search for **Python**, and install the one published by **Microsoft**.
3. Search for **Jupyter**, and install the one published by **Microsoft**.

## 3. Select the Python interpreter

The **interpreter** is the Python program that runs your code. Your computer may have more
than one, so tell VS Code to use the one in your project.

1. Open the **Command Palette**, a search box for everything VS Code can do, with
   `Ctrl+Shift+P` (Windows, Linux) or `Cmd+Shift+P` (macOS).
2. Type `Python: Select Interpreter` and press **Enter**.
3. Choose the one that has `.venv` in its name or path.

!!! warning "If `.venv` is not in the list"
    Check that you opened the `phys-511` folder itself. If you did, open a terminal in VS
    Code with **Terminal → New Terminal** and run `uv sync`. Then try again.

## 4. Create a notebook

A **notebook** is a document made of **cells**. Some cells hold code, and their results
appear right below them. Others hold text.

1. In the left panel, right-click the `notebooks` folder and choose **New File**.
2. Name it `hello.ipynb`. The ending `.ipynb` is what makes it a notebook.

## 5. Choose the kernel

The **kernel** is the running copy of Python behind your notebook. It runs each cell and
remembers the results.

1. Click **Select Kernel** at the top right of the notebook.
2. Choose **Python Environments**.
3. Choose the one with `.venv` in its name, the same one as before.

??? info "Why are there several kernels to choose from?"
    Every project has its own Python and its own packages, so each one can be a kernel. You
    may also see a Python that came with your computer. If you choose the wrong one, your
    code may stop with `ModuleNotFoundError`, because that Python does not have your
    packages. The fix is to click the kernel name and choose `.venv`.

## 6. Run your first cell

Click in the empty cell and type:

```python
print("Hello, Phys 511!")
```

Press `Shift+Enter`. The result appears below the cell:

```text
Hello, Phys 511!
```

[`print`](https://docs.python.org/3/library/functions.html#print) shows whatever you put
between the parentheses. The quotation marks tell Python that this is text.

## 7. Add some text

Hover below the cell and click **+ Markdown**. Type:

```markdown
# My first notebook

This is where I explain what my code does, and **why**.
```

Press `Shift+Enter` and it becomes formatted text. This way of writing is called
[Markdown](https://www.markdownguide.org/basic-syntax/). Use it to leave notes for the
person who reads your notebook next month, who is probably you.

You can write equations too, between dollar signs. `$\cos^2\theta$` becomes
$\cos^2\theta$. Use two dollar signs on each side to put an equation on its own line:

```markdown
$$
\frac{d\sigma}{d\Omega} = r_0^2 \cos^2\theta
$$
```

$$
\frac{d\sigma}{d\Omega} = r_0^2 \cos^2\theta
$$

[More about equations](https://en.wikibooks.org/wiki/LaTeX/Mathematics).

Save the notebook with `Ctrl+S` (Windows, Linux) or `Cmd+S` (macOS).

## 8. Close it and come back

You will do this at the start of every class, so practice it now.

1. Quit VS Code completely.
2. Open it again. If your project does not open by itself, choose **File → Open Recent**
   and select `phys-511`.
3. Open `notebooks/hello.ipynb`.
4. Check that the kernel at the top right still says `.venv`.
5. Click **Run All** at the top of the notebook.

!!! note "Why run everything again?"
    The notebook file keeps your code and its results. The kernel's memory is lost when you
    close VS Code. If you come back and see a `NameError` for something you defined
    yesterday, click **Run All**.

## How many notebooks should I make?

- **One per class period**, for example `2027-01-14-functions.ipynb`. Starting with the
  date keeps them in order.
- **One per analysis**, for example `gold-form-factors.ipynb`.

Short notebooks are easier to read and easier to fix. Notebooks do not share variables, so
each one should run from top to bottom without help from another.

## Check yourself

- You reopen a notebook and get `ModuleNotFoundError: No module named 'numpy'`. What do
  you check first?
- You reopen a notebook and get `NameError: name 'x' is not defined`. What do you do?

??? success "Answers"
    For the first, check that the kernel is the `.venv` one. For the second, click
    **Run All** so that the cell that defines `x` runs again.

---

**What's next:** [How Git Works](4-how-git-works.md)
