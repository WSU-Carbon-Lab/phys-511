# Install the Tools

You need three programs: VS Code, Git and uv. You do not need to install Python yourself.
uv does that for you on the next page.

## Install VS Code

Download [VS Code](https://code.visualstudio.com/download) and run the installer. On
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
    each one.

    Other websites often put a `$` or `>` in front of a command. That symbol stands for
    the terminal's own prompt. **Do not type it.**

## Install Git

First check whether you already have it:

```bash
git --version
```

If you see a version number, skip to [Introduce yourself to Git](#introduce-yourself-to-git).
Otherwise:

=== "Windows"
    ```powershell
    winget install --id Git.Git -e --source winget
    ```

    If `winget` is not found, use the [Git for Windows installer](https://git-scm.com/install/windows)
    and accept the default options.

=== "macOS"
    ```bash
    xcode-select --install
    ```

    A window opens. Click **Install** and wait for it to finish.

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

## Install uv

=== "Windows"
    ```powershell
    powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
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
