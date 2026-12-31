# Create Your Project

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have a project folder with Python and every package for this
    course, and you will know what each file in it is for. You need the tools from
    [the previous page](1-install-tools.md).

A **project** is a folder that holds your code, your data, and a list of the packages your
code needs. You will use one project, called `phys-511`, for the whole course.

## Go to your home folder

A terminal is always "in" one folder. `cd` means *change directory*, and `~` is short for
your home folder:

```bash
cd ~
```

To see which folder you are in at any time, run `pwd` (*print working directory*). Note if you search terminal navigation commands (in Windows add 'powershell'), you can learn about many useful terminal commands.

If you're on Windows, your home folder path should look something like this: `C:\Users\YourUserName`

!!! warning "Avoid folders that sync to the cloud"
    Do not put the project inside OneDrive, iCloud Drive, Dropbox or Google Drive. They try
    to sync thousands of small package files, which is slow and can break the project. On
    many computers **Documents** and **Desktop** are synced. GitHub will be your backup.

## Create it

Run this command only once:

```bash
uv init --package --python 3.13 phys-511
```

This makes a folder called `phys-511`. Move into it:

```bash
cd phys-511
```

Run `pwd` to check. The path should end in one `phys-511`, such as
`C:\Users\your-name\phys-511` on Windows or `/Users/your-name/phys-511` on macOS.

From now on, run every command from inside this folder. A new terminal starts in your home
folder, so run `cd ~/phys-511` first.

## Add packages

Python on its own knows little about arrays or plots. Those come from **packages**, code
that other people have written and shared. Add the ones for this course:

```bash
uv add numpy scipy pandas matplotlib ipykernel "ezfit>=0.5"
```

It prints a long list of packages. That is normal.

| Package | What you will use it for |
|---|---|
| [NumPy](https://numpy.org/doc/stable/user/absolute_beginners.html) | Arrays of numbers, and math on them |
| [SciPy](https://docs.scipy.org/doc/scipy/tutorial/) | Fitting, peak finding and other scientific tools |
| [pandas](https://pandas.pydata.org/docs/getting_started/) | Tables of data |
| [Matplotlib](https://matplotlib.org/stable/users/explain/quick_start.html) | Plots |
| [ezfit](https://pypi.org/project/ezfit/) | Fitting equations to data. Written for this course. |
| [ipykernel](https://ipykernel.readthedocs.io/) | Lets VS Code run notebooks in this project |

Check that they work. `uv run` runs something using this project's Python:

```bash
uv run python -c "import numpy, scipy, pandas, matplotlib, ezfit; print('All packages OK')"
```

```text
All packages OK
```

The first time, this can take a while, and you may also see a line about a font cache.

## Add folders for your work

```bash
mkdir notebooks
```

```bash
mkdir data
```

Windows prints a small table after each one. That is fine.

`notebooks` is for the code you write in class. `data` is for the measurements you load.

## What is everything in this folder?

uv created several files. You will rarely edit most of them, but you should know what they
are for.

| Name | What it is for | Do you edit it? |
|---|---|---|
| `notebooks/` | Your notebooks | **Yes, all the time** |
| `data/` | Your data files | Add files to it |
| `README.md` | The front page of your project on GitHub. It starts empty. | Yes |
| `src/phys_511/` | Python code you want to reuse in several notebooks | Later |
| `pyproject.toml` | Your project's name and the packages it needs | No, `uv add` does |
| `uv.lock` | The exact version of every package installed | Never |
| `.python-version` | Which version of Python to use | Rarely |
| `.gitignore` | Files that Git should leave alone | Once, on a later page |
| `.venv/` | Python and your packages: the **virtual environment** | Never |
| `.git/` | Git's history of your project | Never |

On macOS, Finder hides names that start with a dot, and most Linux file managers do too.
The files are still there.

??? info "What is a virtual environment?"
    It is a private copy of Python and its packages that belongs to one project. Two
    projects can then use different versions of the same package without breaking each
    other. If yours ever breaks, delete the `.venv` folder and run `uv sync`. uv rebuilds
    it from `uv.lock`.
    [More about virtual environments](https://docs.astral.sh/uv/pip/environments/).

??? info "When would I use `src`?"
    Not yet. In a few weeks you may find yourself copying the same function into every
    notebook. When that happens, put it in a file such as `src/phys_511/scattering.py`,
    and any notebook in the project can use it:

    ```text
    from phys_511.scattering import my_function
    ```

    [File Layout and Scripts](../overview/1-layout.md) shows how, step by step. uv calls this
    layout a [package](https://docs.astral.sh/uv/concepts/projects/init/).

??? info "What about a LICENSE file?"
    A license tells other people what they may do with your code. uv does not create one,
    and coursework does not need one. If you publish code later,
    [choosealicense.com](https://choosealicense.com/) helps you pick.

## Check yourself

- Which folder will your notebooks go in?
- You want to use a new package. Do you edit `pyproject.toml`, or run a command?

??? success "Answers"
    Notebooks go in `notebooks/`. To add a package, run `uv add` followed by its name. uv
    updates `pyproject.toml` for you.

---

**What's next:** [VS Code and Notebooks](3-vscode-notebooks.md)
