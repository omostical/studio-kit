**Status: stable** — in code as `Alert`.

Explains a problem or a change right next to what it affects.

---

**When to use**
- Something about this form, card or section needs attention, and the message should stay until it's dealt with.

---

**Use something else**
- If it's about the whole account or app, use **System Alert**.
- If it only confirms what people just did, use **Toast**.
- If one field is wrong, use that field's own error.

---

**Properties**
- **Status** — `Error` · `Warning` · `Success` · `Info`
- **Position** — `Horizontal` · `Vertical`
- **Show/hide** — Actions, Dismiss, Message
- **Text** — Message Text

---

**Guidelines**
- Say what happened, then what to do: "Payment failed. Update the card to try again."
- Add the action that fixes it, when there is one.
- Combine alerts that share a space. Three in a row read as noise.

---

**In code**

```tsx
<Alert
  status="error"
  title="Payment failed"
  description="The card has expired. Update it to try again."
  actionLabel="Update card"
  onAction={openCard}
/>
```
- For an alert across the whole page, set `position="vertical"`, so the text has room on a phone.

---

**Accessibility**
- Built in: each status has its own icon shape, so it never depends on colour.
- You add: words that carry the status, and the right heading level (`titleAs`) for the page.
