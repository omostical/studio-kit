**Status: stable** — in code as `Table`.

A table column with its header and **Table Cell** items, for building tables of structured data.

---

**Properties**
- **Type** — `Select` · `Switch` · `Status Badge` · `Icon` · `Progress` · `Text Input` · `Checkbox` · `Actions` · `Tags` · `Text` · `Person` · `Thumbnail` · `Payment Method` · `Number` · `Empty`
- **Divider** — `False` · `True`

---

**Usage guidelines**
- Left-align text and numbers; right-align only amounts people compare down a column (prices, totals), header included.
- Let people sort columns where it's useful. The arrow sits after the label and shows on the sorted column; other sortable columns show it on hover, focus and touch screens.
- Every header sits on one line, one row of text, never wrapped.

---

**Accessibility**
- Use real `<table>` markup with `<th scope="col">`; sortable headers are buttons with `aria-sort`.
