**Status: beta** — in code as `Spreadsheet`.

Lets people correct many values in place, as fast as they can type.

---

**When to use**
- People go down a column fixing or filling values: prices, stock, rent reviews, budgets.

---

**Use something else**
- If people mostly read, use **Table**. Accidental edits are expensive.
- To edit one record in full, use **Side Panel**.

---

**Guidelines**
- Check a value when people leave the cell, and say what's wrong right there.
- Lock the columns people can't change, so they find out before typing.
- Give a column a list of options when the answers are known.

---

**In code**

```tsx
<Spreadsheet
  aria-label="Rent review"
  columns={[
    { key: "unit", header: "Unit", type: "text", readOnly: true },
    { key: "rent", header: "Rent, £ per month", type: "number" },
  ]}
  rows={rows}
  onCellChange={saveCell}
/>
```
- Check a value with `validate` on its column. Return the message to show.

---

**Accessibility**
- Built in: arrow keys move, Enter or typing edits, and Escape cancels. An invalid cell has its message announced.
- You add: an `aria-label` for the grid ("Rent review, 2027").
