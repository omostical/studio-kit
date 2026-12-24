**Status: stable** — in code as `DropdownMenu`.

Keeps a record's actions behind one button until people need them.

---

**When to use**
- Every row or card has several actions, and showing them all would bury the data.
- A button needs a short list of options, such as sort order or visible columns.

---

**Use something else**
- To choose a value in a form, use **Select**.
- If one action is the obvious default, use **Split Button**.
- For anything that isn't a list, such as a small form, use **Pop-up**.

---

**Properties**
- **Type** — `Default` · `Selection`
- **Show/hide** — Search, Select All, Create

---

**Guidelines**
- Start each action with a verb: "Duplicate", "Export as CSV".
- Group related actions, and put the destructive one last and apart.
- Avoid a menu inside a menu. A second level is easy to lose with the pointer.

---

**In code**

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <IconButton icon={<MoreHorizontal />} aria-label="More actions for invoice 1042" />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="danger">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```
- Set `align="end"` for a menu at the right edge of a row or toolbar.
- For options, use `DropdownMenuCheckboxItem` or `DropdownMenuRadioItem`. For a long list, put `DropdownMenuSearch` first.

---

**Accessibility**
- Built in: arrow keys move, Enter chooses, and Escape closes it and returns to the button.
- You add: a name for an icon-only trigger that says which record it acts on ("More actions for invoice 1042").
