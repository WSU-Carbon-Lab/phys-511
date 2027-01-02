# Connect to GitHub

<p class="need required" markdown>**Required**</p>

!!! goal "Learning goal"
    By the end of this page you will have a GitHub account, and your computer will be able to send
    work to it. You need an email address, and Git from
    [Install the Tools](1-install-tools.md#install-git).

GitHub needs to know that your computer is allowed to change your account. You prove it
with an **SSH key**, which you set up once on each computer you use.

## 1. Create an account

Sign up at [github.com](https://github.com/signup), or sign in if you have an account. Use
the same email address you gave Git.

## 2. Check for an existing key

An SSH key is a pair of files. The **private key** stays on your computer. The **public
key**, whose name ends in `.pub`, is the one you give to GitHub.

Open a terminal in VS Code with the menue item **Terminal → New Terminal**. It is the same kind of terminal
as before, and it starts in your project folder. The line where you type shows `phys-511`:

![The terminal at the bottom of VS Code, with phys-511 outlined in red](../images/onboarding/vscode-terminal-1-prompt.png)

??? failure "Windows shows red text: `running scripts is disabled on this system`"
    You can ignore this. VS Code tried to turn on your virtual environment, and Windows
    blocked the script. `uv run` and `git` still work.

See whether you already have a pair:

```bash
ls ~/.ssh
```

- If you see `id_ed25519` and `id_ed25519.pub`, you already have a key. **Skip to step 4.**
- If you see an error, or those names are not there, continue with step 3.

## 3. Create a key

Use your own email address here:

```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

It asks three questions. **Press Enter for each one** to accept the default:

| It asks | What to do |
|---|---|
| `Enter file in which to save the key` | Press **Enter**. Git looks for the default name, so do not change it. |
| `Enter passphrase` | Press **Enter** for none, or type one for more security. Nothing appears as you type. |
| `Enter same passphrase again` | The same as before |

!!! warning "If it says the file already exists"
    Type `n` and press **Enter**. You already have a key, and replacing it would disconnect
    anything that uses it. Go to step 4.

## 4. Copy the public key

=== "Windows"
    ```powershell
    Get-Content ~/.ssh/id_ed25519.pub | Set-Clipboard
    ```

    Nothing is printed. The key is now on your clipboard, as if you had copied it.

=== "macOS"
    ```bash
    pbcopy < ~/.ssh/id_ed25519.pub
    ```

    Nothing is printed. The key is now on your clipboard, as if you had copied it.

=== "Linux"
    ```bash
    cat ~/.ssh/id_ed25519.pub
    ```

    Select the whole line that is printed and copy it.

A public key is one long line that looks like this:

```text
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...many more characters... your.email@example.com
```

!!! warning "Keep the private key private"
    If what you copied starts with `-----BEGIN OPENSSH PRIVATE KEY-----`, it is the wrong
    file. Copy the one that ends in `.pub`. Never send the private key to anyone.

## 5. Paste it into GitHub

Go straight to **[github.com/settings/ssh/new](https://github.com/settings/ssh/new)**.
GitHub may ask for your password. You will see a short form:

<div class="photo-steps" markdown>

1. In **Title**, type a name for this computer, such as `My laptop`. Leave **Key type** as it is.

    ![The form with the Title box outlined in red and My laptop typed in it](../images/onboarding/github-key-1-title.png)

2. Click in the **Key** box and paste, with `Ctrl+V` or `Cmd+V`. It should start with `ssh-ed25519`.

    ![The Key box outlined in red, with a public key that starts with ssh-ed25519 pasted in it](../images/onboarding/github-key-2-paste.png)

3. Click **Add SSH key**.

    ![The green Add SSH key button outlined in red](../images/onboarding/github-key-3-add.png)

4. Your key is now in the list, under the name you gave it.

    ![The list of SSH keys with the new key, My laptop, outlined in red](../images/onboarding/github-key-4-in-list.png)

</div>

??? info "How to find this page from the GitHub menus"
    Click your picture at the top right, then **Settings**, then **SSH and GPG keys** in the
    left sidebar, then **New SSH key**.

## 6. Test it

```bash
ssh -T git@github.com
```

The first time, it says that the authenticity of the host can't be established, and asks
whether to continue. Type `yes` and press **Enter**. You should then see:

```text
Hi your-username! You've successfully authenticated, but GitHub does not provide shell access.
```

This means it **worked**. The part about shell access is normal.

??? failure "I got `Permission denied (publickey)`"
    GitHub does not recognize your computer. Look at your keys again:

    ```bash
    ls ~/.ssh
    ```

    - **If `id_ed25519.pub` is not listed,** go back to [step 3](#3-create-a-key).
    - **If it is listed,** GitHub may not have it. Repeat [step 4](#4-copy-the-public-key) and
      [step 5](#5-paste-it-into-github).
    - **If you gave the key a different name,** Git cannot find it. The simplest fix is to
      make a new one with the default name.

??? info "Is it safe to type `yes`?"
    Your computer is showing you the fingerprint of the server it reached. To be sure it is
    really GitHub, compare it with
    [GitHub's published fingerprints](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints).

[GitHub's full guide to SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
covers less common setups.

---

**What's next:** [Your First Commit](6-first-commit.md)
