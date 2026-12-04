**Status: stable** — in code as `Tabs`.

Switches between related sections of content on the same page (Regular, an underline), or filters one list (Pill, chips). Use **Segmented Control** inside a card or panel or to switch views of the same content, and **Sidebar** or **Navigation Bar** to go to other pages.

---

**Properties**
- **Variant** — `Regular` · `Full width` · `Pill`
- **Size** — `Small` · `Large`
- **Show/hide** — Show Divider

---

**Usage guidelines**
- Regular (underline): sections of a page, each with different content (Settings: General / Export / Notifications). The content sits on the page, with no card around it, and never inside a card.
- Pill (chips): filters one list or collection by status or type (All / Connected / Available). The list sits in one card below.
- In app screens: Small size, not full width, no divider line under the tabs; search sits on the same row, at the right.
- Keep labels short (one or two words) and the number of tabs small.
- Don't use tabs for steps in a sequence (use **Progress Stepper**).

---

**Accessibility**
- Follow the ARIA tabs pattern: `role="tablist"`, `tab` and `tabpanel` with `aria-selected`; arrow keys move between tabs.
- The selected underline (Regular) or fill (Pill) slides to the new tab in 200 ms; with reduced motion turned on it moves without animating.
