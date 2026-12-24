**Status: beta** — covered by Not in Figma yet; Button's loading spinner as its own component.

Shows that something is on its way when you can't say what shape it will take.

---

**When to use**
- A panel, a search or "Load more" takes a moment.

---

**Use something else**
- If you know the layout, use **Skeleton**.
- If you can measure it, use **Progress Bar**.
- If people pressed a button, use that **Button**'s `loading` state.

---

**Guidelines**
- Put it where the content will appear, not in the middle of the screen.
- If it often takes more than a few seconds, say what's happening beside it.

---

**In code**

```tsx
<Spinner label="Loading comments" />
```
- It takes the colour of the text around it when you set one.

---

**Accessibility**
- Built in: its label is announced once, and it stays still for people who ask for less motion.
- You add: a `label` that says what's loading, or `decorative` when the text beside it already does.
