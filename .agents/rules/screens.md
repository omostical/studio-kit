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

- **Content width (a project setting):** when you set up a project's first page, pick its content width once and
  use it on every page of that project: **896px `max-w-4xl` (default)**, 1024px `max-w-5xl` for data-heavy apps
  (wide tables, dashboards), 768px `max-w-3xl` for reading and single forms. Write the choice in the project's
  shell or layout file as a comment so later pages follow it. Tidewater uses 896px.
- **Page shell:** content padding sits outside the width cap, so the text column gets the full width:
  `<div className="px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16"><div className="mx-auto flex max-w-4xl flex-col
  gap-gap-14">…</div></div>` (16px gutter on phones, 28px from `sm`). Standalone pages (no app shell) put that in
  `<main className="min-h-screen bg-canvas">` (white Cards on the grey page). Header: page title `Typography as="h1" variant="subtitle-medium" tone="strong"` (24px; keep
  `title-small`, 32px, for marketing and empty hero screens), description `body-medium` + `tone="subtle"` 4px
  below (`flex flex-col gap-gap-3`); header to first section `gap-gap-14`, sections `gap-gap-14`.
- **App shell (page, sidebar, panel):** the grey `bg-canvas` page holds a full-height `Sidebar` (`bg-canvas`, no
  divider, `SidebarHeader` with the workspace logo, name and collapse button at the top) and a white panel
  (`main`, `bg-surface`) that runs to the top of the window. From `md`: an 8px gap above and to the right of the
  panel and below it (`md:pt-gap-5 md:pr-gap-5 md:pb-gap-5`), `md:rounded-container-xl`, `md:border md:border-default`,
  and the panel scrolls inside itself (`h-screen` frame, `overflow-y-auto` on `main`). The header (search,
  notifications, account) is the first thing inside the panel, with the same side padding as the content. Below
  `md` the sidebar is a drawer behind an "Open sidebar" `IconButton` in the header, the panel goes edge to edge
  with square corners and no border, and the header sticks to the top. Reference: `PanelFrame` in
  `src/app/prototypes/tidewater/shell.tsx`.
- **Forms:** a `Card` (or `container={false}` on a white page) with fields stacked `grid gap-gap-9` (16px); actions
  in `CardFooter` (secondary-border Cancel, then Primary; the same order in Modal, Popup and StatusModal footers).
  Exception: `SidePanelFooter` follows its Figma footer, Primary first, then Cancel. Two-column fields:
  `grid gap-gap-9 sm:grid-cols-2`. Groups of fields under their own sub-heading: `gap-gap-11` between groups.
- **Settings:** sections as Cards with a `CardHeader` title/description; rows hold a `Switch
  labelPosition="left"` (it fills the row, switch on the right) or `flex items-start justify-between gap-gap-9`
  with another control on the right; separate rows with `border-b border-default`.
- **Breadcrumbs:** on pages below the top level, put `Breadcrumbs` just above the page `h1` (inside the content
  area, never in the top bar), 8px above it (`mb-gap-5`): the root first, the current page last, labels the same
  as the page titles. Plain 13px text; `separator` arrow (default) or slash, one per product.
- **Fields beside buttons:** a field (`Input`, `Search`, `Select`, `TextArea`) is a soft ring with no border line;
  a secondary button next to it is `appearance="border"`, so you can tell where you type from what you press. Give
  controls on one row the same `size`: field and button heights match (small 28, medium 32, large 40). App screen
  toolbars use `size="small"` for both; forms use medium.
- **Tabs, chips or segments:** pick the look by what the switch changes.

  | Look | Use it when | Example | Content |
  |---|---|---|---|
  | Underline: `Tabs` (regular) | Tabs move between **sections of the page**, each holding different content. Sits right under the page header. | Settings: General / Export / Notifications; a record's Overview / Activity / Files | On the page, no card around it |
  | Chips: `Tabs variant="pill"` | Tabs **filter one list or collection**; every tab shows the same kind of item, narrowed by status or type. | Integrations: All / Connected / Available | In one `Card` below |
  | Segments: `SegmentedControl` | The switch sits **inside a card or panel** (sections of one object), or flips the **view or mode** of the same content. 2–5 short options. | A client card: Context / Reports / Budget; List / Grid; Day / Week | In the same `Card` |

  Every look: `size="small"` (13px labels, like body text), not full width (the switcher hugs its labels:
  no `fullWidth` on Tabs, `variant="regular"` on SegmentedControl), no line under it (`TabsList divider={false}`
  on the underline, no `Divider` under chips or segments). Search and other tools for the content sit on the same
  row, at the right: `flex flex-wrap items-center justify-between gap-gap-7`, so on a phone they wrap below.
  One switcher per level: never stack two switchers of the same look, and never put underline tabs inside a card.
  Compare them in `/prototypes/tidewater/tabs-lab`.
- **Lists / data:** toolbar row (`Input` with search prefix + filter/primary Buttons, `gap-gap-5`) above a `Table`
  in a Card; statuses as `Badge`; one or two row actions as `IconButton` + `Tooltip`, three or more as a `DropdownMenu` behind a "More" `IconButton` (`aria-label` names the row); numbers `numeric`.
