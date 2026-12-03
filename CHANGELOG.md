# Changelog

Changes to Studio Kit components and tokens, newest first. One line per change:

`- <type>(<Component or token>): <what changed> — <why> (#<PR>)`

`<type>` is the change type declared in the pull request: `create` (new component or token), `refine` (visual only,
no API change), `extend` (adds props or values, removes nothing), `refactor` (same rendered output, same API).
CI warns on a pull request that changes `src/components/` without a line here.

## Unreleased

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
