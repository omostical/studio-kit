**Status: stable** — in code as `ComboBox`.

Finds one value in a long list by typing part of its name.

---

**When to use**
- The list is too long to scroll: customers, properties, countries, accounts.

---

**Use something else**
- For a short list, use **Select**.
- To pick several, use **Multi Select**.
- To filter what's on the page, use **Search**.

---

**Properties**
- **Variant** — `Primary` · `Danger`
- **Style** — `Border` · `Ghost`
- **Size** — `Medium` · `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Active` · `Disabled`
- **Filled** — `True` · `False`
- **Show/hide** — Prefix 1, Prefix 2
- **Text** — Value

---

**Guidelines**
- Add a second line when names repeat. Two people called Sam Lee need an email or a city beside them.
- Say what to do when nothing matches ("No customer found. Check the spelling"), not only that nothing did.

---

**In code**

```tsx
<ComboBox
  label="Customer"
  options={[
    { value: "c1", label: "Sam Lee", description: "sam@kestrel.io" },
    { value: "c2", label: "Sam Lee", description: "sam@harbor.co" },
  ]}
  value={customer}
  onValueChange={setCustomer}
/>
```
- The value always comes from the list. Text that matches nothing is put back when people leave the field.
- Clearing the field gives you `null`.

---

**Accessibility**
- Built in: arrow keys, Enter and Escape work from the field, and the number of results is announced.
- You add: a visible `label`.
