**Status: stable** — covered by Not in Figma yet; bg/surface-hover shapes (DESIGN.md: skeleton blocks); stable through the batch 10 review (2026-12-22) until it is designed.

Holds the shape of the page while its data loads, so nothing jumps.

---

**When to use**
- You know the layout before you have the data: rows of a table, a profile, a dashboard.

---

**Use something else**
- If you don't know the shape, or the wait is short, use **Spinner**.
- If you know how far along it is, use **Progress Bar**.
- If there is nothing to load, use **Empty State**.

---

**Guidelines**
- Copy the real layout: the same number of lines, the same avatar size. A skeleton that doesn't match makes the page jump twice.
- Leave out anything that's already there. Titles and buttons can show at once.

---

**In code**

```tsx
<SkeletonGroup label="Loading orders">
  <Skeleton shape="circle" size="medium" />
  <Skeleton shape="text" lines={2} />
</SkeletonGroup>
```
- Size a `rect` with `className`.

---

**Accessibility**
- Built in: `SkeletonGroup` announces its label once, and the pulse stops for people who ask for less motion.
- You add: the group, with a label that says what's loading ("Loading orders").
