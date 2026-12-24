**Status: stable** — in code as `CheckboxGroup`.

Lets people pick any number of options they can see all at once.

---

**When to use**
- A form asks for several answers from a short, fixed list, such as which events send an email.

---

**Use something else**
- If the list is longer than about ten, use **Multi Select**.
- If only one answer is allowed, use **Radio Group**.

---

**Properties**
- **Orientation** — `↕ Vertical` · `↔ Horizontal`

---

**Guidelines**
- Name the group with the question it answers ("Email me about").
- Order the options by how often they're picked, or A to Z when no order is obvious.

---

**In code**

```tsx
<CheckboxGroup label="Email me about">
  <Checkbox label="New enquiries" />
  <Checkbox label="Failed payments" />
</CheckboxGroup>
```
- Each `Checkbox` keeps its own state.

---

**Accessibility**
- Built in: the group label and its error are read with the options.
- You add: an error that says what to do ("Pick at least one event").
