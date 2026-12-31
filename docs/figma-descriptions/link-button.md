**Status: stable** — in code as `LinkButton`.

Takes people somewhere, or runs a minor action, without the weight of a button.

---

**When to use**
- You're sending people to another page: "View invoice", "See all tickets".
- An action matters less than everything around it: "Forgot your password?".

---

**Use something else**
- If the action changes data, use **Button**.
- If a link has to look like a button, wrap it in **Button** with `asChild`.

---

**Properties**
- **Variant** — `Primary` · `Secondary` · `Danger` · `Inverse` · `Success`
- **Size** — `Small` · `Large`
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`
- **Show/hide** — Prefix, Suffix
- **Text** — Label
- **Swappable** — Prefix Icon, Suffix Icon

---

**Guidelines**
- Name the destination or the result ("View payout"), never "Click here". Links get scanned on their own.
- Don't make it the main action of a form or dialog. It's too easy to miss.

---

**In code**

```tsx
<LinkButton asChild>
  <a href="/invoices/1042">View invoice</a>
</LinkButton>
```
- With Next.js, put `next/link` inside instead of `<a>`.
- Without `asChild` it's a `<button>`, for minor actions on the page.
- Icons move by themselves: they play once on press, and cross-fade when you pass a different one. `iconMotion="hover"` also plays them on hover; keep it for one standalone link, never a table or list.

---

**Accessibility**
- Built in: a visible focus ring, and a real `<button>` when it isn't a link.
- You add: a real link for navigation (`asChild` around `next/link` or `<a>`), so people can open it in a new tab.
