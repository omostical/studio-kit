# Changelog

Changes to Studio Kit components and tokens, newest first. One line per change:

`- <type>(<Component or token>): <what changed> — <why> (#<PR>)`

`<type>` is the change type declared in the pull request: `create` (new component or token), `refine` (visual only,
no API change), `extend` (adds props or values, removes nothing), `refactor` (same rendered output, same API).
CI warns on a pull request that changes `src/components/` without a line here.

## Unreleased

- create(CommandMenu): a ⌘K search dialog with groups, keywords, ↑ ↓ / Enter keyboard and an empty state, plus `SidebarSearch`, a field-looking button in the Sidebar that opens it; enters as beta — the sidebar search picked from affectUI's App Shell needed it (GAPS.md Command Menu)
- extend(Sidebar): SidebarAccount, the account row (one line: avatar, name, arrow; `showEmail` for two) that opens the account menu with the name and email on top; collapsed, the avatar with a tooltip — every app rebuilt this row from SidebarItem and DropdownMenu
- extend(Sidebar): SidebarAnnouncements ("What's new" cards stacked like a deck; closing one shows the next) and SidebarProgressCard (a Getting started card with progress, one link), both hidden when collapsed — the footer's onboarding card was hand-built in each app, as in affectUI's App Shell
- extend(Sidebar): SidebarHeader `menu` turns the logo and name into a workspace switcher ("Acme ▾"); collapsed, the logo becomes the expand button on hover or focus — a lighter header with no separate switcher row, as in affectUI's App Shell
- extend(Sidebar): SidebarItem `description` and `suffix` for the account row (avatar, name, email, menu arrow); the switcher shows an up-and-down arrow — the footer had no way to show who is signed in

