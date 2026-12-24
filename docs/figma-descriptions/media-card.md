**Status: stable** — in code as `MediaCard`.

Leads with a picture, for things people choose by eye.

---

**When to use**
- The image is the information: properties, products, templates, video clips.

---

**Use something else**
- If the image is decoration, use **Card**.
- If people compare figures, use **Table**.

---

**Properties**
- **Ratio** — `16:9` · `1:1` · `21:9`
- **Container** — `True` · `False`
- **Show/hide** — Header, Description

---

**Guidelines**
- Use one ratio across a grid, and crop to it. Mixed heights make it hard to scan.
- Put the deciding fact under the title: the price, the length, the date.
- Give it one clear destination.

---

**In code**

```tsx
<MediaCard
  ratio="16:9"
  src="/listings/elm-court.jpg"
  alt="Living room with two tall windows"
  title="Elm Court, 4B"
  meta="£1,450 a month"
  href="/listings/elm-court-4b"
/>
```

---

**Accessibility**
- Built in: the picture, title and details stay in reading order.
- You add: `alt` that says what the picture shows, or `alt=""` if it adds nothing to the title.
