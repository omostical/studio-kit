---
description: Recipes for building screens and prototypes from Canter components (consumer agents).
paths:
  - "src/app/prototypes/**"
globs: src/app/prototypes/**
alwaysApply: false
---

# Building screens

Applies to every page under `src/app/prototypes/`. Components and their props: the table in `AGENTS.md`. Tokens
and when to use each one: `DESIGN.md`.

## Layout recipes

- **Component prototypes** (one module, not a whole page): wrap it in `<ComponentFrame title description>` from
  `src/app/prototypes/ComponentFrame.tsx` (white page, bordered box, grey 3:2 stage, caption with the h1 below);
  centre the module with `mx-auto` and a real-page width (`max-w-3xl` for a wide card, `max-w-md` for a small one).
  Start from `templates/component`. Everything below applies to the module too; the app shell and content width
  rules are for product screens only.
- **Content width (a project setting):** when you set up a project's first page, pick its content width once and
  use it on every page of that project: **896px `max-w-4xl` (default)**, 1024px `max-w-5xl` for data-heavy apps
  (wide tables, dashboards), 768px `max-w-3xl` for reading and single forms. Write the choice in the project's
  shell or layout file as a comment so later pages follow it. Tidewater uses 896px.
- **Page shell:** content padding sits outside the width cap, so the text column gets the full width:
  `<div className="px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16"><div className="mx-auto flex max-w-4xl flex-col
  gap-gap-14">…</div></div>` (16px gutter on phones, 28px from `sm`). Standalone pages (no app shell) put that in
  `<main className="min-h-screen bg-canvas">` (white Cards on the grey page). Header: page title `Typography as="h1" variant="page-title"` (24px; keep
  `title-small`, 32px, for marketing and empty hero screens), description `description` 4px
  below (`flex flex-col gap-gap-3`); header to first section `gap-gap-14`, sections `gap-gap-14`.
- **Content area (ask first):** an app shell's page comes in two styles, and the designer picks one per project.
  Before building the first screen of a project with an app shell, ask: "Rounded content area (a white panel inset
  on the grey canvas) or flat (straight edges, edge to edge)?" Don't choose it yourself and don't mix the two in
  one project. Write the answer in the project's shell or layout file as a comment, next to the content width, and
  later screens reuse it. Both styles are in code: `AppShell contentArea="inset" | "flat"`; the dashboard template's "Content area"
  select previews both.
  - `inset` (rounded): grey `bg-canvas` frame; `Sidebar divider={false}` on `bg-canvas`; from `md` the white
    panel (`main`, `bg-surface`) sits 8px in from the top, right and bottom (`md:pt-gap-5 md:pr-gap-5
    md:pb-gap-5`) with `md:rounded-container-xl md:border md:border-default`.
  - `flat`: the page fills the rest of the window with straight edges and no gap; the Sidebar keeps its own
    background and its divider line.
- **App shell (page, sidebar, panel):** use `AppShell` (`@/components/AppShell`): pass the project's
  `contentArea`, the `Sidebar` as `sidebar` (`SidebarHeader` with the workspace logo, name and collapse button at the
  top), the header row (search, notifications, account) as `header`, and the page's header and sections as children;
  they land in the content column with the gutters and `gap-gap-14` above, so don't add the page-shell wrapper
  again. It gives the skip link, the page scrolling inside itself, and below `md` the sidebar as a drawer behind an
  "Open sidebar" button with focus moved in and back. Don't hand-build the frame; a project that needs another frame
  (a NavigationBar on top, a work panel on the right) logs a gap. Reference: the dashboard template.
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
- **Dashboards:** responsive grid `grid grid-cols-2 gap-gap-9 lg:grid-cols-4 lg:gap-gap-12` of `StatCard`s (in a `ul`,
  one per `li`): `label`, `value`, `change` with `trend`, and `goodWhen="down"` for numbers that should fall
  (refunds, open tickets); `loading` while they load. Other dashboard panels are Cards.
- **Grid and flex children:** a child that holds a Table, a horizontal ProgressStepper or other wide content needs
  `min-w-0`, or it grows to its content and the whole page scrolls sideways.
- **Empty / loading / error states:** every screen that has one shows it — empty: `EmptyState` (icon, title, one
  line of help, one action; `titleAs="h3"` inside a titled Card; the same component for a search with no
  results, where the action is a secondary border Button such as "Clear filters"); error: `Alert status="error"` with a retry; loading: `Skeleton` shapes in a `SkeletonGroup` that names
  what is loading, shaped like the real content; `Spinner` when the shape isn't known; `Button loading` while an
  action runs.

## Type and spacing rhythm (app screens)

Learned from calm product screens and affectUI's type style (Dec 2026). Hierarchy comes from a few
clear size steps and from space that grows with distance between ideas, not from many weights or lines.

**Type ladder: five steps, each clearly smaller than the one above.**

| Role | Token | Size |
|---|---|---|
| Page title (one `h1`), key number | `page-title`, `metric` | 24/32 medium |
| Section heading (`h2` outside a card), overlay title | `section-title`, `dialog-title` | 15/20 medium |
| Card title, field label; description, cell, body, controls, tabs | `card-title`, `field-label`; `description`, `cell`, `text-sm` | 13/20, titles medium |
| Meta: helper text, dates, counts, stat labels | `helper`, `meta` | 12/16 |
| Group heading in a menu or list | `group-label` | 10/16 medium, capitals |

- The description under any title is body text (13px), told apart by colour.
- No 18, 20 or 32px text in app screens: a size between 15 and 24 makes titles look inconsistent.
- Weight carries the second level, size the first: a 13px medium title over 13px regular secondary text is enough
  inside a card. Never bump a card title to 15 or 20 to make it "feel like a heading".
- One display size per screen, 24px: the page title and key numbers share it. Card, section and overlay titles never do.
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

- **App shell:** with the `inset` content area, `NavigationBar` and `Sidebar` (`divider={false}`) sit on
  `bg-canvas` and the page is one white panel: no rules between the bars and the page, the panel's edge does the
  separating. With `flat`, the Sidebar's divider and the NavigationBar's bottom border are the only lines.
- **Two greys do the work:** names, titles and values the reader came for in `text-body`/`text-primary`;
  everything that describes them (column headers, other columns, dates, counts, descriptions) in
  `text-secondary`. `text-tertiary` is for icons and hints beside text that already carries the meaning, never
  for text people must read (under 4.5:1).
- **Weight marks the one thing:** regular weight by default; medium for the active nav item, a card or column
  title and the row's name. Not for every label.
- **Lines are hairlines:** `border-default` between sections and rows, `border-subtle` inside a group. A Card
  has no border; `shadow-default` draws its edge.
- **Sizes:** in toolbars, cards and tables use `size="small"` controls; medium (32px) is the form default.
  Icons are 16px beside 13px text. Tables: `size="small"` (40px) for single-line rows, medium (56px) when cells have
  a `description`.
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

## Icon motion

Plan it with the screen or block: a `Motion:` line for every icon and interaction ("Icon motion is part of every plan" in
`.agents/rules/motion.md`). Use the motion the components already have; if one is missing, change the component or log a
gap, and don't animate it from the screen.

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

## Long text

Text stays on one line unless the design says it wraps (`AGENTS.md` rule 7). Cut it off with `truncate` (inside a
box with a width or `min-w-0`), and show the whole value in a `Tooltip` on hover and keyboard focus, only when it is
actually cut off. Table and Spreadsheet do this for text given as a string (TableCell `truncate="middle"` / `wrap`); set `truncate: "middle"` on a column whose values differ at the end
(file names, IDs) and `wrap: true` only on note or description columns. Payment methods always keep `•••• 4444`
visible. Icons and avatars next to cut-off text get `shrink-0` so the text gives way, not the icon.

## Names, numbers and gaps in a table

Decided in the Table review (`/prototypes/table-review`, 2026-12-24). `Table` does the spacing, so add no padding classes.

- **A name that opens something is a `TableLink`**, never a `Button` or `LinkButton`: `asChild` around `next/link` for a
  page, `onClick` for a side panel (keep its ref to return focus). It also works as an `Entity`'s `title`.
- **Amounts sit on the right** (`numeric`). **Counts, durations and scores sit on the left**: `numeric align="start"` on the
  `TableHead` and its cells.
- **A missing value is `null`**, which shows a dash. Never write "N/A", or 0 for something unknown.
- **Statuses are small round Badges.** That is the default inside a Table, so leave `size` out.
- **Put a `Table` last in its `Card`** when nothing follows it: the card's edge closes the table.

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

