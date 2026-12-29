---
name: prototype
description: Build a clickable prototype screen from the Canter components and tokens, at /prototypes/<slug>. Use when someone asks to prototype, mock up or build a screen, page or flow with the design system.
argument-hint: "<screen description>"
---

# /prototype — build a screen from the design system

Input: a description of the screen ($ARGUMENTS), e.g. "billing settings with plan, payment method and invoices".

## 1. Plan (briefly, in your reply)
- Name the screen and pick a slug (`billing-settings`).
- Decide what it is. **A component or module** (one card, panel, menu, timeline: anything that would be one section
  of a page) starts from the `component` template: it sits in `<ComponentFrame title description>` from
  `src/app/prototypes/ComponentFrame.tsx`, which gives the h1 and the stage; size the module like a real page
  section (a card about `max-w-3xl`). **A product screen** (a whole page) uses `AppShell` or the page shell in `.agents/rules/screens.md` instead.
- Pick the closest template in `src/app/prototypes/templates/` (listed in `src/app/prototypes/catalog.ts`):
  `component` (one module on a stage), `dashboard` (key numbers, table, goals), `settings` (tabs, form, switches, danger zone), `sign-in` (auth form),
  `list-detail` (search, filter, table, details panel). Say which one you start from, or "none" if none fits.
- List the sections and, for each, which components it uses (see the table in `AGENTS.md`). If a need isn't
  covered by a component, follow "When the answer doesn't exist" in `AGENTS.md`: log it in `GAPS.md`, then leave
  it out or build a minimal stand-in marked `// stand-in: <Name>`. Never a lookalike of an existing component.
- Explore icon motion: for every icon and interaction, add a `Motion:` line saying what moves and when, or why it stays
  still ("Icon motion is part of every plan" in `.agents/rules/motion.md`).
- Decide realistic content: real-sounding names, amounts, dates; no "Lorem ipsum", no "Label".
- Ask only if the screen's purpose is genuinely unclear; otherwise choose sensible defaults and state them.
  One exception: a new project with an app shell (Sidebar and a page beside it). Ask the designer which content area
  it uses, rounded (inset) or flat, before building ("Content area" in `.agents/rules/screens.md`). Don't pick it
  yourself.

## 2. Set up and look up the components
- If `AGENTS.md` or `src/components/index.ts` is missing, this checkout predates the design system: stop and say
  so rather than building from scratch.
- If `node_modules` is missing, run `npm ci`.
- Start Storybook in the background (`npm run storybook`) if port 6006 isn't already serving, wait for it, then
  use the `storybook` MCP: `docs-list`, then `docs-show` for each component you'll use (props, values, examples).
  If `docs-list` lacks a component that `src/components/index.ts` exports, another checkout's Storybook holds port
  6006: use the fallback below.
- If the MCP still won't connect, use the table in `AGENTS.md`, the JSDoc in `src/components/<Name>/<Name>.tsx` and
  `docs/figma-descriptions/<component>.md` — and mention it in the report.

## 3. Build
- Create `src/app/prototypes/<slug>/page.tsx`: copy the template's `page.tsx` when you picked one (it already
  follows the screen rules, the 375px table recipe and the empty/loading/error states), then replace its content.
  Remove the template's header comment and any "Preview state" control the screen doesn't need. Add
  `"use client";` if it has state or handlers.
- Add the screen to `screens` in `src/app/prototypes/catalog.ts` (`path`, `title`, one-sentence `description`,
  `status: "draft"`, today's date as `updated`), so it shows in the private lab (`/lab`). Add `kind: "pattern"` for a block of two or three components, and `series` for its industry. Never set
  `approved` yourself: that publishes it on the public site.
- Import only from `@omostical/studio-kit`, `@omostical/studio-kit/icons` (icons: Nucleo UI outline), and `react` (a component prototype also imports `ComponentFrame` from `src/app/prototypes/ComponentFrame.tsx`).
  An app screen sits in `AppShell` (its `contentArea` and `width` props carry the project's choices). Styling only with token classes
  (`bg-canvas`, `bg-fill-brand`, `text-primary`, `border-default`, `p-gap-*`, `rounded-container-*`, `type-*` …). Read `DESIGN.md` first and
  pick each token by its usage column.
- First page of a new project: set the content width ("Content width" in `.agents/rules/screens.md`, 896px by
  default) and, for an app shell, the content area the designer chose (`inset` or `flat`); pass both to `AppShell`
  and note them in the project's shell or layout. Later pages of that project reuse them.
- Before writing the page, read `.agents/rules/screens.md` and follow it: page shell, one Primary action per section, labels on every field,
  `aria-label` on icon buttons, statuses as `Badge`, errors as `Alert`, confirmations as `Toast` (wrap the page
  in `ToastProvider` if you use it).
- Make the main interactions work with local state (tabs switch, modal opens, toggle toggles, form validates and
  shows the error state). Include an empty or error state when the screen has one.
- Responsive: one column at 375px, wider layout from `sm:`/`lg:`. Tables follow "Tables at 375px" in `.agents/rules/screens.md`.
- Headings: page title `as="h1"`, sections `h2` (`CardTitle` already is); styled values that aren't headings get
  `as="p"`. Modals: open them through `ModalTrigger` (see "Modals" in `.agents/rules/screens.md`).

## 4. Check
- `npx tsc --noEmit && npx eslint src --max-warnings=0 && npm run lint:tokens && npm run design:check && npm run build` — fix
  everything. `lint:tokens` also rejects arbitrary values (`w-[160px]`) in prototypes; use the Size scale in
  `DESIGN.md`.
- Start the site (preview the `site` config in `.claude/launch.json`, or `npm run dev`), open
  `http://localhost:3000/prototypes/<slug>`, and look at it. If port 3000 is taken by another checkout, run
  `npx next dev -p <free port>` instead and stop it when you're done:
  - light, dark (set `data-theme="dark"` on `<html>`; the theme animates, so wait a moment before a screenshot),
    and 375px wide — the page must not scroll sideways, and tables shouldn't either;
  - tab through it: every control reachable, focus ring visible; open each modal with Enter, close it with
    Escape, and check focus returns to the button that opened it;
  - submit each form empty: errors show, and focus lands on the first invalid field;
  - list the headings (`document.querySelectorAll("h1,h2,h3,h4")`): h1 → h2 → h3 with no skips.
- Fix what you see before reporting.

## 5. Report
- The URL (`/prototypes/<slug>`) and, if the work is on a pull request, its shareable preview link: Vercel builds
  every pull request and posts the link as a comment (`gh pr view <n> --comments`; it looks like
  `studio-kit-git-<branch>-….vercel.app/prototypes/<slug>`). The template you started from, the components used, what moves and what stays still, the check results, every gap you added to `GAPS.md` and
  every stand-in you built (file:line), anything you assumed, and anything in `AGENTS.md`, `DESIGN.md`, `.agents/rules/screens.md` or this skill that was
  missing or wrong.
