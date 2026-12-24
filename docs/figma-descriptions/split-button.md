**Status: stable** — in code as `SplitButton`.

Runs the most likely action in one press and keeps its alternatives one press away.

---

**When to use**
- One choice is right most of the time and the others are variations of it: "Save", with "Save as draft" and "Save and add another".

---

**Use something else**
- If there is only one action, use **Button**.
- If no choice is the obvious default, use **Dropdown Menu** and let people pick.

---

**Guidelines**
- Put the action people take most often on the main part. If you can't name it, this is the wrong component.
- Keep the menu to 2-6 related actions. An unrelated action in there won't be found.
- Follow the Button guidance for variant and size.

---

**In code**

```tsx
<SplitButton
  menuLabel="More save options"
  menu={<DropdownMenuItem onSelect={saveDraft}>Save as draft</DropdownMenuItem>}
  onClick={save}
>
  Save
</SplitButton>
```

---

**Accessibility**
- Built in: the arrow is its own button, reachable by keyboard, with its menu state announced.
- You add: a `menuLabel` that names the choices, such as "More save options".
