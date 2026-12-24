**Status: stable** — in code as `ActionBar`.

Applies one action to every record people have selected.

---

**When to use**
- People tick several rows, files or cards and want to assign, export or archive them together.

---

**Use something else**
- For actions on a single record, use a **Dropdown Menu** in its row.
- For actions on the whole page, put a **Button** in the page header.

---

**Properties**
- **Type** — `Default`
- **Show/hide** — More Actions

---

**Guidelines**
- Show the number selected and a way to clear it. "Delete 40 invoices" should never be a surprise.
- Offer the 2-5 actions people use most, and move the rest into More.
- On phones only one action fits beside the count. Keep the most used one, with the destructive one last in More.

---

**In code**

```tsx
<ActionBar
  count={selected.length}
  onClear={() => setSelected([])}
  moreActions={<DropdownMenuItem variant="danger">Delete</DropdownMenuItem>}
>
  <Button size="small" variant="secondary" appearance="border">Assign</Button>
</ActionBar>
```

---

**Accessibility**
- Built in: the count is announced as the selection changes, and the bar hides at zero.
- You add: a confirmation before an action that can't be undone.
