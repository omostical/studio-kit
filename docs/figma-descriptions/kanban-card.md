**Status: beta** — in code as `KanbanCard`.

Sums up one piece of work, so a whole board can be read at a glance.

---

**When to use**
- Work moves through columns: deals, repairs, applications, tasks.

---

**Use something else**
- If people compare numbers across records, use **Table**.
- For other content on a page, use **Card**.

---

**Properties**
- **Type** — `Single` · `Group`
- **Show/hide** — Details, Description, Status, Attachments, Tags, Badges, Comments, Date, Avatar

---

**Guidelines**
- Show what decides the next move: title, owner, date and the one figure that matters.
- Open the full record in a **Side Panel**, so the board stays in view.
- Leave out a field when it's empty. A column of dashes takes space and says nothing.

---

**In code**

```tsx
<KanbanCard
  title="Boiler repair, Unit 4B"
  owner={{ name: "Tom Reed" }}
  date="Due 4 March"
  onOpen={() => openTask("4b")}
  menu={<DropdownMenuItem>Move to Done</DropdownMenuItem>}
/>
```
- `KanbanCardGroup` holds several cards for one owner.
- Canter doesn't move the cards for you: add the drag and drop library you prefer.

---

**Accessibility**
- Built in: the title opens the whole card, and the counts are read with their meaning ("3 comments").
- You add: a "Move to…" action in the menu, because not everyone can drag.
