---
description: Rules for editing Canter components and their Figma descriptions (contributor agents).
paths:
  - "src/components/**"
  - "docs/figma-descriptions/**"
globs: src/components/**, docs/figma-descriptions/**
alwaysApply: false
---

# Editing components

Applies when you create or change anything in `src/components/` or `docs/figma-descriptions/`. Building screens
with the components is covered by `.agents/rules/screens.md`.

## Structure

- One folder per component: `src/components/<Name>/<Name>.tsx`, `<Name>.stories.tsx`, `index.ts`, and one
  `export * from "./<Name>"` line in `src/components/index.ts`. Check: `ls src/components/<Name>` lists all three.
- Every exported prop has a JSDoc comment. The Storybook MCP (`docs-show`) serves that text to other agents; a prop
  without JSDoc is invisible to them.
- Shared internals live in `src/components/_shared/` and are not exported from `src/components/index.ts`.

## Props mirror Figma

- Figma "Variant" → `variant`, "Style" → `appearance`, "Size" → `size` with values `xsmall | small | medium | large`.
  Other Figma properties keep their Figma name in camelCase.
- A prop value that has no Figma counterpart is added in Figma first (design changes start in Figma; see
  `AGENTS.md` rule 3).

## Icon motion

Before building or changing a component that has an icon or an interaction, explore how the icon could move and write a
`Motion:` line for each in the plan ("Icon motion is part of every plan" in `.agents/rules/motion.md`). The motion is
built into the component, so screens get it without setting anything up.

## Text inside a shape

- Text or a glyph centred in a small shape (avatar initials, a counter, a badge dot) takes about 40% of the
  shape's height at weight 500. Bigger or bolder crowds the shape and reads as shouting. Below 24px, show one
  character.
- Light fills and photos on a white surface get a 1px inside hairline in `border-default`, so the shape keeps its
  edge in both themes.

## Containers: padding, gaps and corners

- **One padding, all sides.** A container's padding is the same on every side (Card 16, Popup and menu 4 around
  their rows). Its parts are spaced by one gap (Card 12), not by dividers. Use a divider only between rows of a
  list or table, and inset it to the content edge when the container has padding.
- **Corners nest.** Inner radius = outer radius − the padding between them: a 12px menu with 4px padding holds 8px
  items; a 12px card holding an inset panel 4px in gives it 8px. A child with a bigger radius than that reads as
  pinched.
- **Rows that light up sit inside the padding,** not edge to edge, so the highlight keeps the nested corner (menu
  items, filter rows, list rows in a panel).

## Intent words: `danger` and `success`

The team chose one word pair for failure and success (`design-system-audit.md`, team decisions 2 and rename scope).

- New props and new prop values use `danger` for failure or destructive intent and `success` for success. They never
  use `error`, `negative` or `positive`. `npm run lint:tokens` fails on those words in any component file except
  `Alert.tsx`, `Toast.tsx` and `Badge.tsx`.
- These existing values still use the old words until they are renamed in Figma, then in code, stories and
  descriptions:
  - `Alert` `status`: `error` → `danger`
  - `Toast` `status`: `error` → `danger`, `positive` → `success`
  - `Badge` `status`: `negative` → `danger`, `positive` → `success`
- Status tokens already use the new words (`bg-status-danger-subtle`, `text-on-status-success`); only the three
  component props above still carry the old ones.

## Catalog status and descriptions

- Each component's status lives in `docs/figma-descriptions/components.json` (`status`, and `code` for components
  that exist in code). Statuses: `stable` (reviewed, the default answer), `beta` (in code, API may still change),
  `planned` (Figma description only, no code).
- A new component enters as `beta` with its `code` path. It moves to `stable` only when it meets all five points of
  the stable checklist below, and the team signs off on point 5.

### Stable checklist (team decision, 2026-12-01)

A `beta` component becomes `stable` when:

1. **Matches Figma:** sizes, spacing, colours and states checked against the Figma spec in the browser.
   A component with no Figma design yet (`"code"` in `components.json`, no node id) passes this point through a
   decided review instead: a page under `src/app/prototypes/stable-batch-*` that lists the choices the code made on
   its own, renders each option live, and records the team's decision (team decision, 2026-12-21). Check it against
   Figma again once it's designed, and log the differences like any other.
2. **Light, dark and 375px:** looks right in all three.
3. **Accessible:** keyboard works, focus is visible, screen-reader names are correct, contrast passes.
4. **Used for real:** in at least one prototype or template without hitting a gap or needing a workaround.
5. **Props final:** the team is happy with the prop names, so they won't change.

Review one or two components per batch, on a page that renders every option live side by side (a Figma crop next
to today's code isn't enough to decide on). Points 1–4 can be checked by anyone (or an agent) and are recorded in the pull request that promotes the
component. Point 5 is the team's call: an agent proposes, a person confirms. Promotion is one pull request per
batch: set `status` to `stable` in `docs/figma-descriptions/components.json`, run `npm run descriptions:build`,
update the beta list in `AGENTS.md`, and add a `CHANGELOG.md` line.
- Descriptions are generated: edit `docs/figma-descriptions/components.json`, then run
  `npm run descriptions:build`. Only `button.md` and `input.md` are hand-written. `npm run descriptions:check` (in
  CI) fails when a generated file differs from its source.
- A description's fields (`summary`, `when`, `instead`, `usage`, `sample`, `codeNotes`, `a11y`) become the sections of
  the component's page on the site and the text assistants read. How to write each one: `.agents/rules/writing.md`.
- When behaviour changes, update the JSDoc, the story and the description in the same change.

## List rows

Rows in a list panel come from `src/components/_shared/listRow.ts` (`listPanel`, `listRow(twoLine)`, `listLeading`,
`listText`, `listLabel`, `listDescription`, `listTrailing`, `listCheck`). A new component with a list of options or
actions uses those classes instead of its own heights, padding and gaps; the rule itself is the "List rows" table in
`AGENTS.md`. Changing the rule changes it there and in that file, in the same pull request.

## Long text

Component text stays on one line unless a prop says otherwise (`AGENTS.md` rule 7): `truncate` plus `min-w-0` on the
text, `shrink-0` on the icon or avatar beside it, and the full value in a `Tooltip` (controlled with
`open`/`onOpenChange`, opened only when `scrollWidth > clientWidth`). A component that allows wrapping says so with a
prop (`wrap`), off by default. See Spreadsheet for the pattern, including cutting the middle to keep an ending.

## Values without a token

Component code has no arbitrary values (`max-w-[400px]`, `z-[60]`), except recorded ones. When a Figma value has
no token, keep the literal and put `token-lint-ignore: <why no token fits>` (20+ characters) on the same line or the
line above, as in `Modal.tsx`, `Toast.tsx` and `Select.tsx`. `npm run lint:tokens` fails on an arbitrary value
without the marker, on a marker without a reason, and on a marker that excuses nothing. Stories are exempt.

## Change type and changelog

Every change to a component or token has one type, ticked in the pull request template
(`.github/pull_request_template.md`): `create` (new), `refine` (visual only, no API change), `extend` (adds props or
values, removes nothing), `refactor` (same rendered output, same API). A `refine` that starts adding props is now an
`extend`: say so in the PR, don't widen it silently.

Add one line to `CHANGELOG.md` under Unreleased: `- <type>(<Component>): <what changed> — <why> (#<PR>)`. CI warns
when `src/components/` changes without a `CHANGELOG.md` line or without a ticked change type. Building a component
listed in `GAPS.md` deletes its line there in the same PR.

## Before you finish

`npm run tokens:check && npm run design:check && npm run descriptions:check && npm run lint:tokens &&
npx eslint src --max-warnings=0 && npx tsc --noEmit && npm run build` — the same steps CI runs (`.github/workflows/tokens.yml`).
