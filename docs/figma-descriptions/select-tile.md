**Status: stable** — in code as `SelectTile`.

Compares a few options side by side when a label alone can't explain them.

---

**When to use**
- The choice deserves some thought: a plan, an account type, a template.

---

**Use something else**
- If the labels say enough, use **Radio Group** or **Checkbox Group**.
- If pressing it should start something, use **Action Tile**.

---

**Properties**
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Selected** — `False` · `True`
- **Show/hide** — Description, Entity, Suffix

---

**Guidelines**
- Give every tile the same parts in the same order, so people compare the options and not the layout.
- Lead with the difference between them. If two descriptions read the same, one is missing its point.
- Put a price or a Badge at the end of the tile, never another control.

---

**In code**

```tsx
<SelectTileGroup label="Choose a plan" type="single" value={plan} onValueChange={setPlan}>
  <SelectTile value="team" title="Team" description="Up to 10 people" suffix="£40" />
  <SelectTile value="business" title="Business" description="Unlimited people" suffix="£120" />
</SelectTileGroup>
```
- Set `type="multiple"` to let people pick several.

---

**Accessibility**
- Built in: real radio buttons or checkboxes, with the whole tile as the label.
- You add: a group `label` that asks the question ("Choose a plan").
