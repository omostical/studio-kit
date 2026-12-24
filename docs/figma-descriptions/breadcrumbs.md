**Status: stable** — in code as `Breadcrumbs`.

Shows where a page sits, and takes people back up in one press.

---

**When to use**
- People land deep in the app from a link or a search: Portfolio / Elm Court / Unit 4B.

---

**Use something else**
- For the steps of a task, use **Progress Stepper**.
- If the app is only one level deep, the **Sidebar** already shows where people are.

---

**Properties**
- **Level** — `Root` · `2nd` · `3rd` · `4th`
- **Separator** — `Arrow` · `Slash`

---

**Guidelines**
- Place it just above the page title.
- Use the same words as the titles it links to, so people know they arrived.
- Collapse the middle of a long trail. The top and the nearest parent are the useful ends.

---

**In code**

```tsx
<Breadcrumbs>
  <BreadcrumbItem href="/portfolio">Portfolio</BreadcrumbItem>
  <BreadcrumbItem href="/portfolio/elm-court">Elm Court</BreadcrumbItem>
  <BreadcrumbItem>Unit 4B</BreadcrumbItem>
</Breadcrumbs>
```
- The last item becomes the current page by itself.
- `maxItems` folds the middle into a "…" button.

---

**Accessibility**
- Built in: it's a named navigation list, and the last item is announced as the current page.
- You add: a link on every level except the last.
