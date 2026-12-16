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
- In code: text stays on one line; past 320px (or a fixed column width) it ends in … and shows whole in a tooltip on hover and keyboard focus. `truncate="middle"` keeps the ending (file names, IDs); `wrap` allows two lines for notes.
- Only the first column (the row's name) uses text/body; detail columns use text/secondary, so the name is what the eye finds first.

---

**Accessibility**
- Row actions need labels that include the row ("Edit Adam Smith").
