**Status: stable** — in code as `Accordion`.

Folds long content into headings, so people open only the part they need.

---

**When to use**
- People need one or two sections of many: settings, terms, common questions, filters.

---

**Use something else**
- If the sections are equal parts people switch between, use **Tabs**.
- If everyone reads all of it, leave it open on the page.

---

**Properties**
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Expanded** — `False` · `True`
- **Contained** — `True` · `False`
- **Show/hide** — Entity, Label

---

**Guidelines**
- Write headings that say what's inside, so nobody opens four to find one.
- Never fold away an error or a required field.
- Start with everything closed, unless one section is clearly where to begin.

---

**In code**

```tsx
<AccordionGroup>
  <Accordion title="Payment terms">Invoices are due in 30 days.</Accordion>
  <Accordion title="Late fees">2% a month after the due date.</Accordion>
</AccordionGroup>
```
- An `Accordion` also works on its own, open from the start with `defaultExpanded`.

---

**Accessibility**
- Built in: each heading is a real button, and its open or closed state is announced.
- You add: the right `headingLevel` for the page.
