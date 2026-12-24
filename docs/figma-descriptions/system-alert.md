**Status: stable** — in code as `SystemAlert`.

Tells everyone something that affects the whole app or account.

---

**When to use**
- Planned maintenance, an outage, a failed renewal, an account in test mode.

---

**Use something else**
- If it concerns one part of a page, use **Alert**.
- If it's news for one person, use **Notifications**.

---

**Properties**
- **Status** — `Negative` · `Notice` · `Positive` · `Info` · `Neutral`
- **Emphasis** — `Low` · `High`
- **Show/hide** — Dismissible, Action
- **Text** — Message

---

**Guidelines**
- Show one at a time, the most urgent first.
- Say when it ends or what to do: "Payments are paused until 14:00."
- Let people dismiss it, unless ignoring it would cost them something.

---

**In code**

```tsx
<SystemAlert
  status="warning"
  message="Payments are paused for maintenance until 14:00."
  actionLabel="See status"
  onAction={openStatus}
/>
```
- Place it above the page header.

---

**Accessibility**
- Built in: it's announced politely by default, and the text stays readable on every status in light and dark.
- You add: `role="alert"`, only when it can't wait.
