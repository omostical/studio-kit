# Workbench: visual editor for Studio Kit components

> Part of the roadmap in [PLAN.md](./PLAN.md) (the Workbench track). "Phase" there means a roadmap phase; here the
> steps are numbered and the Figma step is called "Figma push".

A local `/workbench` route where you open a coded component, tune it with visual controls, see it update live,
and save the change back into the code. Reference: CJ's (@CJfromJBW) breakdown prototype, Nov 2026. We copy the
idea and layout, not her code. Sits alongside `/playground` (which stays). Storybook stays for tests and the agent MCP.

Status: **steps 1–7, Figma push and Foundations built** (shell, panel kit, live controls, component vs token edits, save to code, breakdown view, versions; Button, IconButton, Input, Tabs, Badge, Tag, Checkbox, RadioButton, SegmentedControl and Avatar editable; Colour, Radius and Spacing editable as foundations). Next: motion tokens for the Tabs indicator (below). Figma push was tested live on StudioKIT 2.0: Corner Radius/Control/lg pushed Radius/200 → 400 and back, marked synced each way. Source brief: `design-system-playground-brief` (Downloads), reviewed against
CJ's screenshot and this repo.

## Decisions

| Question | Decision |
|---|---|
| Theme | White (light) by default, like CJ's. A theme switch changes the whole workbench to dark; the canvas has its own light/dark switch for previewing components. |
| Panel look | CJ's: compact white card (20rem), the part picker as the only header ("Button ⌄", with an info tooltip and a Versions toggle), quiet grey section labels with no dividers, rows of icon + label + control, reset + **Save (n)** at the bottom. From DialKit: thick pill sliders (primary fill with the handle inside it) and the value in a chip you click to type into (a number or a step name; it snaps to the nearest token step, Esc cancels, an invalid value is explained under the row). Styled with Studio Kit tokens. Restyled after step 7, when a side-by-side check showed the first build had drifted from CJ's look. |
| Canvas | Two views: **Preview** (variant × appearance × size × state matrix) and **Breakdown** (part tree, CJ's signature). |
| Component edits | Snap to the token scale. Saving swaps a token class in the component's `cva` strings (e.g. `rounded-control-lg` → `rounded-control-xl`). No raw px, so `lint:tokens` keeps passing. |
| Token edits | **Write to `tokens/figma/*.tokens.json`, run `tokens:build`, and flag the change as not yet in Figma.** |
| Figma | Figma push sends flagged token changes to Figma Variables via the Figma Console MCP. |
| Source badges | **Radix** / **Custom** (the system uses Radix + cva, not shadcn or Base UI). |
| Scope | Local development only. No hosting, multi-user, drag-and-drop layout, or "Articles". |

## How it works in this repo

- **Live preview is nearly free.** `src/styles/generated/theme.css` maps every Tailwind token class to a CSS
  variable (`rounded-control-lg` → `var(--corner-radius-control-lg)`). The canvas sets variables on its own
  wrapper, so the component updates instantly and the rest of the app (including the panel) does not.
- **Parts are addressable.** Each component gets `data-part="…"` on its parts (Button: `container`, `label`,
  `prefix-icon`, `suffix-icon`, `spinner`). That is the only change to the components themselves.
- **One metadata file per component**, `src/components/<Name>/<Name>.meta.ts`: parts (name, file path, built on
  Radix/Custom, children), controls per part (which property, which token scale, which `cva` key it maps to).
  Sidebar, panel and breakdown all read it, so adding a component means adding one file.
- **Token edits respect aliases.** Most semantic tokens point at primitives (`Corner Radius/Control/lg` →
  `{wds-primitives.Radius.300}`). Editing a semantic token re-points it to another step on its scale; editing a
  primitive changes its raw value. The panel edits the mode the canvas shows (Light/Dark, Desktop/Mobile).
- **"Not in Figma" flag comes from the export itself.** Every token carries
  `$extensions.figma-console-mcp.lastSyncedValue` and its `variableId`. A token whose value differs from
  `lastSyncedValue` is unsynced. The workbench shows a "N changes not in Figma" badge from that, and Figma push
  uses `variableId` to push them. No separate pending file.
- **Guard against losing edits.** `tokens/README.md` gains a step: push or discard unsynced changes before a
  Figma export (the export uses `strategy replace` and would overwrite them). A `tokens:unsynced` script lists them.
- **"Used by N components"** is counted from the token's classes across `src/components`.
- **Save** goes through a development-only API route. Component edits use the TypeScript syntax tree to change the
  exact `cva` key. A diff of every file is shown before writing. Nothing is committed automatically.

## Build order

1. **Shell.** Sidebar (search with `/`, Foundations + Components with counts), canvas (grey rounded area,
   bottom zoom bar −/100%/+/fit/view switch, top-right light/dark, desktop/mobile, background), panel card.
   Button only.
2. **Panel kit** in `src/workbench/ui`: `PanelCard`, `PartPicker`, `SliderRow` (snaps to scale, arrow keys,
   Enter to type), `TokenSelectRow`, `ColorRow` (swatch, token name, contrast badge), `SegmentedRow`,
   `ToggleRow`, `Folder`, `SaveBar`.
3. **Button live.** `Button.meta.ts`, `data-part` attributes, controls: height, padding-x, gap, radius,
   fill/text/border per state, shadow, text style, icon size. Preview matrix with all states.
4. **Component vs token edits.** One switch at the top of the panel (`Button only` / `Tokens`) rather than one per
   row. In Tokens mode each row edits the token the current size uses, re-pointing it along its primitive family
   (Radius, Space), with "token path · N components" under it. Colours are always token edits: pick a variant,
   style and state (or click a cell in the grid), then re-point Fill / Border / Text to a palette colour, with a
   WCAG contrast badge on Text. Colours edit the canvas theme's mode; sizes edit Desktop. Text styles aren't
   variables, so they stay component-only. Token data and usage come from `GET /workbench/api/tokens`.
5. **Save with diff.** Save opens a review dialog with a diff of every file (dry run first, nothing written).
   Writing goes through `POST /workbench/api/save`, which only runs under `npm run dev` and picks file paths
   itself. Component edits rewrite the exact string in the component's `cva` size map (found with the TypeScript
   syntax tree, `src/workbench/server/components.ts`); the workbench reads its defaults back from that source, so
   there is no second copy to keep in sync. Token edits set `$value` in `tokens/figma/*.tokens.json`, then run
   `tokens:build`. "Not in Figma" = `$value` ≠ `lastSyncedValue`; the panel shows a count and
   `npm run tokens:unsynced` lists them (exit 1 if any). `tokens.css` is imported from `layout.tsx` (not
   `@import`ed in globals.css) so the dev server picks up rebuilt token values without a restart.
