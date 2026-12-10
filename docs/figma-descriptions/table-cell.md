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
- Padding: 12px each side between columns, 16px on the outer side of the first and last cells (the card's edge), 8px top and bottom. Rows are the same height whatever is in them: 40 (one line), 56 (a line and a description), 64. A description sits 2px under its label.
- Type Person / Thumbnail: in code `leading` holds the Avatar or Thumbnail, 8px before the name; the description lines up with the name, not the picture.
- Status in a table: Status Badge Small, square corners (the default inside a table).
- Text never wraps: one line per cell (plus one description line), ending in … when the column is too narrow. The name column keeps at least 160px; hide a column before squeezing it.
- A clickable name is a text link (in code `TableLink`), never a button: the row keeps its height and the name lines up with its description.
- Numbers sit on the left like text; only amounts people compare down a column (prices, totals) are right-aligned (`align="end"`).
- A missing value is an en dash in text/tertiary, never a blank cell.

---

**Accessibility**
- Row actions need labels that include the row ("Edit Adam Smith").
