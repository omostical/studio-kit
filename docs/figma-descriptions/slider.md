**Status: stable** — in code as `Slider`.

Sets a rough value or a range by feel, with the result in view.

---

**When to use**
- People explore more than they enter: a price range for listings, a risk threshold, a volume.

---

**Use something else**
- If the exact number matters, use **Input**.
- If there are only a few steps, use **Segmented Control** or **Radio Group**.

---

**Properties**
- **Progress** — `0%` · `10%` · `20%` · `30%` · `40%` · `50%` · `60%` · `70%` · `80%` · `90%` · `100%` · `Disabled`
- **Label** — `Side` · `Bottom` · `Inputs`
- **Show/hide** — Labels, Left Label, Right Label, Range

---

**Guidelines**
- Show the current value. A handle on a line says very little.
- Choose steps people would say out loud: £5,000 on a house price, not £137.
- Save when people let go, not while they drag.

---

**In code**

```tsx
<Slider
  label="Price"
  min={0}
  max={5000}
  step={50}
  defaultValue={[800, 1500]}
  labelPosition="inputs"
  onValueCommit={savePrice}
/>
```
- One number gives one handle, and two give a range.
- `onValueCommit` runs when people let go. Save there, not in `onValueChange`.

---

**Accessibility**
- Built in: arrow keys move it by a step, Page Up and Page Down by more, Home and End to the limits.
- You add: a `label`, and number fields beside it when some people need precision.
