# Outline of the documentation

This is a proposal for the structure of [docs.systems42.org](https://docs.systems42.org), open for discussion. This folder also holds the draft pages. GitHub Pages publishes only `docs/`, so nothing here appears on the site.

## Principles

- **One source.** The guides live here only. The README of the [systems42 repository](https://github.com/systems42-org/systems42) and the Starter Kit keep the essentials and link here.
- **Readers start from their situation.** The welcome page asks where they stand and sends them to one page.
- **Scenarios describe a whole task:** the steps, what you have at the end, and shorter or longer routes.
- **One running example.** The online shop of a small bookshop, which already exists as a [wiki](https://github.com/systems42-org/shop-example) and a [demo](https://dashboard.systems42.org/demo-shop/).
- **The latest stable release counts.** Pages describe what readers can install today, not what is on `main`.

## Readers

Two groups get a route of their own. Both lead to the same tutorial.

| Group | What they know | Their route |
|---|---|---|
| **Fluent** | Git, GitHub and coding agents | [Install systems42](start/install.md): short, commands first |
| **Curious** | Requirements or management, but not Git or a terminal: business analysts, requirements engineers, managers | [Start without a terminal](start/without-a-terminal.md): demo first, then a desktop app in which the agent does the technical steps |

Pages after the tutorial talk to the agent in plain sentences, so both groups can follow them. Where a command helps, the page also names what to ask the agent instead.

## Pages

37 pages in 8 areas. "Draft" links to the text in this folder. "Material" names what we can build on.

"Issues" links what already exists, in two sets: the users guide in the systems42 repository ([systems42#134](https://github.com/systems42-org/systems42/issues/134) and its parts) and the "Docs" issues in the website repository. They largely describe the same work. They should move to this repository later, merged into one set.

### Start

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| Welcome | Where do I begin? | [Draft](index.md) | | |
| Why systems42 | What do I gain? | Open, Peter Hruschka | [systems42#135](https://github.com/systems42-org/systems42/issues/135), [site#22](https://github.com/systems42-org/systems42.org-site/issues/22) | [The idea](https://systems42.org/idea/) |
| How systems42 works | What are the parts, and who does what? | [Draft](start/how-systems42-works.md) | [systems42#136](https://github.com/systems42-org/systems42/issues/136), [site#23](https://github.com/systems42-org/systems42.org-site/issues/23) | [The idea](https://systems42.org/idea/) |
| Install systems42 | How do I get it into my repository? | [Draft](start/install.md) | [systems42#137](https://github.com/systems42-org/systems42/issues/137), [site#24](https://github.com/systems42-org/systems42.org-site/issues/24) | [Getting Started](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/GETTING-STARTED.md) |
| Start without a terminal | How do I try it if I am not a developer? | [Draft](start/without-a-terminal.md) | [systems42#137](https://github.com/systems42-org/systems42/issues/137), [site#24](https://github.com/systems42-org/systems42.org-site/issues/24) | [First steps](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/FIRST-STEPS.md) |
| Your first requirement | How does a note become a requirement? | [Draft](start/your-first-requirement.md) | [systems42#137](https://github.com/systems42-org/systems42/issues/137), [site#24](https://github.com/systems42-org/systems42.org-site/issues/24) | [First steps](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/FIRST-STEPS.md) |
| Set up your own project | How do I begin for real? | [Draft](start/set-up-your-project.md) | [systems42#137](https://github.com/systems42-org/systems42/issues/137), [site#24](https://github.com/systems42-org/systems42.org-site/issues/24) | [Bootstrap skill](https://github.com/systems42-org/systems42/blob/main/.agents/skills/sys42-bootstrap/SKILL.md) |

### Scenarios

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| Start a new product | How do I get from an idea to a first spec? | Open | | |
| Start from existing code | How do I get a spec for a system that already runs? | Open | [systems42#138](https://github.com/systems42-org/systems42/issues/138), [site#27](https://github.com/systems42-org/systems42.org-site/issues/27) | [Code archaeology](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/patterns/code-archaeology.md) |
| Capture an interview | What do I do with a transcript? | Open | [systems42#138](https://github.com/systems42-org/systems42/issues/138), [site#27](https://github.com/systems42-org/systems42.org-site/issues/27) | [Interview or transcript](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/patterns/interview-or-transcript.md) |
| Run a workshop | How does a group use systems42 together? | Open | [systems42#138](https://github.com/systems42-org/systems42/issues/138), [site#27](https://github.com/systems42-org/systems42.org-site/issues/27) | [Workshop](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/patterns/workshop.md) |
| Work from a GitHub issue | How does a discussion get into the spec? | Open | [systems42#138](https://github.com/systems42-org/systems42/issues/138), [site#27](https://github.com/systems42-org/systems42.org-site/issues/27) | [Issue discussion](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/patterns/issue-discussion.md) |
| Dictate or talk it through | What if nothing is written down yet? | Open | [systems42#138](https://github.com/systems42-org/systems42/issues/138), [site#27](https://github.com/systems42-org/systems42.org-site/issues/27) | [Dictation](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/patterns/dictation.md), [Conversation](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/patterns/conversation.md) |

### Loops

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| The big loop | How do the loops fit together? | Open | [systems42#138](https://github.com/systems42-org/systems42/issues/138), [site#25](https://github.com/systems42-org/systems42.org-site/issues/25), [site#26](https://github.com/systems42-org/systems42.org-site/issues/26) | [The idea](https://systems42.org/idea/) |
| Capture | How does a source become pages? | Open | [systems42#136](https://github.com/systems42-org/systems42/issues/136), [site#25](https://github.com/systems42-org/systems42.org-site/issues/25) | [Skill](https://github.com/systems42-org/systems42/blob/main/.agents/skills/sys42-capture/SKILL.md), [animation](https://systems42.org/idea/) |
| Inspect | How do I keep the spec consistent? | Open | [systems42#136](https://github.com/systems42-org/systems42/issues/136), [site#25](https://github.com/systems42-org/systems42.org-site/issues/25) | [Skill](https://github.com/systems42-org/systems42/blob/main/.agents/skills/sys42-inspect/SKILL.md), [animation](https://systems42.org/idea/) |
| Resolve | How do I decide an open issue? | Open | [systems42#136](https://github.com/systems42-org/systems42/issues/136), [site#25](https://github.com/systems42-org/systems42.org-site/issues/25) | [Skill](https://github.com/systems42-org/systems42/blob/main/.agents/skills/sys42-resolve/SKILL.md), [animation](https://systems42.org/idea/) |
| Implement | How does a requirement become code? | Open | [systems42#136](https://github.com/systems42-org/systems42/issues/136), [site#25](https://github.com/systems42-org/systems42.org-site/issues/25) | [Skill](https://github.com/systems42-org/systems42/blob/main/.agents/skills/sys42-implement/SKILL.md) |
| Recover | How does code become a spec? | Open | [systems42#136](https://github.com/systems42-org/systems42/issues/136), [site#25](https://github.com/systems42-org/systems42.org-site/issues/25) | [Skill](https://github.com/systems42-org/systems42/blob/main/.agents/skills/sys42-recover/SKILL.md) |
| Report | How do I get an overview or a matrix? | Open | | [Skill](https://github.com/systems42-org/systems42/blob/main/.agents/skills/sys42-report/SKILL.md) |

### Your spec

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| The seventeen sections | What belongs where? | Open | [site#31](https://github.com/systems42-org/systems42.org-site/issues/31) | [Sections](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/sections/README.md) |
| Review and accept pages | How does a draft become agreed? | Open | | [Schema](https://github.com/systems42-org/systems42/blob/main/sys42/method/AGENTS.md) |
| Read it in the dashboard | How do I browse and share the spec? | Open | [site#31](https://github.com/systems42-org/systems42.org-site/issues/31) | [Dashboard guide](https://github.com/systems42-org/systems42-dashboard/blob/main/docs/INSTALL.md) |
| Browse it in Obsidian | How do I use the graph view? | Open | | [Getting Started](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/GETTING-STARTED.md) |

### Examples

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| Bookshop | What does a small spec look like? | Open | [systems42#139](https://github.com/systems42-org/systems42/issues/139), [site#29](https://github.com/systems42-org/systems42.org-site/issues/29) | [Shop example](https://github.com/systems42-org/shop-example) |
| Dashboard | What does a real, implemented spec look like? | Open | [systems42#139](https://github.com/systems42-org/systems42/issues/139), [site#28](https://github.com/systems42-org/systems42.org-site/issues/28) | [Dashboard demo](https://dashboard.systems42.org/demo/) |

### Customize

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| Your own conventions | How do I add our team's rules? | Open | | [Conventions](https://github.com/systems42-org/systems42/blob/main/sys42/custom/conventions.md) |
| Your own stereotypes and templates | How do I change the form of a requirement? | Open | [systems42#84](https://github.com/systems42-org/systems42/issues/84) | [Stereotypes](https://github.com/systems42-org/systems42/blob/main/sys42/custom/stereotypes/README.md) |

### Maintain

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| Update the Starter Kit | How do I move to a new release? | Open | | [Getting Started](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/GETTING-STARTED.md#installing-a-starter-kit-release) |
| Migrate an older project | What if my project predates v0.8? | Open | | [Getting Started](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/GETTING-STARTED.md#starting-another-project-or-starting-over) |
| Troubleshooting | What does this error mean? | Open | | |

### Reference

| Page | What it answers | Status | Issues | Material |
|---|---|---|---|---|
| Content types | Which types exist, with which fields? | Open | [site#31](https://github.com/systems42-org/systems42.org-site/issues/31) | [Metamodel](https://github.com/systems42-org/systems42/blob/main/sys42/method/metamodel/README.md) |
| Skills | Which skills exist, and what do I say? | Open | | [Skills](https://github.com/systems42-org/systems42/tree/main/.agents/skills) |
| Folders and `sys42.yaml` | What is each file for? | Open | | [Method overview](https://github.com/systems42-org/systems42/blob/main/sys42/method/README.md) |
| Installer commands | Which options are there? | Open | | [Getting Started](https://github.com/systems42-org/systems42/blob/main/sys42/method/docs/GETTING-STARTED.md#installing-a-starter-kit-release) |
| Glossary | What does this word mean? | Open | | [Domain terms](https://github.com/systems42-org/systems42/tree/main/sys42/spec/wiki/domain-terms) |
| Licence | What may I do with it? | Open | | [About systems42](https://github.com/systems42-org/systems42/blob/main/sys42/method/ABOUT-SYSTEMS42.md) |

## Issues without a page so far

- [site#30](https://github.com/systems42-org/systems42.org-site/issues/30): a worked example of the Recover loop on an existing system
- [systems42#90](https://github.com/systems42-org/systems42/issues/90): Aquarius as a further example project
- [site#31](https://github.com/systems42-org/systems42.org-site/issues/31): also names several projects, the methodological anchors, and the supported agents and Windows as topics

## Order of work

1. Start. It covers [issue 137](https://github.com/systems42-org/systems42/issues/137), and the site gets a navigation for several pages.
2. Loops and Scenarios.
3. The other areas. Then we shorten the guides in the systems42 repository and redirect the links that point there.

## Open questions

- Is anything missing, or can we do without a page?
- systems42.org speaks of three loops: Capture, Inspect and Resolve. [Issue 138](https://github.com/systems42-org/systems42/issues/138) describes a big loop that adds Implement and Recover. The drafts call the first three the core loops. Do we agree on that? [site#38](https://github.com/systems42-org/systems42.org-site/issues/38) proposes five or more for the website.

## Draft pages

A draft has the path it will have in `docs/`, so publishing it means moving the file. Links between drafts are relative links to the `.md` file.
