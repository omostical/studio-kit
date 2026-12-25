# Type names: plan

**Status, 2026-12-22: steps 1 and 2 are built.** The new names and the 12 roles work in code next to the old names.
Figma still has the old names (step 3), and components and screens still use them (step 4). See them at
`/prototypes/typography-lab` and on the docs site under Foundations, Type.

## Why

- The same size word means different sizes: `medium` is 40, 24, 16, 13 or 12px depending on the family.
- `strong` is weight 500 in Label, Number and Caption, and 600 in Body.
- 31 styles draw only 20 looks. `Label/Small`, `Body/Medium` and `Number/Small` are one look with three names.

## The rule

`<group>-<size>-<weight>`, for example `text-sm-medium`. Regular weight isn't written on text, and a heading's own
weight isn't written either.

1. **A size word means one size, in every group.** `md` is 16px in `text` and in `paragraph`.
2. **The group says how the text behaves, not how big it is.** `heading` for titles, `text` for anything in the
   interface, `paragraph` for text that runs over several lines (taller lines).
3. **The weight is named by its weight:** `medium` (500), `semibold` (600). Never "strong".

| Size | 2xs | xs | sm | md | lg | xl | 2xl | 3xl | 4xl | 5xl |
|---|---|---|---|---|---|---|---|---|---|---|
| Desktop | 10 | 12 | **13** | 16 | 18 | 20 | 24 | 32 | 40 | 56 |
| Phone | 12 | 14 | **16** | 18 | 18 | 18 | 20 | 24 | 26 | 32 |

`sm` is the product default. The size + weight pattern is shared by Studio Kit v1 and Frappe. Kept from v1: the
Heading group and the weight words. Different from Frappe: 10 sizes instead of 17, only the weights in use, a
heading group, and line heights on the kit's 4px steps.

## Old to new

| New | Size / line, weight | Replaces |
|---|---|---|
| `heading-5xl` | 56/56, 600 | Title/Large |
| `heading-4xl` | 40/48, 600 | Title/Medium |
| `heading-3xl` | 32/40, 600 | Title/Small |
| `heading-3xl-medium` | 32/40, 500 | Subtitle/Large |
| `heading-2xl` | 24/32, 500 | Subtitle/Medium (the app page title) |
| `heading-xl` | 20/28, 500 | Subtitle/Small |
| `text-lg` | 18/24, 400 | Label/Large, Number/Large |
| `text-lg-medium` | 18/24, 500 | Subtitle/XSmall, Label/Strong/Large, Number/Strong/Large |
| `text-md` | 16/20, 400 | Label/Medium, Number/Medium |
| `text-md-medium` | 16/20, 500 | Label/Strong/Medium, Number/Strong/Medium |
| `text-sm` | 13/20, 400 | Body/Medium, Label/Small, Number/Small |
| `text-sm-medium` | 13/20, 500 | Label/Strong/Small, Number/Strong/Small |
| `text-sm-semibold` | 13/20, 600 | Body/Strong/Medium |
| `text-xs` | 12/16, 400 | Caption/Medium, Body/Small, Number/XSmall |
| `text-xs-medium` | 12/16, 500 | Caption/Strong/Medium, Number/Strong/XSmall |
| `text-xs-semibold` | 12/16, 600 | Body/Strong/Small |
| `text-2xs` | 10/16, 400 | Caption/Small |
| `text-2xs-medium` | 10/16, 500 | Caption/Strong/Small |
| `paragraph-md` | 16/24, 400 | Body/Large |
| `paragraph-md-semibold` | 16/24, 600 | Body/Strong/Large |

Checked against `tokens/figma/styles.json`: every current style is covered once, and font, size, line height, weight
and spacing are identical on desktop. `tokens:check` compares each pair on every build. **One fix came
first:** `Label/Strong/Medium` took its line height from `Components/Control/Medium` by mistake (24px on phones); it now
uses `Font/Lineheight/500` like the others.

Number styles become a `numeric` option on the text styles (tabular digits).

In code the class keeps its prefix (`type-text-sm-medium`), so it can't be confused with Tailwind's `text-sm` or
the colour classes (`text-primary`). Component props keep `small | medium | large`: those name a control's size.

## Roles: the semantic layer

The names above are the primitives: they say what text looks like. A role says what the text is for and points to
one of them, the way `text/secondary` points to a grey.

| Role | Style | Usual colour | Helper text |
|---|---|---|---|
| `page-title` | `heading-2xl` | `text-primary` | The name of the page. One per screen, always the h1. |
| `dialog-title` | `text-md-medium` | `text-primary` | The title of a modal, side panel or popup. |
| `metric` | `heading-2xl` | `text-primary` | A key number on a card. Turn on `numeric`. |
| `section-title` | `text-md-medium` | `text-primary` | A heading for part of a page, outside a card. |
| `card-title` | `text-sm-medium` | `text-primary` | The title inside a card, tile or alert. |
| `field-label` | `text-sm-medium` | `text-primary` | The label above a form field. |
| `description` | `text-sm` | `text-secondary` | The sentence under a title that explains it. |
| `cell` | `text-sm` | `text-primary` | A value in a table or list row. |
| `table-head` | `text-xs-medium` | `text-secondary` | The heading of a table column. |
| `group-label` | `text-2xs-medium`, capitals | `text-secondary` | The small heading above a group in a menu or list. |
| `helper` | `text-xs` | `text-secondary` | Help or an error under a field. Errors use `text-status-danger`. |
| `meta` | `text-xs` | `text-secondary` | Dates, counts and other details people read last. |

