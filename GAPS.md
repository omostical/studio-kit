# Design system gaps

What Studio Kit doesn't have yet, written down when someone needed it. Agents add lines here; the team closes them
by building the component or token (in Figma first, then code).

One line per gap: `- <Name>: <what it must do> — needed by <file or screen>`. The name is what a stand-in in code
points at (`// stand-in: <Name>`), and `npm run lint:tokens` fails on a stand-in whose name has no line here.

To close a gap, delete its line in the pull request that ships the component or token, and add a `create` or `extend`
line to `CHANGELOG.md`.

## Components

- Sidebar expandable item: a top-level Sidebar Item that opens its own page and has a chevron that shows its sub-pages (and sub-groups) underneath, with a count beside the label, like the affectUI docs sidebar — needed by `src/site/SiteShell.tsx`
- Text Area formatting bar: the Figma Formatting Bar slot of Text Area (bold, italic, lists, links, undo) — needed by `src/components/TextArea/TextArea.tsx`; rich text needs an editor, not a textarea
- Text Area character count: a live count against a limit, announced near the limit (catalog usage) — needed by `src/components/TextArea/TextArea.tsx`; not in the Figma component yet
- Select clear option: reset a filter Select back to "All" without picking a value — needed by the Phase 3 re-test filters
- System Alert filled icons: Figma draws the status icons as filled circle glyphs; code uses the outline icons Alert uses, because the 100-icon Nucleo budget is full — needed by `src/components/SystemAlert/SystemAlert.tsx`
- Toast warning status: a warning-level confirmation (e.g. "Saved, but 2 rows were skipped") — needed by the Phase 3 re-test
- Checkbox error: a single required checkbox (accept the terms) with its own error message, Danger styling and aria-invalid, like Input `error`; today only CheckboxGroup takes `error`, so the terms checkbox sits in an unlabelled CheckboxGroup — needed by `src/app/prototypes/checkout/page.tsx`
- Code Snippet: a command or a few lines of code in a mono box with a copy button, inline (one line, for a hero) or as a block whose long lines wrap (not in the catalog) — needed by `src/site/CodeSnippet.tsx` (used by `src/app/page.tsx`, the install guide)
- Command Menu extras: scope chips in the field, filter tabs and a hover preview beside the results (affectUI's command palette); `CommandMenu` has search, groups, keyboard and a key-hint footer only — needed by `src/app/showcase` (a scene for it)
- App Shell work panel: a resizable panel on the right of the app frame with its own tabs, a list of tools with shortcuts and a list of suggested sources, as in affectUI's App Shell Inset (not in the catalog) — needed by future AI-workspace prototypes; logged for later, not planned yet
- Stat Card sparkline: a small trend line beside or under the value, labelled for screen readers (a sentence or a data table), as in affectUI's stat cards; there is no chart component or chart colour tokens yet — needed by `src/components/StatCard/StatCard.tsx`, `src/app/prototypes/templates/dashboard/page.tsx`
- Tabs counts, overflow and vertical: a count next to a tab label (All 8), a tab row that scrolls with faded edges when it overflows, and a vertical orientation for in-page navigation — needed by `src/app/showcase/tabs/page.tsx`
- Neutral Tag: a grey (neutral) Tag colour with an icon, for metadata like "131 active users" or "175 seats" that is neither a status nor a colour-coded category — needed by `src/app/prototypes/weekly-usage-report/page.tsx`
- Dropdown Menu account header: the signed-in person at the top of a user menu, with an avatar, their name and their plan, not an action (the Menu Item has no Type for it; DropdownMenuLabel is a small group heading) — needed by `src/app/showcase/dropdown-menu-account/page.tsx`
- Run Timeline: a step timeline (Gantt) for an agent or workflow run: one row per step with an icon, name and status, a bar on a shared time axis, a playhead at the current time, a link from a retry to the step that failed, and legend colours per step type (not in the catalog) — needed by `src/app/prototypes/agent-run-timeline/page.tsx`
- Sparkline: a tiny inline trend line for a table cell (48×14, coloured by direction next to the signed figure); related to the Stat Card sparkline above — needed by `src/app/prototypes/account-monitoring/page.tsx` (Headcount, 12 mo column)
- Table pinned and AI columns: a read-mostly Table whose first columns stay pinned (with a 2px edge) while the rest scroll, header icons, and a violet tint on AI-filled columns; Spreadsheet has grid lines but is for editing — needed by `src/app/prototypes/account-monitoring/page.tsx`
- Calendar Month and Year types: Figma Calendar Type Month (pick a month) and Type Year (pick a year) grids; Calendar is stable with Single Date and the range types only — needed by `src/components/Calendar/Calendar.tsx` (month and year pickers for reports)

### From the affectUI gap analysis (2026-12-10)

Pieces a full kit needs that Studio Kit doesn't have yet, found by comparing it with affectUI. Tier 1 (foundation)
comes first. Tiers 2–4 are listed under their own headings below. Already built from this list (`index.json` has
each status): the Sidebar header switcher, announcements, Getting started card and account row, CommandMenu, Skeleton,
AppShell, EmptyState, Spinner, StatCard, ComboBox, Calendar, DatePicker, DateRangePicker, Entity, FileUpload and MultiSelect.

- Context Menu: the DropdownMenu content opened by right-click or long-press on a row or card (not in the catalog) — needed by tables, file lists and boards
- Hover Card: a preview card shown on hover or focus of a person or link (not in the catalog) — needed by tables and comments that mention people
- Number Input: a numeric field with step buttons, min and max (not in the catalog) — needed by quantity and limit settings
- OTP Input: one box per digit for a verification code, with paste support (not in the catalog) — needed by sign-in and two-factor screens
- Code Block: monospace code with copy button and optional line numbers (not in the catalog) — needed by developer settings (API keys, install snippets) and AI answers
- Tree View: an expandable hierarchy (folders, org chart) with keyboard navigation (not in the catalog) — needed by file and folder screens
- Data Table: Table plus a toolbar (Search, Filter Button, column visibility), row selection with a bulk Action Bar, sorting and Pagination together, as one component (Filter Button and Action Bar exist now) — needed by `src/app/prototypes/team-members/page.tsx` and list screens

### Tier 2: getting the kit into other projects (agentic distribution)

- Component registry: a shadcn-compatible registry (`public/r/<name>.json`) generated from `src/components`, with the tokens CSS as a dependency, so `npx shadcn add <url>/r/button.json` installs a component into a client repo (not a component) — needed by client projects outside this repo
- Hosted docs MCP: an MCP server that serves component docs, code and "add a component" / "build a screen" prompts without Storybook running (today only the local Storybook MCP exists) — needed by agents working outside this repo
- Portable agent skill: a Studio Kit skill that installs into another repo (which component fits where, tokens, review checklist) — the current skills only run inside this repo

### Tier 3: content between components and screens

- Chart: line, bar, area and donut charts drawn with tokens, with tooltips (Chart Card holds a chart with its legend and table view, but draws none itself) — needed by analytics and dashboard screens
- Blocks: reusable page sections between a component and a screen (Pricing Plans, KPI Board, Settings section, Team list, Activity feed, Testimonial Wall, Logo Marquee, Task Board) in `src/blocks/` (not in the catalog) — needed by prototypes and marketing pages
- Loading and Empty screen states: every prototype screen shows Data, Loading and Empty; the dashboard template, Team members and Billing settings do, the other screens don't yet — needed by `src/app/prototypes/*` and `.agents/rules/screens.md`

### Tier 4: AI product components and assets

- Chat Composer: a multi-line prompt field with attach, model picker and send/stop, Enter to send (not in the catalog) — needed by AI chat screens
- Chat Message: a user or assistant message with avatar, streamed text, Message Actions (copy, retry, rate) and citations (not in the catalog) — needed by AI chat screens
- Thinking State: an animated "thinking" indicator and a collapsible reasoning summary (not in the catalog) — needed by AI chat screens
- Tool Call Card: one tool call by an agent with its name, input, output, status and duration, collapsible (not in the catalog) — needed by agent run and chat screens
- Approval Card: an agent asks to take an action; shows what it will do with Approve / Deny (not in the catalog) — needed by human-in-the-loop screens
- Model Picker: choose an AI model with its name, provider, speed and cost (not in the catalog) — needed by chat and settings screens
- Usage Meter: tokens or credits used against a budget or context window (not in the catalog; ProgressBar is close) — needed by AI usage and billing screens
- Illustrations: a small set of empty-state and onboarding illustrations drawn with tokens, light and dark (not in the catalog) — needed by `src/components/EmptyState/EmptyState.tsx` (an icon tile today)

## Tokens

- Container widths: fixed widths for Modal (400, 600, 800), Toast (400), Dropdown Menu (320), Side Panel (560, 704, 960), Pop-up (492), Notifications (420), Command Menu (600, like Modal Medium) and Sidebar (260, collapsed 52) — needed by `src/components/Modal/Modal.tsx`, `src/components/Toast/Toast.tsx`, `src/components/DropdownMenu/DropdownMenu.tsx`, `src/components/SidePanel/SidePanel.tsx`, `src/components/Popup/Popup.tsx`, `src/components/Notifications/Notifications.tsx`, `src/components/CommandMenu/CommandMenu.tsx`, `src/components/Sidebar/Sidebar.tsx` (recorded as `token-lint-ignore` exceptions)
- Success fill contrast in dark mode: white `text-on-status-success` on dark `bg-status-success` (#299138) is 4.0:1, under the 4.5:1 AA needs for 14px text; it hits high-emphasis System Alert, Toast and Badge — needed by `src/components/SystemAlert/SystemAlert.tsx`, `src/components/Toast/Toast.tsx`; fix the dark value in Figma
- Inset shadow: the 1px inner shadow on the Segmented Control track (0 1px 1px, 2% black; no effect style) — needed by `src/components/SegmentedControl/SegmentedControl.tsx`; left out until it is a style
- Nesting indent: the 34px left padding of a nested Sidebar Item (Figma Nesting=Level 1), which lines its label up under the parent's label; no spacing token is 34 — needed by `src/components/Sidebar/Sidebar.tsx` (recorded as a `token-lint-ignore` exception)
- Layer order: a z-index scale so toasts sit above modals and the small-screen Sidebar panel sits above the page — needed by `src/components/Toast/Toast.tsx` (`z-[60]` exception), `src/components/Sidebar/Sidebar.tsx` (`z-40`), `src/app/prototypes/account-monitoring/page.tsx` (pinned columns `z-[1]`)
- Motion: duration and easing tokens (fast, base, slow; standard, enter, exit) so transitions match across components (DESIGN.md has none) — needed by `src/components/Skeleton/Skeleton.tsx` and `src/components/Spinner/Spinner.tsx` (Tailwind's pulse and spin), Sidebar collapse, overlays, and `.agents/rules/motion.md` (which allows only `duration-150`–`duration-300` and Tailwind's easing until then; 41 components use `duration-150`)
- Chart colours: a categorical palette (6–8 colours) and sequential ramps for data, checked for contrast in light and dark — needed by Chart and the Stat Card sparkline
- Notifications unread dot colour: Figma binds the 6px unread dot to the primitive `Colors/Light/Blue/600`, not a semantic variable — needed by `src/components/Notifications/Notifications.tsx`; code uses `bg/fill/brand` until Figma binds a semantic token
