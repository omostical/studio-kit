**Status: stable** — in code as `Avatar`.

Puts a face, or initials, to a person or company, so people recognise a record before they read it.

---

**When to use**
- A record belongs to someone: an owner, an assignee, a tenant, a company.
- An AI assistant takes part in the work, and should look different from the people (`orb`).

---

**Use something else**
- To show the name and a detail with it, use **Entity**.
- For several people at once, use **Avatar Group**.
- For a file or a product, use **Thumbnail**.

---

**Properties**
- **Variant** — `Image` · `Icon` · `Initials` · `Orb`
- **Type** — `Rounded` · `Square`
- **Size** — `XSmall` · `Small` · `Medium` · `Large` · `XLarge` · `XXLarge`
- **Selected** — `False` · `True`
- **Show/hide** — Status
- **Text** — Initials

---

**Guidelines**
- Use circles for people and rounded squares for organisations, so a list of both can be read by shape.
- Give it a name even when you have a photo. The initials stand in if the photo fails to load.
- Keep the dot for presence. If it also means "unread" somewhere, it means nothing anywhere.

---

**In code**

```tsx
<Avatar name="Priya Shah" src={user.photo} alt="" size="small" />
```
- Leave `variant` unset. It shows the photo, then initials, then an icon, depending on what it has.
- Use `variant="orb"` for an AI assistant.

---

**Accessibility**
- Built in: each person keeps the same colour everywhere, and a photo that fails falls back to initials.
- You add: `alt=""` beside a visible name, so it isn't read twice, and a `statusLabel` with the dot.
