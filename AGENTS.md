# Canter — instructions for AI agents

Canter (called Studio Kit until 22 December 2026) is a design system: **Figma "StudioKIT 2.0" → design tokens → React components → prototypes.**
Say Canter in any text people read; the package (`@omostical/studio-kit`), the repository and the Figma file keep
their old names. The site is https://canter-ui.vercel.app. Build UI only from the components in `src/components` and the tokens in `src/styles/generated`. This file routes
you to everything else; you shouldn't have to read the component source to use them.

## Read before you start

| You are… | Read |
|---|---|
| Writing any UI code | `DESIGN.md` — every token with its light/dark value and when to use it |
| Building a screen in `src/app/prototypes/` | `.agents/rules/screens.md` — page shell, headings, modals, tables at 375px |
| Changing `src/components/` or `docs/figma-descriptions/` | `.agents/rules/components.md` — structure, Figma prop names, intent words, catalog status |
| Planning anything with an icon or an interaction, or changing a transition or animation | `.agents/rules/motion.md` — icon motion in every plan, when to animate, the 150ms limit, easing, reduced motion, how to use the `transitions-ds` skill |
| Writing text for the site: docs, component pages, patterns, changelog | `.agents/rules/writing.md` — voice, page structure, examples for any industry |

## Rules (must)

1. **Use the components.** In pages (`src/app`), import from `@omostical/studio-kit`, as other projects do; code inside the
   kit (`src/components`, `src/workbench`, stories) imports from `@/components`. Don't hand-build a button,
   input, badge, tag, card, tabs, modal, tooltip, toast or table — the component already handles states, focus
   and accessibility.
   **Icons** come from `@omostical/studio-kit/icons` (`@/icons` inside the kit): the team's Nucleo UI icons (outline, 18px), named for what they show (`Check`,
   `ChevronDown`, `Settings`). Never import an icon package (`lucide-react` fails lint). If an icon is missing, add it
   as described at the top of `src/icons/index.ts`; the repository is public and the Nucleo licence allows 100 icons,
   which `npm run lint:tokens` enforces.
2. **Use tokens for every visual value.** Colours, spacing, radius, type and shadows come from the token classes
   in `DESIGN.md`. No hex codes, no `rgb()`, no Tailwind palette classes (`bg-blue-500`, `text-gray-700`), no
   arbitrary values for things a token covers. `npm run lint:tokens` fails on raw colours, on token classes that
   don't exist, and (in `src/app/prototypes` and `src/components`) on arbitrary values — run it. A value with no
   token stays only with `token-lint-ignore: <why no token fits>` on its line or the line above.
3. **Never edit generated files**: `tokens/figma/*`, `src/styles/generated/*`, `src/tokens/generated.ts`,
   `DESIGN.md`, and the generated `docs/figma-descriptions/*.md` and `index.json`. Design changes happen in Figma,
   then `npm run tokens:build` (see `tokens/README.md`); usage text lives in `tokens/usage.json`, then
   `npm run design:build`; descriptions come from `docs/figma-descriptions/components.json`, then
   `npm run descriptions:build`. In Claude Code, `.claude/hooks/pre-tool-use.sh` refuses edits to these files.
4. **Props mirror Figma.** Figma "Variant" → `variant`, "Style" → `appearance`, "Size" → `size` with values
   `xsmall | small | medium | large`. Use those words when talking to designers.
