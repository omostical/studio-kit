**Status: stable** — in code as `DateRangePicker`.

A field for a start and end date, with a two-month **Calendar** popover and optional preset ranges ("Last 7 days").

---

**Properties**
- **Size** — `Medium` · `Small` · `Large`

---

**Usage guidelines**
- Offer presets for common ranges.
- Prevent end dates before the start date and explain any limits.
- In code: `DateRangePicker label value onValueChange presets min max` with Input's field props; value is `{ start, end }`. The first day picked is the start, the second the end (an earlier day moves the start); a preset applies at once. Default presets are Figma's Today … This year; `lastDaysPresets(7, 30, 90)` adds reporting windows; `presets={false}` hides them. Two months side by side from 640px wide, one on phones.

---

**Accessibility**
- Label both dates ("Start date", "End date") and announce the selected range.
- Each half is named by the field label plus "Start date" / "End date"; typing an end before the start says "Choose an end date on or after …". After picking, a live region says "Nov 20, 2026 to Dec 9, 2026 selected." The popover returns focus to the start date.
