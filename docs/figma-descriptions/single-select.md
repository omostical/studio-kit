**Status: stable** — in code as `Select`.

Picks one value from a list people can read at a glance.

---

**When to use**
- A form field has about 5 to 15 known answers, such as currency, role or priority.

---

**Use something else**
- If people would rather type than scroll, use **Combo Box**.
- If there are five options or fewer and seeing them all helps, use **Radio Group**.
- To run actions, use **Dropdown Menu**.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Style** — `Border` · `Ghost`
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `True` · `False`
- **Show/hide** — Prefix 1, Prefix 2, Clear Button
- **Text** — Label

---

**Guidelines**
- Set a default when one answer is right for most people. Use a placeholder ("Select a currency") only when it isn't.
- Put options in the order people think in: by size, by step or A to Z.

---

**In code**

```tsx
<Select label="Currency" value={currency} onValueChange={setCurrency}>
  <SelectItem value="gbp">Pound sterling</SelectItem>
  <SelectItem value="eur">Euro</SelectItem>
</Select>
```

---

**Accessibility**
- Built in: arrow keys, typing to jump to an option, and Escape to close.
- You add: a visible `label`. The placeholder disappears once a value is picked.
