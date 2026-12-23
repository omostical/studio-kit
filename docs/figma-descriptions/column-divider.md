**Status: beta** — in code as `Table`.

The vertical line between table columns. The Freeze types mark the edge of frozen (sticky) columns, with a shadow while the table scrolls. Used inside **Column**, not on its own.

---

**Properties**
- **Type** — `Default` · `Freeze` · `Freeze (Scrolling)`

---

**Usage guidelines**
- In code: `freeze` on a column's `TableHead` and `TableCell`s; the divider switches to Freeze (Scrolling) when the table scrolls.
- Use `Freeze` after the last frozen column and `Freeze (Scrolling)` once the content scrolls under it.
