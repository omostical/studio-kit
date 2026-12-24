**Status: stable** — in code as `Entity`.

Identifies a person or thing in a row: a picture, its name and one useful detail.

---

**When to use**
- It's the first column of a table, a list of people, or the option in a menu.

---

**Use something else**
- For the picture alone, use **Avatar** or **Thumbnail**.
- For more than one line of detail, use a **Card**.

---

**Properties**
- **Type** — `Icon - Subtle` · `Icon - Base` · `Icon - Strong` · `Avatar` · `Thumbnail` · `Country Flag` · `Payment` · `Logo` · `Icon - Danger`
- **Size** — `16px` · `20px` · `24px` · `32px`
- **Swappable** — Logo Type, Swap Icon

---

**Guidelines**
- Choose the detail that tells two similar records apart: an email, a postcode, the last four digits.
- Keep the same detail down a whole column.

---

**In code**

```tsx
<Entity type="avatar" name="Priya Shah" title="Priya Shah" description="priya@example.com" />
```
- `type` sets the picture: a person, a file, a flag, a payment method, a logo or an icon.

---

**Accessibility**
- Built in: beside its name, the picture is skipped by screen readers.
- You add: `alt` when it stands without a name ("Visa", "France").
