# Committing with Buttons

<p class="need optional" markdown>**Optional** Useful information. Nothing here is required.</p>

!!! goal "Learning goal"
    By the end of this page you will be able to save your work to GitHub without typing commands.
    You need a project that is [already on GitHub](../onboarding/6-first-commit.md).

VS Code has buttons for the Git commands you have learned. They do exactly the same thing, so you
can use either one, or switch between them.

| In the terminal | In VS Code |
|---|---|
| `git status` | Open the **Source Control** panel |
| `git add .` | Click **+** next to **Changes** |
| `git commit -m "message"` | Type the message, and click **Commit** |
| `git push` | Click **Sync Changes** |

To practice, use the script and notebook from [File Layout and Scripts](1-layout.md). If you have
already committed them, add a sentence to your README. Save your files before you start, because
Git only sees what is saved.

## 1. See what changed

Open the **Source Control** panel with `Ctrl+Shift+G`. This is the same on every system: on a Mac,
use `Control`, not `Cmd`. You can also click its icon. The number on the icon is how many files have
changed.

<div class="photo-steps" markdown>

1. Click the icon with a branching line at the left edge of the window.

    ![The left edge of the window, where the Source Control icon has the number 3 on it](../images/overview/source-control-1-open.png)

2. Your changed files are listed under **Changes**.

    ![The Source Control panel with README.md marked M, and script-test.ipynb and scattering.py marked U, under Changes](../images/overview/source-control-2-changes.png)

</div>

Each file has a letter:

| Letter | It means |
|---|---|
| `U` | **Untracked**: a new file that Git is not saving yet |
| `M` | **Modified**: you changed it since the last commit |
| `D` | **Deleted** |
| `A` | **Added**: a new file that is in the box, ready to commit |

Click a file to see what changed. The old version is on the left and yours is on the right. Do
this every time. It is the easiest way to catch a mistake before you save it.

![README.md open side by side. On the left is the old sentence in red, on the right the new one in green](../images/overview/source-control-3-compare.png)

## 2. Put it in the box

Hover over a file and click the **+** next to it. It moves to **Staged Changes**, which is the
staging area, or box, from [How Git Works](../onboarding/4-how-git-works.md#where-your-work-lives).

To add everything at once:

<div class="photo-steps" markdown>

1. Hover over the word **Changes** and click the **+** there.

    ![The mouse over the word Changes, which shows a curved arrow and a plus sign to its right](../images/overview/source-control-4-stage.png)

2. The files are now under **Staged Changes**.

    ![The same three files, now listed under Staged Changes](../images/overview/source-control-5-staged.png)

</div>

To take a file out again, click the **−** next to it.

!!! warning "Do not click the curved arrow"
    The arrow next to the **+** is **Discard Changes**. It throws away your edits and puts back the
    last version you committed. If VS Code asks whether you are sure and you did not mean to do
    this, click **Cancel**.

## 3. Write the message and commit

<div class="photo-steps" markdown>

1. Click the **Message** box at the top of the panel, and type your message.

    ![The Message box with feat: add first scattering script typed in it](../images/overview/source-control-6-message.png)

2. Click **Commit**.

    ![The blue Commit button below the message](../images/overview/source-control-7-commit.png)

</div>

The files disappear from the list. They are saved on your computer.

??? failure "It says there are no staged changes"
    You did not click the **+** first. VS Code offers to add everything for you. Click **Yes** if
    you want all of it, or **Cancel** to choose the files yourself.

??? failure "A tab called `COMMIT_EDITMSG` opened"
    The message box was empty, so VS Code opened a page for you to write one. Close the tab, type
    your message in the box, and click **Commit** again.

## 4. Send it to GitHub

<div class="photo-steps" markdown>

1. The button now says **Sync Changes**. Click it.

    ![The Source Control panel, where the blue button now says Sync Changes](../images/overview/source-control-8-sync.png)

2. If VS Code asks you to confirm, click **OK**. Your box may look a little different.

    ![A box that says This action will pull and push commits from and to origin/main, with the buttons OK, Don't Show Again; Cancel; and OK](../images/overview/source-control-9-confirm.png)

</div>

**Sync** does two things: it gets any new work from GitHub, and then it sends yours. If you work on
one computer, there is nothing to get, so it is the same as `git push`.

Refresh your repository on GitHub to check that your work is there.

??? info "The button says **Publish Branch**"
    Git does not know where to send your work yet. If you have finished
    [Your First Commit](../onboarding/6-first-commit.md#6-connect-and-push), click it. If you have
    not, do that page first.

## Look at your history

At the bottom of the Source Control panel is a section called **Graph**. It lists your commits with
their messages, newest first. Click one to see what changed in it.

This is where good messages pay off.

![The Graph section with five commits. The newest, feat: add first scattering script, is at the top](../images/overview/source-control-10-graph.png)

## When a button gives an error

The error messages in VS Code are short. Run the same step in the terminal, where Git tells you
more:

```bash
git status
```

```bash
git push
```

Then find your message in the notes on [Your First Commit](../onboarding/6-first-commit.md). The
fixes are the same, however you made the commit.

## Check yourself

1. You clicked **Commit**, but your work is not on GitHub. What did you forget?
2. You clicked the **+** next to a file, and then edited the file again. Will the new edit be in
   your commit?

??? success "Answers"
    1. **Sync Changes**. A commit stays on your own computer until you sync or push.
    2. No. The box holds the file as it was when you clicked **+**. The file is now in both lists.
       Click **+** again to add the new edit.

??? info "Learn more"
    - [Source control in VS Code](https://code.visualstudio.com/docs/sourcecontrol/overview)
    - [Staging and committing in VS Code](https://code.visualstudio.com/docs/sourcecontrol/staging-commits)

---

**What's next:** [Reverting a Change](5-reverting-change.md), or go straight to
[Python Basics](../python/index.md) and come back when you have homework to hand in.
