---
description: How to write Canter's public copy - docs, component pages, patterns and the changelog.
paths:
  - "src/site/**"
  - "docs/figma-descriptions/**"
globs: src/site/**, docs/figma-descriptions/**
alwaysApply: false
---

# Writing for Canter

Applies to text people read on the site: docs, foundations, component pages, patterns, templates and `/changelog`.

**What every page serves:** Canter is the AI-ready design system for data-heavy apps. The reader is a designer, a developer
or an AI assistant building a screen where someone works through records all day. They arrive with a choice to make
("a modal or a panel?"), so the page has to settle it.

## What we learned from

Learn how these are written. Never copy their sentences, labels or type.

| Reference | What it does well | How we use it |
|---|---|---|
| eBay Playbook | Rules come with their reason. It separates things that look alike before it describes them. | Every guideline says why, or what goes wrong without it. |
| Shopify dev docs | Opens with the reader's goal. Requirements, then numbered steps, each with its result. | Guides say what you'll have at the end, what you need, and how you know a step worked. |
| affectUI | One concrete line per component, then when to use it and when not to, naming the alternative. Changelog titles say what got better. | The component page order below, and changelog titles. |

## Voice

- Start with the job, not the object. "Changes one filter and shows that it's on", not "A button that opens a filter".
- Use a real moment. "Forty invoices need the same due date" beats "multiple items".
- Say what happens, in the present tense. No "allows you to", "easily", "powerful", "seamless" or "simply".
- Give the reason in the same sentence: "Put the Primary button last, where the eye lands after reading."
- Short sentences, British spelling, sentence case, no exclamation marks. "People" use the product; "you" build it.
- Say Canter. Never pitch it as "React components"; React is a requirement on the Installation page.

## Any industry

A component belongs to every industry, so no component page should read as if it were made for sales. Spread the examples
across a page: deals and leads, listings and viewings, payments and accounts, tickets, orders, projects. Two per page is
enough. An industry's own words belong in its patterns and templates. Name Property and Fintech as products only on
the homepage and the About page (`/docs`), marked "Soon".

## Component pages

Write them in `docs/figma-descriptions/components.json` (`npm run descriptions:build`; Button and Input are `button.md` and
`input.md`). The same text goes to Figma and to AI assistants, so it must stand on its own.

| Field | Answers | Rules |
|---|---|---|
| `summary` | What does it do for the person using the screen? | One sentence. It is also the Library card, so keep it under about 110 characters. |
| `when` | Is this the one I need? | 2-3 situations, not features. |
| `instead` | What do I use if it isn't? | Situation first, then the component in bold: "To choose a value in a form, use **Select**." |
| `usage` | How do I use it well? | Design decisions with reasons. No props, tokens or pixel sizes. |
| `code` | What do I need to know to build it? | How the parts fit, and defaults that surprise people. Not a list of props: the table has those. |
| `a11y` | What is done, and what is left to me? | Start each line with "Built in:" or "You add:". Only claim what the code does. |

A component with several Figma parts has one main entry (a `code:<Name>` key when Figma has none). The parts' entries stay
short: they appear under it.

## Guides

1. One line on what you'll have at the end.
2. What you need before you start.
3. Numbered steps that each start with a verb. After a command, say what you should see.
4. What to do when it fails, for failures that really happen.
5. Where to go next.

## Changelog (`src/site/highlights.ts`)

- The title says what is better for the reader: "Long text no longer breaks a table", not "Table text truncation".
- One or two sentences on why it matters, then only the details someone would act on.
- Leave out internal work. `CHANGELOG.md` keeps the full record, in its own format.

## Spacing

Space shows what belongs together: 4px from a title to its description, 12px between a step's text and its code, 16px from
a heading to its content, 24px between steps, 40px between sections. One even gap down a whole page makes it a wall.

## Before you finish

Read the page aloud. Then take the component's name off the summary: if it could describe another component, rewrite it.
