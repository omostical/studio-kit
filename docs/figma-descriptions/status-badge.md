**Status: stable** — in code as `Badge`.

Shows the state of a record, so people can scan a column for what needs them.

---

**When to use**
- A record is in one of a few known states: Active, Overdue, Refunded, Let agreed.

---

**Use something else**
- If it says what kind of thing it is and never changes, use **Tag**.
- If people can press it, use **Chip**.
- To show how far along it is, use **Progress Tracker**.

---

**Properties**
- **Type** — `Label` · `Icon` · `Label + Icon`
- **Status** — `Negative` · `Notice` · `Positive` · `Info` · `Neutral`
- **Emphasis** — `Low` · `High`
- **Shape** — `Square` · `Round`
- **Size** — `Small` · `Medium` · `Large`
- **Text** — Text

---

**Guidelines**
- Agree a short set of states and use the same words in the table, the filter and the record.
- Choose the colour by what it asks of people: red needs action, yellow needs watching, grey needs nothing.
- Keep it quiet (Low) in tables. Fifty solid badges all shout at once.

---

**In code**

```tsx
<Badge status="notice">Overdue</Badge>
```
- The values are `negative`, `notice`, `positive`, `info` and `neutral`.

---

**Accessibility**
- Built in: text contrast that holds in light and dark.
- You add: a word for every state. Never use colour or an icon alone.
