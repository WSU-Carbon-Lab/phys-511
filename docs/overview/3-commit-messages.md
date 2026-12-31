# Writing Commit Messages

<p class="need optional" markdown>**Optional** Useful information. Nothing here is required.</p>

!!! goal "Learning goal"
    By the end of this page you will be able to write a commit message that tells you, months later,
    what you did and why. You need to have made
    [your first commit](../onboarding/6-first-commit.md).

Every commit has a message. It is a note to the person who looks through your history later, and
that is usually you.

## What is the message for?

It is April, and a plot from lab 1 no longer looks right. You look at your history to see what
changed:

=== "Without good messages"

    ```text
    9c1f2ab update
    4e77d10 stuff
    b02c9fe more changes
    71d3a58 final
    ```

=== "With good messages"

    ```text
    9c1f2ab docs: explain the background subtraction in lab 1
    4e77d10 fix: convert the angle to radians before fitting
    b02c9fe feat: fit the first two peaks in lab 1
    71d3a58 chore: add raw data for lab 1
    ```

Compare the two tabs. In the second, you can guess which commit to look at before you open
anything.

Git already records *what* changed, line by line. The message adds what Git cannot know: what you
were trying to do, and why.

## The format

Many programmers use a format called
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). A message has a **type**,
a colon, a space, and a short description:

```text
feat: add gold form factor plot
```

These five types cover almost everything you will do in this course:

| Type | Use it when you | Example |
|---|---|---|
| `feat` | Add something new: an analysis, a plot, a function | `feat: add p-polarized scattering function` |
| `fix` | Correct something that was wrong | `fix: use radians in the scattering function` |
| `docs` | Change only explanations or the README | `docs: explain why the peak is at 90 degrees` |
| `refactor` | Reorganize code, and the results stay the same | `refactor: move p_pol to scattering.py` |
| `chore` | Do upkeep: packages, settings, raw data | `chore: add scikit-image package` |

`feat` is short for *feature*. If you cannot decide, use `feat` for new work and `fix` for
corrections.

??? info "Adding which part of the project it belongs to"
    You can put a word in parentheses after the type. It is optional, and it helps when you have
    several labs:

    ```text
    feat(lab1): fit the first two peaks
    ```

??? info "Why do programmers use this?"
    Everyone on a team writes messages the same way, and programs can read them. For example, a
    program can collect every `feat` and `fix` into a list of what is new in a release. You will see
    this format in many projects on GitHub.

## Writing the description

- **Start with a verb, as if giving an order:** `add`, `fix`, `move`, `explain`. A good
  message completes the sentence "This commit will…".
- **Be specific.** `fix: correct the units of q` is better than `fix: fix bug`.
- **Keep it to one short line**, about 50 to 70 characters.
- **Describe one thing.** If you need the word "and", you may have two commits.

The last point is also about *when* to commit. Commit each time you finish one thing, and the
message is easy to write.

## Use it

It is the same command as before, with a better message:

```bash
git commit -m "feat: add first scattering script"
```

To read your history in the terminal, newest first:

```bash
git log --oneline
```

If the list fills the window and ends with `:`, press `q` to leave it.

Your older messages do not have a type. Leave them as they are. If you like the format, use it from now
on. Git accepts any message.

??? info "I made a typo in my last message"
    If you have **not pushed yet**, write the message again:

    ```bash
    git commit --amend -m "feat: add first scattering script"
    ```

    If you have pushed, leave it. A typo in a message does no harm.

## Try it yourself

Write a message for each of these:

1. You added a plot of the scattering from strontium.
2. You found that you had used degrees where the function needs radians, and corrected it.
3. You moved a function from a notebook to a script. It still gives the same results.
4. You wrote a paragraph that explains your fit.

??? success "Possible answers"
    Yours can be worded differently. The types should match.

    1. `feat: add plot of strontium form factors`
    2. `fix: convert angle to radians`
    3. `refactor: move load_form_factors to a script`
    4. `docs: explain the choice of fit range`

---

**What's next:** [Committing with Buttons](4-source-control.md)
