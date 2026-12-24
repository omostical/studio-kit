**Status: stable** — in code as `MultiSelect`.

Collects several values in one field, without letting it grow down the page.

---

**When to use**
- A record takes many values from a long list: tags, assignees, regions.
- People paste a list, such as the email addresses of a new team.

---

**Use something else**
- If every option fits on screen, use **Checkbox Group**.
- For a single value, use **Combo Box**.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `No` · `Yes (Aggregated)` · `Yes (Tags)`
- **Show/hide** — Prefix 1, Prefix 2, Clear Button
- **Text** — Value, Placeholder

---

**Guidelines**
- Show the values as tags while they help, and switch to a count ("12 regions") when only the number matters.
- When you accept typed values, check each one as it's added and say what's wrong with the one that fails.

---

**In code**

```tsx
<MultiSelect
  label="Regions"
  options={regions}
  value={picked}
  onValueChange={setPicked}
  display="count"
  countLabel={(count) => `${count} regions`}
/>
```
- The value is an array, in the order people picked.
- Set `allowCustomValues` to accept typed or pasted values, and check each one with `validateCustomValue`.

---

**Accessibility**
- Built in: Enter adds or removes an option, Backspace removes the last value, and each change is announced.
- You add: a visible `label`.
