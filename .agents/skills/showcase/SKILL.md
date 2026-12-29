---
name: showcase
description: Stage one Canter component in a realistic product moment on an empty background, at /showcase/<slug>, ready to screen-record and share. Use when someone asks to show off, demo, record, post or present a component (not a whole screen — that's /prototype).
argument-hint: "<component> in <product moment>"
---

# /showcase — stage a component for a recording

Input ($ARGUMENTS), e.g. "Tabs on a person's profile" or "DropdownMenu on a payroll run".

## 1. Plan (briefly, in your reply)
- The component(s) and a slug (`tabs`, or `tabs-profile` when the component already has a scene). Check
  `src/app/showcase/catalog.ts` for an existing scene first: extend it rather than duplicate.
- The product moment: one realistic situation with real-sounding names, amounts and dates. No "Label", no
  "Option 1", no "Lorem ipsum".
- Which variants, sizes and states the scene shows. Two or three uses of the component in one scene is plenty.
- Explore icon motion: for every icon and interaction in the scene, add a `Motion:` line saying what moves and when, or
  why it stays still ("Icon motion is part of every plan" in `.agents/rules/motion.md`).
- The component must exist in code (`stable` or `beta` in `docs/figma-descriptions/index.json`). If it is
  `planned` or missing, don't build a lookalike: log it in `GAPS.md` ("When the answer doesn't exist" in
  `AGENTS.md`) and say so. The same goes for a prop or feature the component lacks (e.g. counts on Tabs).

## 2. Look up the component
Storybook MCP `docs-show` (start `npm run storybook` if port 6006 is free), or the JSDoc in
`src/components/<Name>/<Name>.tsx` and `<Name>.stories.tsx`.

## 3. Build
- Create `src/app/showcase/<slug>/page.tsx` with `"use client";` and wrap the scene in
  `<Stage title description>` from `../Stage`. The Stage gives the empty background, the theme and 375px
  controls, and "Hide controls" (H) for a clean recording; don't add page chrome of your own.
- The Stage title is the page's h1; the scene uses no headings, or `h2` if it needs one.
- Keep the scene compact: a centred column (`max-w-md` or narrower) or a single Card. It should fill a recording
  frame, not a page.
- Make every control work with local state, so the recording shows real interaction (selection moves, menus open).
- Import only from `@omostical/studio-kit`, `@omostical/studio-kit/icons` and `react`; style only with token classes (`DESIGN.md`).
  `npm run lint:tokens` rejects arbitrary values here, as in prototypes.
- Add the scene to `scenes` in `src/app/showcase/catalog.ts` (`path`, `title`, `components`, one-sentence
  `description`, today's date as `updated`). It shows in the private lab (`/lab`), never on the public site.

## 4. Check
- `npx tsc --noEmit && npx eslint src --max-warnings=0 && npm run lint:tokens && npm run build`.
- Open `/showcase/<slug>` (preview the `site` config in `.claude/launch.json`) and check light, dark and the 375
  frame with the Stage controls; tab through the scene and open every menu or overlay. Overlays follow the theme.

## 5. Report
The URL (and the pull request's Vercel preview link, if there is one), what the scene shows, what moves and what stays still, how to record it
(switch theme and frame, press H, record, press H again), and every gap logged in `GAPS.md`.
