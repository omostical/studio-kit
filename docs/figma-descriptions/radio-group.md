**Status: stable** — in code as `RadioGroup`.

Asks for one answer and keeps every option in view.

---

**When to use**
- There are 2-5 options and comparing them helps, such as billing period or who can see a report.

---

**Use something else**
- For a longer list, use **Select**.
- If each option needs a picture, a price or a paragraph, use **Select Tile**.
- To change a view outside a form, use **Segmented Control**.

---

**Properties**
- **Orientation** — `↕ Vertical` · `↔ Horizontal`

---

**Guidelines**
- Start with the safest or most common option selected, unless people must decide for themselves.
- Stack the options. In a row, it's hard to see which circle belongs to which label.

---

**In code**

```tsx
<RadioGroup label="Billing period" value={period} onValueChange={setPeriod}>
  <RadioButton value="monthly" label="Monthly" />
  <RadioButton value="yearly" label="Yearly" />
</RadioGroup>
```

---

**Accessibility**
- Built in: arrow keys move the choice, and the label and error are read with the group.
- You add: a visible `label` that asks the question.
