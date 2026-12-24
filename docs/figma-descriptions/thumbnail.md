**Status: stable** — in code as `Thumbnail`.

Shows what a file is, or a glimpse of it, before anyone opens it.

---

**When to use**
- Files or images sit in a list: contracts, floor plans, receipts, product photos.

---

**Use something else**
- For a person or company, use **Avatar**.
- For an image that leads the card, use **Media Card**.

---

**Properties**
- **Type** — `Icon` · `Image` · `Logo` · `Text` · `PDF` · `Spreadsheet` · `Document` · `Video` · `Picture`
- **Size** — `24px` · `16px` · `20px` · `40px` · `32px`
- **Swappable** — Swap Icon

---

**Guidelines**
- Use the real image when you have one, and the file type when you don't.
- Keep one size per list, so the names line up.

---

**In code**

```tsx
<Thumbnail type="pdf" />
<Thumbnail src="/plans/unit-4b.png" size="large" alt="Floor plan of Unit 4B" />
```

---

**Accessibility**
- Built in: it falls back to a picture icon if the image fails.
- You add: `alt` only when the file's name isn't beside it.
