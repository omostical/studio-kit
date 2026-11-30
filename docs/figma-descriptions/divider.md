**Status: stable** — in code as `Divider`.

A thin line that separates groups of content, optionally with a label. Use spacing first; add a divider only when spacing isn't enough.

---

**Properties**
- **Style** — `Solid` · `Dashed`
- **Weight** — `Thin` · `Default` · `Bold`
- **Emphasis** — `Base` · `Strong` · `Subtle`
- **Text** — `Center` · `Left` · `None`

---

**Usage guidelines**
- In code: `<Divider />` (decorative, hidden from screen readers); `label` adds text on the line; `semantic` gives a real thematic break `role="separator"`.
- Don't use dividers between every item in a list or between a heading and its content.

---

**Accessibility**
- Decorative dividers need no role; use `<hr>` or `role="separator"` only for a real thematic break.
