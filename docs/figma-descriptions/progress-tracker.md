**Status: beta** — in code as `ProgressTracker`.

Shows how far a record has moved through a fixed set of stages.

---

**When to use**
- A record follows the same path every time: Applied, Checked, Approved, Moved in.

---

**Use something else**
- If people complete the steps themselves, use **Progress Stepper**.
- If you're measuring an amount, use **Progress Bar**.
- If only the current state matters, use **Badge**.

---

**Properties**
- **Type** — `In progress` · `Error` · `Completed`

---

**Guidelines**
- Name the stages in the words the team already uses.
- Mark a stage that has stopped as Danger, and say why close by.

---

**In code**

```tsx
<ProgressTracker
  label="Application status"
  stages={["Applied", "Checked", "Approved", "Moved in"]}
  current={2}
/>
```
- `current` counts from 1.

---

**Accessibility**
- Built in: it reads as "Stage 2 of 4: Checked", so it never depends on colour.
- You add: a `label` that says what's being tracked.
