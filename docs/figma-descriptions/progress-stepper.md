**Status: stable** — in code as `ProgressStepper`.

Shows the steps of a task, the one people are on and how many are left.

---

**When to use**
- A task takes 3-7 screens in a set order: opening an account, listing a property, importing contacts.

---

**Use something else**
- If the steps can be done in any order, use **Tabs**.
- To show a record's stage, use **Progress Tracker**.
- For a page's place in the app, use **Breadcrumbs**.

---

**Properties**
- **Size** — `Small`
- **Position** — `Vertical` · `Horizontal`

---

**Guidelines**
- Name each step by what people do there: "Add tenants", not "Step 2".
- Let people go back to finished steps without losing their answers.
- Mark the step that needs fixing, so they don't have to look for it.

---

**In code**

```tsx
<ProgressStepper aria-label="List a property">
  <ProgressStep type="completed" label="Address" href="/new/address" />
  <ProgressStep type="active" label="Photos" />
  <ProgressStep type="incomplete" label="Price" />
</ProgressStepper>
```
- Give finished steps an `href` or `onClick`, so people can go back.

---

**Accessibility**
- Built in: it's an ordered list, with each step's state in words and the current step announced.
- You add: focus on the new step's heading when people move on.
