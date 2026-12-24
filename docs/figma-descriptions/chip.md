**Status: stable** — in code as `Chip`.

Turns a quick option on or off, or holds a value people can remove.

---

**When to use**
- People narrow a list with a few short options they can combine: Pets allowed, Parking, Furnished.
- People have entered values and may take one out.

---

**Use something else**
- If nobody can press it, use **Tag**.
- If only one can be on, use **Segmented Control**.
- If the filter needs a menu, use **Filter Button**.

---

**Properties**
- **Variant** — `Primary` · `Secondary`
- **Style** — `Filled` · `Border`
- **Size** — `Small` · `Medium` · `Large`
- **State** — `Default` · `Hover` · `Focused` · `Pressed` · `Disabled`
- **Prefix type** — `Icon` · `Logo` · `Avatar`
- **Show/hide** — Suffix, Prefix
- **Text** — Label

---

**Guidelines**
- Keep each label to one or two words.
- Apply it as soon as it's pressed, and let the list answer.

---

**In code**

```tsx
<Chip pressed={parking} onPressedChange={setParking}>Parking</Chip>
<Chip onRemove={() => remove("North")}>North</Chip>
```
- Use `pressed` for a chip that turns on and off, or `onRemove` for one people can take away. Not both.

---

**Accessibility**
- Built in: on and off are announced and marked with a check. The remove button is named ("Remove Parking").
- You add: a heading or label for the group, so people know what they're choosing.
