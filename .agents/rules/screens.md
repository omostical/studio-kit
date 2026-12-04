---
description: Recipes for building screens and prototypes from Studio Kit components (consumer agents).
paths:
  - "src/app/prototypes/**"
globs: src/app/prototypes/**
alwaysApply: false
---

# Building screens

Applies to every page under `src/app/prototypes/`. Components and their props: the table in `AGENTS.md`. Tokens
and when to use each one: `DESIGN.md`.

## Layout recipes

- **Page shell:** `<main className="min-h-screen bg-canvas">` with content in
  `mx-auto max-w-5xl px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16` (16px gutter on phones, 24px from `sm`, as in
  `DESIGN.md`); page title `Typography as="h1" variant="title-small"`; description
  `body-large` + `tone="subtle"`; space sections with `gap-gap-14`.
- **Forms:** a `Card` (or `container={false}` on a white page) with fields stacked `grid gap-gap-11`; actions in
  `CardFooter` (secondary-border Cancel, then Primary; the same order in Modal, Popup and StatusModal footers).
  Exception: `SidePanelFooter` follows its Figma footer, Primary first, then Cancel. Two-column fields: `grid gap-gap-11 sm:grid-cols-2`.
- **Settings:** sections as Cards with a `CardHeader` title/description; rows hold a `Switch
  labelPosition="left"` (it fills the row, switch on the right) or `flex items-start justify-between gap-gap-9`
  with another control on the right; separate rows with `border-b border-default`.
- **Lists / data:** toolbar row (`Input` with search prefix + filter/primary Buttons, `gap-gap-5`) above a `Table`
  in a Card; statuses as `Badge`; one or two row actions as `IconButton` + `Tooltip`, three or more as a `DropdownMenu` behind a "More" `IconButton` (`aria-label` names the row); numbers `numeric`.
- **Dashboards:** responsive grid `grid grid-cols-2 gap-gap-9 lg:grid-cols-4 lg:gap-gap-12` of Cards; key number
  `Typography as="p" variant="subtitle-large"` (32px; `title-small` is the same size in semibold, for the page h1),
  label `caption-medium tone="subtle"`.
- **Grid and flex children:** a child that holds a Table, a horizontal ProgressStepper or other wide content needs
  `min-w-0`, or it grows to its content and the whole page scrolls sideways.
- **Empty / loading / error states:** every screen that has one shows it — empty: one sentence + one Primary
  action; error: `Alert status="error"` with a retry; loading: `Button loading` or skeleton blocks in
  `bg-surface-muted`.

## Density and quiet (app screens)

Learned from calm, dense product UIs (Dec 2026). The tokens already carry the values; these are the choices that
keep a screen quiet.

- **App shell:** `NavigationBar` and `Sidebar` (`divider={false}`) sit on `bg-canvas`; the page is one white
  panel, `bg-surface sm:rounded-container-lg sm:shadow-default`, inset by `gap-4` on the right and bottom. No
  rules between the bars and the page: the panel's edge does the separating.
- **Two greys do the work:** names, titles and values the reader came for in `text-body`/`text-primary`;
  everything that describes them (column headers, other columns, dates, counts, descriptions) in
  `text-secondary`. `text-tertiary` is for icons and hints beside text that already carries the meaning, never
  for text people must read (under 4.5:1).
- **Weight marks the one thing:** regular weight by default; medium for the active nav item, a card or column
  title and the row's name. Not for every label.
- **Lines are hairlines:** `border-default` between sections and rows, `border-subtle` inside a group. A Card
  has no border; `shadow-default` draws its edge.
- **Sizes:** in toolbars, cards and tables use `size="small"` controls; medium (32px) is the form default.
  Icons are 16px beside 13px text. Tables: `size="small"` for single-line rows, medium when cells have a
  `description`.
- **Spacing over lines:** before adding a divider, try more space; before adding a card, try a heading.

## Headings

One `h1` (the page title), then `h2` per section — `CardTitle` is `h2` by default, `Alert` titles take `titleAs`,
`ModalHeader` titles are handled for you. Styled values that aren't headings (plan names, key numbers) get
`as="p"`. Check in the browser: `document.querySelectorAll("h1,h2,h3,h4")` reads h1 → h2 → h3 with no skips.

## Modals and other overlays

- Put the opening button in `ModalTrigger asChild` — that's what returns focus to it on close. Use
  `open`/`onOpenChange` on `Modal` only when something else also opens it (e.g. an Alert action) or a submit must
  close it; then keep the `ModalTrigger` as well. `open`, `onOpenChange` and `onCloseAutoFocus` come from Radix
  Dialog and are supported even though the Storybook MCP doesn't list them.
- If the trigger can disappear after the action (an Upgrade button that's gone once upgraded, a Remove button on
  the row being removed) or the modal was opened from elsewhere, pass
  `onCloseAutoFocus={(e) => { e.preventDefault(); someRef.current?.focus(); }}` to `ModalContent`, pointing at an
  element that still exists (the next row's button, the section heading with `tabIndex={-1}`).
- Forms inside a modal: wrap Header/Body/Footer in one `<form noValidate>` with
  `className="flex min-h-0 flex-1 flex-col"`; on a failed submit, focus the first `[aria-invalid="true"]` field.

## Tables at 375px

`Table` scrolls sideways inside its container, which hides the last columns (often the row actions). Keep 3–4
columns on mobile: hide secondary ones with `hidden sm:table-cell` on both `TableHead` and `TableCell`, and show
the most important hidden value in the first cell's `description` inside `<span className="sm:hidden">`. Rows have
a fixed height, so that description is one line. Add `className="table-fixed"` to `Table` and a width (`w-size-*`)
to each narrow `TableHead`, or the first column grows to its content and `truncate` has no effect. The row-actions
column always stays visible; a status column may fold into the description when the first column needs the width. Check at 375px: the table's container has
`scrollWidth === clientWidth`.

## Overlay recipes

- **Row menu that opens a dialog** ("Remove" in a row's More menu → StatusModal): render the StatusModal (or Modal)
  outside the `DropdownMenu`, controlled with `open`/`onOpenChange`, and set it open from the item's `onSelect`.
  When the dialog closes, focus the row's More button (or the next row's, after a removal) in `onCloseAutoFocus`.
- **One panel for many rows** (a row opens its details): one controlled `SidePanel` for the whole table, not a
  `SidePanelTrigger` per row; keep the opening row in state and focus its name button in `onCloseAutoFocus`.
- **A submit opens the dialog** (order placed → StatusModal): control it with `open`; there's no trigger, so point
  `onCloseAutoFocus` at the next sensible element (the confirmation heading with `tabIndex={-1}`).
- **Cards in a SidePanel:** put each group of details in a `Card`; `SidePanelBody` keeps them at full height.
- **Responsive ProgressStepper:** render `position="vertical"` with `className="sm:hidden"` and
  `position="horizontal"` with `className="hidden sm:flex"`; both share the same steps.
- **Toast region:** `ToastProvider` labels its region "Messages"; pass another `label` only if the page already
  has a landmark with that name.

