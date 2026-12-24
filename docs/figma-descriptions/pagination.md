**Status: stable** — in code as `Pagination`.

Moves through a long list a page at a time, so people can find their place again.

---

**When to use**
- People work through records and come back to them: invoices, orders, an audit log.

---

**Use something else**
- If the latest items matter most, as in a feed, use a "Load more" **Button**.
- If people are looking for one record, give them **Search** first.

---

**Properties**
- **Type** — `More numbers` · `Overflow` · `Less numbers`
- **Show/hide** — Rows per page

---

**Guidelines**
- Show the total. "Page 3 of 48" tells people to filter instead.
- Give each page its own address, so a colleague can open the same one.
- Go back to page 1 when the page size or a filter changes.

---

**In code**

```tsx
<Pagination page={page} pageCount={48} getPageHref={(p) => `?page=${p}`} linkAs={Link} />
```
- `getPageHref` makes each page a real link. For pages that live in state, use `onPageChange`.
- Set `rowsPerPage` to show the page size control, and `type="overflow"` when there are hundreds of pages.

---

**Accessibility**
- Built in: every page button is named, and the current page is announced.
- You add: an `aria-label` for each when a screen has two ("Invoices pages").
