# Roomwell findings: where the kit got in the way

Roomwell (`/prototypes/roomwell`) is an agentic CRM for HMO landlords. It was built on 2026-12-04 to use as many
components as possible, so their rough edges show. Each finding names the component, what happened and the
workaround in this folder. The kit was not changed while building; fixes made since are marked **Fixed**. Severity: **bug** (wrong behaviour), **gap**
(missing prop or part), **friction** (works, but awkward or undocumented).

Beta components tested for promotion: Toast, TextArea, SegmentedControl, SystemAlert (and Sidebar, which the shell
uses). Their verdicts are at the end.

## Bugs

1. **Fixed in the kit (Dec 2026): exported from `@/components`, workaround removed.** **SidePanel: `SidePanelActionBar` and `SidePanelKeyboardFooter` aren't exported.** `SidePanel.tsx` exports them,
   but `src/components/SidePanel/index.ts` doesn't, so `import { … } from "@/components"` fails type-checking. Both
   are listed in `AGENTS.md`. Workaround: import from `@/components/SidePanel/SidePanel` (`page.tsx`).
2. **Fixed in the kit (Dec 2026): each step is `relative`, workaround removed.** **ProgressStepper: screen-reader text escapes the scroll panel.** Each step's `sr-only` status (", Not started")
   is absolutely positioned and has no positioned ancestor. In the app shell (a panel that scrolls inside itself) it
   lands below the window, the whole document scrolls, and the SystemAlert and sidebar header slide off screen
   (seen when a StatusModal opened). Workaround: `relative` on the `CardContent` around the stepper
   (`maintenance/page.tsx`). Fix: `relative` on `ProgressStep`'s `<li>`.
