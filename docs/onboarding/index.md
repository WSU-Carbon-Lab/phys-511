# Getting Set Up

<p class="need required" markdown>**Required** Do every page in this section, in order. The lessons depend on it.</p>

!!! goal "Learning goals"
    By the end of this section you will have run your first Python notebook and saved it to
    GitHub. You do not need any experience with Python, Git or the terminal.

You will set up four tools. Each one has a single job:

| Tool | Its job |
|---|---|
| [Python](https://docs.python.org/3/tutorial/) | The language you write your analysis in |
| [uv](https://docs.astral.sh/uv/) | Installs Python and the packages you need |
| [VS Code](https://code.visualstudio.com/docs) | The editor where you write and run code |
| [Git](https://git-scm.com/) and [GitHub](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git) | Save the history of your work, and keep a copy online |

## Pages in this section

1. [Install the Tools](1-install-tools.md)
2. [Create Your Project](2-create-project.md)
3. [VS Code and Notebooks](3-vscode-notebooks.md)
4. [How Git Works](4-how-git-works.md)
5. [Connect to GitHub](5-connect-github.md)
6. [Your First Commit](6-first-commit.md), with fixes for common Git errors

Work through them in order, and finish them before you start the Python lessons. You only do
this setup once.

??? info "If you have used Google Colab"
    A few things are different here:

    - Your files are on your own computer, not in Google Drive.
    - Notebooks do not save themselves. You save them with `Ctrl+S` or `Cmd+S`.
    - Saving is not a backup. `git push` puts a copy on GitHub.
    - You add packages with `uv add` in the terminal, not with `pip install` in a cell.
    - Your code runs on your computer, with the Python in your project's `.venv` folder, and
      not on Google's servers.

!!! tip "If you get stuck"
    Read the last line of the error message first. It usually says what went wrong. If it
    does not make sense, copy the whole message and bring it to class.

---

**What's next:** [Install the Tools](1-install-tools.md)
