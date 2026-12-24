**Status: stable** — in code as `ProgressBar`.

Shows how much of a measurable task is done.

---

**When to use**
- You know the total: a file uploading, 340 of 1,200 rows imported, a quota being used up.

---

**Use something else**
- If you can't measure it, use **Spinner**.
- For the steps of a form, use **Progress Stepper**.
- For the stage a record has reached, use **Progress Tracker**.

---

**Properties**
- **Type** — `Line` · `Circle`
- **Progress** — `0%` · `10%` · `20%` · `30%` · `40%` · `50%` · `60%` · `70%` · `80%` · `90%` · `100%` · `Success` · `Error`
- **Show/hide** — Label, Description

---

**Guidelines**
- Write the value in the reader's units: "340 of 1,200 rows" says more than "28%".
- When it fails, keep the bar where it stopped and say what to do next.

---

**In code**

```tsx
<ProgressBar label="Importing contacts" value={28} valueText="340 of 1,200 rows" />
```
- `value` runs from 0 to 100. Set `type="circle"` for a compact ring.

---

**Accessibility**
- Built in: the value and its text are announced as progress.
- You add: a `label` that names the task.