3. **Fixed in the kit (Dec 2026): the toast region is a Radix dismissable-layer branch, and F8 moves focus to
   the newest toast from inside the panel (Escape returns).** **Toast over a modal SidePanel: Undo closes the panel and can't be reached by keyboard.** The toast region sits
   outside the Radix dialog. Clicking Undo counts as a click outside, so the panel closes. Keyboard users can't tab
   to Undo while focus is trapped in the panel. Approve then Undo, the inbox's core loop, depends on this.
   Workaround: none. Close-on-outside is what the panel should do, so the fix belongs in Toast (portal it inside an
   open dialog's layer, or mark the region as allowed for `onPointerDownOutside` and `onFocusOutside`).
4. **Fixed in the kit (Dec 2026): the action closes its toast; `decide` no longer keeps the id.** **Toast action doesn't dismiss the toast.** `onAction` runs, but the toast stays until its timer ends. Undo has
   to keep the id that `show()` returned in a mutable object and call `dismiss(id)` itself (`page.tsx`, `decide`).
   Expected: an action closes its toast by default (`dismissOnAction`, default true).

## Gaps (logged in GAPS.md)

5. **SidePanel Task type has no slot for the decision.** `SidePanelKeyboardFooter` takes the footer and
   `SidePanelFooter` can't sit beside it, so Approve / Reject goes at the end of the body, below a long
   TextArea, out of view on short screens. Wanted: actions in the keyboard footer, or a decision row in
   `SidePanelActionBar end` that the docs bless.
6. **ProgressStepper horizontal doesn't fit the 896px column.** Five steps with one description need about 930px.
   In a Card inside the 896px content column it scrolls sideways and hides the last two steps, even on desktop.
   The responsive recipe in `screens.md` (vertical `sm:hidden`, horizontal `hidden sm:flex`) only helps with three
   short steps. Workaround: vertical at every width. Wanted: labels that wrap or a compact mode, and guidance on how
   many steps fit.
7. **ProgressBar has no warning status.** For time left on a certificate, "expiring soon" and "expired" are both
   `danger`; the bar can't say amber. Also, the bar fills with what's left, the opposite of "progress", and nothing
   in the docs covers a countdown (`houses/[id]/house-detail.tsx`, CertificateCard).
8. **Entity (existing gap) shows again in three places:** tenant name with avatar in a table cell (the cell's
   `description` sits under the avatar, not under the name), the agent-status card in the sidebar footer, and the
   document rows (Thumbnail + name + meta + action). Stand-ins marked `// stand-in: Entity`.
9. **Tabs pill can't wrap or scroll.** Four chips ("All, Rent and arrears, Repairs and safety, Lettings") made the
   panel scroll sideways at 375px. Workaround: shorter labels. Added the file to the existing Tabs overflow gap.
10. **Slider can't format its value.** No `formatValue` / `aria-valuetext`, so a screen reader reads "150", not
    "£150". With `labelPosition="inputs"` the single value field takes the full width and has no £ prefix, though
    `Input` has `prefix`. Workaround: `side` with `minLabel="£0"`, and the current amount in `helperText`
    (`settings/page.tsx`).

## Friction

11. **Accordion panel is `items-start` and `text-secondary`.** Rows inside don't stretch, so a
    `Switch labelPosition="left"` (meant to fill the row) stops partway across, with its toggle in mid-air. Every
    child also inherits secondary text. Workaround: `self-stretch` on the wrapper (`settings/page.tsx`).
12. **SystemAlert at 375px takes about 100px:** three centred lines of 13px medium text plus a centred action
    row. No compact or truncating option. Where it goes in the panel shell (above everything, or inside the panel)
    isn't documented. Roomwell puts it across the whole window, above sidebar and panel.
13. **Table actions column has no width guidance.** `w-size-15` (36px) for a "More" IconButton overflowed by 8px
    because of cell padding; it needs `w-size-19`. `screens.md` should name the width for a row-actions column.
14. **Fixed in the kit by `TableLink` (Dec 2026).** **Clickable names in a table cell don't line up.** A ghost `Button` (or `LinkButton`) as the row name is inset
    by its own padding, so the name sits right of its `description`. The inbox and maintenance tables use
    `-ml-gap-5` to pull it back; houses uses `LinkButton` and stays inset. An `Entity` or a TableCell `action`
    slot would settle it.
15. **PopupHeader title is 20px (`subtitle-small`)** inside a small anchored form, bigger than the card titles
    (13px) on the page that opens it. It reads as a modal heading.
16. **The page `<header>` and the shell `<header>` are both `banner` landmarks** (inherited from Tidewater's
    `Page`). There should be one banner; the page header should be a plain `div`.
17. **Avatar orb in dark mode** reads as a flat purple disc in the sidebar footer; the glow is gone against the
    black canvas.
18. **Hydration warnings in dev** (useId mismatches under `PanelFrame`) showed after hot reloads; they also show on
    Tidewater. They didn't come back on a fresh production build (see the report).

19. **Tables looked muddy and cramped (fixed in the kit).** Rows had a fixed height and no vertical padding, so a
    name with a description touched the dividers; every cell had 16px each side; the avatar pushed the
    description under itself; badges were 24px pills with 13px text; and the last row's divider plus the card's
    16px bottom padding left an empty strip. Fixed in `Table`, `Badge` and `Card` (CHANGELOG), and the rules are
    in `.agents/rules/screens.md` ("Table anatomy"). Follow-up: table text never wraps (one line, "…"), and the
    name column keeps 160px at every width, so Houses shows "Rooms let" from `lg` only.

## Beta verdicts

| Component | Used for | Verdict |
|---|---|---|
| Toast | Approve / reject with Undo, saves | **Ready, once checked by the team:** #3 and #4 are fixed; Undo works by mouse and keyboard (F8) over the panel. |
| TextArea | Editable agent message, contractor note with validation | **Ready:** label, error, disabled and focus all behaved; 375px and dark fine. |
| SegmentedControl | Autonomy preset in a Card | **Ready:** keyboard arrows, small size, dark fine. |
| SystemAlert | Licence expiry across the app, action and dismiss | **Ready, with docs:** works; add placement guidance and a 375px note (#12). |
| Sidebar | Shell, badges, drawer below md | Works as in Tidewater; footer content needs Entity (#8). |
