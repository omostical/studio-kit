**Status: stable** — covered by Input and Select (label, optional, helperText, error props).

A label, a control, and the help or error that goes with it.

---

**Properties**
- **Type** — `Text Input` · `Number Input` · `Text Area` · `Single Select` · `Multi Select` · `Combo Box` · `Checkbox Group` · `Radio Button Group` · `Single Date` · `Date Range` · `File Upload` · `Filter Chip` · `Chips`
- **Status** — `Default` · `Error`
- **Orientation** — `↕ Vertical` · `↔ Horizontal`
- **Show/hide** — Helper Text, Error Message, Label

---

**Guidelines**
- Stack the label above the field. Labels to the side only suit wide settings pages.
- Mark the optional fields. If most are optional, ask for fewer.
- Say how to fix an error, not only that there is one: "Enter a date after 1 March."

---

**In code**
- It's built into every field. Set `label`, `helperText`, `error` and `optional` on the field itself.

---

**Accessibility**
- Built in: the label, help and error are all read with the field.
