---
layout: page
title: How systems42 works
lede: You bring the material and decide. The agent writes, links and checks.
description: "The parts of systems42 in one page: the spec, the inbox, the loops, and who decides what."
permalink: /start/how-systems42-works/
toc:
  - {title: The idea, id: the-idea}
  - {title: The spec, id: the-spec}
  - {title: The loops, id: the-loops}
  - {title: Who decides, id: who-decides}
  - {title: What is in your repository, id: what-is-in-your-repository}
---

## The idea

Knowledge about a system is scattered: in interview notes, tickets, emails, code and heads. systems42 collects it in one place, the **spec**, and keeps it there.

The cycle is always the same:

1. You put a **source** into the inbox, for example the notes of a meeting.
2. The agent asks you about it and turns it into linked pages.
3. What nobody can answer yet becomes an **issue**, which stays visible until you decide it.

## The spec

The spec is a set of Markdown files in your repository. Each page holds one thing: one requirement, one stakeholder, one decision. Every page has:

- **an ID that never changes**, such as `FR-003` for a functional requirement or `GOAL-001` for a goal
- **a status**, from `draft` through `review` to `accepted`
- **links** to related pages and to the source it came from

The pages fill seventeen sections. Five come from [req42](https://req42.de/) (requirements), five from [arc42](https://arc42.org/) (architecture), and both share the other seven, such as stakeholders, quality requirements and decisions. An empty section is fine. Fill what your project needs.

## The loops

You work with the spec through **loops**. A loop is a procedure the agent follows, and you start it by asking for it. Each one ships as a skill, a set of instructions your agent loads.

Three core loops keep the spec current:

| Loop | What it does | What you say |
|---|---|---|
| **Capture** | Turns a source into pages. It asks you questions before and after writing. | "Capture the new file in the inbox." |
| **Inspect** | Checks the spec for contradictions, gaps, broken links and requirements nobody could test. | "Inspect the wiki." |
| **Resolve** | Prepares an open issue, waits for your decision and updates the pages. | "Resolve ISS-012." |

Two loops connect the spec with code:

| Loop | What it does | What you say |
|---|---|---|
| **Implement** | Plans one requirement, builds it once you approve the plan, and checks every acceptance criterion. | "Implement FR-003." |
| **Recover** | Reads existing code and writes a report about it, which you then capture. | "Recover the spec from this code." |

Two more help along the way. **Bootstrap** runs once and sets up an empty spec. **Report** answers a question about the spec, such as "Which issues are open?"

## Who decides

| You | The agent |
|---|---|
| choose the sources | reads them and suggests what matters |
| answer its questions | writes and links the pages |
| decide open issues | lays out the options and recommends one |
| accept pages | names what is still open on a page |

The agent never settles a contradiction by itself. If two sources disagree, it asks you, and if you cannot answer, it records an issue that names both sides.

Agents make mistakes. Read what they write before you rely on it. Every run that changes the spec ends in a Git commit, so you can see each change and undo it.

## What is in your repository

Almost everything sits in one folder, `sys42/`:

```text
your-project/
├── sys42/
│   ├── spec/
│   │   ├── inbox/      you put sources here
│   │   ├── wiki/       the pages, one folder per type
│   │   ├── archive/    sources after Capture, unchanged
│   │   └── index.md    list of all pages
│   ├── method/         the rules and templates, replaced by updates
│   ├── custom/         your own rules and templates
│   ├── sys42.yaml      name and language of your project
│   └── dashboard.sh    starts the dashboard
├── .agents/skills/     the loops, for Codex and others
├── .claude/skills/     the same loops, for Claude Code
├── AGENTS.md           tells your agent about the spec
└── CLAUDE.md           points Claude Code to AGENTS.md
```

You need only `inbox/` and `wiki/` day to day. You can read the pages in any editor, on GitHub, in [Obsidian](https://obsidian.md/) or in the systems42 dashboard, a read-only website of your spec.

**Next:** [Install systems42](install.md)
