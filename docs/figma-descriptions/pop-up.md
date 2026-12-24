**Status: stable** — in code as `Popup`.

Opens a small form or some detail beside the button that asked for it.

---

**When to use**
- People change one thing and carry on: a filter, a reminder, a quick note.
- A figure needs a breakdown, such as how a total was worked out.

---

**Use something else**
- For a few words of explanation, use **Tooltip**.
- For a list of actions, use **Dropdown Menu**.
- For anything longer than a few fields, use **Modal**.

---

**Properties**
- **Type** — `Action` · `Information`
- **Show/hide** — Footer, Close Button, Header

---

**Guidelines**
- Keep it to one job. If it needs tabs, it needs a Side Panel.
- Don't use it for something people mustn't lose: pressing outside closes it.

---

**In code**

```tsx
<Popup>
  <PopupTrigger asChild>
    <Button variant="secondary" appearance="border">Set reminder</Button>
  </PopupTrigger>
  <PopupContent>
    <PopupHeader title="Set reminder" />
    <PopupBody>
      <DatePicker label="Remind me on" />
    </PopupBody>
    <PopupFooter>
      <Button size="small">Save</Button>
    </PopupFooter>
  </PopupContent>
</Popup>
```

---

**Accessibility**
- Built in: focus moves in and returns to the trigger, and Escape or a press outside closes it.
- You add: a `title` that names it.