- refine(Tabs): Pill is a quiet chip — 28 / 32 tall, Control/md / lg corners, a border/default hairline, text/secondary; selected is a neutral bg/fill/ghost-pressed fill with text/primary (was full-round, border/control, brand-subtle fill and brand text) — pill tabs become the default for page sections, and tabs are navigation, not a brand action
- refine(Breadcrumbs): plain 13px text with no pill (links text/secondary, current page text/body), arrow or slash separator — it sits above the page title like affectUI and shadcn; the 32px pills read as buttons
- refine(Input, Search, Select, TextArea): quieter hover and focus — hover strengthens the ring (new Forms/Hover), focus is a neutral 1px ring (Forms/Active, was a brand border plus a blue glow), as in affectUI
- refine(Input, Search, Select, TextArea): the field box is a soft Shadow/default ring with no border line at rest (border/control on hover) — fields read quieter than the bordered secondary button beside them
- refine(Card): a boxed Card pads only its own header, content and footer, so a `container={false}` Card nested inside stays flush (its title sat 32px from the edge instead of 16)
- refine(Card): a `<form>` wrapping the card's parts is `display: contents`, so header, content and footer keep the 12px gap inside it (the description was touching the first label)
- refine(TextArea): Small and Medium padding 12×6, Large 16×10, the same as Input — the text no longer sits further in than the field next to it
- refine(Card): 16px padding on every side (was 24), 12px between header, content and footer, no header or footer dividers, title Label/Strong/Small 13px (was Subtitle/Small 20px), description 2px under the title — cards read as quiet containers, as in calmer product UIs
- refine(DropdownMenu): panel Container/lg 12 (was Container/sm 8) so 8px items nest inside the 4px padding, items Control/lg with 10px side padding, dividers inset 6px, shortcuts plain text (Shortcut Weak) instead of boxed keys, opens 6px from the trigger (was 4); secondary ghost and border triggers stay pressed while their menu is open
- refine(Tag): Medium text Caption/Strong/Medium 12px (was Label/Strong/Small 13px) — text at about half the tag's height
- refine(Avatar): initials at about 40% of the avatar (12px in 32, 10px in 24, one letter at 20), each person in their own category colour from their name, and a 1px border/default hairline on photos and initials — the initials crowded the circle and everyone looked the same
- refine(tokens): dark mode — the dark greys are neutral instead of blue-tinted, and depth comes from lightness: canvas #000 (was #090A0C), surfaces #0A0A0A · #111111 (were #131417 · #27292E), menus #1C1C1E (was #313338), body text #E0E0E0 and secondary #8E8E93 (were #C0C2C8 and #AAADB4), borders 6% and subtle 4% white (were 12% and 8%); cards keep the light mode's ring and soft shadow, no extra highlight — learned from Apple-style dark UIs: black base, neutral greys, text from one white, lines that nearly disappear
- refine(tokens): density pass — body text and secondary text are black at 88% and 61% (were tinted #2C2E32 and #5F6269), borders 6% and subtle 4% (were 12% and 8%), canvas #F8F8F8 (was #F4F5F8), Label/Small, Body/Medium and Number/Small 13px on desktop (new Font/Size/325), form controls small 28 · medium 32 · large 40 on desktop (were 32 · 40 · 48), Shadow/default a hairline ring plus two soft shadows; Mobile sizes and Dark colours unchanged — learned from calmer, denser product UIs; screens read about one size step too large and their lines too heavy
- create(text/tertiary): 45% black for icons and hints beside text that carries the meaning — the kit had no third grey, so icons took the text colour and competed with it
- refine(Card): no border; Shadow/default draws the edge — the border and shadow together read as a heavy outline
- refine(Table): header 36px in Caption/Strong/Medium text/secondary with a 1px divider (was 48px rows-height, Label/Strong/Small body, 2px); columns after the first in text/secondary — the header and detail columns competed with the row's name
- refine(Sidebar): items regular weight until active, 16px icons — every item in medium weight made none stand out
- refine(Button, IconButton, Input, Search, Select, TextArea): 16px icons at medium size (were 20px) — matches the 13px text and 32px controls
- refine(Switch): with `labelPosition="left"` the switch fills its row and sits at the right edge — it sat right after the label, so settings rows didn't line up
- create(Sidebar): the app's side navigation from Figma Sidebar and Sidebar Item — header with collapse button, workspace switcher, items with icon, shortcut, badge and nesting, groups and collapsible folders, footer; a 52px rail with tooltips when collapsed, and an overlay panel below 768px that closes when you pick a link (beta) — the kit had no app shell, so every prototype was a floating page
- create(NavigationBar): the app's top bar from Figma Navigation Bar — start and end groups, top-level links with an active state, Breadcrumbs type, a skip-to-content link (beta) — same reason; three icons added (LogOut, Menu, PanelLeft)
- refine(Font/Family): Body and Display are now Inter (Inter Variable 4, weight and optical-size axes, latin + latin-ext, in public/fonts) instead of Geist, in Figma and code; Monospace stays Geist Mono — Geist didn't give the look the team wanted; main's tokens already named Inter after the v1 colour export (#20) but loaded no Inter file, so text fell back to the system font
- refactor(tokens): colour tokens renamed to StudioKIT v1's `<property>/<role>` names in Figma and code (`Dynamic/Fill/Primary/Default` → `bg/fill/brand` → `bg-fill-brand`, `Static/Text/Strong` → `text/primary`, `Semantic/Fill/Negative` → `bg/status/danger-subtle`), with no double prefix (`bg-canvas`, not `bg-static-background-base`); same values, same rendered output — the Wideset Static/Dynamic/Semantic split was hard to read; `lint:tokens` flags the old names
- refine(tokens): Studio foundation — neutral greys tinted toward the brand blue (light and dark, same lightness), secondary text #6E6E6E → #5F6269 (passes 4.5:1 on hovered and selected rows), weights 400/500/600 (were 480/520/545), titles 56/40/32 semibold (were 72/56/48), container radius 8/10/12/16 (were 8/12/16/20), border-first depth with one soft shadow per elevation, a focus ring of page colour then brand (was black then brand), Forms/Danger bound to a token — the kit no longer reads as Wideset's defaults
- refactor(icons): every icon now comes from `@/icons`, the team's Nucleo UI outline 18px set (76 icons plus the Nucleo GitHub logo), instead of `lucide-react`, which is removed and blocked by lint; same component APIs, icons look slightly different — the team chose its own licensed icon library
- refine(RadioButton, RadioGroup, CheckboxGroup, Slider, Divider, Thumbnail, LinkButton, Chip, AvatarGroup, SplitButton, Breadcrumbs, ProgressStepper, Accordion, Popup, StatusModal, Notifications): promoted from beta to stable — they pass the stable checklist; props signed off by the team
- refine(SystemAlert): on a coloured high-emphasis banner the action label and close icon take the banner's OnInverse text colour; Figma rebound to match — in dark mode they were near-black on red, green and indigo
- refine(Avatar, DropdownMenu, Pagination, SidePanel): promoted from beta to stable — their Figma gaps are built (#15) and they pass the stable checklist; props signed off by the team
- extend(Avatar): `variant="orb"` for an AI assistant: brand blobs turning around a light glow (still under reduced motion), as Figma Variant=Orb — closes the GAPS.md "Avatar Orb" line
- extend(DropdownMenu): `DropdownMenuSearch` (filter field; typing stays in the field, ↓ moves to the items, Escape clears then closes), `DropdownMenuProgress` (read-only usage line) and an indeterminate Select all on `DropdownMenuCheckboxItem` — Figma Dropdown Menu Type=Selection and Menu Item Type=Progress
- extend(Pagination): `getPageHref` and `linkAs` render page numbers, Previous and Next as real links; `onPageChange` is now optional — server-rendered lists need addresses per page
- extend(SidePanel): `SidePanelActionBar` (the Task type's 64px bar) and `SidePanelKeyboardFooter` (↑ ↓ Navigate, ← Return to parent, esc Close — each hint is a button and its key works in the panel) — Figma Side Panel Header Type=Task and the Details/Task footer
- refine(Modal, Tabs, Tooltip, ProgressBar, Search, Table): promoted from beta to stable — they pass the five-point stable checklist (Figma match, light/dark/375px, accessibility, real use, props signed off by the team)
- refine(Toast): on a coloured high-emphasis toast the action button label takes the toast's OnInverse text colour, as in Figma — in dark mode it was near-black on indigo, green and red (3.2:1)
- refine(Font/Family): the "Geist" and "Geist Mono" token families now load the variable Geist files (public/fonts) under those exact names, in the app, workbench and Storybook — before, nothing was registered as "Geist", so every component fell back to the system font and the 480/520/545 weights never rendered as designed
- refine(DropdownMenu, Modal, StatusModal, SidePanel, Popup, Select, Tooltip): one shared Radix dismissable layer (Dialog, Select and Tooltip upgraded) — a dialog opened from a menu item left the page unclickable after it closed (#10)
- refine(all components): `cn()` also knows the font-size, line-height, tracking and font-family scales, and a `type-*` style replaces them — completes the token-aware merge from #8 (#10)
- refine(SidePanel): body children keep their height — Cards in the details body were squashed (#10)
- refine(Toast): the toast region is named "Messages" by default — "Notifications" clashed with the Notifications panel (#10)
- refine(Tabs): the selected underline (Regular) or fill (Pill) slides to the new tab in 200 ms, without animating under reduced motion; trigger sizes move into a cva size map — so the workbench can edit Tabs; same props and ARIA (#8)
- refine(Pagination): fits a 375px screen — More numbers shows 5 slots below `sm`, Overflow shows only the Prev/Next arrows below `sm`, and the control no longer widens its container — 9 slots and the Overflow labels were cut off on phones (#7)
- create(Search): Input with the search icon, clear button, Escape to clear and a shortcut hint, in a search landmark — batch 1 of the StudioKIT 2.0 form components
- create(Slider): single and range slider on Radix Slider — side, bottom or input labels, min/max labels, disabled, 48px touch area — batch 1 of the StudioKIT 2.0 form components
- create(SegmentedControl): 2–5 options that switch a view, on Radix Radio Group — regular and full-width, three sizes, label and icon items with tooltips, disabled items — batch 1 of the StudioKIT 2.0 form components
- create(CheckboxGroup): fieldset + legend around Checkboxes — vertical/horizontal, label, optional, helper text, error, disabled — batch 1 of the StudioKIT 2.0 form components
- create(TextArea): multi-line field on the Input field shell — label, optional, helper text, error, three sizes, resizable — closes the Textarea gap; batch 1 of the StudioKIT 2.0 form components
- create(RadioGroup): labelled set of RadioButtons on Radix Radio Group — vertical/horizontal, label, optional, helper text, error that turns options Danger; adds the shared FieldGroupShell — batch 1 of the StudioKIT 2.0 form components
- create(RadioButton): one pick-one option on Radix Radio Group — label, description, large and small, danger, disabled — batch 1 of the StudioKIT 2.0 form components
- create(SplitButton): main Button joined to an arrow IconButton that opens a DropdownMenu, in all Button variants and sizes, filled or border — batch 2 of the StudioKIT 2.0 catalog
- create(AvatarGroup): overlapping row or 2 × 2 grid of Avatars in four sizes with a "+N" counter that can open the full list — batch 2 of the StudioKIT 2.0 catalog
- create(Chip): toggle (aria-pressed, check when pressed) and removable ("Remove <value>" button) chips in Primary/Secondary, filled/border, three sizes, with icon/logo/avatar prefix — batch 2 of the StudioKIT 2.0 catalog
- create(LinkButton): text-only link-style action in five variants and two sizes with prefix/suffix icons; `asChild` renders a real link — its own component because Figma gives it no fill, height or Style; batch 2 of the StudioKIT 2.0 catalog
- create(Thumbnail): file-type, image, logo, icon and text previews in five sizes with the Figma radius steps (Control/sm, md, lg) — answers the thumbnail-radius question (audit question 14); batch 2 of the StudioKIT 2.0 catalog
- create(ProgressBar): line and circle progress with label, value text, helper text and success/danger end states, as role=progressbar — batch 2 of the StudioKIT 2.0 catalog
- create(Divider): solid or dashed line in three weights and emphases, with an optional centred or left label — batch 2 of the StudioKIT 2.0 catalog
- create(Accordion): expandable sections on Radix Accordion, alone or stacked in `AccordionGroup` — contained boxes or dividers, optional icon, disabled items, several open at once by default — batch 3 (navigation) of the Figma components
- create(ProgressStepper): steps of a multi-step flow as an ordered list — horizontal or vertical, completed / active / incomplete / danger steps with optional description, `aria-current="step"` and the state in text, steps can link back — batch 3 (navigation) of the Figma components
- create(Pagination): page controls for long lists and tables, in `<nav aria-label="Pagination">` — less-numbers (5 slots), more-numbers (9 slots, "…" for gaps) and overflow (Prev / page Select / Next) types, optional Rows per page Select — batch 3 (navigation) of the Figma components
- create(Breadcrumbs): trail from the top level to the current page, on `<nav aria-label="Breadcrumb">` and an ordered list — arrow or slash separators, icon root item, current page with `aria-current`, middle levels collapse into a "…" button — batch 3 (navigation) of the Figma components
- create(Notifications): activity panel on Radix Popover composed from Avatar, Tabs and Button, with unread rows, group labels, quoted content and row actions — Notifications was planned in the catalog (batch 4 overlays)
- create(SystemAlert): full-width app banner, 5 statuses in high and low emphasis, with one action and dismiss — System Alert was planned in the catalog (batch 4 overlays)
- create(StatusModal): result or confirmation dialog on Modal with a status icon and tinted wash, 5 types, vertical and horizontal — Status Modal was planned in the catalog (batch 4 overlays)
- create(Popup): non-modal panel anchored to a trigger, on Radix Popover, Action and Information types with header, body and footer — Pop-up was planned in the catalog (batch 4 overlays)
- create(SidePanel): drawer on Radix Dialog in 3 widths, with header (avatar, actions, tabs), Details/Form/Task body and footer — Side Panel was planned in the catalog (batch 4 overlays)
- create(DropdownMenu): actions and options behind a button, on Radix Dropdown Menu — items with icon, description and shortcut, danger items, radio and checkbox options, group labels, dividers, one-level submenus — the team-members prototype needed it for row actions
- create(Avatar): photo, initials or icon in 6 sizes, rounded or square, with selected ring and presence dot; falls back from photo to initials to icon — first component built from GAPS.md (team-members prototype needed it)

## 2026-11-26

- refactor(Switch): track inset uses `p-gap-2` instead of `p-[2px]` (same 2px) — components have no unrecorded arbitrary values (#1)
- refactor(Modal, Select, Toast): their remaining arbitrary values carry `token-lint-ignore` reasons; no visual change (#1)
