---
layout: page
title: Install systems42
lede: Two commands add the Starter Kit to a new or existing repository.
description: "Install the systems42 Starter Kit on macOS, Linux or Windows, in a new project or an existing Git repository."
permalink: /start/install/
toc:
  - {title: Requirements, id: requirements}
  - {title: Install, id: install}
  - {title: Commit and start, id: commit-and-start}
  - {title: Other ways to install, id: other-ways-to-install}
  - {title: When something goes wrong, id: when-something-goes-wrong}
---

This page is for you if you use Git and a coding agent already. If not, [start without a terminal](without-a-terminal.md): your agent does the installation for you.

## Requirements

- Git
- Python 3.12 or newer, with PyYAML: `python3 -m pip install PyYAML`, on Windows `py -3 -m pip install PyYAML`
- An agent that reads `AGENTS.md` and skills, such as Claude Code, Codex, OpenCode or GitHub Copilot

## Install

First choose the target:

| You want to | Target |
|---|---|
| try systems42 with the [tutorial](your-first-requirement.md) | a new practice project: `--target bookshop --init` |
| use it in a new project | `--target my-project --init` |
| use it in an existing Git repository | `--target my-project`, the root of the repository |

With `--init`, the installer creates the folder and the repository.

Run this in the folder that holds your projects. The installer fetches the latest stable Starter Kit. The commands show an existing repository, so put your own target in.

**macOS and Linux**

```sh
curl -fsSLO https://github.com/systems42-org/systems42/releases/latest/download/install.py
python3 install.py install --target my-project
```

**Windows (PowerShell)**

```powershell
Invoke-WebRequest https://github.com/systems42-org/systems42/releases/latest/download/install.py -OutFile install.py
py -3 install.py install --target my-project
```

What it changes in an existing repository:

- It adds `sys42/` and the skills in `.agents/skills/` and `.claude/skills/`.
- It adds a marked block to `AGENTS.md`. Your own text stays.
- It creates `CLAUDE.md` if there is none. **If you have one, add the line `@AGENTS.md` to it,** or Claude Code will not find systems42.

## Commit and start

Go to the folder you installed into, for the tutorial with `cd bookshop`. Commit the installation on its own, so that it stays apart from what the agent writes later. In an existing repository, look at the staged files before you commit: `.agents/` and `.claude/` may hold changes of your own.

```sh
git add .agents .claude .gitignore AGENTS.md CLAUDE.md sys42
git status
git commit -m "Install systems42"
```

Start a new agent session in the root of the repository, not in `sys42/`. Then go on:

- in the practice project with [Your first requirement](your-first-requirement.md)
- in a real project with [Set up your own project](set-up-your-project.md)

## Other ways to install

- **A particular release:** add `--release` and its tag, for example `--release v0.8.0`.
- **From the ZIP,** for a new project: extract `systems42-starter-kit.zip` from the [latest release](https://github.com/systems42-org/systems42/releases/latest) into a new folder and run `git init` there.
- **Through a skill:** extract `sys42-install.zip` from the same page into `~/.claude/skills/` (Claude Code) or `~/.agents/skills/` (Codex). Then ask your agent to install systems42 and name the target. The skill checks the downloads against their checksums.

## When something goes wrong

| What you see | What to do |
|---|---|
| `is not a Git repository` | Run `git init` in the folder. For a new or empty one, add `--init`. |
| `--init requires a new or empty directory` | The folder holds files, perhaps hidden ones such as `.DS_Store`. Run `git init` there and install without `--init`. |
| `Installation conflict: sys42/sys42.yaml` | systems42 is already installed and set up here. Nothing was changed. |
| `python3 --version` shows 3.9 on a Mac | This is the Python that comes with the Apple developer tools. Install a newer one from [python.org](https://www.python.org/downloads/) or with Homebrew. |
| `CERTIFICATE_VERIFY_FAILED` on a Mac | Python from python.org needs its certificates once. Open the Python folder in Applications and run `Install Certificates.command`. |
| `externally-managed-environment` from pip | Your system manages this Python. On Debian and Ubuntu, run `sudo apt install python3-yaml`. With Homebrew, run `python3 -m pip install --user --break-system-packages PyYAML`, which installs PyYAML for your user only. |
| The agent does not know the skills | Check that you opened the root of the repository, and start a new session. |
