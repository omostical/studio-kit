---
description: Motion rules for Canter — when to animate, the 150ms limit, which values to use, and how to use the transitions-ds skill.
paths:
  - "src/components/**"
  - "src/app/**"
  - "src/site/**"
globs: src/components/**, src/app/**, src/site/**
alwaysApply: false
---

# Motion

Applies whenever you add, change or review a transition or animation, and whenever you plan a component, block, pattern,
showcase or screen that has an icon or an interaction ("Icon motion is part of every plan" below).

## The skill: transitions-ds

What each component does in each state comes from the `transitions-ds` skill (transitions.dev): its state matrix, its
motion rules and its Radix notes. It is installed per person:

```bash
npx skills add Jakubantalik/transitions.dev -s transitions-ds -g
```

Its licence limits republishing, so never copy its files or recipes into this public repository. If it isn't
installed, the rules below still apply.

| When | Use |
|---|---|
| Adding motion to a component, or to a state it doesn't cover | the component's row in `_state-matrix.md`, then its recipe |
| Motion no recipe covers | `_motion-rules.md` |
| Closing animations, or parts Radix unmounts | `_adapters.md` |
| Checking the kit's motion | `transitions ds audit` (read-only) |

**Take what moves from the skill, and how fast from Canter.** Where they differ, Canter wins:

| The skill says | In Canter |
|---|---|
| Install `_tokens.css` | Never. It reuses our token names with other values (its `--duration-fast` is 250ms, ours is 110ms) |
| 200 to 500ms durations | 150ms at most (rule 3) |
| Bounce and overshoot | None. Use the three easing tokens |
| Blur on swaps and entrances | None. Fade. One exception: two icons swapping in a button (2px, chosen in the icon motion lab) |
| Accordion and row height | Fade the content; height changes at once (rules 4 and 11) |
| Press scale 97% and 95% | 96% on Button and IconButton (rule 7) |

## Icon motion is part of every plan

Team decision, 2026-12-28. Every new or changed component, block, pattern, showcase or screen that has an icon or an
interaction explores motion **while it is being planned**, not as polish at the end.

1. **List** each icon and each interaction in it.
2. **Explore** what could move at each moment:

   | Moment | What to explore |
   |---|---|
   | Press | The icon's own motion, once: turn (refresh, settings), slide (arrows, download), draw (check), swing (bell, bin lid), pop (copy, bookmark) |
   | Result | One icon swaps for another in the same place (copy → check, sun → moon, play → pause) |
   | Working | A loop that runs only while something is happening (refresh turning) and stops when it's done |
   | Appear | A status icon plays once when its message arrives, never on page load |
   | Hover | Colour only, by default. Motion only where it passes the hover test below |

3. **Write the outcome in the plan**, one line per icon or interaction: `Motion: Copy: pops on press, then swaps to a check`.
   "Stays still" is a valid outcome when it comes with its reason. Leaving the line out is not.
4. **Build it where rule 1 below says.** Motion belongs to the component or the icon. If a block or screen needs motion
   its components don't have, change the component or log a gap in `GAPS.md`; don't animate it from the outside.
5. **Report it:** what moves, what stays still and why.

**Decided in the icon motion lab (2026-12-28):** icons move on press; a swap is soft (60% scale, 2px blur, 150ms); a check
keeps the button's colour; motion settles with no overshoot. `Button`, `IconButton` and `LinkButton` do all of this
themselves: pass the other icon to swap, and `aria-busy` on an `IconButton` keeps a refresh icon turning. An
`ActionTile` plays its entity's icon on press, or its arrow when it has none; never both.

**The hover test.** Press is the default. Use `iconMotion="hover"` on a Button, IconButton or LinkButton only when all three are true:

- it stands alone (an empty state, a hero, the end of a card), not in a toolbar, table, list or menu;
- the icon shows what will happen (an arrow leading on, a download dropping);
- people meet it now and then, not many times a day.

Say in the plan's `Motion:` line why it passes. Press still plays, and touch screens get press only.

These stay still: icons in menu items, table cells, list rows and Sidebar items, which people pass many times a day, and
anything opened or repeated from the keyboard (rule 6). Every icon motion follows the kit rules below, reduced
motion included. Every icon, live: `/prototypes/icon-motion-lab`.

## Kit rules (these win over the skill)

1. **Motion lives in components.** Screens, prototypes and showcases get motion from the components they use. Don't
   add transitions or keyframes to a component from the outside. If a component needs motion it doesn't have,
   change the component (`.agents/rules/components.md`) or log a gap in `GAPS.md`. A showcase may animate its
   stage (the camera, the order things appear in) but not the component's insides.
2. **Tools: CSS first, no new libraries.** Use Tailwind transition utilities and Radix `data-[state=…]` attributes.
   Adding `motion` or any other animation dependency is a team decision: log it in `GAPS.md` first and don't install
   it in the same change.
3. **Nothing takes longer than 150ms.** This covers every transition and every animation that plays once, everywhere
   in the repo, and `npm run lint:tokens` fails on anything slower, with no exceptions. Use the motion tokens
   (values in `DESIGN.md` → Motion). A bare `transition-*` already uses `duration-fast` and `ease-standard`.

   | Use | Duration | Easing |
   |---|---|---|
   | Hover, colour, border, press, check marks, tooltips; everything that closes | `duration-fast` (110ms) | `ease-standard`, or `ease-enter` to leave |
   | Everything that opens (menus, modals, side panels, toasts); tab indicator; chevrons; progress fills | `duration-base` (150ms) | `ease-enter` to appear, `ease-move` to move |

   `duration-slow` is over the limit, so don't use it. Never use Tailwind's numeric durations (`duration-150`) or
   built-in curves (`ease-out`, `ease-in-out`) in components. A value the tokens don't cover is a gap: log it in
   `GAPS.md`, don't write a `cubic-bezier()`. Don't chain or stagger animations to get around the limit.
   Loops that show work is still going on (Spinner, Skeleton, an assistant's orb) aren't timed by it: they run until
   the work ends. Waiting isn't animation either: a tooltip's hover delay and the time a Toast stays up are separate.
4. **Name the properties.** `transition-colors`, `transition-transform`, `transition-opacity`, `transition-shadow`,
   never `transition-all`. Animate `transform` and `opacity`; never width, height, top or margin.
   Icons may also animate `stroke-dashoffset` (a line drawing itself) and `filter` (the 2px blur of a swap).
5. **Reduced motion is part of done.** Every movement (transform, slide, spin, pulse, scroll) has
   `motion-reduce:transition-none` or runs only under `motion-safe:`. Colour and opacity fades may stay.
6. **No motion on frequent keyboard actions.** CommandMenu open and close, arrow-key movement through lists and
   menus, and the keyboard highlight in a list are instant.
7. **Craft basics, enforced in review:** no `ease-in` on UI; no entrance from `scale(0)` (start at 0.95 or more with
   opacity 0; an icon swap may start at 0.6); press feedback is the kit's 96% (`motion-safe:active:scale-96` on Button and IconButton, chosen in the
   Motion lab); popovers scale from their trigger (Radix's `--radix-<part>-content-transform-origin` variable), modals
   from the centre; exits are shorter than entrances; never lift the hovered element itself.
8. **Check it.** Look at the motion in the browser in light and dark, at 375px, and with reduced motion turned on
   (DevTools → Rendering → `prefers-reduced-motion: reduce`).
9. **Overlays use the classes in `src/styles/motion.css`:** `motion-dialog`, `motion-drawer`, `motion-menu`,
   `motion-tooltip`, `motion-rise` and `motion-scrim`. They read the tokens, play the exit under Radix (which only waits
   for keyframes) and fade without moving under reduced motion. A part that isn't a Radix overlay stays mounted for its
   exit with `useExitMotion` (`src/components/_shared/overlayMotion.tsx`). In a screen, keep the content component
   rendered and control `open`: `{item && <ModalContent>}` removes it before the exit can play.
10. **Focus rings are instant.** Leave `box-shadow` out of a control's transition; where the same shadow also fades on
   hover (fields, MediaCard), add `focus-visible:transition-none` or its `has-`/`focus-within` form.
11. **Small state changes:** a sliding selection uses `useSelectedRect` (Tabs, SegmentedControl; its width may animate,
   the one exception to rule 4); content that opens in place fades with `motion-reveal`, never its height; a check or dot
   uses `motion-mark`. None of them plays on page load.
12. **Rows keep a fade.** Table, Sidebar and Notification rows fade their hover over `duration-fast`; the team tried
   instant and kept the fade (Motion lab, 2026-12-18). Don't flag it again.
13. **Loading doesn't flash.** Wait 300ms before showing a Spinner or Skeleton, so fast work shows none; once shown, keep
   it at least 500ms. Keep the size of what is loading, so nothing jumps. The components don't time this yet: the
   screen does.
14. **Rows that come and go.** A row the user adds fades in (`duration-base`); one they remove fades out
   (`duration-fast`), then the gap closes at once. Nothing plays on first load, or while sorting, filtering, searching
   or changing page.
15. **Numbers and text change at once.** No counting up and no rolling digits; use `numeric` so the width holds.
16. **The last action wins.** Clicking again mid-animation goes straight to the new state; nothing queues or blocks
   input. Use a transition for anything that can reverse (hover, checked, expanded) and keyframes only where Radix
   needs them (rule 9).
