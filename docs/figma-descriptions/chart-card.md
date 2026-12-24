**Status: beta** — in code as `ChartCard`.

Shows a trend with the number it adds up to, and the table behind it.

---

**When to use**
- People need the shape of the data as well as its total: revenue by month, tickets by day.

---

**Use something else**
- If the number is enough, use **Stat Card**.
- If people look up exact values, use **Table**.

---

**Properties**
- **Container** — `True` · `False`
- **Show/hide** — Header, Footer, Description

---

**Guidelines**
- Say what it shows, and for when, in the title: "Rent collected, last 6 months".
- Put the key number in text. People quote numbers, not bars.
- Stick to one question per chart. Two charts read faster than one with two scales.

---

**In code**

```tsx
<ChartCard
  title="Rent collected, last 6 months"
  value="£84,600"
  change="4% vs previous"
  legend={[{ label: "Collected", color: "brand" }]}
  table={<RentTable />}
>
  <RentChart />
</ChartCard>
```
- Bring your own chart. Colour its marks with `chartColorClass("brand")`, so it matches the legend.

---

**Accessibility**
- Built in: with `table`, people can switch from the chart to its values.
- You add: the table, and labels that tell the series apart without colour.
