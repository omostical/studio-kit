**Status: stable** — in code as `DropdownMenu`.

A list of actions or options that opens from a button ("More", user menu, Split Button). Use **Single Select** to choose a value in a form.

---

**Properties**
- **Type** — `Default` · `Selection`
- **Show/hide** — Search, Select All, Create

---

**Usage guidelines**
- Group related items and separate groups with dividers.
- Put destructive actions last, in Danger style.
- Keep it short; avoid more than one level of submenu.
- In code: `DropdownMenuItem` for actions (`variant="danger"` for destructive), `DropdownMenuRadioItem` / `DropdownMenuCheckboxItem` for options, `DropdownMenuLabel` and `DropdownMenuSeparator` for groups, `DropdownMenuSearch` first for long lists.
- Placement: the menu opens 6px below its trigger. Align it to the trigger edge nearest the page edge: `align="end"` for a More button at the end of a row or toolbar, `start` (default) otherwise. The trigger stays pressed while the menu is open.
- Panel and items nest their corners: Container/lg (12) panel with 4px padding holds Control/lg (8) items. Dividers stop 6px short of the panel sides. Shortcuts are plain grey text (Shortcut Emphasis=Weak), never boxed keys.

---

**Accessibility**
- Follow the ARIA menu pattern: the trigger has `aria-haspopup` and `aria-expanded`; arrow keys move, Enter activates, Escape closes and returns focus to the trigger.
