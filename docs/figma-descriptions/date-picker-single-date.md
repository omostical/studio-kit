**Status: stable** — in code as `DatePicker`.

Takes one date, typed or picked from a calendar.

---

**When to use**
- The date is near today, and the day of the week helps: a due date, a viewing, a payment.

---

**Use something else**
- For a start and an end, use **Date Range Picker**.
- For a date years back, such as a birthday, use **Input**. Nobody wants to page through forty years.
- When the calendar is the main thing on the page, use **Calendar**.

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

**Guidelines**
- Let people type. It's faster than a calendar for a date they already know.
- Block the dates that can't be chosen, and say why in the helper text.

---

**In code**

```tsx
<DatePicker label="Due date" value={due} onValueChange={setDue} min={today} />
```
- The value is a `Date`, or `null` when empty. A form submits it as `2027-03-04`.
- A date that can't be read, or is out of range, gets its own error.

---

**Accessibility**
- Built in: arrow keys move by day and Page Up and Down by month. Focus returns to the field when it closes.
- You add: a `label` that says which date ("Due date").
