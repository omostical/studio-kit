**Status: stable** — in code as `Checkbox`.

Turns one option on or off, or selects a row, until people save.

---

**When to use**
- People agree to something, or include an option, in a form they will submit.
- People select records in a table to act on them together.

---

**Use something else**
- If the change applies the moment it's pressed, use **Switch**.
- If only one option can be true, use **Radio Group**.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Type** — `Unselected` · `Selected` · `Indeterminate`
- **Size** — `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Show/hide** — Description, Label
- **Text** — Label, Description Text

---

**Guidelines**
- Word the label as a yes: "Email me receipts", not "Don't email me". A tick on a negative makes people stop and think.
- Show the mixed state on a select-all box when only some rows are ticked.
- Keep Danger for choices with consequences, such as "Delete the history too".

---

**In code**

```tsx
<Checkbox label="Email me receipts" checked={receipts} onCheckedChange={setReceipts} />
```
- For a select-all box, set `checked="indeterminate"` while only some rows are selected.

---

**Accessibility**
- Built in: Space toggles it, pressing the label works too, and the mixed state is announced.
- You add: an `aria-label` where there is no visible label ("Select invoice 1042").
