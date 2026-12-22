**Status: stable** — in code as `Calendar`.

A month grid for picking a date or date range. Usually used inside **Date picker**; place it on its own only when the calendar is the main content.

---

**Properties**
- **Type** — `Single Date` · `Date Range` · `Date Range (Two)` · `Month` · `Year`
- **Container** — `False` · `True`
- **Predefined Options** — `False` · `True`
- **Show/hide** — Helper Text, First Month, Previous Month, Next Month, Last Month

---

**Usage guidelines**
- Make today easy to find and disable dates people can't choose.
- Days outside the current month are shown faded; they're decoration, not choices, unless the product needs them.
- In code: `Calendar value onValueChange min max isDateDisabled weekStartsOn locale helperText container yearButtons`; Type Single Date only so far (Type Month and Year are not built). Days of other months are empty cells, as in Figma.
- Type Date Range in code: `range={{ start, end }}` draws the band, and `onDayHover` previews it; `previousMonth` / `nextMonth` hide the arrows for two months side by side. DateRangePicker uses all three.

---

**Accessibility**
- Use the grid pattern: arrow keys move by day, Page Up/Down by month, Home/End to the start or end of the week.
- Announce the selected date and the visible month; give disabled dates `aria-disabled`.
