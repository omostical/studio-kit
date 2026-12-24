**Status: stable** — in code as `Calendar`.

Shows a month at a time, when choosing a day is the point of the page.

---

**When to use**
- The page is about dates: booking a viewing, picking a delivery day, planning leave.

---

**Use something else**
- For a date in a form, use **Date Picker**. It has this calendar inside.

---

**Properties**
- **Type** — `Single Date` · `Date Range` · `Date Range (Two)` · `Month` · `Year`
- **Container** — `False` · `True`
- **Predefined Options** — `False` · `True`
- **Show/hide** — Helper Text, First Month, Previous Month, Next Month, Last Month

---

**Guidelines**
- Block the days that aren't available, so people don't find out after choosing.
- Show the dates next to what they affect, such as the free times on that day.

---

**In code**

```tsx
<Calendar
  value={day}
  onValueChange={setDay}
  min={today}
  isDateDisabled={(date) => date.getDay() === 0}
/>
```

---

**Accessibility**
- Built in: arrow keys move by day, Page Up and Down by month, and Home and End to the ends of the week.
- You add: text beside the calendar that says what's being booked.
