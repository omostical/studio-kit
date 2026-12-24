**Status: stable** — in code as `FilterButton`.

Changes one filter and shows, without opening it, that the filter is on.

---

**When to use**
- A table or board has more records than people can scan, and they narrow it by status, owner or date.
- People share a screen or come back to it, and need to see why some records are missing.

---

**Use something else**
- To switch between a few fixed views of one list (All, Overdue, Paid), use **Tabs** in the Pill variant.
- To let people turn several short options on and off in place, use **Chip**.

---

**Properties**
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Disabled` · `Active`
- **Selected** — `False` · `True`
- **Show/hide** — Prefix
- **Text** — Value

---

**Guidelines**
- Show the value in the button ("Status Open"), so nobody has to open it to check.
- Use a count for a combined button ("Filters 2").
- Make clearing as quick as setting. A forgotten filter looks like missing data.

---

**In code**

```tsx
<Popup>
  <PopupTrigger asChild>
    <FilterButton label="Status" value={status} onClear={() => setStatus(undefined)} />
  </PopupTrigger>
  <PopupContent>
    <PopupBody>{statusOptions}</PopupBody>
  </PopupContent>
</Popup>
```
- It works the same way inside `DropdownMenuTrigger`.
- Use `count` in place of `value` for a combined "Filters 2".

---

**Accessibility**
- Built in: the clear button is separate and named ("Clear Status filter"), and the open state is announced.
- You add: a short `label` that names the column people know.
