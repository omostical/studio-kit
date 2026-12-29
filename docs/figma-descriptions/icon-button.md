**Status: stable** — in code as `IconButton`.

Runs a familiar action from a small space, such as edit, close or more.

---

**When to use**
- Space is tight and the action repeats, as in every row of a table or the header of a panel.
- The icon is one people already read without thinking: close, search, edit, delete, more.

---

**Use something else**
- If you'd have to explain the icon, use **Button** and write the word.
- To open three or more actions on one record, put a **Dropdown Menu** behind a single More button.

---

**Properties**
- **Variant** — `Primary` · `Secondary` · `Danger` · `Inverse` · `Success`
- **Style** — `Filled` · `Border` · `Ghost`
- **Size** — `Small` · `Medium` · `Large` · `XSmall`
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Swappable** — Icon

---

**Guidelines**
- Pair it with a **Tooltip** that names the action. People check before they press something they can't read.
- Match its size to the buttons beside it, so a toolbar sits on one line.
- Keep most of them quiet (Secondary, Ghost). In a table of fifty rows, fifty strong icons hide the data.
- On touch screens use Medium or Large: XSmall is hard to hit without space around it.

---

**In code**

```tsx
<Tooltip content="Edit Unit 4B">
  <IconButton icon={<Pencil />} aria-label="Edit Unit 4B" size="small" />
</Tooltip>
```
- Icons move by themselves: they play once on press, and cross-fade when you pass a different one, as in `icon={copied ? <Check /> : <Copy />}`.
- Set `aria-busy` while a refresh runs and its icon keeps turning until the work is done.
- `iconMotion="hover"` also plays the icon on hover. Keep it for one standalone action, never a toolbar or table.

---

**Accessibility**
- Built in: a real button with a visible focus ring.
- You add: an `aria-label` that says what it does and to what ("Edit Unit 4B"). A tooltip alone isn't enough.
