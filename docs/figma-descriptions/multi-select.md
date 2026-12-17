**Status: beta** — in code as `MultiSelect`.

Lets people choose several values from a list; selections show as chips in the field. Use **Checkbox Group** when all options fit on screen.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `No` · `Yes (Aggregated)` · `Yes (Tags)`
- **Show/hide** — Prefix 1, Prefix 2, Clear Button
- **Text** — Value, Placeholder

---

**Usage guidelines**
- Let people remove a selection from the field directly.
- Add search when the list is long.
- In code: `MultiSelect label options value onValueChange` (`value` is a string array, in the order picked), `display` tags · count (Figma Filled Tags / Aggregated), same field props as Input (`size appearance helperText error optional prefix`). Options are ComboBox options; picked ones show the brand check. Values must come from the list: free entry (typing new emails) is not built.

---

**Accessibility**
- Follow the listbox pattern with `aria-multiselectable="true"`; each chip's remove button needs a label.
- Enter picks or unpicks the highlighted option and the list stays open; Backspace in an empty field removes the last value; a live region says what was added or removed.
