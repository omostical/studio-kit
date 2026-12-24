**Status: stable** — in code as `Toast`.

Confirms that something worked, then gets out of the way.

---

**When to use**
- People saved, sent, moved or deleted something and can carry on.
- You want to offer Undo in place of asking "Are you sure?".

---

**Use something else**
- If people have to fix something, use **Alert**. A message that leaves can't be acted on.
- If they must answer before going on, use **Status Modal**.

---

**Properties**
- **Emphasis** — `High` · `Low`
- **Status** — `Error` · `Info` · `Neutral` · `Positive`
- **Show/hide** — Dismiss, Action, Footer, Description, Progress Bar
- **Text** — Message

---

**Guidelines**
- Name what changed: "12 leads assigned to Priya", not "Success".
- Offer one action at most, usually Undo or View.

---

**In code**

```tsx
const { show } = useToast();

show({
  status: "positive",
  title: "12 leads assigned to Priya",
  actionLabel: "Undo",
  onAction: undo,
});
```
- Put one `ToastProvider` near the root of the app.

---

**Accessibility**
- Built in: it's announced politely, stays at least 5 seconds, and waits while people hover over it or focus it.
- You add: another way to do the action. Some people will miss it here.
