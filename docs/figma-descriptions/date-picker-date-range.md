**Status: stable** — in code as `DateRangePicker`.

Sets a period, with the ones people use most a press away.

---

**When to use**
- Everything on the screen depends on a period: a report, a statement, a booking.

---

**Use something else**
- For a single date, use **Date Picker**.

---

**Properties**
- **Size** — `Medium` · `Small` · `Large`

---

**Guidelines**
- Offer the presets your screen is read by. Finance teams think in quarters, support teams in the last 7 days.
- Say the limits before people reach them ("Up to 12 months").

---

**In code**

```tsx
<DateRangePicker
  label="Period"
  value={period}
  onValueChange={setPeriod}
  presets={lastDaysPresets(7, 30, 90)}
/>
```
- The value is `{ start, end }`.
- Without `presets` you get Today to This year. Set `presets={false}` for none.

---

**Accessibility**
- Built in: both halves are named ("Period, start date"), and the chosen range is announced.
- Built in: an end before the start is explained, not just refused.
- You add: a `label` for the period.
