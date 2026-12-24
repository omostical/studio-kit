**Status: stable** — in code as `SidePanel`.

Opens a record beside the list, so people can check one without losing their place.

---

**When to use**
- People go through records one after another: leads, tickets, applications.
- A task needs the page as reference, such as filters or a longer edit.

---

**Use something else**
- If the task must be finished first, use **Modal**.
- If people will link to it or spend an hour there, give the record its own page.

---

**Properties**
- **Size** — `Small` · `Medium` · `Large`
- **Type** — `Details` · `Form` · `Task`
- **Show/hide** — Footer

---

**Guidelines**
- Show in the title which record is open.
- Let people step to the next and previous record without closing it. That's what saves the time.
- Keep the main action in the footer, where it stays while the details scroll.

---

**In code**

```tsx
<SidePanel open={open} onOpenChange={setOpen}>
  <SidePanelContent size="medium">
    <SidePanelHeader title="Kestrel Analytics" description="Lead, added today" />
    <SidePanelBody type="details">{details}</SidePanelBody>
    <SidePanelFooter>
      <Button>Assign to me</Button>
    </SidePanelFooter>
  </SidePanelContent>
</SidePanel>
```
- `SidePanelKeyboardFooter` adds next and previous, with the arrow keys that do the same.

---

**Accessibility**
- Built in: focus moves in and returns when it closes, and Escape closes it.
- You add: a `title` that names the record.
