# Your First Commit

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page your project will be on GitHub, and you will have practiced the steps
    for saving your work. You need the notebook you made in
    [VS Code and Notebooks](3-vscode-notebooks.md), and a working
    [connection to GitHub](5-connect-github.md#6-test-it).

You are doing this before any real work so that connection problems show up today, and not when
you are in a hurry.

**Errors are normal here.** Under each step there are closed notes with the errors that people
meet at that point. If your message matches one, open it and follow the fix. None of the fixes
delete your files.

Open `phys-511` in VS Code, and open a terminal with **Terminal → New Terminal**. It starts
in the right folder.

## 1. Tidy up

**Write a README.** Open `README.md` by clicking on the file in the **Explorer**. It is an empty file at first. Add a line or two with some explanatory text on what this project is about:

```markdown
# Phys 511

My notebooks and analysis for Physics 511.
```

**Tell Git what to ignore.** Open `.gitignore`. uv has already listed `.venv`, so your
packages will not be uploaded. Add these lines at the end:

```text
# Notebook and macOS leftovers
.ipynb_checkpoints/
.DS_Store
```

Save both files.

## 2. Look

```bash
git status
```

```text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore
	.python-version
	README.md
	notebooks/
	pyproject.toml
	src/
	uv.lock

nothing added to commit but untracked files present (use "git add" to track)
```

??? failure "I got `fatal: not a git repository`"
    Your terminal is in the wrong folder. Go to your project, then try again:

    ```bash
    cd ~/phys-511
    ```

**Untracked** means Git can see these files but is not saving them yet. `.venv` is missing
from the list, which is what you want. So is `data`, because Git ignores empty folders.

## 3. Add

The dot means "everything in this folder":

```bash
git add .
```

Run `git status` again. The same files are now listed under **Changes to be committed**,
and folders are listed file by file. They are in the box.

??? failure "I got a warning: `LF will be replaced by CRLF`"
    This is common on Windows. It is about how lines end in text files, and it is harmless.
    You can continue.

??? failure "I added a file by mistake"
    Take it out of the box. The file itself stays on your computer. Before your first commit:

    ```bash
    git rm --cached path/to/file
    ```

    After your first commit, use this instead:

    ```bash
    git restore --staged path/to/file
    ```

## 4. Commit

```bash
git commit -m "Set up project and first notebook"
```

The text after `-m` is the **message**. Leave a brief message on what you did in this new version of your code, so that you can find it later.
`Add gold form factor plot` is useful. `stuff` is not.

Git prints something like this, then a line for each of the other files:

```text
[main (root-commit) fa51ae6] Set up project and first notebook
 7 files changed, 1516 insertions(+)
 create mode 100644 .gitignore
```

This means it **worked**. Your numbers will be different. Your work is now saved on your
computer.

??? failure "I got `Please tell me who you are` or `configured automatically`"
    Git needs your name and email. Run these with your own details:

    ```bash
    git config --global user.name "Your Name"
    ```

    ```bash
    git config --global user.email "your.email@example.com"
    ```

    If Git said `Please tell me who you are`, commit again. If it said that your name and email
    `were configured automatically`, it did commit, but with a name it guessed. Correct it:

    ```bash
    git commit --amend --reset-author --no-edit
    ```

??? failure "I got `nothing added to commit` or `no changes added to commit`"
    You skipped `git add`. Run it, then commit again:

    ```bash
    git add .
    ```

??? failure "I got `nothing to commit, working tree clean`"
    Everything is already saved. If you expected changes, check that you saved the file in VS
    Code. A dot next to the file name means it is not saved.

??? failure "A strange text screen opened"
    You left out `-m`, so Git opened an editor for you to write the message. It is probably
    [Vim](https://www.vim.org/). To leave it:

    1. Press `Esc`.
    2. Type `:q!` and press **Enter**.

    Then commit again, with `-m` and a message.

Next, create a place for your work on GitHub.

## 5. Create an empty repository on GitHub

A **repository**, or repo, is a project stored on GitHub.

Go to **[github.com/new](https://github.com/new)** and fill in the form. The parts that are not shown
here can stay as they are.

<div class="photo-steps" markdown>

1. For **Repository name**, type `phys-511`.

    ![The Repository name box outlined in red, with phys-511 typed in it](../images/onboarding/github-repo-1-name.png)

2. Choose **Private**, so that your work is not public.

    ![The visibility menu, set to Private, outlined in red](../images/onboarding/github-repo-2-private.png)

3. **Leave these off:** no README, no .gitignore and no license.

    ![The README switch set to Off, and the menus set to No .gitignore and No license, all outlined in red](../images/onboarding/github-repo-3-all-off.png)

4. Click **Create repository**.

    ![The green Create repository button outlined in red](../images/onboarding/github-repo-4-create.png)

</div>

!!! warning "Why leave everything off?"
    You already have a README and a `.gitignore`. If GitHub creates its own, the two copies
    disagree and your push is rejected.

## 6. Connect and push

GitHub now shows a page with your repository's address near the top:

<div class="photo-steps one-column" markdown>

1. Click **SSH**.

    ![The top of the new repository page with the SSH button outlined in red](../images/onboarding/github-address-1-click-ssh.png)

2. The address now starts with `git@github.com:`. The word after it is your username.

    ![The same page with the address git@github.com:HarlanHeilman/phys-511.git outlined in red](../images/onboarding/github-address-2-copy.png)

</div>

The page also lists many commands. You need only to execute the three shown below in the vsCode terminal. In the first one, replace
`your-username` with your GitHub username, so that it matches the address on your page:

```bash
git remote add origin git@github.com:your-username/phys-511.git
```

This tells Git where your repository is, and gives that address the nickname `origin`.

```bash
git branch -M main
```

This makes sure your line of work is called `main`.

```bash
git push -u origin main
```

This sends it. The `-u` tells Git to remember where to send your work, so from now on
`git push` is enough.

**Refresh the page on GitHub.** Your files are there, and your README is on the front page.
If so, skip to [step 7](#7-do-it-again).

If you got an error, open the note that matches it:

??? failure "I got `Permission denied (publickey)`"
    GitHub does not recognize your computer. Go back to
    [Connect to GitHub](5-connect-github.md#6-test-it) and run the test there.
    If the test works but the push still fails, bring it to class.

??? failure "I got `remote origin already exists`"
    You already ran `git remote add`. In case the address was wrong, set it again:

    ```bash
    git remote set-url origin git@github.com:your-username/phys-511.git
    ```

??? failure "I got `Repository not found`"
    The address has a mistake in it, or the repository does not exist yet. See what Git is
    using, and compare it with your page on GitHub:

    ```bash
    git remote -v
    ```

    To correct it:

    ```bash
    git remote set-url origin git@github.com:your-username/phys-511.git
    ```

??? failure "It asked for a username and password"
    Your address starts with `https://`, which does not use your SSH key. Switch to the one
    that starts with `git@`:

    ```bash
    git remote set-url origin git@github.com:your-username/phys-511.git
    ```

??? failure "I got `src refspec main does not match any`"
    You have not made a commit yet, or your branch is not called `main`. Fix both. If the
    second command says there is nothing to commit, that is fine:

    ```bash
    git add .
    ```

    ```bash
    git commit -m "First commit"
    ```

    ```bash
    git branch -M main
    ```

    ```bash
    git push -u origin main
    ```

??? failure "I got `[rejected] main -> main (fetch first)`"
    GitHub probably made a README or `.gitignore` when you created the repository. The
    simplest fix is to start with an empty one:

    1. Go to [github.com/new](https://github.com/new) and create a repository with a different
       name, such as `phys-511-work`. Leave the README, .gitignore and license off.
    2. Give your project the new address, and push:

    ```bash
    git remote set-url origin git@github.com:your-username/phys-511-work.git
    ```

    ```bash
    git push -u origin main
    ```

## 7. Do it again

The second time is the routine you will use all semester. Close VS Code, open it again, and
open `hello.ipynb`. 

Add a new text cell that says one thing you want to learn in this course,
and save the notebook. Then in the terminal execute the following commands:

```bash
git status
```

```bash
git add .
```

```bash
git commit -m "Add course goal to first notebook"
```

```bash
git push
```

Refresh GitHub, click `notebooks`, then `hello.ipynb`. Your new cell is there.
Now click **History**, at the top right, above the notebook. Both of your saves are listed,
with their messages. Git has kept both versions with your message regarding the change that was made.

## When should I commit?

Commit when you have something you would be sorry to lose: a function that works, a plot
that looks right, or the end of a class. Several small commits are better than one big one.

??? info "Can I do this with buttons?"
    Yes. The **Source Control** panel in VS Code has buttons for the same steps. Learn the
    commands first, because the error messages and the help you find online use them. Then see
    [Committing with Buttons](../overview/4-source-control.md).

## If something goes wrong later

These come up once you have been using Git for a while. Start with `git status`, which often
tells you what to do.

??? failure "`The current branch main has no upstream branch`"
    Git does not know where to send your work yet. You only do this once:

    ```bash
    git push -u origin main
    ```

??? failure "`[rejected] main -> main (fetch first)`, and it worked before"
    GitHub has work that your computer does not. Perhaps you used another computer, or edited
    a file on the website. Commit your own work first, then get the new work
    from GitHub:

    ```bash
    git pull --rebase
    ```

    ```bash
    git push
    ```

    If `git pull` says `You have unstaged changes`, commit them and try again.

??? failure "`CONFLICT (content): Merge conflict in ...`"
    The same part of a file changed in two places, and Git wants you to choose. Do not run
    `git add .` now, because it can save a broken notebook. Go back to where you were before the
    pull:

    ```bash
    git rebase --abort
    ```

    Your work is safe on your computer, but it is not on GitHub yet, and `git push` will still
    be refused. Stop here and ask for help, because conflicts in notebooks are hard to fix by
    hand. [How conflicts work](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts).

??? failure "I committed too early"
    If you have **not pushed yet**, undo the commit. Your files stay as they are:

    ```bash
    git reset --soft HEAD~1
    ```

    If Git says `ambiguous argument 'HEAD~1'`, this is your only commit, and this command cannot
    undo it. Leave it as it is, make your changes, and commit again.

??? failure "`this exceeds GitHub's file size limit of 100.00 MB`"
    If the file was in your latest commit, undo the commit and take the file out of the box:

    ```bash
    git reset --soft HEAD~1
    ```

    ```bash
    git restore --staged data/big-scan.h5
    ```

    Add the file's name to `.gitignore`, so that it is not added again. Then run `git add .`,
    commit, and push.

    If Git says `ambiguous argument 'HEAD~1'`, or the file is in an older commit, stop and bring
    it to class. Your files are safe.

!!! warning "Two things to avoid"
    - **Do not use `--force`** because a website told you to. It can erase work on GitHub.
    - **Do not delete the `.git` folder.** It is your entire history.

**Still stuck?** Copy the command you ran and everything it printed, and bring both to class.
[Dangit, Git!?!](https://dangitgit.com/) and
[GitHub's SSH troubleshooting guide](https://docs.github.com/en/authentication/troubleshooting-ssh)
cover more situations.

---

You now have a working setup and a backed-up project.

**What's next:** [Python Basics](../python/index.md). If you want tips on organizing your files and
notebooks first, see [Working in Your Project](../overview/index.md), which is optional.
