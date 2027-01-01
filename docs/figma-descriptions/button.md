**Status: stable** — in code as `Button`.

Runs the action people came to this screen to take.

---

**When to use**
- People need to do something: save a change, send an invoice, book a viewing.
- One action matters more than the rest and has to stand out.

---

**Use something else**
- To go to another page, use **Link Button**.
- If the icon says it all and space is tight, use **Icon Button**.
- If the main action has close alternatives, use **Split Button**.
- For three or more actions on one record, use **Dropdown Menu**.

---

**Choosing a variant**
- `Primary`: the one action this section exists for. Use one per section.
- `Secondary`: the supporting actions beside it, such as Cancel or Export.
- `Danger`: removes or cancels something. Ask first, or offer Undo.
- `Success`: completes an approval, such as Approve or Publish. Primary is usually enough.
- `Inverse`: only on dark or image backgrounds.
- `Filled`, `Border` and `Ghost` set how much each one stands out, from most to least. In a table or toolbar, use Ghost and let the data lead.
- `Small` suits tables and dense screens, `Medium` most forms, and `Large` a page with a single action or a phone. Keep `XSmall` for tight toolbars.

---

**Guidelines**
- Say what will happen, starting with a verb: "Send invoice", not "OK". People often read only the button.
- Put the Primary button last in its group, where the eye lands after reading.
- Use one Primary per section. Two leave people to work out which one you meant.
- When a button is disabled, say why beside it. Otherwise it looks broken.
- Show `loading` while the action runs, so people don't press it twice.

---

**In code**

```tsx
<Button prefixIcon={<Plus />} loading={saving} onClick={save}>
  Add listing
</Button>
```

- In Figma, `appearance` is called Style. The defaults are Primary, Filled and Medium.
- Icons move by themselves: they play once on press, and cross-fade when you pass a different one. `iconMotion="hover"` also plays them on hover; keep it for one standalone action, never a toolbar or table.
- For a link that has to look like a button, use `asChild` around `<a>` or `next/link`.

---

**Accessibility**
- Built in: a real button that works with Enter and Space, with a visible focus ring.
- Built in: text on every Filled variant meets 4.5:1 contrast in light mode.
- You add: an `aria-label` when the text is the same on every row ("Delete invoice 1042").
- You add: space around Small and XSmall on touch screens, where people need about 44px to press.

---

**Known issues**
- ⚠️ Mobile mode still uses the base kit's fonts (Inter) and a 10px Large radius (Figma Starter plan limit).
- ⚠️ Dark mode Danger and Success fills are still the base kit's original values and haven't been reviewed.