Rules that keep roles from becoming today's problem again:

1. **A role never has a size word.** `label-small` failed because it mixed a job with a size. There is no
   `card-title-large`; if a title needs another size, it is another role or a primitive.
2. **Use the role if there is one, the primitive if there isn't.** Controls that come in sizes (Button, Tabs, Badge)
   use primitives inside the component, so nobody picks them by hand.
3. **A new role needs the same job in three or more places.** Otherwise the list grows until nobody reads it.
4. **A role doesn't set colour in Figma or as a class.** Text styles can't hold one, so the helper text names the usual
   colour. `Typography` starts on that colour, and `tone` changes it.

**Helper text** is written once, in `tokens/usage.json`, for the 12 roles and the 20 primitives. It goes to the
description of each Figma text style in step 3 (only `Subtitle/Large` has one today, a leftover from the base kit), to `DESIGN.md` and to the docs site.

**In Figma** a text style can't point to another text style. Roles are 12 more styles in a `Role/` folder, bound to the
same size, line height and weight variables as their primitive, and a check fails if a pair stops matching.
**In code** a role is a `Typography` variant and a class: `variant="page-title"`, `type-page-title`.

Components disagree about some of these jobs today. Moving them to the role changes how they look, so each is a
separate decision:

| Job | Today | The role would make it |
|---|---|---|
| Title of an overlay | Modal, Popup, StatusModal 20px; SidePanel 24px; Notifications 18px | 20px |
| Description under it | Modal, Card 13px; SidePanel 16px | 13px |
| Key number | StatCard 20px; ChartCard 32px | 20px |

## How nothing breaks

No old name starts with `heading`, `text` or `paragraph`, so old and new names can exist together. Each step is its
own pull request and can be undone alone.

1. **Fix the two bugs under the old names.** Give `Label/Strong/Medium` its proper line height (Figma, then export),
   and make the `type-number-*` classes turn on tabular digits, as `DESIGN.md` already says.
2. **Add the new names next to the old ones.** One map file holds old → new. `tokens:build` writes both sets of
   classes, `Typography` accepts both, and a test fails if an old name and its new one ever look different.
   `DESIGN.md` lists the new names and marks the old ones as deprecated. The roles and helper text arrive in the same
   step. Package: minor release.
3. **Rename in Figma.** Save a version first. Rename the 20 styles we keep: layers stay linked to a renamed style.
   Add the 12 role styles and every description.
   Then move layers from the 11 duplicates to the style that replaces them, and only then remove the duplicates.
   Check first whether a text style can hold tabular digits; if not, that stays a layer setting. Step 2 has to be
   released first, because the build takes its class names from Figma's.
   **Done 2026-12-22:** the 20 styles are renamed (`text/sm-medium`), and the 12 roles and all descriptions are added; restore
   "Before text style rename" in the version history to undo it. **Still to do:** the 11 duplicates and the Typography page.
4. **Move the code over in small batches,** components first, then pages, with a script that reads the same map.
   About 140 files. `Typography`'s default tag differs for some pairs (`body-medium` is a `p`, `text-sm` a `span`), so the
   script sets `as` where it would change. Compare screenshots before and after in light, dark and at 375px. Land or close open branches
   first, or they will conflict.
5. **Stop new uses of old names.** `lint:tokens` fails on an old name and prints the new one. Update `AGENTS.md`,
   `.agents/rules/screens.md` and the usage text in `tokens/usage.json`.
6. **Remove the old names in a major release,** once no project that installs the package uses them.

## Phone sizes, a separate question

`md`, `lg` and `xl` are all 18px on phones, and line heights don't grow with the text (16px text on a 20px line).
The rename keeps this as it is. It is worth its own look afterwards, because changing it changes how screens look.

## Decisions

Decided 2026-12-22:

1. **The 13px default is `sm`.**
2. **The interface group is `text`.**
3. **The medium-weight 32px heading stays,** as `heading-3xl-medium`.
4. **The 12 roles above.**

5. **The three jobs where components disagree** are aligned, at affectUI's sizes (below).

## Direction: affectUI's typography style (2026-12-22)

The user picked 20px overlay titles, 13px descriptions and 20px key numbers, then asked for affectUI's typography
style instead, because the result still looked inconsistent. Measured from its rendered components and screens:

| Job | affectUI |
|---|---|
| Page title, key number | 24/32 medium |
| Overlay, section and panel title | 15/22–24 medium |
| Card title, field label (12 in its dialog), description, body | 13/20, titles medium |
| Table heading, helper, dates | 12/16 |
| Group label | 10/16 medium, capitals |

**Decided and applied in code (2026-12-22):** `dialog-title` → `text-md-medium`, with `md` changed from 16 to 15px on
desktop; `metric` → `heading-2xl`; `group-label` → `text-2xs-medium` in capitals (menus and lists; sidebar groups stay
12px, as in affectUI); descriptions 13px. This replaces the older role targets and 16px sizes above. Phone sizes for
`md` stay at 18px.

**In Figma and exported (2026-12-22):** `Font/Size/400` (Desktop) is 15. The titles, descriptions and group labels of
Modal, Status Modal, Pop-up, Side Panel, Notifications and Dropdown Menu match the code, as do the Side Panel form
headings, notification titles and names, and the Chart Card and Media Card titles (13px medium). The two capital group
labels have no text style, because capitals detach it; they follow the same variables until the `group-label` style
exists.
