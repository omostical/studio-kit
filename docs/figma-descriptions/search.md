**Status: stable** — in code as `Search`.

Narrows a list, or finds one record, as people type.

---

**When to use**
- People know roughly what they want: a customer's name, an address, an order number.

---

**Use something else**
- To jump anywhere in the app or run an action, use **Command Menu**.
- To narrow by a known field such as status, use **Filter Button**.
- To fill in a form from a long list, use **Combo Box**.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Style** — `Border` · `Ghost`
- **Size** — `Small` · `Medium` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `True` · `False`
- **Show/hide** — Prefix 1, Suffix 1, Suffix 2
- **Text** — Label

---

**Guidelines**
- Say what it searches in the placeholder: "Search name, email or postcode".
- Show results as people type when they come back fast. Otherwise, wait for Enter.
- When nothing matches, repeat what they typed and offer to clear it.

---

**In code**

```tsx
<Search
  label="Search customers"
  placeholder="Search name, email or postcode"
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  onClear={() => setQuery("")}
/>
```

---

**Accessibility**
- Built in: it's announced as a search area, Escape clears it, and the clear button is named.
- You add: a `label` that says what it searches. It's hidden by default, but still read out.
