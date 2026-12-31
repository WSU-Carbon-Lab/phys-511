# VS Code and Notebooks

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have run Python code in a notebook, made your first plot, and
    practiced closing your work and coming back to it. You need the `phys-511` folder from
    [the previous page](2-create-project.md). You do not need to understand the code yet.

The order of the steps on this page matters. In particular, open the folder before you do
anything else, because VS Code looks for your packages inside the open folder.

## 1. Open your project folder

1. Open VS Code. If it was already open, quit it and open it again so that it finds the
   tools you just installed.
2. Choose **File → Open Folder**.
3. Go to your home folder, select `phys-511`, and open it. To find your home folder on
   Windows, click the address bar at the top of the window, paste `%USERPROFILE%`, and press
   **Enter**.

Then look at the VS Code window:

<div class="photo-steps" markdown>

1. If VS Code asks whether you trust the authors of the files, click **Yes**. The author is you.

    ![The question Do you trust the authors of the files in this folder, with the Yes button outlined in red](../images/onboarding/vscode-folder-1-trust.png)

2. The panel on the left now shows your project.

    ![The Explorer panel, with PHYS-511 at the top and data, notebooks, pyproject.toml and the other files below it, outlined in red](../images/onboarding/vscode-folder-2-open.png)

</div>

If you see only one item called `phys-511`, you opened the folder above it. Open the folder
again. You can ignore the letter `U` next to some files. It means that Git is not saving them
yet, and you will take care of that on a later page.

## 2. Install two extensions

VS Code does not know about Python until you add it.

Open the Extensions panel with `Ctrl+Shift+X` (Windows, Linux) or `Cmd+Shift+X` (macOS). Then:

<div class="photo-steps" markdown>

1. Search for `Python`. Find the one by **Microsoft**, and click **Install**.

    ![The Extensions panel with Python in the search box, and the Install button of the Microsoft Python extension outlined in red](../images/onboarding/vscode-extension-1-python.png)

2. Search for `Jupyter`, and do the same.

    ![The Extensions panel with Jupyter in the search box, and the Install button of the Microsoft Jupyter extension outlined in red](../images/onboarding/vscode-extension-2-jupyter.png)

</div>

## 3. Select the Python interpreter

The **interpreter** is the Python program that runs your code. Your computer may have more
than one, so tell VS Code to use the one in your project.

You do this in the **Command Palette**, a search box for everything VS Code can do. Open it
with `Ctrl+Shift+P` (Windows, Linux) or `Cmd+Shift+P` (macOS). Then:

<div class="photo-steps" markdown>

1. Type `Python: Select Interpreter`, and click it when it appears in the list.

    ![The Command Palette with Python: Select Interpreter outlined in red](../images/onboarding/vscode-interpreter-1-command.png)

2. Click the one with `.venv` in its name.

    ![The list of interpreters with the .venv entry outlined in red](../images/onboarding/vscode-interpreter-2-choose-venv.png)

</div>

Your list will look a little different, because it shows every Python on your computer.
On Windows, the path ends in `.venv\Scripts\python.exe`.

??? info "Another way to do the same thing"
    When a `.py` file is open, the name of your environment is a button at the bottom right
    of the window. Here it is called `phys-511`, after your project.

    <div class="photo-steps" markdown>

    1. Click the button.

        ![The bottom right of the window with the phys-511 button outlined in red](../images/onboarding/vscode-environment-1-button.png)

    2. Click the one with `uv` and `.venv` next to its name.

        ![The list of environments with the phys-511 entry outlined in red](../images/onboarding/vscode-environment-2-choose-phys-511.png)

    </div>

!!! warning "If `.venv` is not in the list"
    Check that you opened the `phys-511` folder itself. If you did, open a terminal in VS
    Code with **Terminal → New Terminal** and run `uv sync`. Then try again.

## 4. Create a notebook

A **notebook** is a document made of **cells**. Some cells hold code, and their results
appear right below them. Others hold text.

<div class="photo-steps" markdown>

1. In the left panel, right-click the `notebooks` folder and choose **New File**.

    ![The menu that opens on the notebooks folder, with New File outlined in red](../images/onboarding/vscode-new-file-1-menu.png)

2. Type `hello.ipynb` and press **Enter**. The ending `.ipynb` is what makes it a notebook.

    ![The Explorer panel with hello.ipynb typed in the name box under notebooks, outlined in red](../images/onboarding/vscode-new-file-2-name.png)

