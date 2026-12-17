**Status: stable** — in code as `MultiSelect`.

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
- In code: `MultiSelect label options value onValueChange` (`value` is a string array, in the order picked), `display` tags · count (Figma Filled Tags / Aggregated), same field props as Input (`size appearance helperText error optional prefix`). Options are ComboBox options; picked ones show the brand check.
- Chips stay on one line, so the field keeps its height: the values that don't fit become a "+3" chip whose tooltip lists them, and pressing it shows them all until focus leaves the field.
- For values that aren't in a list (email addresses, new tags) set `allowCustomValues`: Enter, a comma or a semicolon adds the typed text, and a pasted list adds each item. Pass `validateCustomValue` to check each one and return a message that says how to fix it; a rejected value stays in the field with that message as the error.

---

**Accessibility**
- Follow the listbox pattern with `aria-multiselectable="true"`; each chip's remove button needs a label.
- Enter picks or unpicks the highlighted option and the list stays open; Backspace in an empty field removes the last value; a live region says what was added or removed.
