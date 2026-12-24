**Status: stable** — in code as `TextArea`.

Takes an answer that needs more than a line, such as a note, a reason or a reply.

---

**When to use**
- People write in sentences: a call note, an inspection comment, the reason for a refund.

---

**Use something else**
- For a name, an amount or an email, use **Input**.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Size** — `Small` · `Medium` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `False` · `True`
- **Show/hide** — Formatting Bar, Scroll Bar
- **Text** — Label

---

**Guidelines**
- Set its height to the answer you hope for. A two-line box gets a two-line answer.
- Say what a good answer includes in the helper text, where it stays visible as people type.
- If there's a limit, show how much is left before people reach it.

---

**In code**

```tsx
<TextArea
  label="Reason for refund"
  helperText="The customer won't see this."
  rows={4}
/>
```
- It takes the same label, help and error props as Input.

---

**Accessibility**
- Built in: the label, helper text and error are tied to the field.
- You add: an error that says how to fix the problem.
