**Status: stable** — in code as `Tooltip`.

Names an icon, or shows text that was cut off, when people point at it or focus it.

---

**When to use**
- An icon-only button needs its name.
- A cell or label is shortened and the full value matters.

---

**Use something else**
- If it holds a link, a button or more than a sentence, use **Pop-up**.
- If people need it to finish the task, put it on the page as helper text.

---

**Properties**
- **Variant** — `Default` · `Inverse`
- **Size** — `Medium` · `Small`
- **Alignment** — `Right` · `Bottom` · `Top` · `Left`
- **Description** — `False` · `True`
- **Show/hide** — Arrow
- **Text** — Label, Description Text

---

**Guidelines**
- Keep it to a few words, without a full stop.
- Don't repeat a label people can already read.
- Assume some people never see it. Touch screens have no hover.

---

**In code**

```tsx
<Tooltip content="Export as CSV">
  <IconButton icon={<Download />} aria-label="Export as CSV" />
</Tooltip>
```

---

**Accessibility**
- Built in: it opens on keyboard focus as well as hover, and Escape closes it.
- You add: a trigger that can take focus, such as a button.
