**Status: stable** — in code as `Entity`.

A building block that shows a person or object with an avatar or thumbnail, title and secondary text, used in lists, tables and menus.

---

**Properties**
- **Type** — `Icon - Subtle` · `Icon - Base` · `Icon - Strong` · `Avatar` · `Thumbnail` · `Country Flag` · `Payment` · `Logo` · `Icon - Danger`
- **Size** — `16px` · `20px` · `24px` · `32px`
- **Swappable** — Logo Type, Swap Icon

---

**Usage guidelines**
- Keep the secondary line short and useful (email, role, size).
- In code: `Entity type size icon name src thumbnailType status title description alt`. Types `icon-subtle` · `icon-base` · `icon-strong` · `icon-danger` · `avatar` · `thumbnail` · `flag` · `payment` · `logo`; sizes xsmall 16 · small 20 · medium 24 · large 32. With a `title` the graphic is decorative; on its own it needs `alt` (an avatar uses `name`).

---

**Accessibility**
- Beside its name the graphic is decorative; on its own it needs a text alternative ("France", "Visa").
