**Status: stable** — in code as `Table`.

One value for one record.

---

**Properties**
- **Type** — `Empty` · `Header →` · `← Header` · `Text` · `Checkbox` · `Status Badge` · `Tags` · `Text Input` · `Select` · `Switch` · `Progress` · `Button` · `Icon` · `Person` · `Thumbnail` · `Number` · `Payment Method`
- **Size** — `Small` · `Medium` · `Large`
- **State** — `Default` · `Hover` · `Pressed`
- **Selected** — `False` · `True`
- **Flushed Margins** — `False` · `True`
- **Show/hide** — Description, Sorting

---

**Guidelines**
- Keep one kind of content per column.
- Cut the middle of file names and IDs, because people check the ending.
- Let notes take two lines. Everything else stays on one.

---

**In code**
- Set `truncate="middle"` to keep the ending of an ID, or `wrap` to allow two lines.

---

**Accessibility**
- Built in: shortened text shows in full on hover and on keyboard focus.
