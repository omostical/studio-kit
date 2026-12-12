# Design system gaps

What Studio Kit doesn't have yet, written down when someone needed it. Agents add lines here; the team closes them
by building the component or token (in Figma first, then code).

One line per gap: `- <Name>: <what it must do> — needed by <file or screen>`. The name is what a stand-in in code
points at (`// stand-in: <Name>`), and `npm run lint:tokens` fails on a stand-in whose name has no line here.

To close a gap, delete its line in the pull request that ships the component or token, and add a `create` or `extend`
line to `CHANGELOG.md`.

## Components

- Text Area formatting bar: the Figma Formatting Bar slot of Text Area (bold, italic, lists, links, undo) — needed by `src/components/TextArea/TextArea.tsx`; rich text needs an editor, not a textarea
- Text Area character count: a live count against a limit, announced near the limit (catalog usage) — needed by `src/components/TextArea/TextArea.tsx`; not in the Figma component yet
- Select clear option: reset a filter Select back to "All" without picking a value — needed by the Phase 3 re-test filters
- Toast warning status: a warning-level confirmation (e.g. "Saved, but 2 rows were skipped") — needed by the Phase 3 re-test
- Media Card: a card led by a 16:9 video or image preview with title, metadata and tags, for grid views of media (catalog `planned`) — needed by `src/app/prototypes/project-overview/page.tsx` (Clips grid view), `src/app/prototypes/tidewater/clips/page.tsx` (grid view)
- Entity: a person or object with an avatar (or thumbnail), a title and a one-line secondary text, for table cells (Figma Table Cell Type=Person), lists and menus (catalog `planned`); `TableCell` has no leading-avatar slot — needed by `src/app/prototypes/team-members/page.tsx`, `src/app/prototypes/project-overview/page.tsx` (clip name cell), `src/app/prototypes/tidewater/page.tsx`, `src/app/prototypes/tidewater/clips/page.tsx` and `src/app/prototypes/tidewater/team/page.tsx` (name cells; a clickable name next to a thumbnail can't truncate with an ellipsis, because the ghost `Button` doesn't shrink its label)
- Multi Select free entry: type several email addresses that each become a removable chip and are validated one by one (Figma Multi Select, Filled=Yes (Tags), allowing free text) — needed by `src/app/prototypes/team-members/page.tsx`; a TextArea with comma-separated addresses is used until then
- Checkbox error: a single required checkbox (accept the terms) with its own error message, Danger styling and aria-invalid, like Input `error`; today only CheckboxGroup takes `error`, so the terms checkbox sits in an unlabelled CheckboxGroup — needed by `src/app/prototypes/checkout/page.tsx`
- Code Snippet: a command or a few lines of code in a mono box with a copy button, inline (one line, for a hero) or as a block whose long lines wrap (not in the catalog) — needed by `src/site/CodeSnippet.tsx` (used by `src/app/page.tsx`, the install guide)
- Command Menu extras: scope chips in the field, filter tabs and a hover preview beside the results (affectUI's command palette); `CommandMenu` has search, groups, keyboard and a key-hint footer only — needed by `src/app/showcase` (a scene for it)
- App Shell work panel: a resizable panel on the right of the app frame with its own tabs, a list of tools with shortcuts and a list of suggested sources, as in affectUI's App Shell Inset (not in the catalog) — needed by future AI-workspace prototypes; logged for later, not planned yet
- Stat Card sparkline: a small trend line beside or under the value, labelled for screen readers (a sentence or a data table), as in affectUI's stat cards; there is no chart component or chart colour tokens yet — needed by `src/components/StatCard/StatCard.tsx`, `src/app/prototypes/templates/dashboard/page.tsx`
- Tabs counts, overflow and vertical: a count next to a tab label (All 8), a tab row that scrolls with faded edges when it overflows, and a vertical orientation for in-page navigation — needed by `src/app/showcase/tabs/page.tsx`

### From the affectUI gap analysis (2026-12-10)

Pieces a full kit needs that Studio Kit doesn't have yet, found by comparing it with affectUI. Tier 1 (foundation)
comes first. Tiers 2–4 are listed under their own headings below. Already built from this list (beta, not in Figma
yet): the Sidebar header switcher, announcements, Getting started card and account row, CommandMenu, Skeleton,
EmptyState, Spinner and StatCard.

- App Shell: one component for the page frame that places Sidebar, Navigation Bar and the main content, with the "Skip to content" link and the mobile drawer; today it is a recipe (`.agents/rules/screens.md`, `contentArea()` in `src/app/prototypes/contentArea.ts`, `PanelFrame` in `src/app/prototypes/tidewater/shell.tsx`) copied into each screen (not in the catalog) — needed by every prototype screen
- Combo Box: a Select you can type in to filter a long list of options (catalog `planned`) — needed by forms with many options (country, timezone, assignee)
- Multi Select: pick several values from a list, shown as removable chips in the field (catalog `planned`; see also "Multi Select free entry" above) — needed by filters and assignee pickers
- Date picker (Single date): a date field with a Calendar popover, typed or picked (catalog `planned`, with Calendar) — needed by forms with dates (due date, billing date)
- Date picker (Date range): pick a start and end date, with presets (Last 7 days) (catalog `planned`) — needed by analytics and report filters
- File Upload: a Dropzone plus a list of File rows with progress, size and remove (catalog `planned`: File Upload, Dropzone, File) — needed by settings and form screens with attachments
- Context Menu: the DropdownMenu content opened by right-click or long-press on a row or card (not in the catalog) — needed by tables, file lists and boards
- Hover Card: a preview card shown on hover or focus of a person or link (not in the catalog) — needed by tables and comments that mention people
- Number Input: a numeric field with step buttons, min and max (not in the catalog) — needed by quantity and limit settings
- OTP Input: one box per digit for a verification code, with paste support (not in the catalog) — needed by sign-in and two-factor screens
- Shortcut: a keyboard key hint (⌘ K) used in menus, tooltips and Search (catalog `planned`) — needed by DropdownMenu items and Command Menu
- Code Block: monospace code with copy button and optional line numbers (not in the catalog) — needed by developer settings (API keys, install snippets) and AI answers
- Tree View: an expandable hierarchy (folders, org chart) with keyboard navigation (not in the catalog) — needed by file and folder screens
- Data Table: Table plus a toolbar (Search, Filter Button, column visibility), row selection with a bulk Action Bar, sorting and Pagination together (catalog `planned`: Filter Button, Action Bar) — needed by `src/app/prototypes/team-members/page.tsx` and list screens

### Tier 2: getting the kit into other projects (agentic distribution)

- Component registry: a shadcn-compatible registry (`public/r/<name>.json`) generated from `src/components`, with the tokens CSS as a dependency, so `npx shadcn add <url>/r/button.json` installs a component into a client repo (not a component) — needed by client projects outside this repo
- llms.txt: a generated `/llms.txt` and `/llms-full.txt` listing every component, its props and usage, for assistants that read the web (not a component) — needed by agents working outside this repo
- Hosted docs MCP: an MCP server that serves component docs, code and "add a component" / "build a screen" prompts without Storybook running (today only the local Storybook MCP exists) — needed by agents working outside this repo
- Copy prompt: a button on each `/components` page that copies a ready prompt to use the component in Claude, Cursor or v0 — needed by the docs site
- Portable agent skill: a Studio Kit skill that installs into another repo (which component fits where, tokens, review checklist) — the current skills only run inside this repo

### Tier 3: content between components and screens

- Chart: line, bar, area and donut charts drawn with tokens, with tooltips, a legend and a data-table fallback (catalog `planned`: Chart Card) — needed by analytics and dashboard screens
- Blocks: reusable page sections between a component and a screen (Pricing Plans, KPI Board, Settings section, Team list, Activity feed, Testimonial Wall, Logo Marquee, Task Board) in `src/blocks/` (not in the catalog) — needed by prototypes and marketing pages
- Loading and Empty screen states: every prototype screen shows Data, Loading and Empty; Skeleton and EmptyState exist now, but only the dashboard template uses them — needed by `src/app/prototypes/*` and `.agents/rules/screens.md`
- Kanban Card: a card for board columns with title, assignee, tags and status (catalog `planned`) — needed by task board screens
- Media Card: see the Media Card line above (catalog `planned`)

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

- Container widths: fixed widths for Modal (400, 600, 800), Toast (400, 460), Dropdown Menu (320), Side Panel (560, 704, 960), Pop-up (492), Notifications (420), Command Menu (600, like Modal Medium) and Sidebar (260, collapsed 52) — needed by `src/components/Modal/Modal.tsx`, `src/components/Toast/Toast.tsx`, `src/components/DropdownMenu/DropdownMenu.tsx`, `src/components/SidePanel/SidePanel.tsx`, `src/components/Popup/Popup.tsx`, `src/components/Notifications/Notifications.tsx`, `src/components/CommandMenu/CommandMenu.tsx`, `src/components/Sidebar/Sidebar.tsx` (recorded as `token-lint-ignore` exceptions)
- Inset shadow: the 1px inner shadow on the Segmented Control track (0 1px 1px, 2% black; no effect style) — needed by `src/components/SegmentedControl/SegmentedControl.tsx`; left out until it is a style
- Nesting indent: the 34px left padding of a nested Sidebar Item (Figma Nesting=Level 1), which lines its label up under the parent's label; no spacing token is 34 — needed by `src/components/Sidebar/Sidebar.tsx` (recorded as a `token-lint-ignore` exception)
- Layer order: a z-index scale so toasts sit above modals and the small-screen Sidebar panel sits above the page — needed by `src/components/Toast/Toast.tsx` (`z-[60]` exception), `src/components/Sidebar/Sidebar.tsx` (`z-40`)
- Motion: duration and easing tokens (fast, base, slow; standard, enter, exit) so transitions match across components (DESIGN.md has none) — needed by `src/components/Skeleton/Skeleton.tsx` and `src/components/Spinner/Spinner.tsx` (Tailwind's pulse and spin), Sidebar collapse, overlays
- Chart colours: a categorical palette (6–8 colours) and sequential ramps for data, checked for contrast in light and dark — needed by Chart and the Stat Card sparkline
- Notifications unread dot colour: Figma binds the 6px unread dot to the primitive `Colors/Light/Blue/600`, not a semantic variable — needed by `src/components/Notifications/Notifications.tsx`; code uses `bg/fill/brand` until Figma binds a semantic token
