**Status: stable** — in code as `StatusModal`.

Asks for a decision that can't be undone, or gives a result people must see.

---

**When to use**
- People are about to delete, cancel or send something for good.
- A result changes what they do next, such as a payment that went through or was refused.

---

**Use something else**
- If the action can be undone, do it and show a **Toast** with Undo.
- If people need to fill something in, use **Modal**.

---

**Properties**
- **Type** — `Negative` · `Positive` · `Information` · `Warning` · `Neutral`
- **Orientation** — `Vertical` · `Horizontal`
- **Show/hide** — Footer, Close Button

---

**Guidelines**
- Ask with the facts: "Delete 3 listings? Their enquiries go too."
- Name the action on the button: "Delete listings", never "OK" or "Yes".
- Don't confirm everything. People stop reading questions they always say yes to.

---

**In code**

```tsx
<StatusModal open={open} onOpenChange={setOpen}>
  <StatusModalContent
    type="danger"
    title="Delete 3 listings?"
    description="Their enquiries go too. You can't undo this."
    actions={<Button variant="danger" onClick={deleteListings}>Delete listings</Button>}
  />
</StatusModal>
```

---

**Accessibility**
- Built in: Danger is announced as an alert, focus stays inside, and each type has its own icon.
- You add: a description of what will be lost.
