**Status: stable** — covered by Figma text styles, not a Figma component.

Sets text by the job it does, so the same kind of text looks the same on every screen.

---

**When to use**
- You're writing a title, a label, a figure or a note that isn't already inside a component.

---

**Use something else**
- If the text belongs to a **Card**, **Modal** or field, use that component's own title or label.

---

**Guidelines**
- Choose a role first (`page-title`, `helper`, `metric`), and a size only when no role fits.
- Let weight and colour set the order. Data-heavy screens don't have room for big titles.
- Use tabular figures (`numeric`) for numbers people compare.

---

**In code**

```tsx
<Typography variant="page-title">Invoices</Typography>
<Typography variant="description">Everything sent in the last 90 days.</Typography>
<Typography variant="metric" numeric>£84,600</Typography>
```
- The older names, such as `body-medium`, still work. Don't use them in new code.

---

**Accessibility**
- Built in: roles render as sensible elements. A page title is an `h1`, a card title an `h3`.
- You add: `as` when the outline of the page needs another level.
