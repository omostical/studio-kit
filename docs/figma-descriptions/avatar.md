**Status: stable** — in code as `Avatar`.

A picture, initials or icon that represents a person or organisation. Use **Avatar Group** for several people.

---

**Properties**
- **Variant** — `Image` · `Icon` · `Initials` · `Orb`
- **Type** — `Rounded` · `Square`
- **Size** — `XSmall` · `Small` · `Medium` · `Large` · `XLarge` · `XXLarge`
- **Selected** — `False` · `True`
- **Show/hide** — Status
- **Text** — Initials

---

**Usage guidelines**
- Use a photo when you have one, initials when you don't, and the icon as a last resort.
- Circles are for people; rounded squares for organisations, teams and workspaces.
- The status dot shows presence; don't use it for anything else.
- In code, leave `variant` unset: the avatar shows the photo, falls back to initials when the photo fails to load, and to the icon when there is no name. Use `Orb` for an AI assistant.
- Initials take about 40% of the avatar at weight 500 (12px in 32, 10px in 24) and XSmall shows one letter: bigger or bolder initials crowd the circle.
- Each person gets their own soft colour: in code it comes from the name (a category colour, never red, yellow or lime, which read as status), so the same person is always the same colour. In Figma, set the matching category-subtle fill and on-subtle text.

---

**Accessibility**
- If the avatar sits next to the person's name, mark it decorative (`alt=""`); otherwise give it the person's name as alt text.
- Don't rely on the status dot's colour alone: also give the status in text or a tooltip.
