---
description: Motion rules for Canter — when to animate, which values to use, and which animations.dev skills to load.
paths:
  - "src/components/**"
  - "src/app/**"
  - "src/site/**"
globs: src/components/**, src/app/**, src/site/**
alwaysApply: false
---

# Motion

Applies whenever you add, change or review a transition or animation: in a component, a prototype, a showcase or
the docs site. The craft rules come from the animations.dev skills; this file says how they fit the kit.

## Skills to load

The animations.dev skills are installed per person (`npx @animationsdev/install --token=<token> -g`, into
`~/.claude/skills`, `~/.cursor/skills`, `~/.codex/skills`). They are licensed, so they are never copied into this
public repository. If they aren't installed, the rules below still apply.

| When | Load |
|---|---|
| Building or changing any motion | `animate` (decision layer), then `css-animations` for the recipe |
| Motion that CSS can't do (springs, layout or shared-element morphs, exits after unmount) | `motion-react`, but read "Tools" below first |
| `prefers-reduced-motion` handling | `animation-accessibility` |
| Janky motion, dropped frames, choosing what property to animate | `animation-performance` |
| Motion that feels off and you can't say why | `debug-animation` |
| Before finishing a change that adds or changes motion | `review-animations` on the diff |
| Auditing the kit's motion or finding where motion would help | `improve-animations`, `find-animation-opportunities` (both read-only) |
| Naming an effect for a designer | `animation-vocabulary` |

**Rename `prototype` to `variants` when you install.** animations.dev also ships a skill called `prototype` (several
versions of one UI piece behind a picker). It clashes with this repo's `/prototype`, the screen builder in
`src/app/prototypes/`, so `/prototype` must stay the repo's. After every install or update, rename that skill's
folder to `variants` in `~/.claude/skills`, `~/.cursor/skills` and `~/.codex/skills`, and set `name: variants` in its
`SKILL.md` (Codex: also `display_name` in `agents/openai.yaml`; Windsurf: the `name: prototype` line in
`~/.codeium/windsurf/memories/global_rules.md`). Installing with `-y` brings the old name back. Then call it as
`/variants`. Its picker goes in a scratch route, not in `src/app/prototypes/` or the prototypes catalog.

## Kit rules (these win over a skill)

1. **Motion lives in components.** Screens, prototypes and showcases get motion from the components they use. Don't
   add transitions or keyframes to a component from the outside. If a component needs motion it doesn't have,
   change the component (`.agents/rules/components.md`) or log a gap in `GAPS.md`. A showcase may animate its
   stage (the camera, the order things appear in) but not the component's insides.
2. **Tools: CSS first, no new libraries.** Use Tailwind transition utilities and Radix `data-[state=…]` attributes.
   `pick-ui-library` will suggest Sonner, Vaul, Base UI or Motion. The kit already has Toast, SidePanel, Modal and
   DropdownMenu, so use those. Adding `motion` or any other animation dependency is a team decision: log it in
   `GAPS.md` first and don't install it in the same change.
3. **Use the motion tokens** (Figma "Motion" collection, Carbon productive, chosen 2026-12-18 in
   `/prototypes/motion-lab`; values and usage in `DESIGN.md` → Motion). A bare `transition-*` already uses
   `duration-fast` and `ease-standard`.

   | Use | Duration | Easing |
   |---|---|---|
   | Hover, colour, border, press, check marks, tooltips; every exit from a menu or popover | `duration-fast` (110ms) | `ease-standard` (default) |
   | Menus, selects, popovers opening; tab indicator; chevrons; panels closing | `duration-base` (150ms) | `ease-enter` to appear, `ease-move` to move |
   | Modals, side panels, toasts opening; progress fills | `duration-slow` (240ms) | `ease-enter`, or `ease-move` for a fill |

   Never use Tailwind's numeric durations (`duration-150`) or built-in curves (`ease-out`, `ease-in-out`) in
   components. A value the tokens don't cover is a gap: log it in `GAPS.md`, don't write a `cubic-bezier()`.
4. **Name the properties.** `transition-colors`, `transition-transform`, `transition-opacity`, `transition-shadow`,
   never `transition-all`. Animate `transform` and `opacity`; never width, height, top or margin.
5. **Reduced motion is part of done.** Every movement (transform, slide, spin, pulse, scroll) has
   `motion-reduce:transition-none` or runs only under `motion-safe:`. Colour and opacity fades may stay.
6. **No motion on frequent keyboard actions.** CommandMenu open and close, arrow-key movement through lists and
   menus, and the keyboard highlight in a list are instant.
7. **Craft basics from the skills, enforced in review:** no `ease-in` on UI; no entrance from `scale(0)` (start at
   0.95 or more with opacity 0); press feedback is the kit's 96% (`motion-safe:active:scale-96` on Button and IconButton, chosen in the Motion lab); popovers scale from their trigger
   (Radix's `--radix-<part>-content-transform-origin` variable), modals from the centre; exits are shorter than
   entrances; never lift the hovered element itself.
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