</div>

## 5. Choose the kernel

The **kernel** is the running copy of Python behind your notebook. It runs each cell and
remembers the results. You choose `.venv` again here because the interpreter is for `.py`
files and VS Code itself, and the kernel is for this one notebook.

<div class="photo-steps" markdown>

1. Click **Select Kernel** at the top right of the notebook.

    ![The top right of the notebook with Select Kernel outlined in red](../images/onboarding/vscode-kernel-1-select-kernel.png)

2. Click **Python Environments...**

    ![The Select Kernel list with Python Environments outlined in red](../images/onboarding/vscode-kernel-2-python-environments.png)

3. Click the one with `.venv` in its name, the same one as before.

    ![The list of Python environments with the .venv entry outlined in red](../images/onboarding/vscode-kernel-3-choose-venv.png)

4. Check the top right again. The button now says `.venv`.

    ![The top right of the notebook, where the button now says .venv](../images/onboarding/vscode-kernel-4-selected.png)

</div>

??? info "Why are there several kernels to choose from?"
    Every project has its own Python and its own packages, so each one can be a kernel. You
    may also see a Python that came with your computer, or Anaconda's `base`. If you
    choose the wrong one, your code may stop with `ModuleNotFoundError`, because that Python
    does not have your packages. The fix is to click the kernel name and choose `.venv`.

    If you need a package that is not in your project yet, `pip install` in a cell does not
    work here. Run `uv add` and the package's name in the terminal.

## 6. Run your first cell

A new notebook has no cells, so add one:

<div class="photo-steps" markdown>

1. Click **+ Code** at the top left of the notebook.

    ![The top left of the notebook with the + Code button outlined in red](../images/onboarding/vscode-cell-1-add-code.png)

2. An empty cell appears below the buttons.

    ![The same notebook, now with one empty cell](../images/onboarding/vscode-cell-2-new-cell.png)

</div>

Click in the cell and type:

<!-- no-check -->
```python
print("Hello, Phys 511!")
```

Press `Shift+Enter`. The result appears below the cell:

```text
Hello, Phys 511!
```

[`print`](https://docs.python.org/3/library/functions.html#print) shows whatever you put
between the parentheses. The quotation marks tell Python that this is text.

### Your first plot

This is a preview. You will build it yourself, one line at a time, in
[Functions](../python/3-functions.md) and [Plotting](../python/4-plotting.md). For now, click
**+ Code** again, copy all of this into the new cell, and press `Shift+Enter`:

```python
import matplotlib.pyplot as plt
import numpy as np


def p_pol(theta):
    theta_rad = np.deg2rad(theta)
    return np.cos(theta_rad) ** 2


theta = np.linspace(0, 180, 200)
p_data = p_pol(theta)

plt.plot(theta, p_data)
plt.xlabel("Scattering angle (degrees)")
plt.ylabel("Relative intensity")
plt.show()
```

![Plot of relative intensity against scattering angle, falling from 1 at 0 degrees to 0 at 90 and rising back to 1 at 180](../images/output/onboarding-first-plot.png)

This is how strongly p-polarized X-rays scatter at each angle, $\cos^2\theta$. At 90° they do
not scatter at all.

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

**Save the notebook.** Notebooks here do not save themselves. Look at the notebook's tab:

<div class="photo-steps" markdown>

1. A dot means that it is not saved yet. Press `Ctrl+S` (Windows, Linux) or `Cmd+S` (macOS).

    ![The hello.ipynb tab with a dot after the name, outlined in red](../images/onboarding/vscode-save-1-dot.png)

2. The dot becomes an **×**. Your work is saved.

    ![The hello.ipynb tab with an x after the name, outlined in red](../images/onboarding/vscode-save-2-saved.png)

</div>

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
[Organizing Your Notebooks](../overview/2-notebooks.md) has more on names, homework and labs.

## Check yourself

- You reopen a notebook and get `ModuleNotFoundError: No module named 'numpy'`. What do
  you check first?
- You reopen a notebook and get `NameError: name 'x' is not defined`. What do you do?

??? success "Answers"
    For the first, check that the kernel is the `.venv` one. For the second, click
    **Run All** so that the cell that defines `x` runs again.

---

**What's next:** [How Git Works](4-how-git-works.md)
