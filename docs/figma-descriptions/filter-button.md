**Status: stable** — in code as `FilterButton`.

A button that opens a filter and shows whether it's active, for table and list toolbars.

---

**Properties**
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Disabled` · `Active`
- **Selected** — `False` · `True`
- **Show/hide** — Prefix
- **Text** — Value

---

**Usage guidelines**
- In code: `<FilterButton label="Status" value="Open" onClear={…}>` inside `PopupTrigger asChild` or `DropdownMenuTrigger asChild`; `count` for a combined "Filters 2". With `onClear` a × inside the border replaces the chevron; it is its own button ("Clear Status filter").
- Show the active value or count in the button ("Status Open", "Filters 2"): the label stays neutral and the value is in brand.
- Offer a quick way to clear filters.

---

**Accessibility**
- Include the active state in the accessible name, and use `aria-expanded` when it opens a popover.
