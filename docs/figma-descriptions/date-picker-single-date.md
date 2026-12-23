**Status: stable** — in code as `DatePicker`.

A field for one date, with a **Calendar** popover. Use **Date picker (Date range)** for start and end dates.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Style** — `Border` · `Ghost`
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `True` · `False`
- **Show/hide** — Icon
- **Text** — Label

---

**Usage guidelines**
- Always allow typing the date as well as picking it; show the expected format.
- For dates far in the past (birth dates), typing or separate day/month/year fields work better than a calendar.
- In code: `DatePicker label value onValueChange min max isDateDisabled locale` with Input's field props. Typing accepts "Aug 17 2024", "8/17/2024" (in the locale's order) or "2024-08-17"; text that isn't a date, or is outside min/max, shows an error saying how to fix it. The form value (`name`) is the ISO date. `appearance="ghost"` puts the calendar icon first and fits the field to the date, for toolbars and headers.

---

**Accessibility**
- The field follows Input guidance; the calendar button needs a label ("Choose date").
- The calendar follows the Calendar keyboard pattern and returns focus to the field when closed.
