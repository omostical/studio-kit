**Status: stable** — in code as `ComboBox`.

A text field with a filtered list of options, for choosing from long lists (countries, people, products) by typing. Use **Single Select** for short lists that don't need search.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Style** — `Border` · `Ghost`
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `True` · `False`
- **Show/hide** — Prefix 1, Prefix 2
- **Text** — Value

---

**Usage guidelines**
- Start filtering after the first character and highlight the matching part.
- Say clearly whether free text is allowed or a value must be picked from the list.
- Show an empty state when nothing matches.
- In code: `ComboBox label options value onValueChange` with `options` of `{ value, label, description, icon, disabled }`; same field props as Input (`size appearance helperText error optional prefix`). The value must come from the list; unmatched text is put back on blur, and the clear button sets `null`.

---

**Accessibility**
- Follow the ARIA combobox pattern: `role="combobox"`, `aria-expanded`, `aria-activedescendant`; arrow keys move through options, Enter selects, Escape closes.
- Announce the number of results with a live region.