5. **Accessibility is part of done:** every field has a `label`; icon-only buttons have `aria-label` (and usually
   a `Tooltip`); every error message names the action that fixes it ("Enter the 16-digit number on the front of
   the card."), never only "Invalid" or "Error"; one Primary button per section; status is never shown by colour
   alone; headings go h1 → h2 → h3 without skips.
6. **Before you finish:** `npm run tokens:check && npm run design:check && npm run descriptions:check &&
   npm run lint:tokens && npx eslint src --max-warnings=0 && npm run package:build && npx tsc --noEmit && npm run build` (what CI runs; `main` only merges green
   pull requests), then look at the result in the browser in light **and** dark (`data-theme="dark"` on a parent)
   and at 375px wide.
7. **Text stays on one line unless stated.** Labels, table and spreadsheet cells, tags, buttons and menu items don't
   wrap: long text is cut off with "…" and the whole value shows in a `Tooltip` on hover and keyboard focus. Where
   the end is what people check (card last 4, file names, IDs), cut the middle and keep the end. Text wraps only where
   a design or prop says so (a description, a note column with `wrap`), and then to two lines at most in a grid.
8. **Explore icon motion in every plan.** Any component, block, pattern, showcase or screen with an icon or an
   interaction gets a `Motion:` line per icon or interaction in its plan: what moves and when, or why it stays still.
   The moments to explore and what never moves: "Icon motion is part of every plan" in `.agents/rules/motion.md`.

## Where to look up a component

- **Catalog status:** `docs/figma-descriptions/index.json` lists every StudioKIT 2.0 component with its `status`:
  `stable` (in code, passed the stable checklist in `.agents/rules/components.md`; the default answer), `beta` (in code, API may still change: stick to the documented props),
  `planned` (Figma description only — **there is no code component**; don't import it, and don't build a lookalike
  of it unnoticed). Each `docs/figma-descriptions/<component>.md` starts with the same status line.
- **Storybook MCP** (best for props): the `storybook` MCP server (`.mcp.json`, `http://localhost:6006/mcp`) gives
  `docs-list` (all components), `docs-show` (props, types, defaults, JSDoc, examples) and `stories-preview`.
  Prefer it over reading source. It only answers while Storybook runs: if `node_modules` is missing run `npm ci`,
  then start `npm run storybook` in the background and wait for port 6006; the MCP reconnects on the next call.
  If it still won't connect, use the table below plus the JSDoc in `src/components/<Name>/<Name>.tsx`.
  **Check it's your checkout:** port 6006 may be served by another worktree's Storybook with an older component
  set. If `docs-list` lacks a component that `src/components/index.ts` exports, it is answering for another
  checkout: use the JSDoc and `<Name>.stories.tsx` instead, and don't stop a process you didn't start.
- **Usage guidance** (when to use what, a11y): `docs/figma-descriptions/<component>.md` — the same text designers
  see in Figma.
- **Live examples:** `src/components/<Name>/<Name>.stories.tsx`, and the docs site `/library` (each component at `/components/<slug>`).
- **For agents outside this repo:** `/llms.txt` (rules and one line per component), `/llms/<component>.md` (usage and
  every prop, read from the JSDoc) and `/llms-full.txt`, generated by `scripts/build-llms.mjs` on `dev` and `build`
  (not committed). The "Copy prompt" button on each `/components` section copies the same page as a prompt. So keep
  prop JSDoc and `docs/figma-descriptions` current: they are what other agents read.

## Components

Status: `beta` = Spinner, StatCard, ChartCard, KanbanCard, ProgressTracker, Spreadsheet, ActionTile; every other component in this table is `stable`.

| Component | Use it for | Key props |
|---|---|---|
| `Button` | Actions | `variant` primary·secondary·danger·success·inverse · `appearance` filled·border·ghost · `size` · `prefixIcon` `suffixIcon` `loading` `asChild` · `iconMotion` press (default)·hover (one standalone action only) |
| `IconButton` | Compact well-known actions (close, edit, more) | same as Button + `icon`, required `aria-label`; defaults secondary + ghost · pass another icon to cross-fade (copy, then check) · `aria-busy` keeps a refresh icon turning |
| `DropdownMenu` + `DropdownMenuTrigger/Content/Item/CheckboxItem/RadioGroup/RadioItem/Label/Separator/Sub*/Search/Progress` | Several actions behind one button (row "More", user menu); a filterable multi-select list | `DropdownMenuTrigger asChild` around an `IconButton`/`Button` · `DropdownMenuItem icon description shortcut variant` default·danger (danger last) · radio/checkbox items for options · `DropdownMenuSearch` first for long lists (`value`/`onChange`, filter the items yourself) · Select all = a `DropdownMenuCheckboxItem` with `checked="indeterminate"` · Create = a last `DropdownMenuItem icon={<Plus />}` · `DropdownMenuProgress label value valueText description` for usage |
| `Input` | Single-line text field | `label` `helperText` `error` `optional` `prefix` `suffix` (icons or text) · `size` small·medium·large · `appearance` border·ghost · `wrapperClassName` (sizes the whole field; `className` styles the input) |
| `Search` | Search or filter field (with search icon and clear button) | Input props + `label` (hidden by default) `hideLabel` `onClear` `shortcut` · `size` · `appearance` border·ghost |
| `TextArea` | Multi-line text field (message, note, description) | same field props as Input · `rows` (default 3) `resizable` · `size` small·medium·large |
| `Select` + `SelectItem` | Pick one value in a form | same field props as Input; `value`/`onValueChange` |
| `ComboBox` | Pick one value from a long list by typing (country, person, timezone) | same field props as Input · `options` (`value label description icon disabled`) · `value`/`onValueChange` (`null` = none) · `emptyMessage` · value must come from the list |
| `MultiSelect` | Pick several values from a long list by typing (tags, assignees, regions) | ComboBox options and field props · `value`/`onValueChange` (string[]) · `display` tags·count (tags stay on one line, extra ones become "+N") · `countLabel` · `allowCustomValues` + `validateCustomValue` for typed values (emails, new tags) |
| `Entity` | A person or object in a table cell, list or menu: a small graphic, its name and one line of detail | `type` icon-subtle·icon-base·icon-strong·icon-danger·avatar·thumbnail·flag·payment·logo · `size` xsmall·small·medium·large · `title` `description` · `name` `src` `icon` `thumbnailType` · `alt` when shown without a title |
| `FileUpload` + `FileUploadItem` | Attaching files to a form (receipts, documents) | `label` `helperText` (types and size limit) `error` · `type` button·dropzone · `accept` `multiple` `onFilesSelected` (you keep the list) · item `name size status` uploading·success·danger `description error errorDescription onRemove onCancel onRetry` |
| `DatePicker` | One date near today in a form (due date, delivery date): typed or picked from a calendar | same field props as Input · `value`/`onValueChange` (`Date \| null`) · `min` `max` `isDateDisabled` · `locale` · `calendarProps` (`weekStartsOn helperText`) · for birth dates use Input |
| `DateRangePicker` | A start and end date (report period, booking, leave): typed or picked on two calendars with presets | same field props as Input · `value`/`onValueChange` (`{ start, end }`) · `presets` (default Today … This year; `lastDaysPresets(7, 30, 90)`; `false` hides) · `min` `max` `isDateDisabled` · `calendarHelperText` · `formatOptions` |
| `Calendar` | A month grid on its own, when the calendar is the page's main content (booking) | `value`/`onValueChange` · `min` `max` `isDateDisabled` · `weekStartsOn` `locale` · `helperText` · `container` |
| `Checkbox` | On/off option, multi-select, row selection | `checked` (true·false·"indeterminate") `label` `description` · `size` small·large |
| `CheckboxGroup` + `Checkbox` | A labelled list of options where any number can be picked | `label` `helperText` `error` `optional` `disabled` · `orientation` vertical·horizontal |
| `RadioButton` | One option of a pick-one set (always inside `RadioGroup`) | `value` `label` `description` · `size` small·large · `variant` primary·danger · `disabled` |
| `RadioGroup` + `RadioButton` | Pick exactly one of 2–5 visible options in a form | `label` `helperText` `error` `optional` · `value`/`onValueChange` · `orientation` vertical·horizontal · `size` |
| `Switch` | Setting that applies immediately | `label` `description` `labelPosition` · `size` small·large |
| `Slider` | Pick a value or range by dragging (volume, price range) | `label` `value`/`defaultValue` (number[]; two = range) `min` `max` `step` · `labelPosition` side·bottom·inputs (`inputs` shows the current value) · `minLabel` `maxLabel` `showLabels` · `onValueCommit` fires once on release: confirm or save there, not in `onValueChange` |
| `Alert` | In-page message about nearby content | `status` error·warning·success·info · `title` `description` `actionLabel` `onAction` `dismissible` · `position` horizontal·vertical (use vertical for page-wide alerts with an action, or the text squeezes at 375px) · `titleAs` (heading level, default h3) |
| `SystemAlert` | Full-width banner about the whole app or account (maintenance, billing, outage) | `status` danger·warning·success·info·neutral · `emphasis` high·low · `message` `actionLabel` `onAction` `dismissible` · `role="status"` by default, `"alert"` only if urgent |
| `Toast` via `ToastProvider` + `useToast().show()` | Short confirmation after an action | `status` neutral·info·positive·error · `emphasis` high·low · `title` `actionLabel` |
| `Avatar` | A person (rounded) or organisation (square), or an AI assistant (`variant="orb"`) | `name` `src` `alt` (`""` next to a visible name) · `type` rounded·square · `size` xsmall…xxlarge · `status` `statusLabel` `selected`; leave `variant` unset (photo → initials → icon), or `orb` for an assistant |
| `Badge` | Status of an item (Active, Pending, Failed) | `status` negative·notice·positive·info·neutral · `emphasis` low·high · `size` |
| `Tag` | Category / metadata label (not status) | `color` (13 categories) · `emphasis` filled·border · `size` · `rounded` |
| `Card` + `CardHeader/Title/Description/Content/Footer` | Group content and its actions | `container` (false = no box, for grey backgrounds) · `CardTitle as` (h2 by default; h3 inside a titled section) |
| `Tabs` + `TabsList/Trigger/Content` | Switch sections of a page (regular, underline) or filter one list (pill, chips) | `variant` regular·pill · `size` small (use it in app screens)·large · `fullWidth` (don't) |
| `SegmentedControl` + `SegmentedControlItem` | Switch sections inside a card or panel, or the view or mode of the same content (List / Grid, Day / Week) | `aria-label` `value`/`onValueChange` · `variant` regular·full-width · `size` small·medium·large · item `icon` (icon-only items need `aria-label`) |
| `Modal` + `ModalTrigger/Content/Header/Body/Footer/Close` | Focused task that blocks the page | `Modal open onOpenChange` · `ModalContent size` small·medium·large · `ModalHeader title description divider onBack` · `ModalFooter divider` · see `.agents/rules/screens.md` |
| `SidePanel` + `SidePanelTrigger/Content/ActionBar/Header/Body/Footer/KeyboardFooter/Close` | Details, filters or secondary editing in a drawer on the right | `SidePanelContent size` small·medium·large · `SidePanelActionBar start end` (Task type, first in the content) · `SidePanelHeader title description avatar actions tabs` · `SidePanelBody type` details·form·task · `SidePanelKeyboardFooter onPrevious onNext onBack` (↑ ↓ ← and esc hints that also work as keys) · same focus rules as Modal |
| `Popup` + `PopupTrigger/Content/Header/Body/Footer/Close` | Small non-modal panel anchored to a trigger: a quick form or extra details | `PopupContent type` action·information · `PopupHeader title closeButton` · `PopupFooter start` (Switch or link) + actions · Escape / click outside closes |
| `StatusModal` + `StatusModalTrigger/Content/Close` | One result or confirmation with a status icon (delete?, payment received) | `StatusModalContent type` danger·success·info·warning·neutral · `orientation` vertical·horizontal · `title description actions footerStart` · danger defaults to `role="alertdialog"` |
| `Notifications` + `NotificationsTrigger/Content/Header/Toolbar/Footer`, `NotificationList/Item/GroupLabel` | Activity panel opened from a bell button, read and unread | `NotificationItem avatar title time unread href content actions` · TabsList in `NotificationsToolbar` · bell `aria-label` includes the unread count |
| `Tooltip` | Hint for icon buttons / truncated text | `content` `description` `variant` default·inverse `side` · `open`/`onOpenChange` (show it only when the text is cut off) |
| `Table` + `TableHeader/Body/Row/Head/Cell/Link` | Structured data | `Table size` · `TableRow selected` · `TableHead sort onSort numeric align freeze` · `TableLink href asChild onClick` for a name that opens something · `numeric` = right, for amounts; add `align="start"` for counts · a `null` value shows a dash · `TableCell numeric align description freeze truncate wrap` (text stays on one line with a tooltip; `truncate="middle"` keeps the ending, `wrap` allows two lines) (freeze = sticky first column with the Column Divider) |
| `Typography` | Text in one of the kit's text styles | `variant` = a role if there is one: page-title·dialog-title·section-title·card-title·field-label·description·cell·table-head·group-label·helper·meta·metric; otherwise a style, group-size-weight: text-sm (default size)·text-sm-medium·text-xs·heading-xl·paragraph-md (`DESIGN.md`). Old names (label-strong-small, body-medium) still work, but don't use them in new code · `tone` strong·base·subtle (roles start on their usual one) · `numeric` for figures · `as` — page-title → h1, dialog-title/section-title → h2, card-title → h3, heading → h1–h4, description/helper/paragraph → p, rest → span; set it when that isn't the right level |
| `SplitButton` | A main action plus a short menu of related alternatives ("Save" + "Save as draft") | Button props for the main part (`variant` `size` `prefixIcon` `loading` `onClick`) · `appearance` filled·border · `menu` (DropdownMenuItems) · required `menuLabel` for the arrow |
| `AvatarGroup` | A set of people (members, assignees) with a "+N" counter | `Avatar` children · required `aria-label` ("12 members") · `layout` row·grid · `size` xsmall·small·medium·large · `max` `total` · `onMoreClick` `moreLabel` |
| `Chip` | Filter toggles and removable entered values (not read-only labels: Tag) | `pressed` + `onPressedChange` (toggle, aria-pressed) · `onRemove` `removeLabel` (removable) · `variant` secondary·primary · `appearance` filled·border · `size` small·medium·large · `prefix` |
| `LinkButton` | Text-only link or low-emphasis action ("View all", "Forgot your password?") | `variant` primary·secondary·danger·success·inverse · `size` small·large · `prefixIcon` `suffixIcon` · `asChild` around `next/link` / `<a>` for navigation · `iconMotion` press (default)·hover (one standalone link only) |
| `Thumbnail` | Small preview of a file or image (order lines, attachments) | `type` image·pdf·spreadsheet·document·video·picture·icon·logo·text · `size` xsmall 16…xlarge 40 · `src` `icon` `text` · `alt` (leave out next to a visible file name) |
| `ProgressBar` | How far a measurable task has got (upload, setup, quota) | `label` (required) `value` 0–100 `valueText` `description` · `status` success·danger · `type` line·circle · `hideLabel` |
| `Divider` | A line between groups when spacing isn't enough | `appearance` solid·dashed · `weight` thin·default·bold · `emphasis` base·strong·subtle · `label` `labelPosition` center·left · `semantic` (role=separator) |
| `Breadcrumbs` + `BreadcrumbItem` | Where a page sits in the site hierarchy (pages two or more levels deep), just above the page title | `separator` arrow·slash · `maxItems` (collapses the middle into …) · `BreadcrumbItem href icon currentPage asChild` (last item is the current page) |
| `Pagination` | Pages of a long list or table | `type` less-numbers·more-numbers·overflow · `page` `pageCount` `onPageChange` · `getPageHref` + `linkAs` (pages as real links, e.g. `next/link`) · `rowsPerPage` `rowsPerPageOptions` `onRowsPerPageChange` (shows the page-size Select) |
| `ProgressStepper` + `ProgressStep` | Steps of a multi-step flow (checkout, onboarding) and where people are | `position` horizontal·vertical · `ProgressStep type` completed·active·incomplete·danger · `label` `description` `disabled` · `onClick`/`href` to go back to a step |
| `Skeleton` + `SkeletonGroup` | Placeholder shapes while content loads | `Skeleton shape` text·circle·rect · `lines` (text; 20px each, last line shorter) · `size` xsmall…xlarge (circle, matches Avatar) · rect sized with `className` · wrap in `SkeletonGroup label="Loading orders"` (one announcement, aria-busy) · pulse stops with reduced motion |
| `Spinner` | Something loading in place when its shape isn't known (a panel, "Load more") | `label` (read once; default "Loading") · `decorative` (next to text that says it) · `size` xsmall 12·small 16·medium 20·large 32 · colour follows text (brand by default) |
| `StatCard` | A key number with its change on a dashboard | `label` `value` `change` (no arrow or sign) · `trend` up·down·flat (arrow) · `goodWhen` up·down (colour) · `sentiment` success·danger·warning·neutral (override) · `comparison` ("vs last month") · `loading` · `container` |
| `EmptyState` | An empty list, table, page or a search with no results | `icon` `title` `description` `action` (one Button: Primary for nothing yet, secondary + border for no results; or two in a fragment) · `size` small (in a Card or Table)·large (page) · `titleAs` h2·h3·h4·p |
| `Accordion` + `AccordionGroup` | Sections people expand when they need them (FAQs, settings groups, filters) | `AccordionGroup contained type` (multiple by default) · `Accordion title icon value disabled headingLevel` · standalone `contained defaultExpanded` |
| `AppShell` | The frame of an app screen: Sidebar on the left, the page on the right, skip link, header row, drawer on phones | `contentArea` inset·flat (ask the designer once per project) · `sidebar` (a `Sidebar`; AppShell sets its id, divider and expanded state) · `header` (search, bell, account; `ml-auto` for the right side) · `width` 3xl·4xl·5xl·full (default 4xl, 896px) · children = page header and sections, Gap/14 apart |
| `Sidebar` + `SidebarHeader/Switcher/Search/Content/Item/Group/Separator/Footer/Announcements/ProgressCard/Account` | The app's main side navigation (many sections), collapsible to an icon rail | `Sidebar expanded defaultExpanded onExpandedChange divider` · `SidebarHeader logo title description menu` (has the collapse button; `menu` makes the name a workspace switcher) · `SidebarSearch` in `CommandMenuTrigger asChild` (⌘K) · `SidebarSwitcher title description` in a `DropdownMenuTrigger asChild` · `SidebarItem label icon href active shortcut badge level asChild` (around `next/link`) · `SidebarGroup label collapsible action` · footer: `SidebarAnnouncements items onDismiss href` · `SidebarProgressCard title value description href` · `SidebarAccount name email avatarSrc showEmail` (menu items as children) · rail with tooltips below 768px |
| `CommandMenu` + `CommandMenuTrigger/Content/Group/Item/Empty` | Keyboard search that jumps to pages and runs actions (⌘K) | `CommandMenu open onOpenChange hotkey` (default "k" with ⌘/Ctrl) · `CommandMenuTrigger asChild` around `SidebarSearch` or a Button · `CommandMenuContent title label placeholder footer` · `CommandMenuGroup heading` · `CommandMenuItem icon description shortcut keywords onSelect keepOpen disabled` (filters itself; `description` sits inline after the label; `shortcut` takes keys: `["⌘", ","]`) · `CommandMenuEmpty` last · footer hints as `Shortcut`s; the result count is added for you |
| `Shortcut` | The keys of a keyboard shortcut (⌘ K) in menus, tooltips, search and key hints | `keys` (1–4, e.g. `["⌘", "K"]`; ⌘ ⇧ ↵ esc are read by name) · `emphasis` strong (key-cap outline, 24px)·weak (plain, 20px) · only show shortcuts that work; put `aria-keyshortcuts` on the control they trigger |
| `NavigationBar` + `NavigationBarStart/End/Links/Link` | The app's top bar: menu button, logo, top-level links or Breadcrumbs, then search and icon buttons | `NavigationBar skipToContentId` · `NavigationBarLink href icon active asChild` (5–7 links; hidden below 768px, so pair with a Sidebar or menu) · `Breadcrumbs` in `NavigationBarStart` for Type=Breadcrumbs |
| `ActionBar` | Floating actions for the selected rows, files or cards | `count` (hides at 0, announced) `countLabel` `onClear` · small Buttons as children · `moreActions` (DropdownMenuItems) · `floating` |
| `FilterButton` | Toolbar button that opens one filter and shows it's active | `label` `value` ("Status Open") or `count` ("Filters 2") `selected` `onClear` (× inside the border) · `size` small·medium·large · `prefix` · child of `PopupTrigger`/`DropdownMenuTrigger asChild` |
| `MediaCard` | A card led by an image or video (clips, templates, articles) | `ratio` 16:9·1:1·21:9 `src` `alt` `media` `overlay` · `title` `titleAs` `meta` `description` `tags` `action` `href` · `container` |
| `ChartCard` | One chart on a dashboard with its key number, legend and table view | `title` `description` `value` `change` `actions` · `legend` ({label, color, value}) · `table` (adds Chart / Table switch) · chart as children, coloured with `chartColorClass(color)` |
| `KanbanCard` + `KanbanCardGroup` | One item (task, deal, ticket) on a board column, or a group of them | `title` `owner` `date` `details` `description` `badges` `comments` `attachments` · `onOpen`/`href` (title covers the card) · `menu` (include "Move to…") · group `owner` `age` `moreCount` `onShowMore` |
| `ProgressTracker` | Progress through a fixed set of stages (a status pipeline) | `label` `stages` `current` (from 1) · `status` in-progress·danger·completed · `hideText` |
| `Spreadsheet` | Editing many values in place, like a spreadsheet (use Table for read-mostly data) | `aria-label` `columns` ({key, header, type, width, options, validate, readOnly, truncate end·middle, wrap}) `rows` `onCellChange` · `size` small·medium · types text·number·checkbox·switch·status·tags·progress·person·thumbnail·icon·payment-method |
| `SelectTileGroup` + `SelectTile` | Pick between a few options that need explaining (plans, templates) | group `label` `type` single·multiple `value`/`onValueChange` `columns` · tile `value` `title` `description` `entity` `suffix` `disabled` |
| `ActionTile` | A large tile that starts an action or opens a place ("Create project") | `title` `description` `entity` · `appearance` border·filled · `onClick` or `href` or `asChild` · `indicator` |

**Choosing** (nothing fits? see "When the answer doesn't exist" below):

- **Actions:** one action → Button; one main action plus related alternatives → SplitButton; three or more actions
  on one row or object → DropdownMenu behind a "More" IconButton; actions on selected items → ActionBar; a large
  starting point ("Create project") → ActionTile.
- **Navigation:** app shell → `AppShell` around a `Sidebar` for many sections, `NavigationBar` for a few (or both: bar on top, sidebar on the left); link → `LinkButton asChild` around `next/link`; a link that must look like a button →
  `Button asChild`; where a page sits → Breadcrumbs; pages of a list → Pagination; steps of a flow →
  ProgressStepper; stages of an item's status → ProgressTracker; collapsible sections → Accordion (Tabs when the sections are peers). Switchers: sections of a page →
  underline Tabs, content on the page; filter one list → chips (`Tabs variant="pill"`), content in a Card; inside a
  card or panel, or a view/mode → SegmentedControl. All `size="small"`, no line under them, search on the same row
  (`.agents/rules/screens.md`).
- **Numbers:** a key number and its change → StatCard (in a grid; the Dashboards recipe in screens.md); a chart → ChartCard.
- **Cards:** content and actions → Card; led by an image or video → MediaCard; an item on a board → KanbanCard.
- **Data:** read-mostly rows → Table (`freeze` for a sticky first column); editing in place → Spreadsheet; a table filter → FilterButton.
- **Labels:** status → Badge; category → Tag; filter toggle or removable value → Chip.
- **States:** loading → Skeleton in a SkeletonGroup when the shape is known, Spinner when it isn't, Button `loading` for a running action; nothing there yet or no results → EmptyState; failed → Alert.
- **Messages:** about nearby content → Alert; about the whole app or account → SystemAlert; after an action →
  Toast; activity feed behind a bell → Notifications.
- **Overlays:** jump to a page or run an action by typing → CommandMenu; blocking task → Modal; single result or confirmation → StatusModal; item details or side editing →
  SidePanel; quick form or details anchored to a button → Popup.
- **Form controls:** setting that applies at once → Switch; on/off or multi-select → Checkbox; pick one of a few
  visible options → RadioGroup (SelectTileGroup when each needs a description); pick one of many → Select; pick one of a long list by typing → ComboBox; several from a long list → MultiSelect; a date → DatePicker; a start and end date → DateRangePicker.

**List rows.** Every list panel (Select, ComboBox, MultiSelect, DropdownMenu, CommandMenu) follows one row rule, so one-line and
two-line lists look the same wherever they appear:

| | One line | Two lines (label + description) |
|---|---|---|
| Row height | at least 32px | 48px (6px padding above and below) |
| Text | label 13/20 | label 13/20, description 12/16 in `text-secondary` |
| Leading | 16px icon, or `Avatar size="xsmall"` (20px) | 16px icon, or `Avatar size="medium"` (32px) |
| Leading to text | 8px | 8px after an icon, 12px after a 32px avatar |

Rows have 8px corners and 10px side padding inside a panel with 12px corners and 4px padding. A check, shortcut or
chevron sits on the right edge, 16px from the text. The selected row shows the brand check only, never a fill: the grey
fill marks the row under the pointer or keyboard. A person gets a round avatar, a company or workspace `type="square"`.
The Command Menu is the one exception, as a full-screen launcher: 36px rows with the icon in a 24px tile, any extra
text inline after the label (never a second line), 10px uppercase group headings and `Shortcut` key caps on the right.
Don't restyle rows in a screen; a list that needs something else is a gap (see below).

**Intent words.** The team's canonical words are `danger` (failure, destructive) and `success`. Three components
still use older values until they are renamed in Figma: `Alert` `status="error"`, `Toast` `status="error"` /
`"positive"`, `Badge` `status="negative"` / `"positive"`. Use those values on those three components today; never
introduce `error`, `negative` or `positive` as a new prop value.

## When the answer doesn't exist

The kit doesn't cover everything. When you need a component, prop value or token it doesn't have, flag it:
never invent it, and never build a lookalike of a component that exists.

1. **Check it really is missing.** Search `docs/figma-descriptions/index.json` (a `planned` entry has no code) and
   `GAPS.md`, and the "Choosing" list above. If a `stable` or `beta` component does the job, use it.
2. **Log it.** Add one line to `GAPS.md`, under Components or Tokens:
   `- <Name>: <what it must do> — needed by <file>`. `<Name>` is the component's `name` in `index.json` when it is
   `planned` there (e.g. `Dropdown Menu`), otherwise a short noun. If the line exists, add your file to it.
3. **Then either leave it out, or build a minimal stand-in.** A stand-in is composed only of Canter
   components and token classes, and sits right under a `// stand-in: <Name>` comment (`{/* stand-in: <Name> */}`
   in JSX) that names its `GAPS.md` line. `npm run lint:tokens` fails on a stand-in without that line.
   - A missing **token** has no stand-in: keep the literal with `token-lint-ignore: <why no token fits>` on its
     line or the line above (never the nearest token's value), and log the token in `GAPS.md`.
4. **Report it.** Your final message lists every gap you logged and every stand-in you built.


`DESIGN.md` is the reference: every colour, spacing, size, radius, shadow and type token, its value in Light and
Dark, and its usage. Colour names follow StudioKIT v1: `<property>/<role>` in Figma, and the class is the same name
in kebab case (`bg/fill/brand` → `bg-fill-brand`, `text/secondary` → `text-secondary`, `border/default` →
`border-default`). Any other colour utility takes the full name (`outline-border-brand`, `fill-bg-surface`). Other
tokens take a class prefix (`p-gap-9`, `rounded-control-lg`, `h-forms-medium`, `shadow-focus-base`). Pick a token
by its usage, never by the nearest value. Interactive browser view: the `/tokens` page.

## What the public site shows

Canter is a library for data-heavy apps, built up in layers and by industry (sales CRM with AI first):

| Section | What belongs there | Public |
|---|---|---|
| Library | Single components | yes |
| Patterns (`/patterns`) | Small blocks of two or three components doing one job (`kind: "pattern"`) | once approved |
| Templates (`/templates`) | Complete screens from many components: sidebar, table, chart (`kind: "page"`) | once approved |
| Playground (`/playground`) | A "coming soon" page for now; no templates, labs or unfinished work | yes |
| Lab (`/lab`) | Everything unfinished, labs, component reviews and showcase scenes. Nothing links to it | never |

New work always starts in the lab, which exists only in local development and on pull request previews.
Changing an entry's `status` to `approved` in `src/app/prototypes/catalog.ts` publishes it, so only do that when the
user says so. On the public site `/lab` and every other `/prototypes`, `/showcase` and `/review` address is "not found"
(`next.config.ts`). `CANTER_LIVE=1 npm run build` builds the public version locally. Don't link to unpublished work from
public pages.

## Workflows

- **Prototype a screen:** `/prototype "<screen>"` → `src/app/prototypes/<slug>/page.tsx`, started from a template in
  `src/app/prototypes/templates/` and listed in `src/app/prototypes/catalog.ts` as a `draft`.
- **Show off a component:** `/showcase "<component> in <product moment>"` → `src/app/showcase/<slug>/page.tsx`, one
  component on an empty stage with theme and 375px controls and a clean recording mode, listed in
  `src/app/showcase/catalog.ts` (the index at `/showcase`).
- **New client / rebrand:** `/new-client <name>`.
- **Push workbench token edits to Figma:** `/figma-push`; `npm run tokens:unsynced` lists them.
- **Change a component:** `.agents/rules/components.md`.
- **Change token usage text:** edit `tokens/usage.json`, then `npm run design:build`.
- **Missing component or token:** a line in `GAPS.md` (see "When the answer doesn't exist").
- **Open a pull request:** `main` only takes pull requests with the `tokens` check green. Fill in the template's
  change type; component and token changes add a line to `CHANGELOG.md`.
- **The installable package:** `packages/ui` builds `@omostical/studio-kit` from `src/components`, `src/icons` and the
  generated tokens (`npm run package:build`). A change to what it ships also adds a change note (`npx changeset`,
  sizes in `.changeset/README.md`); the Release workflow turns the notes into a "Release" pull request.
  The site's pages use the package too: `next build` and `tsc` read the built package (`prebuild` and `postinstall`
  build it), `next dev` reads the source (`next.config.ts`). After changing a component's props, run
  `npm run package:build` before `tsc`, or it checks the pages against the old build.

## Agent files

One source for every tool. Real files live in `.agents/`; tool folders hold relative symlinks to them. Create new
rules and skills under `.agents/`, then link them.

| Tool | Reads | Checked |
|---|---|---|
| Claude Code | `CLAUDE.md` (imports this file), `.claude/rules/*.md` (`paths` frontmatter), `.claude/skills/*` | code.claude.com/docs, 2026-11-23 |
| Cursor | `AGENTS.md`, `.cursor/rules/*.mdc` (`globs` frontmatter) | cursor.com/docs/context/rules, 2026-11-23; symlinked rules not confirmed by the docs |
| Codex | `AGENTS.md`, skills in `.agents/skills/` | Codex AGENTS.md and skills docs, 2026-11-23; no path-scoped rules, so the table at the top of this file routes it |

Project context: `docs/PLAN.md` (roadmap) and `docs/HANDOFF.md` (current state).
