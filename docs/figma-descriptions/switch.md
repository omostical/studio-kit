**Status: stable** — in code as `Switch`.

Turns a setting on or off, and the change takes effect at once.

---

**When to use**
- A settings page controls something live: notifications, a feature, public access to a listing.

---

**Use something else**
- If the change waits for a Save button, use **Checkbox**.
- To switch between two views, use **Segmented Control**.

---

**Properties**
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Size** — `Large` · `Small`
- **Selected** — `False` · `True`
- **Label** — `None` · `Left` · `Right`
- **Show/hide** — Description
- **Text** — Label, Description Text

---

**Guidelines**
- Name the setting, not its state: "Weekly report", not "Weekly report is on".
- Don't put a Save button next to it. People will wonder whether the switch worked.
- Confirm first when turning it off affects other people.

---

**In code**

```tsx
<Switch
  label="Weekly report"
  description="Sent to everyone on the team, every Monday."
  checked={weekly}
  onCheckedChange={setWeekly}
/>
```

---

**Accessibility**
- Built in: Space toggles it, and its state is announced.
- You add: a `description` when the effect isn't obvious from the name.
