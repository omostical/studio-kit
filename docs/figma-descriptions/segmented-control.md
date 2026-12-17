**Status: stable** — in code as `SegmentedControl`.

A row of 2–5 mutually exclusive options for switching sections inside a card or panel, or views and modes of the same content (List / Grid, Day / Week / Month). Use **Tabs** for sections of a page or to filter a list, and **Radio Group** in forms.

---

**Properties**
- **Variant** — `Full Width` · `Regular`
- **Size** — `Large` · `Small` · `Medium`
- **Type** — `Label` · `Icon`

---

**Usage guidelines**
- Use it inside a card or panel (a client card: Context / Reports / Budget) or for a view or mode; the content it switches sits in the same card.
- In app screens: Small size, not full width, no line under it; search sits on the same row, at the right.
- Keep labels short and similar in length; icons need tooltips.
- The change should apply immediately.
- In code: `SegmentedControl aria-label value onValueChange variant size` around `SegmentedControlItem value` (label as children, or `icon` + `aria-label` for an Icon item, which also gets a tooltip).

---

**Accessibility**
- Use a radio group (`role="radiogroup"`) or toggle buttons with `aria-pressed`; arrow keys move the selection.
