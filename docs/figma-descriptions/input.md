**Status: stable** — in code as `Input`.

Takes one short answer that people type, such as a name, an amount or a postcode.

---

**When to use**
- The answer fits on one line and you can't list it in advance.
- People know the value already and typing is the quickest way to give it, as with an email or a date of birth.

---

**Use something else**
- For more than a line, use **Text Area**.
- If you know the possible answers, use **Select**, or **Combo Box** for a long list.
- For a date near today, use **Date Picker**.
- To narrow a list, use **Search**.

---

**Guidelines**
- Keep the label in view. A placeholder disappears as soon as people type, along with whatever it said.
- Show a format in the placeholder ("name@company.com"), and put anything people need while typing in the helper text.
- Size the field to the answer. A postcode in a full-width field makes people wonder what's missing.
- Show the unit in the field ("£", "per month"), so people type only the number.
- Mark the optional fields. If most are optional, ask for fewer.
- Say how to fix a mistake: "Enter the 16-digit number on the front of the card."

---

**In code**

```tsx
<Input
  label="Monthly rent"
  prefix="£"
  helperText="Before bills"
  error={error}
/>
```

- `error` takes the message. It replaces the helper text and marks the field.
- Size the field with `wrapperClassName`. `className` styles the text inside it.

---

**Accessibility**
- Built in: the label, helper text and error are tied to the field and read with it.
- Built in: a focus ring that is darker than the hover one.
- You add: the right `type`, `inputMode` and `autoComplete`, so phones show the right keyboard and browsers can fill the field in.

---

**Known issues**
- ⚠️ Mobile mode still uses the base kit's fonts (Inter) (Figma Starter plan limit).
