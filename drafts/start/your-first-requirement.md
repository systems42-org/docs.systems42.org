---
layout: page
title: Your first requirement
lede: Turn a short note into a requirement, and settle a question it leaves open.
description: "A hands-on tutorial: set up a practice project for a small bookshop, capture a note, review the pages and resolve an open issue."
permalink: /start/your-first-requirement/
toc:
  - {title: Before you begin, id: before-you-begin}
  - {title: 1. Set up the bookshop, id: 1-set-up-the-bookshop}
  - {title: 2. Write a note, id: 2-write-a-note}
  - {title: 3. Capture it, id: 3-capture-it}
  - {title: 4. Review the pages, id: 4-review-the-pages}
  - {title: 5. Resolve the issue, id: 5-resolve-the-issue}
  - {title: What you have now, id: what-you-have-now}
---

In this tutorial you specify a small part of an online shop for a bookshop. You go once through the everyday cycle: write a note, capture it, review the result, decide what was left open.

Your agent will use its own words, and page numbers may differ from the ones shown here. What matters is that each step gives you the result described.

## Before you begin

You need a practice project called `bookshop`, open in your agent. There are two ways to get it:

- **With Git and a terminal:** follow [Install systems42](install.md) with `--target bookshop --init`.
- **Without:** follow [Start without a terminal](without-a-terminal.md).

The rest is the same for everybody. You do it by talking to your agent.

## 1. Set up the bookshop

An empty spec needs a name, a vision and a few first terms. The Bootstrap loop takes care of that. Send this message:

> Run sys42-bootstrap for a practice project.
> The system is called Bookshop, and we write in English.
> Vision: a small bookshop sells its books online, so that customers who cannot come to the shop still buy there.
> First domain term: "order", a customer's binding request to buy one or more books.
> First stakeholder: the customer, who wants to buy a book quickly on the phone.

Answer the agent's questions, if it has any. Your agent may ask for permission to change files or run commands. Read what it wants to do, then allow it.

**Result:** the folder `sys42/spec/wiki/` holds a goal (`GOAL-001`), a domain term (`DT-001`), a stakeholder (`STK-001`) and a constraint for the language (`CON-001`).

## 2. Write a note

This is your source. Copy it:

```text
# Ordering without an account

Notes from a talk with the owner of the bookshop.

Many customers give up when a shop makes them create an account. Customers
must be able to order as a guest. They enter their name, delivery address and
email address, and they pay. After that they see a confirmation with the order
number and get the same confirmation by email.

Should we offer guests an account after the order? The owner is not sure yet.
```

A real source can be much rougher than this: a transcript, an email, a photo of a whiteboard. You do not need to tidy it up.

Your real sources will often be files. You put those into the folder `sys42/spec/inbox/`. For this short note, the chat is enough.

## 3. Capture it

Send this message, and paste the note below it:

> Capture this note:

The agent shows you the file it wants to save, with your note in it. Approve it.

The note says that the owner is not sure about accounts for guests. Leave that open on purpose. Whenever the agent asks about it, answer:

> We have not decided that yet. Please keep it as an issue.

Capture has three parts:

1. **The opening round.** Before it writes anything, the agent asks about the note, one question at a time, and recommends an answer to each. It may ask what happens if the payment fails. Answer as the owner of the bookshop would. Apart from the accounts, any answer is fine.
2. **The writing.** The agent creates and links the pages.
3. **The closing round.** It lists the questions that came up while writing, each with a recommended answer. What you leave open becomes an issue.

**Result:** the agent reports which pages it created and which decisions are open. Your note has moved from the inbox to `sys42/spec/archive/captured/`, unchanged.

## 4. Review the pages

Open the requirement that the agent names in its report. It is in `sys42/spec/wiki/functional-requirements/`. Check three things:

- **Does it say what you meant?** Compare it with your note and your answers.
- **Could somebody test it?** The acceptance criteria should name a situation, an action and a result you can observe.
- **Can you trace it?** Under `sources:` it links to the record of your note.

If something is wrong, tell the agent in your own words, for example:

> In the guest checkout requirement, the phone number is missing. We need it for the delivery service.

The page has the status `draft`. It counts as agreed only when you accept it, so nobody mistakes it for a settled requirement.

## 5. Resolve the issue

Ask what is still open:

> Report open issues.

The list should contain the question about accounts for guests. Now the owner has decided. Send this message, with the number from your list:

> Resolve ISS-001. We offer the account on the confirmation page. Customers can ignore the offer.

**Result:** the agent updates the requirement and closes the issue. The decision and its reason stay on record.

If the agent did not create an issue, ask it to do so: "Raise an issue: should we offer guests an account after the order?" Then resolve that one.

## What you have now

You have gone from a rough note to a requirement that is linked, traceable and testable. Each loop saved its changes as a commit of its own. See how it happened with `git log --oneline`, or ask:

> Show me step by step what has changed in this project since the installation.

You can also look at your spec as a website, like the [demo](https://dashboard.systems42.org/demo-shop/). Run `./sys42/dashboard.sh`, or ask your agent to start the dashboard. It needs [Docker](https://docs.docker.com/get-docker/) or [Podman](https://podman.io/docs/installation). With [uv](https://docs.astral.sh/uv/) instead, run `./sys42/dashboard.sh uv`. The dashboard does not support Windows yet.

**Next:** [Set up your own project](set-up-your-project.md). You can delete the `bookshop` folder, or keep it to experiment.
