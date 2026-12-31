# Install the Tools

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have VS Code, Git and uv installed, and you will have typed
    your first commands in a terminal. You need a computer you can install programs on.

You do not need to install Python yourself. uv does that for you on the next page.

## Install VS Code

Download [VS Code](https://code.visualstudio.com/download) and run the installer. On
Windows, choose the **User Installer**, which does not need an administrator password. On
macOS, drag it into your **Applications** folder.

## Open a terminal

The other two tools are installed by typing commands into a **terminal**, a window where
you type an instruction and press **Enter** to run it.

=== "Windows"
    Open the Start menu, type `PowerShell`, and open **Windows PowerShell** or
    **Terminal**.

=== "macOS"
    Press `Cmd+Space`, type `Terminal`, and press **Enter**.

=== "Linux"
    Open the application called **Terminal**. On Ubuntu you can press `Ctrl+Alt+T`.

!!! note "How to read commands in this tutorial"
    Copy commands exactly as they are shown, one line at a time, and press **Enter** after
    each one. If a command has words like `"Your Name"` in it, replace the words inside the
    quotation marks with your own, and keep the marks.

    Other websites often put a `$` or `>` in front of a command. That symbol stands for
    the terminal's own prompt. **Do not type it.**

## Install Git

First check whether you already have it:

```bash
git --version
```

If you see a version number, skip to [Introduce yourself to Git](#introduce-yourself-to-git).
If you see an error such as `not recognized` or `command not found`, Git is not installed yet.
That is expected. Install it:

=== "Windows"
    ```powershell
    winget install --id Git.Git -e --source winget
    ```

    If it asks you to agree to terms, type `Y` and press **Enter**. If Windows asks for
    permission to make changes, choose **Yes**.

    If `winget` is not found, use the [Git for Windows installer](https://git-scm.com/install/windows)
    and accept the default options.

=== "macOS"
    ```bash
    xcode-select --install
    ```

    A window opens. Click **Install** and wait for it to finish. This can take a while.

=== "Linux"
    On Ubuntu or Debian:

    ```bash
    sudo apt install git
    ```

    For other systems, see the [Git download page](https://git-scm.com/install/linux).

**Close the terminal and open a new one**, then run `git --version` again. A terminal only
finds programs that were installed before it was opened.

## Introduce yourself to Git

Git puts your name on the work you save. Tell it who you are, using the email address you
will use for GitHub:

```bash
git config --global user.name "Your Name"
```

```bash
git config --global user.email "your.email@example.com"
```

Then set the name Git gives to the main line of your work, so it matches GitHub:

```bash
git config --global init.defaultBranch main
```

These commands print nothing when they work. In a terminal, silence usually means success.

Check that Git has your real name, and not `Your Name`:

```bash
git config --global user.name
```

## Install uv

=== "Windows"
    ```powershell
    powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
    ```

    If you see red text about an execution policy, or about scripts being disabled, use this
    instead:

    ```powershell
    winget install --id=astral-sh.uv -e
    ```

=== "macOS"
    ```bash
    curl -LsSf https://astral.sh/uv/install.sh | sh
    ```

=== "Linux"
    ```bash
    curl -LsSf https://astral.sh/uv/install.sh | sh
    ```

Close the terminal, open a new one, and check:

```bash
uv --version
```

If the command is not found, see the
[uv installation guide](https://docs.astral.sh/uv/getting-started/installation/).

??? info "Why uv, and not pip or conda?"
    [pip](https://pip.pypa.io/) installs packages but does not install Python.
    [conda](https://docs.conda.io/) does both but is slower and larger. uv does both
    quickly, and it records exactly what you installed so that someone else can recreate
    it. You will see all three in other tutorials.

??? info "I already have Anaconda"
    Leave it installed. uv keeps your project separate from it. If your prompt starts with
    `(base)`, that is Anaconda, and it is harmless. For this course, add packages with
    `uv add`, which is on the next page, and not with `conda` or `pip`.

## Check yourself

Both of these should print a version number:

```bash
git --version
```

```bash
uv --version
```

---

**What's next:** [Create Your Project](2-create-project.md)
