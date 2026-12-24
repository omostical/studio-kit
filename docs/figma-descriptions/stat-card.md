**Status: beta** — covered by Not in Figma yet; a Default Card with status-subtle change pill.

Answers "how are we doing?" with one number and how it has changed.

---

**When to use**
- A dashboard opens with the few figures people check every day: open deals, arrears, response time.

---

**Use something else**
- If the trend matters, use **Chart Card**.
- If people compare many figures, use **Table**.

---

**Guidelines**
- Say what it's compared with: "12% vs last month". A change without a baseline is decoration.
- Set which way is good. Fewer refunds is good news, and should look like it.
- Show three or four in a row. With ten, none of them is key.

---

**In code**

```tsx
<StatCard
  label="Arrears"
  value="£12,300"
  change="8%"
  trend="down"
  goodWhen="down"
  comparison="vs last month"
/>
```
- Format `value` and `change` yourself, and leave out the arrow and sign.
- Set `goodWhen="down"` when a lower number is better.

---

**Accessibility**
- Built in: the change has an arrow and is read in full ("Up 12% vs last month"), so it never depends on colour.
- You add: a `label` that makes sense away from the page.
