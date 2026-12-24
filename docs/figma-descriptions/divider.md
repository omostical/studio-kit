**Status: stable** — in code as `Divider`.

Marks a break between groups when space alone doesn't.

---

**When to use**
- Two groups sit too close for space to separate them, as in a toolbar or a dense list.
- Two routes need a word between them, such as "or" between ways to sign in.

---

**Use something else**
- Try more space first. It separates without adding anything to look at.

---

**Properties**
- **Style** — `Solid` · `Dashed`
- **Weight** — `Thin` · `Default` · `Bold`
- **Emphasis** — `Base` · `Strong` · `Subtle`
- **Text** — `Center` · `Left` · `None`

---

**Guidelines**
- Don't draw one after every item, or between a heading and its content. When everything is divided, nothing is grouped.

---

**In code**

```tsx
<Divider label="or" />
```

---

**Accessibility**
- Built in: it's hidden from screen readers unless you ask for a real separator (`semantic`).
