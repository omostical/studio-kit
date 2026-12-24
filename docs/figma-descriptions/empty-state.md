**Status: stable** — covered by Not in Figma yet; composed from text styles and an icon tile; stable through the batch 10 review (2026-12-22) until it is designed.

Explains why there's nothing here, and what to do about it.

---

**When to use**
- A list is new and has no records yet.
- A search or filter found nothing.

---

**Use something else**
- If the data failed to load, use **Alert** and offer to try again.
- If it's still loading, use **Skeleton**.

---

**Guidelines**
- Tell the two cases apart. "No invoices yet" needs a way to add one. "No results for 'acme'" needs a way back.
- Offer one action that fills the space: "Add customer", or "Clear filters".
- Skip the joke. People see this when they're stuck.

---

**In code**

```tsx
<EmptyState
  icon={<FileText />}
  title="No invoices match 'acme'"
  description="Check the spelling, or clear the filters."
  action={
    <Button variant="secondary" appearance="border" onClick={clearFilters}>
      Clear filters
    </Button>
  }
/>
```
- Use the small size inside a card or table, and the large one for a whole page.
- Make the action Primary when there's nothing yet, and Secondary with a border when a filter found nothing.

---

**Accessibility**
- Built in: the title is a real heading, and the icon is skipped by screen readers.
- You add: the heading level (`titleAs`) that fits the page.
