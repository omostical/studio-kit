**Status: stable** — in code as `Card`.

Keeps one subject and its actions together on a busy page.

---

**When to use**
- A page holds several subjects: contact details, open invoices, recent activity.
- A form or setting needs an edge, so people see where it ends.

---

**Use something else**
- If an image leads, use **Media Card**.
- For a chart, use **Chart Card**. For one number, use **Stat Card**.
- If spacing and a heading already separate it, leave the box out (`container={false}`).

---

**Properties**
- **Container** — `True` · `False`
- **Show/hide** — Header, Footer, Description

---

**Guidelines**
- Give each card one subject. If the title needs an "and", make two.
- Separate its parts with space, not lines.
- Don't put a card in a card. The second box adds an edge and no meaning.

---

**In code**

```tsx
<Card>
  <CardHeader>
    <CardTitle as="h3">Billing contact</CardTitle>
    <CardDescription>Invoices go to this person.</CardDescription>
  </CardHeader>
  <CardContent>Priya Shah, priya@example.com</CardContent>
  <CardFooter>
    <Button size="small">Change contact</Button>
  </CardFooter>
</Card>
```
- Every part is optional.

---

**Accessibility**
- Built in: the title is a real heading.
- You add: the right level with `as`: `h3` for cards inside a titled section.
