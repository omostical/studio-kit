**Status: stable** — in code as `SegmentedControl`.

Switches how people see the same content, without leaving the card or panel.

---

**When to use**
- One set of records has 2-5 views: List or Board, Day, Week or Month.
- A card or panel has a few short sections of its own.

---

**Use something else**
- For the sections of a whole page, use **Tabs**.
- For an answer in a form, use **Radio Group**.

---

**Properties**
- **Variant** — `Full Width` · `Regular`
- **Size** — `Large` · `Small` · `Medium`
- **Type** — `Label` · `Icon`

---

**Guidelines**
- Apply the change at once. It has no Save button.
- Keep the labels short and close in length, so the control doesn't look lopsided.
- Place it directly above what it changes, inside the same card.

---

**In code**

```tsx
<SegmentedControl aria-label="View" value={view} onValueChange={setView} size="small">
  <SegmentedControlItem value="list">List</SegmentedControlItem>
  <SegmentedControlItem value="board">Board</SegmentedControlItem>
</SegmentedControl>
```
- For an icon-only item, give it `icon` and an `aria-label`.

---

**Accessibility**
- Built in: arrow keys move the selection, and each icon-only item gets a tooltip.
- You add: an `aria-label` for the control, and one for each icon-only item.
