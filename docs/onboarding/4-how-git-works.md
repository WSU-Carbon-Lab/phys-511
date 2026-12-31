# How Git Works

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will be able to say what Git and GitHub do, and what the four
    commands you will use all semester are for.

!!! warning "Do not run any Git commands on this page"
    **Just read.** This page is background, so that you know how Git works before you use it. You
    will connect to GitHub on the next page, and then we will walk through an example commit
    together, one command at a time.

## Why use it?

You may have seen a folder like this:

```text
homework.ipynb
homework_v2.ipynb
homework_v2_FINAL.ipynb
homework_v2_FINAL_really.ipynb
```

**Git** replaces this. You keep one file, and Git remembers every version you choose to
save, with a note saying what changed. **GitHub** is a website that keeps a copy of that
history, so you can share it and so that a lost laptop does not mean lost work. You will not
hand in homework through GitHub. It is there for your own backup and history.

## Where your work lives

Your work is copied through four places, one command at a time. Your files stay in your folder
the whole time:

```mermaid
flowchart TD
    A[Your folder] -->|git add| B[Staging area]
    B -->|git commit| C[History]
    C -->|git push| D[GitHub]
```

- **Your folder** holds the files you edit.
- The **staging area** holds what you have chosen for the next save.
- The **history** is every save you have made, on your own computer.
- **GitHub** has a copy of that history online. Unlike Google Drive, it gets nothing until you
  run `git push`.

Think of mailing a package. `git add` puts things in the box, which is the staging area.
`git commit` seals the box and writes a label on it. `git push` sends a copy to GitHub.

## The four commands

| Command | What it does |
|---|---|
| [`git status`](https://git-scm.com/docs/git-status) | Shows what has changed and what is in the box. It never changes anything. |
| [`git add`](https://git-scm.com/docs/git-add) | Puts changes in the box |
| [`git commit`](https://git-scm.com/docs/git-commit) | Saves the box to your history, with a message |
| [`git push`](https://git-scm.com/docs/git-push) | Sends your saved history to GitHub |

## The routine

You will repeat these steps every time you finish a piece of work:

```mermaid
flowchart TD
    A[Edit and save your files] --> B["git status\nWhat changed?"]
    B --> C["git add .\nPut it in the box"]
    C --> D["git status\nIs the right work in the box?"]
    D --> E["git commit -m 'what I did'\nSave it"]
    E --> F["git push\nSend it to GitHub"]
    F --> A
```

If you lose your place, run `git status`. It tells you where you are, and often tells you
which command to run next.

## Check yourself

1. You ran `git commit`, but your work is not on GitHub. Why?
2. Which command is always safe to run?

??? success "Answers"
    1. A commit is saved on your own computer. It reaches GitHub when you run `git push`.
    2. `git status`. It only looks.

??? info "Learn more"
    - [Git's own short videos](https://git-scm.com/videos)
    - [GitHub's introduction to Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git)
    - [Pro Git](https://git-scm.com/book/en/v2), a free book. The first two chapters cover
      everything in this course.

---

**What's next:** [Connect to GitHub](5-connect-github.md)
