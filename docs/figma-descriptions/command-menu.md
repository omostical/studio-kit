**Status: stable** — covered by Not in Figma yet; composed from the Modal surface and Dropdown Menu rows; stable through the command menu lab and the batch 9 review (2026-12-21) until it is designed.

Takes people to any page or action by typing a few letters.

---

**When to use**
- People use the app all day and know what they want: "new invoice", "Elm Court", "settings".

---

**Use something else**
- To narrow the list on this page, use **Search**.
- To choose a value in a form, use **Combo Box**.

---

**Guidelines**
- Never make it the only way to reach something. New people don't know what to type.
- Start with recent or likely items, before anyone types.
- Add the other words people use for a thing, so "bill" finds "Invoice".

---

**In code**

```tsx
<CommandMenu>
  <CommandMenuTrigger asChild>
    <Button variant="secondary" appearance="border">Search</Button>
  </CommandMenuTrigger>
  <CommandMenuContent placeholder="Search or run an action">
    <CommandMenuGroup heading="Actions">
      <CommandMenuItem keywords={["bill"]} onSelect={newInvoice}>New invoice</CommandMenuItem>
    </CommandMenuGroup>
    <CommandMenuEmpty />
  </CommandMenuContent>
</CommandMenu>
```
- It opens with ⌘K or Ctrl+K and filters its own items.
- `keywords` are the other words people might type.

---

**Accessibility**
- Built in: arrow keys, Enter and Escape work without leaving the field, and the number of results is announced.
- You add: a visible button that opens it, for people who don't use the shortcut.
