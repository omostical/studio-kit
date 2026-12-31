**Status: beta** — in code as `ActionTile`.

Starts something big, or opens a place, from a tile that has room to explain itself.

---

**When to use**
- A home or setup screen offers a few starting points: "Import listings", "Create a project", "Connect a bank".

---

**Use something else**
- To choose an option and keep it selected, use **Select Tile**.
- For everyday navigation, use **Sidebar**.
- For an action beside content people are already working on, use **Button**.

---

**Properties**
- **Style** — `Border` · `Filled`
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Show/hide** — Description, Entity, Icon Button
- **Text** — Description Text

---

**Guidelines**
- Offer a handful. Ten tiles are a menu that takes up a page.
- Start each title with a verb and use the description for what happens next.

---

**In code**

```tsx
<ActionTile
  title="Import contacts"
  description="From a CSV file, in about a minute."
  href="/import"
/>
```
- Use `href` to go somewhere or `onClick` to start something.
- The icon in `entity` moves by itself on press. The arrow nudges on hover; with no `entity`, it is what moves on press.

---

**Accessibility**
- Built in: the whole tile is one button or link, so it is a single stop for the keyboard.
- You add: nothing inside that can be pressed. A control in a control can't be reached.