- **Dashboards:** responsive grid `grid grid-cols-2 gap-gap-9 lg:grid-cols-4 lg:gap-gap-12` of Cards; key number
  `Typography as="p" variant="subtitle-small"` (20px, smaller than the 24px page h1), label `caption-medium
  tone="subtle"` above it, 4px apart.
- **Grid and flex children:** a child that holds a Table, a horizontal ProgressStepper or other wide content needs
  `min-w-0`, or it grows to its content and the whole page scrolls sideways.
- **Empty / loading / error states:** every screen that has one shows it — empty: one sentence + one Primary
  action; error: `Alert status="error"` with a retry; loading: `Button loading` or skeleton blocks in
  `bg-surface-muted`.

## Type and spacing rhythm (app screens)

Learned from calm product screens (files, integrations, members settings; Dec 2026). Hierarchy comes from a few
clear size steps and from space that grows with distance between ideas, not from many weights or lines.

**Type ladder: four steps, each clearly smaller than the one above.**

| Role | Token | Size |
|---|---|---|
| Page title (one `h1`) | `subtitle-medium`, `tone="strong"` | 24/32, medium |
| Section heading (`h2` outside a card), key number | `label-strong-medium` / `subtitle-small` | 16/20 medium / 20/28 |
| Card title, row name, body, controls, tabs | `label-strong-small` / `body-medium` | 13/20 |
| Meta: helper text, dates, counts, stat labels | `caption-medium` / `body-small`, `tone="subtle"` | 12/16 |

- Don't put a 16px description under a 24px title: the description is body text (13px), told apart by colour.
- Weight carries the second level, size the first: a 13px medium title over 13px regular secondary text is enough
  inside a card. Never bump a card title to 16 or 20 to make it "feel like a heading".
- One display size per screen. If a stat, a card title and the h1 are all big, nothing is.
- `title-*` and `subtitle-large` (32px) are for marketing pages, empty-state heroes and showcases, not app screens.

**Spacing grows with the distance between ideas.** Pick the gap by the relationship, never by eye:

| Relationship | Gap | Token |
|---|---|---|
| A pair that reads as one (title + description, value + label) | 2–4 | `gap-2`, `gap-3` |
| Label → its control, icon → its text | 6–8 | `gap-4`, `gap-5` |
| Parts inside a container (card header, content, footer) | 12 | `gap-7` |
| Fields in a form, card padding, rows in a list | 16 | `gap-9` |
| Groups of fields, cards in a grid or stack | 20–24 | `gap-11`, `gap-12` |
| Page header → content, section → section | 32–40 | `gap-14`, `gap-16` |

- Each step must be visibly bigger than the one inside it: if a card's internal gap equals the gap between cards,
  the cards dissolve into one block.
- A heading sits closer to what it labels than to what came before (more space above than below): a section `h2`
  has `gap-14` above it and `gap-9` to its content.
- Text touching text is a bug: a description directly on the next field's label means a container lost its gap
  (check wrappers such as `<form>`, which `Card` makes `display: contents`).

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
- **Cards are quiet boxes:** `CardTitle` is 13px medium (the page heading is the big type), the description sits
  right under it, and a card's parts are 12px apart with no lines. Put a `Table` straight in the `Card` so its rows
  run edge to edge; put everything else in `CardContent`. Forms in a card: fields 16px apart (`gap-gap-9`).
- **Menus open where the eye is:** a "More" `IconButton` at the end of a row or toolbar gets
  `DropdownMenuContent align="end"`, so the menu grows inward; a menu under a left-side button keeps the default
  `start`. Destructive items go last, after a separator. Show shortcuts only when they work.
- **People are told apart by colour, not weight:** `Avatar` initials sit at about 40% of the circle at weight
  500, and each person gets their own soft category colour from their name. Don't override it with one brand
  colour for everyone, and don't pick initials text bigger than the size's default.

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

## Table anatomy (columns, rows, cells)

Measured against calm data tables (affectUI data table, CRM and decision table; Dec 2026) and decided in the
Roomwell table lab (`/prototypes/roomwell/table-lab`). `Table` does the spacing and alignment below; these are the
rules so a screen doesn't undo it. Every table on every screen should measure the same: rows 40 or 56px, header
36px, header text on one line.

**Structure**

- **Put the `Table` straight in the `Card`**, not in `CardContent`: the first and last cells pad 16px on their
  outer side, the card's padding, so the header text lines up with the card title. A card that ends with a table
  has no bottom padding, and the last row has no divider: the card's edge closes the table.
- **Name every table:** `aria-labelledby` pointing at the card title's `id`, or `aria-label` when there's no title.
- **Columns:** 12px each side of a cell (24px between columns). Don't add padding classes to cells; use
  `table-fixed` and set a width (`w-size-*`) on narrow `TableHead`s.
