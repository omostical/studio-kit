**Status: stable** — in code as `Table`.

Lets people scan, sort and act on many records at once.

---

**When to use**
- People compare the same facts across records: invoices by due date, listings by price, accounts by balance.
- People select several rows to act on together.

---

**Use something else**
- If people edit most cells as they go, use **Spreadsheet**.
- If records move through stages, use **Kanban Card** on a board.
- If people choose by picture, use **Media Card** in a grid.

---

**Guidelines**
- Put the name first and keep it in place when the table scrolls sideways. A row of figures with no name is useless.
- Order the columns by what people decide with, and leave out what they never read here.
- Align numbers to the right, so sizes can be compared by eye.
- Keep text to one line. The full value shows on hover and focus, and rows stay the same height.
- Plan for no rows, too many rows and rows still loading, not only for ten perfect ones.

---

**In code**

```tsx
<Table size="small">
  <TableHeader>
    <TableRow>
      <TableHead freeze>Tenant</TableHead>
      <TableHead numeric sort={sort} onSort={toggleSort}>Balance</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell freeze>Ada Obi</TableCell>
      <TableCell numeric>£1,450</TableCell>
    </TableRow>
  </TableBody>
</Table>
```
- You sort the rows. `TableHead` shows the direction (`sort`) and tells you when it's pressed (`onSort`).
- `freeze` keeps a column in place. Set it on the header and on every cell below it.

---

**Accessibility**
- Built in: a real table, with sortable headers that announce their direction.
- You add: row actions that name the row ("Edit Elm Court"), and an `aria-label` for each row's checkbox.
