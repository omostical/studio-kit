**Status: stable** — in code as `Tag`.

Says what kind of thing a record is, such as its team, type or topic.

---

**When to use**
- Records carry labels that people sort and recognise by: Residential, Enterprise, Urgent repairs.

---

**Use something else**
- If it changes as work moves on, use **Badge**.
- If people can press or remove it, use **Chip**.

---

**Properties**
- **Variant** — `Label` · `Icon` · `Label + Icon`
- **Color** — `Brand` · `Red` · `Pink` · `Violet` · `Purple` · `Indigo` · `Blue` · `Cyan` · `Teal` · `Green` · `Lime` · `Yellow` · `Orange`
- **Emphasis** — `Filled` · `Border`
- **Size** — `Large` · `Medium` · `Small`
- **Rounded** — `False` · `True`
- **Text** — Label
- **Swappable** — Swap Icon

---

**Guidelines**
- Pick a colour for each category and keep it. The colour only helps once people have learnt it.
- Don't use colour to suggest good or bad here. That's what Badge is for.
- Show the two or three that matter in a table, and the rest in the record.

---

**In code**

```tsx
<Tag color="violet">Residential</Tag>
```

---

**Accessibility**
- Built in: every colour keeps its text readable in light and dark.
- You add: a label that makes sense without its colour.
