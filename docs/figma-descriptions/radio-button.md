**Status: stable** — in code as `RadioButton`.

One option in a set where exactly one can be true.

---

**When to use**
- You need to describe an option beside its label, inside a **Radio Group**.

---

**Use something else**
- For several answers, use **Checkbox**.
- For more than about five options, use **Select**.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Type** — `Unselected` · `Selected`
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Size** — `Large` · `Small`
- **Show/hide** — Description, Label
- **Text** — Label, Description Text

---

**Guidelines**
- Never use it alone: it only makes sense beside the options it rules out.
- Keep the labels parallel ("Monthly", "Yearly"), so the difference is what people see.

---

**In code**

```tsx
<RadioGroup label="Who can see this report?" defaultValue="team">
  <RadioButton value="team" label="My team" description="8 people" />
  <RadioButton value="company" label="Everyone at the company" />
</RadioGroup>
```

---

**Accessibility**
- Built in: arrow keys move between the options of its group.
- You add: a `RadioGroup` around it. The group holds the label, the value and the error.
