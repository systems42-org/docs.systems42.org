---
layout: page
title: Set up your own project
lede: Name the system, agree on a vision, and capture your first real source.
description: "Run Bootstrap for a real project: what to prepare, what the agent asks, and how to continue with your first source."
permalink: /start/set-up-your-project/
toc:
  - {title: Prepare, id: prepare}
  - {title: Run Bootstrap, id: run-bootstrap}
  - {title: Check the result, id: check-the-result}
  - {title: Capture your first source, id: capture-your-first-source}
  - {title: Find a rhythm, id: find-a-rhythm}
---

Bootstrap turns an empty spec into one you can work with. It takes about 30 minutes, alone or with your team in one room.

## Prepare

[Install systems42](install.md) in your project. If the system already has code, install it in that repository, so that spec and code change together. If you do not work with Git yourself, ask a developer on your team to do this step with you.

Then think about five things. Rough answers are enough, because you can change every page later.

| Question | Example |
|---|---|
| What is the system called, in one line? | Bookshop, the online shop of a small bookshop |
| In which language do you write requirements? | The one your stakeholders speak |
| Who is it for, and what does it give them? | Customers who cannot come to the shop still buy there |
| Which words have you already argued about? | Is it an "order" before it is paid? |
| Who has the most at stake? | The owner of the bookshop |

Choose the language with care. The agent writes every page in it, and changing it later means translating them. You can still talk to the agent in any language.

## Run Bootstrap

Open the project in your agent and send:

> Run sys42-bootstrap.

The agent asks its questions and creates the first pages. Two hints:

- **Do not polish the vision.** One sentence that everybody can live with is enough. Measurable goals come later.
- **Write down contested terms.** A term you disagree about is worth more in the spec than one that is obvious. The agent marks it as not agreed.

## Check the result

After Bootstrap you should have:

- your system's name in `sys42/sys42.yaml`
- your vision as `GOAL-001`
- at least one domain term and one stakeholder
- a constraint that records the language
- all of these pages listed in `sys42/spec/index.md`

If one is missing, ask the agent for it before you go on.

## Capture your first source

Choose one source that matters now and is short enough to discuss in one sitting, such as the notes of the last meeting. Put the file into `sys42/spec/inbox/` and send:

> Capture the new file in the inbox.

You have no document? Then tell the agent what you know:

> I want to describe how our customers order today. Ask me about it, then capture our conversation.

For a system that already has code, let the agent read the code first. It writes a report into the inbox, which you capture like any other source:

> Run sys42-recover for this repository.

## Find a rhythm

- **Capture one source at a time,** and take part in the questions. This is where most mistakes come to light.
- **Treat open issues as your to-do list.** Ask "Report open issues" before a meeting and decide some of them there.
- **Inspect regularly,** for example after a few captures: "Inspect the wiki."
- **Accept what you have agreed on.** Ask the agent to propose a page as `accepted`. It names the points still open and prepares a pull request. You merge it.
- **Push to your shared repository** as you do with code, so that everybody works on the same spec.
