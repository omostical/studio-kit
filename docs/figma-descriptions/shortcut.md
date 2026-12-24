**Status: stable** — in code as `Shortcut`.

Shows the keys for an action, where people are about to do it by hand.

---

**When to use**
- An action people repeat all day has a shortcut: in a menu item, a tooltip or a search field.

---

**Properties**
- **Emphasis** — `Strong` · `Weak`
- **Symbols** — `1` · `2` · `3` · `4`

---

**Guidelines**
- Only show shortcuts that work.
- Show the keys of the device people are on: ⌘ on a Mac, Ctrl on Windows.

---

**In code**

```tsx
<Shortcut keys={["⌘", "K"]} />
```
- Use the weak style inside menus, where it sits beside a label.

---

**Accessibility**
- Built in: the symbols are read as words ("Command K").
- You add: `aria-keyshortcuts` on the control it belongs to, and the shortcut itself.