- **Spare width is spread:** the name column (the first text column) gets `sm:w-1/2`, the fixed columns share the
  rest. Without it, a wide screen leaves a gulf between the name and the next column.
- **Rows are the same height whatever is in them:** `size="small"` (40) for one line, `medium` (56, the default)
  when cells have a `description`, `large` (64). Never put a control taller than 28px in a cell.

**Text**

- **No text wraps, ever.** Every header and cell is one line; a cell may add one `description` line under it,
  never more. `Table` does this for you: plain text and descriptions end in "…" when the column is too narrow. Text
  inside your own element needs `<span className="block truncate">`. Never let a header or a value break onto a
  second line to fit: shorten the label, widen the column, or hide a column.
- **Column budget:** the name column keeps at least 160px (`w-size-28`) from 640px up, with the sidebar open, and at
  least 120px on a 375px phone. If the fixed widths don't leave that, hide the least important column one
  breakpoint later (`hidden lg:table-cell` instead of `sm:`) and fold its value into the description
  (`<span className="lg:hidden">`). Check at 375, 768 and 1024px.
- **Long names:** a name that can be cut (addresses, ticket titles, file names) gets its full text in a `Tooltip`
  around its `TableLink`, so hover and keyboard focus both show it. Plain text that may be cut must also appear in
  full where the row opens (its page or side panel).
- **Missing values:** leave the cell empty (`null`); `TableCell` shows an en dash in `text-tertiary`, and screen
  readers hear "No value". Never a blank cell, "N/A" or "0" for unknown.

**Names, numbers and headers**

- **A clickable name is a `TableLink`**, never a `Button` or `LinkButton`: text height, so the row keeps its
  height and the name lines up with its description; underline on hover; a 28px click area across the cell.
  `asChild` around `next/link` to go to a page; `onClick` to open a side panel (keep its ref for focus return).
- **With a picture:** `TableCell leading={<Avatar size="small" … alt="" />}` (or a `Thumbnail`), never an avatar
  inside `children`: the description lines up under the name, not under the picture.
- **Numbers sit on the left**, like text (`numeric` gives tabular figures). The one exception: amounts people
  compare down a column (prices, totals, balances, invoice amounts) are `align="end"` on both the `TableHead` and
  its cells, so the digits line up. Counts, durations, dates and "5 of 6" stay on the left.
- **Sorting:** `TableHead sort onSort`. The arrow sits after the label and shows on the sorted column; the other
  sortable columns show it on hover, keyboard focus and touch screens. Every header shares one line.

**Status, tags and actions**

- **Status:** a `Badge` with no `size` or `shape`: inside a table it is small (20px, 12px medium text) with square
  6px corners. One badge per row; category labels are `Tag`, not Badge. Never put a badge or a control in the name
  line: it grows to its touch size on phones and makes that row taller. A status that belongs to the name
  ("Invited") is text in the description, or its own column.
- **Two or more tags:** show the first, then a "+2" `Tag` (`emphasis="border"`, `tabIndex={0}`, an `aria-label`
  naming the rest) in a `Tooltip` that lists them. The row stays one line.
- **Row actions:** one or two `IconButton size="small"` with a `Tooltip` (and an `aria-label` naming the row);
  three or more behind a "More" `IconButton` with a `DropdownMenu`. The actions column is always visible.
- **Selection and bulk actions:** a checkbox column first; when rows are selected, the count and the bulk
  actions sit above the table (a row in the card, or the toolbar above it), never inside the header row. A
  selected row keeps its fill on hover.

**States**

- **Loading:** the real header with three skeleton rows the same height as real rows (a `bg-surface-muted`
  bar, `animate-pulse`), and `aria-busy` on the `Table`.
- **Empty or no results:** keep the header; one row across every column (`colSpan`) with one sentence and one
  action ("No houses match. Try another address or remove a filter." + "Clear search and filters").
- **Error:** an `Alert status="error"` above the card with "Try again"; the rows already loaded stay.
- **Totals and group rows** aren't in the kit yet (`GAPS.md`: Table Footer, Table group row). Until they are,
  copy the stand-ins in the table lab.
- **Not in tables:** expandable rows and inline editing. Open the row in a `SidePanel` instead. A table too wide
  for the screen hides columns first; it scrolls only as the last resort.

**Fixed column widths** (first or last column includes the 16px outer padding):

| Column | Width |
|---|---|
| Row checkbox (first) | `w-size-17` (44) |
| One `IconButton size="small"` (last) | `w-size-19` (56) |
| Two `IconButton`s (last) | `w-size-23` (88) |
| Badge, short status, date | `w-size-25`–`w-size-27` |
| Money, short number | `w-size-22`–`w-size-25` |

## Tables at 375px

`Table` scrolls sideways inside its container, which hides the last columns (often the row actions). Keep 3–4
columns on mobile: hide secondary ones with `hidden sm:table-cell` on both `TableHead` and `TableCell`, and show
the most important hidden value in the first cell's `description` inside `<span className="sm:hidden">`. Keep that
description to one line (`block truncate`). Add `className="table-fixed"` to `Table` and a width (`w-size-*`)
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

