# Studio Kit: the full plan

> The single roadmap: where this project is going, what has been done, what was found,
> and exactly how to continue. Read this before starting a session.
> Work lands on `main` through pull requests · Repo: `omostical/studio-kit` · Status in brief: [HANDOFF.md](./HANDOFF.md)
>
> Two detail files hang off this roadmap: the design-system setup audit ([design-system-audit.md](../design-system-audit.md),
> under Phase 3) and the workbench ([WORKBENCH.md](./WORKBENCH.md), its own track below). "Phase" in this repo
> always means a phase of this file.

---

## 1. The vision

A **reusable, agent-ready design-system template** you can take to any client or new team:

1. **Foundation:** tokens (primitives → semantics) plus components, in Figma and in code, kept in sync.
2. **Re-brandable:** a new client = a new *brand file* (colours, type, radius). Everything else is reused.
3. **Agentic:** AI agents can read the system (tokens, components, rules) and build correct UI with it.
4. **Design playground:** designers prompt for screens and flows, get a live prototype built from the
   real components, and share a link.

---

## 2. What top teams do (research and references)

| Who / what | What they do | Why it matters here |
|---|---|---|
| **Notion**, prototype playground | Designers prototype in a shared, file-based Claude Code repo; shared styles, colours, type and icons keep every prototype on-brand | The playground model we're building toward ([write-up](https://www.chatprd.ai/how-i-ai/how-notion-designs-with-ai-brian-lovins-prototype-playground-and-claude-code-workflows)) |
| **Coinbase**, CDS Playground | Pushes designers to design in code instead of pixels; wired to internal agent skills and product templates | Agents start with context ([blog](https://www.coinbase.com/blog/how-coinbase-design-systems-are-powering-the-ai-prototyping-era)) |
| **v0 Design Systems** | Imports your repo or Figma file, builds a starter app, reuses it for every chat | The "design system → instant prototype" loop ([docs](https://v0.app/docs/design-systems)) |
| **Supernova / Bolt** | AI prototyping with a team's own components | Same direction ([Supernova](https://www.supernova.io/blog/january-2026-product-updates)) |
| **Agent-ready system** | Four readable layers: tokens, components, rules (AGENTS.md / skills), a way in (MCP) | The structure we're adopting ([guide](https://www.headway.io/blog/design-systems-for-ai-agents)) |
| **Storybook 10.3** | Component manifest plus an MCP server for agents (React, in preview) | How agents will learn our components ([manifests](https://storybook.js.org/docs/ai/manifests), [MCP](https://storybook.js.org/docs/ai/mcp/overview)) |
| **W3C design tokens 2025.10** | First stable token format; themes via the "resolver" | The format our tokens file will use ([announcement](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)) |
| **Style Dictionary v5** | Builds CSS / TS / Tailwind from W3C-format tokens | The token build tool ([zeroheight](https://help.zeroheight.com/hc/en-us/articles/48049028236187)) |
| **Polaris / Primer / Atlassian** | One folder per component; code names 1:1 with Figma; lint rules ban raw colours; intent kept separate from emphasis | The rules behind Phase 0 and the foundation choice |
| **Radix Colors / Apple** | Separately tuned light and dark palettes | Why Canter's two primitive palettes matter |
| **Material / Apple HIG** | "Lighter = higher" elevation in dark mode | Why surface tokens are split by elevation |

---

## 3. Target architecture

```
client brief / logo / Figma ──▶  brand primitives  (palette, fonts, radius)
                                       │  token build (Style Dictionary v5 or Terrazzo, W3C 2025.10)
                                       ▼
                     semantic + component tokens  (shared, never edited per client)
                                       ▼
            generated: tokens.css (light/dark) · Tailwind theme · tokens.ts · Figma variables
                                       ▼
        components (Radix + cva, semantic tokens only; lint:tokens forbids raw values)
                                       ▼
   Storybook + manifest/MCP  ·  AGENTS.md + skills  ·  Figma Code Connect
                                       ▼
   /prototypes/<name>: designer prompts for a screen → preview URL to share
```

**Figma ↔ code bridges:** (1) variables → tokens file, (2) components → code via Code Connect,
(3) code prototypes → back to Figma for review.

---

## 4. Foundation decision: StudioKIT 2.0 = base kit + StudioKIT brand

### Audit findings

**StudioKIT_v1** (yours, `yEvYgthP0qWo5EV4QUjZ8Z`)
- ~18 component sets: Button, Icon Button, Alert, Checkbox, Text Input, Toggle, Tag, Menu, Radio,
  Counter, Divider, Breadcrumbs, Status Dot, Table (+ cell), Avatar, Tabs (underline ×2, squared),
  Toast, Tooltip.
- **Strength:** five components (Button, Icon Button, Alert, Checkbox, Text Input) have excellent
  descriptions: when to use, when not to, properties, accessibility contract. That's ideal agent context.
- **Issues:** duplicate "underline tabs" set; typos (`Statu dot`, `border/teritary`, `Radio `);
  mixed casing; `danger` (fills) vs `error` (text/border); stray variables (`Black #070010`,
  `colors/slate/slate-500`); lg Danger/Success/Ghost buttons are 44px vs 48px; md Icon Button is 36×40;
  13 of 18 components have no description.
- Variables have drifted from code: Figma uses `surface-primary/secondary/tertiary`, code used the v2
  names `canvas/raised/overlay/muted`. Figma has `bg/fill/*-subtle` and `bg/feedback/*-subtle`.
  The code's `tokens.json` is a stale March export.

**Base kit** (purchased; the copy `4Rian5XWvky57QI46fqqRd` is now StudioKIT 2.0)
- ~45 component pages, including the hard ones: date pickers, calendar, multi-select, combo box,
  table and spreadsheet, file upload and dropzone, modal, sidebar, nav bar, pagination, accordion,
  slider, segmented control, progress stepper and tracker, notifications, side panel, tile.
  Also: Screens, Grab & Go templates, Illustrations, Remix icons, flags, payment logos, guidelines,
  accessibility, elevation and grid pages.
- **Fully variable-bound** (verified on Button): colour, height (`Components/Forms/*`),
  radius (`Corner Radius/Control/*`), gaps (`Gap/*`), type (text styles built from variables),
  focus rings (effect styles).
- **Collections:** Primitives (611, mode "Values") · Color Tokens (268, Light/Dark) ·
  Measurements (82, Desktop/Mobile) · Typography (51, Desktop/Mobile).
- **Colour token families:** Static (non-interactive) · Dynamic (interactive, with states) · Semantic ·
  Non-semantic. Separate Light and Dark primitive palettes.
- **Brand wiring:** `bg/fill/brand` → Light `Brand/600`, Dark `Brand/500`;
  `.../Hover` → Light `Brand/800`, Dark `Brand/600`.
- **Button model:** Variant (Primary/Secondary/Danger/Success/Inverse) × Style (Filled/Border/Ghost) ×
  Size × State = 300 variants. Plus Icon, Split and Link Button.
- **Issues:** docs live on the canvas, not in descriptions (agents read descriptions);
  `Xsmall` vs `XSmall`; a variable named `--dynamic-background-danger-default: var(--colors-red-600, #da252d);`;
  `Mutli Select`.

### Decision
**The base kit is the foundation** (coverage plus re-skinnable architecture). **StudioKIT supplies:**
brand primitives (blue ramp), typeface (Geist / Geist Mono), radius feel, the description format,
and redesigns of 3–4 signature components (Button, Input, Card).

**StudioKIT brand values**
- Blue ramp: 100 `#EEF1FB` · 200 `#D3DAFA` · 300 `#ABBAF4` · 400 `#7E97EC` · 500 `#5B79E3` ·
  **600 `#4763CF`** · 700 `#3750AD` · 800 `#293D87` · 900 `#1C2B61` · 1000 `#101A3D`
- Fonts: Geist, Geist Mono
- Radius scale: 2 · 4 · 6 · 8 · 10 · 12 · 16 · full (Button xs 6 · sm/md 8 · lg 12)

---

## 5. Phases

### ✅ Phase 0: code cleanup (done, committed)
- One folder per component (`src/components/<Name>/{Name.tsx, Name.stories.tsx, index.ts}`).
- A single Button: the Figma-matched one (variants primary/secondary/danger/success/ghost; sizes xs–lg;
  `prefixIcon`/`suffixIcon`).
- Removed the Storybook starter examples and the onboarding addon; docs-site chrome moved to `src/site`.
- Removed the legacy aliases; Tailwind class names mirror token names (`*-pressed`, `*-error`, `text-on-color`).
- Badge, Card, Typography, Switch, Select and Input now use semantic tokens (they had Tailwind
  indigo/amber/rose and `bg-white`, which broke dark mode). Select placeholder fixed; Switch hook-order bug fixed.
- Guardrail: `npm run lint:tokens` (`scripts/check-tokens.mjs`).
- ⚠️ Renamed `--bg-fill-danger-subtle` → `--bg-fill-error-subtle`. Figma uses `danger` for fills;
  revisit once the danger-vs-error decision is made.

### ✅ Step 1: rebrand the base kit as "StudioKIT 2.0" in Figma (done 2026-11-20, Desktop mode only)
Brand ramp, Geist fonts, Button radius (XSmall 6 · Small/Medium 8 · Large 12) and the renames are applied.
The **Mobile** mode keeps the base kit's fonts and `Control/xl` = 10: the team is on Figma **Starter**, which only
lets the API edit the first mode of a collection. Details and what's unverified: [HANDOFF.md](./HANDOFF.md).

> ⚠️ **Before Phase 1:** the Starter mode limit also blocks edits to the Dark mode of Color Tokens.
> Move StudioKIT 2.0 to a Professional team (or upgrade) before work that edits modes.

### ✅ Compare against StudioKIT_v1 (done 2026-11-21)
All 16 StudioKIT_v1 components were compared with the StudioKIT 2.0 ones. Only standard improvements were
adopted (Button colour states and spacing); where 2.0 matched or beat v1, 2.0 stayed. Details:
[HANDOFF.md](./HANDOFF.md) history.

### ✅ Phase 1: one-way token pipeline (Figma → code) — done 2026-11-21
Built without Style Dictionary: `figma_export_tokens` writes W3C DTCG to `tokens/figma/`, and
`scripts/build-tokens.mjs` (no dependencies) generates CSS variables, a Tailwind v4 theme and `tokens.ts`.
`npm run tokens:check` plus a GitHub Actions workflow catch drift. The rename (step 4) is done through
`src/styles/legacy-aliases.css`: the old names now point at the Figma tokens, and Phase 2 moves components
onto the Figma names and deletes the file. Verified: a changed token in the export shows up in the running
site with no code change. Guide: [tokens/README.md](../tokens/README.md).

Original plan:
1. Export the Studio Kit 2.0 variables as W3C-format JSON into `tokens/` (Figma Console MCP, the
   variables REST API on Enterprise, or an export plugin).
2. Token build (Style Dictionary v5 or Terrazzo) → `tokens.css` (light/dark), Tailwind `@theme`, `tokens.ts`.
3. Generated files are never hand-edited; CI fails if they drift.
4. Rename code tokens to the StudioKIT 2.0 names (`Static/…`, `bg/fill/brand-hover` → CSS variables).
- **Done when:** changing one Figma variable and re-exporting updates the site and Storybook.

### ✅ Phase 2 (part 1): components on the StudioKIT 2.0 API — done 2026-11-21
All 11 code components were rebuilt on the Figma tokens and props. The v1 token layer is deleted
(`legacy-aliases.css`, `tokens.light/dark.css`, `src/tokens/index.ts`, `tokens.json`, `Tag.css`). Text and
effect styles are now generated too. Sizes, padding, radius, type and the focus ring were measured in the
browser against the Figma spec. Prop map: [HANDOFF.md](./HANDOFF.md).

### ✅ Phase 2 (part 2): Modal, Tabs, Tooltip, Toast, Table — done 2026-11-21
Built from the StudioKIT 2.0 Figma specs on Radix (Dialog, Tabs, Tooltip). Toast has its own provider and Table uses
real table markup. Behaviour was checked in the browser: focus trap, Escape, keyboard tooltips, arrow keys and
live regions. 16 components in total; each links its Figma description. **Phase 2 is complete.**

Original plan:
- Migrate the 11 code components to the StudioKIT 2.0 model (Variant × Style × Size × State).
  Mapping: Button/IconButton → Button/Icon Button · Alert → Inline/System Alert · Badge → Status Badge ·
  Card → Cards/Tile · Checkbox, Switch, Select → same · Input → Text Input + Form Field ·
  Tag → Tags/Chip · Typography → text styles.
- Then build: Modal, Tabs, Tooltip, Toast, Table, each with a description in the StudioKIT format.
- **Done when:** every code component maps 1:1 to a Figma component, with matching prop names.

### ✅ Phase 3: agent-ready — done 2026-11-27
`AGENTS.md` holds the rules, component catalog, token cheat-sheet and screen recipes; `CLAUDE.md` imports it.
Storybook is on 10.6.8 with the components manifest (`/manifests/components.json`) and the MCP addon
(`http://localhost:6006/mcp`, registered in `.mcp.json`). Skills: `/prototype`, `/new-client`, `/figma-push`.
**Fresh-agent test passed:** three new agents each built a screen from `/prototype` alone (team members, checkout,
project overview); the kit bugs and doc problems they found were fixed in PR #10.

**Design-system setup, weeks 1–3 (done 2026-11-26, PRs #1–#2).** An audit with the `grounded-design-system`
skill measured how well agents follow the kit, then closed all five top gaps. Evidence, levels and readiness
tests: [design-system-audit.md](../design-system-audit.md).
- Week 1, describe: `DESIGN.md` (every token with its Light/Dark value and usage), catalog `status`
  (`stable`·`beta`·`planned`) in `docs/figma-descriptions/index.json`, tool-neutral rules in `.agents/`.
- Week 2, enforce: `main` protected and only merges with the `tokens` check green; the generated-file hook;
  ESLint rules against raw elements and Radix imports; the intent-word check; the docs site under the token rules.
- Week 3, gaps: `GAPS.md` and the "When the answer doesn't exist" rule, lint-checked stand-ins, the PR template
  (change type) and `CHANGELOG.md`.

**Components since Phase 2:** Avatar and DropdownMenu (PRs #4–#5), then 25 more in four batches (PR #6): 50 in
code, 16 `stable` and 34 `beta`; 25 Figma components are still `planned`.

Original plan:
- `AGENTS.md`/`CLAUDE.md` with the rules (tokens only, one folder per component, how to compose screens).
- Turn on the Storybook manifest and MCP; add JSDoc to component props.
- Skills: `/new-client <name>` and `/prototype "<screen>"`.
- Figma: move the canvas docs into component descriptions (agents read those).
- **Done when:** an agent builds a correct screen without being told which files to read.

### 🛠 Workbench: visual editor (separate track, mostly built — PR #8)
A local `/workbench` page: open a component or foundation, tune it with visual controls, save the change into the
code after a diff, and push token edits to Figma Variables (`/figma-push`). Not one of the numbered phases: it is
the tool for shaping the components, while Phase 4 is for building screens from them. Full plan and build order:
[WORKBENCH.md](./WORKBENCH.md).
- Built: steps 1–7, Figma push, Foundations (Colour, Radius, Spacing editable; Type and Elevation read-only).
  Editable components: Button, IconButton, Input, Tabs.
- Open: PR #9 (Badge, Tag, Checkbox, RadioButton, SegmentedControl, Avatar editable); motion tokens for the Tabs
  indicator, which need motion variables created in Figma first.

### ▶ Phase 4: design playground (in progress — 4a–4c done in PR #12)
"Playground" means this phase only. The older `/playground` page is a component demo and stays as it is.
- ✅ 4a. A prototype index at `/prototypes`: every template and screen from `src/app/prototypes/catalog.ts`, with
  its status (draft · in review · approved) and last change.
- ✅ 4b. Page templates in `src/app/prototypes/templates/`: dashboard, settings, sign-in, list-detail, built only
  from the kit and `.agents/rules/screens.md`, each with its empty, loading or error state.
- ✅ 4c. `/prototype` starts from the closest template, adds the screen to the catalog and reports the preview link.
- 4d. A preview deploy per branch or pull request, so every prototype gets a shareable link. **Already on:** the
  Vercel GitHub integration builds every pull request and comments its preview URL
  (`studio-kit-git-<branch>-…vercel.app`), and `/prototype` reports it. Left to do: check whether previews need a
  Vercel login to open (deployment protection).
- 4e. Done-when test: a fresh agent turns "prototype a <screen>" into a shareable link.
- **Done when:** a designer goes from prompt to shareable link in minutes.

### Phase 5: Figma ↔ code loop
- Done through the workbench: token edits in code → Figma Variables (`/figma-push`).
- Still to do: Code Connect for each component; pulling Figma variable changes into code without a manual
  export; pushing prototypes back to Figma for review.

### Phase 6: template it
- GitHub template or `create-studio-kit` CLI; a `brands/<client>.tokens.json` per client;
  brand switcher in the site and Storybook.

---

## 6. Runbook: Step 1, rebrand in Figma

**Before you start:** Figma desktop app, and a **duplicate** of the base kit renamed **Studio Kit 2.0**
(File → Duplicate). Never edit the purchased original.

### Route A: Figma Console MCP (Claude does it)
1. Already done: `scripts/setup-figma-console-mcp.sh` registered `figma-console` with Claude Code (✔ Connected).
2. In Figma: install the **Desktop Bridge** plugin ([README](https://github.com/southleft/figma-console-mcp))
   and run it in Studio Kit 2.0.
3. In the local Claude session:
   > Run the figma console check: the open file's name, its pages, and its variable collections with modes and counts. Don't change anything.

   Expected: Primitives 611 · Color Tokens 268 (Light/Dark) · Measurements 82 (Desktop/Mobile) · Typography 51 (Desktop/Mobile).
4. > Do the dry run of figma-plugins/studio-kit-rebrand and show me the report. Don't apply until I confirm.
5. Review the report → choose radius values (`CONFIG.radius` in `code.js`) → say **apply**.

### Route B: the plugin directly (no MCP)
Figma desktop → Plugins → Development → **Import plugin from manifest** →
`figma-plugins/studio-kit-rebrand/manifest.json` → **1. Dry run** → review the **🔁 Rebrand report** page →
**2. Apply changes**. Undo with Cmd+Z or version history.

### What the rebrand does
| Change | Detail |
|---|---|
| Brand ramp | `Colors/Light/Brand/*`, `Colors/Dark/Brand/*`: light steps 100–1000 get the exact StudioKIT hex; all other steps keep the base kit's OKLCH lightness and alpha, and take the StudioKIT hue and chroma |
| Typeface | Font-family variables → Geist / Geist Mono (text styles follow). Check weight 520 still looks right |
| Radius | Re-points `Corner Radius/*` tokens to `Radius/*` primitives listed in `CONFIG.radius` (keeps the alias; never writes raw numbers) |
| Bug fixes | Button `Size=Xsmall` → `XSmall` · CSS-named variable → `bg/fill/danger` · `Mutli Select` → `Multi Select` |

### After applying, check
Button page (all variants), Color Variables page, and a Screens page in **light and dark**.
Then publish Studio Kit 2.0 as a library.

---

## 7. Open decisions (yours)

The one list of decisions for the whole project. The setup audit's team questions are folded in here; its record
of answers stays in [design-system-audit.md](../design-system-audit.md) ("Team decisions").

**Open**
1. **Container radius values** (cards, modals): currently sm 8 · md 12 · lg 16 · xl 20; the plan's scale
   stops at 16. Control radius is settled (matches the Button spec).
2. **Licence:** confirm the purchased base kit's licence allows use across multiple clients and a derived library.
3. **Figma plan:** Starter lets the API edit only the first mode, so the Dark colour values and the Mobile
   fonts/radius can't be set. Move StudioKIT 2.0 to a Professional team, then re-run them.
4. **Dark Brand/500** (`#465FB6`): pin it closer to StudioKIT 500 (`#5B79E3`)?
5. **Info in Dark:** `bg-status-info` and `text-status-info` alias indigo, every other info token
   aliases blue. Move them to blue in Figma, or keep indigo? (audit question 13)
6. **Images in screens:** may prototypes use a plain `<img>` or `next/image`? (audit question 14; thumbnails
   use the `Thumbnail` component)
7. **Dark tertiary fill:** `bg-fill-tertiary` equals the dark page canvas, so it's invisible there.
   Intended? (audit question 12)
8. **Client repositories** (Phase 6): install Studio Kit as a package, or copy the whole repository? (audit
   question 1)
9. **Subtle text on tints:** 39 near-miss contrast cases (3.9–4.45:1, `text/secondary` on hover/selected
   tints); use `text/body` on tinted rows?

**Answered**
- When a beta component becomes stable → the five-point stable checklist in `.agents/rules/components.md`
  (matches Figma; light, dark and 375px; accessible; used for real; props final, signed off by the team). 2026-12-01.
- Icons → the team's Nucleo UI icons, outline style at 18px, in `src/icons` (`@/icons`), replacing `lucide-react`;
  not the Remix icons in the Figma file. The Figma asset pages (logos, flags, payment marks, cursors, illustrations) stay out of
  code for now. The repository is public, so the Nucleo Standard licence caps it at 100 icons (checked in CI).
- danger or error → `danger` and `success` everywhere; Alert, Toast and Badge keep their old values until
  renamed in Figma (audit decision 2, enforced by `lint:tokens`).
- Ghost card / Default badge invisible on canvas → Card `container={false}` replaces the ghost card.
- Dark `error-disabled` → moot since Phase 1; values come from Figma.
- Signature components → compared all 16 with StudioKIT_v1; 2.0 kept except Button colour states and spacing.
- DESIGN.md, GAPS.md, catalog status words, branch protection, docs site under the token rules, the hook, and
  `.agents/` for Cursor and Codex → audit decisions 3–11.

---

## 8. Reference IDs

| Thing | Value |
|---|---|
| StudioKIT_v1 file | `yEvYgthP0qWo5EV4QUjZ8Z` · Button set node `73:290` |
| StudioKIT 2.0 file | `4Rian5XWvky57QI46fqqRd` |
| StudioKIT 2.0 Button set | `557:14433` · Icon Button `557:13737` · Split `4402:90631` · Link `557:15154` |
| StudioKIT 2.0 pages | Color Variables `11020:32677` · Button `554:58` · Select `554:5581` |
| StudioKIT 2.0 collections | Primitives `VariableCollectionId:153:308` · Color Tokens `VariableCollectionId:157:2009` |
| Library keys | StudioKIT `lk-2294cce4…` · base kit `lk-7f87c859…` (full keys in the session history) |
| Figma limit | The Starter/View seat in "Studio TED 2" hit Figma's hosted MCP call limit → use Figma Console MCP locally |

---

## 9. Commands

```bash
npm run dev            # site → http://localhost:3000
npm run storybook      # Storybook → http://localhost:6006
npm run lint:tokens    # fail on hard-coded colours
npx tsc --noEmit       # type check
npx eslint src scripts # lint
npm run build          # production build
claude mcp list        # confirm figma-console is connected
```

## 10. All references

**How teams build design playgrounds**
- Notion, prototype playground with Claude Code: https://www.chatprd.ai/how-i-ai/how-notion-designs-with-ai-brian-lovins-prototype-playground-and-claude-code-workflows
- Coinbase, design systems in the AI prototyping era: https://www.coinbase.com/blog/how-coinbase-design-systems-are-powering-the-ai-prototyping-era
- Codrops, building digital products with design systems and agents (Nov 2026): https://tympanus.net/codrops/2026/11/01/design-systems-agents/
- Headway, making a design system agent-ready: https://www.headway.io/blog/design-systems-for-ai-agents
- Supernova, AI prototyping with code components (Jan 2026): https://www.supernova.io/blog/january-2026-product-updates

**AI-ready component docs**
- Storybook AI manifests: https://storybook.js.org/docs/ai/manifests
- Storybook MCP overview: https://storybook.js.org/docs/ai/mcp/overview
- Storybook 10.3 release: https://storybook.js.org/blog/storybook-10-3/
- Chromatic, hosted Storybook MCP: https://www.chromatic.com/docs/mcp

**Design tokens**
- W3C design tokens, stable 2025.10 announcement: https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/
- W3C design tokens format, 2025.10 final report: https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/
- zeroheight on Style Dictionary v5 and the 2025.10 format: https://help.zeroheight.com/hc/en-us/articles/48049028236187

**Prototyping tools that use your design system**
- v0 Design Systems: https://v0.app/docs/design-systems
- v0 legacy (shadcn registry) route: https://v0.app/docs/design-systems-legacy

**Figma tooling**
- Figma Console MCP (Desktop Bridge setup): https://github.com/southleft/figma-console-mcp
- Figma MCP rate limits and access: https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/

**Systems referenced as patterns (no single page)**
Shopify Polaris (lint rules against raw values, surface scale), GitHub Primer (component naming,
variant model), Atlassian (appearance + spacing props, elevation tokens), Radix Colors (separate
light/dark palettes), Material and Apple HIG (dark-mode elevation).

## 11. Key files

- `docs/PLAN.md`: this roadmap · `docs/HANDOFF.md`: where things stand now, plus history
- `design-system-audit.md`: agent-readiness audit, setup weeks 1–3 · `docs/WORKBENCH.md`: the workbench plan
- `AGENTS.md` (+ `CLAUDE.md`), `.agents/rules/`, `.agents/skills/`: what agents read
- `DESIGN.md`: every token with Light/Dark value and usage (generated) · `GAPS.md`: missing components and tokens
- `CHANGELOG.md`: component and token changes · `.github/pull_request_template.md`: change type
- `figma-plugins/studio-kit-rebrand/`: rebrand plugin (`code.js`, `manifest.json`, `README.md`)
- `scripts/check-tokens.mjs`: token guardrail · `scripts/build-tokens.mjs`: token build
- `src/components/`: the design system · `src/app/prototypes/`: screens · `src/workbench/`: the workbench ·
  `src/site/`: docs-site chrome
- `tokens/figma/`: the Figma export · `src/styles/generated/`, `src/tokens/generated.ts`: generated tokens
