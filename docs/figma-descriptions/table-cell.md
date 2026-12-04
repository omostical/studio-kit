**Status: stable** — in code as `Table`.

One cell of a table: text, number, badge, avatar, actions and other content types.

---

**Properties**
- **Type** — `Empty` · `Header →` · `← Header` · `Text` · `Checkbox` · `Status Badge` · `Tags` · `Text Input` · `Select` · `Switch` · `Progress` · `Button` · `Icon` · `Person` · `Thumbnail` · `Number` · `Payment Method`
- **Size** — `Small` · `Medium` · `Large`
- **State** — `Default` · `Hover` · `Pressed`
- **Selected** — `False` · `True`
- **Flushed Margins** — `False` · `True`
- **Show/hide** — Description, Sorting

---

**Usage guidelines**
- Keep one kind of content per column and truncate long text with a tooltip.
- Only the first column (the row's name) uses text/body; detail columns use text/secondary, so the name is what the eye finds first.
- Padding: 12px each side between columns, 16px on the outer side of the first and last cells (the card's edge), 8px top and bottom; the row height is a minimum. A description sits 2px under its label.
- Type Person / Thumbnail: in code `leading` holds the Avatar or Thumbnail, 8px before the name; the description lines up with the name, not the picture.
- Status in a table: Status Badge Small, square corners (the default inside a table).
- Text never wraps: one line per cell (plus one description line), ending in … when the column is too narrow. The name column keeps at least 160px; hide a column before squeezing it.

---

**Accessibility**
- Row actions need labels that include the row ("Edit Adam Smith").
