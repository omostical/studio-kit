**Status: beta** — in code as `SelectTile`.

A large selectable card for choosing between a few options that need more explanation (plans, templates, account types). Use **Radio Group** or **Checkbox Group** for simple options.

---

**Properties**
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Selected** — `False` · `True`
- **Show/hide** — Description, Entity, Suffix

---

**Usage guidelines**
- In code: `<SelectTileGroup label type="single" | "multiple" value onValueChange>` around `<SelectTile value title description entity suffix>`; tiles are real radios or checkboxes.
- Keep tiles the same size and structure so they're easy to compare.

---

**Accessibility**
- Build tiles as radios or checkboxes (or `role="radio"`) so selection is announced; the whole tile is the label.
