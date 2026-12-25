---
layout: page
title: Start without a terminal
lede: Look at a finished spec first. Then let an AI agent set up your own.
description: "For business analysts, requirements engineers and managers: try systems42 with a desktop app, without Git knowledge or a terminal."
permalink: /start/without-a-terminal/
toc:
  - {title: Look at a finished spec, id: look-at-a-finished-spec}
  - {title: Get the app, id: get-the-app}
  - {title: Create a folder, id: create-a-folder}
  - {title: Let the agent install systems42, id: let-the-agent-install-systems42}
  - {title: Check that it worked, id: check-that-it-worked}
  - {title: Good to know, id: good-to-know}
---

This page is for you if you work with requirements, or decide about them, and do not use Git or a terminal. You talk to an AI agent in a desktop app, and the agent does the technical part.

## Look at a finished spec

You can do this right now, without installing anything:

- [The bookshop](https://dashboard.systems42.org/demo-shop/), a small online shop
- [The dashboard](https://dashboard.systems42.org/demo/), a real product

Open a requirement and follow its links: to the goal it serves, to the people who need it and to the source it came from. If you only want to know what systems42 produces, you can stop here.

## Get the app

You need one of these apps and an account for it. An AI agent in such an app can read and change files in a folder you choose.

- **Claude:** install the [Claude desktop app](https://claude.com/download) and sign in. Claude Code, the part you need, requires a paid plan. You find it under **Code** in the sidebar.
- **ChatGPT:** install the [ChatGPT desktop app](https://learn.chatgpt.com/docs/quickstart) and sign in. The part you need is called **Codex**.

On a company computer, ask first whether you may use the app and which documents you may give it. The agent sends what it reads to the provider of the app.

## Create a folder

Create a new, empty folder called `bookshop`, for example in your documents. Open it in the app:

- **Claude:** click **Code**, choose the first entry under **Local**, then **Open folder…**
- **ChatGPT:** select **Codex**, then open the folder

The apps change from time to time. If a button has another name, see the guide for [Claude](https://code.claude.com/docs/en/desktop-quickstart) or [ChatGPT](https://learn.chatgpt.com/docs/quickstart).

## Let the agent install systems42

First check how much the agent may do on its own. The app has a setting for this near the message box. Choose the one in which it asks before it changes files or runs commands. In Claude it is called **Manual**.

Then copy this message into the app and send it:

> Please set up systems42 in this folder. I do not use a terminal, so do the technical steps for me and explain them in plain words.
>
> 1. Check that Git, Python 3.12 or newer and the Python library PyYAML are installed. If something is missing, tell me what it is for and help me install it.
> 2. If this folder is not a Git repository yet, run git init.
> 3. Download https://github.com/systems42-org/systems42/releases/latest/download/install.py to a temporary folder and run it here with the argument install.
> 4. Check that Git knows my name and email address. If not, ask me for them and set them for this folder.
> 5. Commit the new files with the message "Install systems42".
> 6. Tell me whether it worked.

The app now asks for your permission several times. That is normal. Some harmless steps, such as reading a file, may run without a question. Everything should concern this folder, Git, Python, PyYAML or systems42. If you do not understand a request, ask the agent what it means before you allow it.

If Git or Python is missing, you may have to download it and confirm the installation yourself: [Git](https://git-scm.com/downloads), [Python](https://www.python.org/downloads/). On a company computer you may need your IT department for this.

## Check that it worked

Start a **new session** in the same folder, so that the agent finds its new skills. Then ask:

> Which sys42 skills do you have, and what is each one for? Explain it in plain words.

It should name `sys42-bootstrap`, `sys42-capture` and several others. If it does not, tell it: "Check whether systems42 is installed in this folder."

**Next:** [Your first requirement](your-first-requirement.md). The practice project you need for it is the folder you have just set up.

## Good to know

- **Nothing is published.** The spec consists of files in your folder. Others see it only when you share the folder or somebody puts it online.
- **You can undo things.** The agent saves its work in steps, called commits. Git, the program behind this, notes your name and email address with each step. Say "Undo your last change", and it knows what to do.
- **You can read everything.** The pages are text files. Ask the agent to show you a page, or open the file in any text editor.
- **You need no special words.** If you do not know what to say, describe what you want to achieve.
- **The dashboard does not run on Windows yet.** Everything else on these pages is meant to work there. You can read your spec as text files.
- **For a real project, team up with a developer.** The spec belongs next to the code, and a developer can set up the shared repository. You keep working in the app as you do here.