6. **Breakdown view.** A Preview / Breakdown switch at the top left of the canvas. Breakdown draws the component
   as a top-down tree from its metadata (`parts[].parent`): each node has a live, non-interactive preview of the
   part (`parts[].preview`, so it follows your edits and the canvas theme), its file, and a Radix / Custom tag.
   Clicking a node selects that part in the panel; parts with no controls (Slot, Spinner) say where their look
   comes from. Button's tree: Button → Slot (Radix, for `asChild`) and Container → Label, Icon, Spinner.
7. **Versions and more components.** A Version picker under the panel header: save the current settings under a
   name (`.workbench/<component>.json`, size values plus token edits), switch between versions to compare them
   on the canvas, delete. Loading a version never writes code; Save does. IconButton and Input are editable too
   (`IconButton.meta.tsx`, `Input.meta.tsx` plus a line in `server/components.ts`). Input's size map is the shared
   field box in `_shared/field.tsx`, so its size edits also change Select; the panel says so.
   **Tabs** is editable too (`Tabs.meta.tsx`). Its size map is `tabsTriggerVariants` in `Tabs.tsx`. Regular and
   Pill tabs have different heights at the same size, so the size map scopes each height to its variant
   (`data-[variant=regular]:h-size-18 data-[variant=pill]:h-size-15`), with a scale for each
   (`regularTabHeight`, `pillTabHeight`); the save route allows `=` for those classes. Controls: tab height, pill
   height, icon gap, text style. Parts: List (Radix), Trigger (Radix), Indicator (the selected underline or fill,
   which slides between tabs in 200 ms and doesn't animate with reduced motion).
   **Not editable yet: the indicator's motion** (CJ's "Thumb" stretch and motion controls). The kit has no motion
   tokens (duration, easing; the "Motion" foundation in the sidebar is still "Soon"), and every control here snaps
   to a token scale, so a motion control would mean hard-coded `duration-*` / `ease-*` values. It needs Motion
   tokens in Figma first (e.g. `Motion/Duration/fast|base|slow`, `Motion/Easing/standard`), then a `motionDuration`
   scale, and a second place the workbench can save to, since the indicator's classes aren't in the size map.
   Also not here yet: gap between tabs, pill padding and the divider, which TabsList sets per variant, not per size.
