**Status: stable** — in code as `ActionBar`.

A floating bar of actions that appears when people select items (rows in a table, files, cards) and applies the actions to that selection.

---

**Properties**
- **Type** — `Default`
- **Show/hide** — More Actions

---

**Usage guidelines**
- In code: `<ActionBar count={n} onClear={…} moreActions={…}>` with small Border Buttons as children (Danger last); it hides at 0 and announces the count.
- Show the number of selected items and a way to clear the selection.
- Keep 2–5 actions; put the rest in a "More" menu.
- On phones only one action fits beside the count: keep the most used one and move the others into "More", with the destructive one last.
- Hide it as soon as nothing is selected.

---

**Accessibility**
- Announce selection changes with a polite live region ("3 items selected").
- Make sure keyboard users can move focus to the bar after selecting.