8. **Figma push.** The panel's "N token changes not in Figma" button opens a dialog listing each
   change (token, mode, Figma's value → the value here, with px or a swatch). The browser can't reach the Figma
   Console MCP (and the Variables REST API needs an Enterprise plan), so the push runs from Claude Code:
   **`/figma-push`** (`.claude/skills/figma-push`), which the dialog copies. Under it, `scripts/tokens-figma.mjs`:
   - `npm run -s tokens:push` prints plugin code for `figma_execute`. It finds each variable by the exported
     `variableId`, the mode by name, and sets the value (an alias to the primitive's `variableId`, or the literal).
     It only writes when Figma still has the last-exported value; otherwise the row comes back `conflict`, so a
     designer's change in Figma is never overwritten.
   - `npm run -s tokens:mark-synced -- <result.json>` records what Figma accepted (`lastSyncedValue` in every mode
     file of the collection), so the count goes to zero without a re-export.
   - `npm run tokens:discard` (also the dialog's **Discard changes**, via `POST /workbench/api/unsynced`) puts the
     tokens back to Figma's values and rebuilds.

## Adding a component

A component is editable when its `cva` call has a `variants.size` map of string literals. Then it takes:

1. `src/components/<Name>/<Name>.meta.tsx`: parts (for Breakdown), controls (each on a scale in `scales.ts`),
   sizes, a variant × appearance matrix, `render`, and optionally `colorClasses` for colour editing.
2. One line in `src/workbench/registry.ts` and one in `src/workbench/server/components.ts` (file + cva variable).

A size map written in two token families reads through `aliases` on a scale step (Badge large is `h-size-13`,
read as Control XLarge, 28px). An unedited size keeps its class as written, so saving never rewrites it.

Not editable yet, because the values aren't in the one size map the workbench reads:
- **RadioButton** dot (`dotVariants`), **SegmentedControl** items' padding and text style (`itemVariants` and
  compound variants), **Avatar** square radius (`radius()` in code).
- Components without a size map (Switch, Slider, Select, Card …) need it added first, as Tabs did.

## Foundations

The sidebar's Foundations open a page instead of a component (`src/workbench/foundations.ts` defines them,
`Foundation.tsx` draws them; the canvas chrome is the shared `CanvasFrame`).

| Foundation | What you can do |
|---|---|
| **Radius** | Re-point each Corner Radius step (Control none…full, Container none…xl) along the Radius scale. Specimen boxes and an "In use" strip of every editable component show the result live. |
| **Spacing** | Pick a group (Gap, Size, Form heights, Control sizes) and re-point its steps along the Space scale. Edits apply to Desktop. |
| **Colour** | Pick a group (Static/Text, Dynamic/Fill/Primary …) and point each colour at a palette colour, in the canvas theme's mode. Text colours show their WCAG contrast against the fill they sit on (`backgroundFor`); disabled text gets a neutral badge, since WCAG exempts it. |
| **Type**, **Elevation** | Read-only specimens of every Figma text and effect style (`tokens/figma/styles.json`). Styles aren't variables, so they're changed in Figma and re-exported. |
| **Motion** | An empty state: StudioKIT 2.0 has no motion variables yet. |

Foundation edits are ordinary token edits: they share the same unsaved state as Tokens mode in a component, save
through the same diff review (token files only), and show up in "not in Figma" for `/figma-push`. Tested: a Radius
edit saved to `wds-measurements.desktop.tokens.json`, rebuilt, flagged as unsynced, then discarded.

## Done when

- Open Button, change radius, padding, type and colour in the panel, see it live, save it into the code after
  a diff, and `tsc`, `eslint`, `lint:tokens` and `build` still pass.
- A token change saves to `tokens/figma/`, rebuilds, and shows as "not in Figma".
- The breakdown shows Button's parts with live previews and file paths.
- Adding a component only needs a metadata file and two registry lines (see "Adding a component").
