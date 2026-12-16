**Status: stable** — in code as `NavigationBar`.

The top bar of the app: product logo, main navigation, search and account. Use **Sidebar** when there are many sections.

---

**Properties**
- **Type** — `Navigation` · `Breadcrumbs`
- **Show/hide** — Search, Segmented Control, Menu Button

---

**Usage guidelines**
- Keep top-level links to about 5–7.
- Highlight the current section.
- In code: `NavigationBar` with `NavigationBarStart` (menu button, logo, then `NavigationBarLinks` of `NavigationBarLink`, or a `Breadcrumbs`) and `NavigationBarEnd` (Search, SegmentedControl, IconButtons); `skipToContentId` adds the skip link.
- The links hide below 768px: give the bar a menu button that opens the Sidebar there.

---

**Accessibility**
- Wrap links in `<nav>` with a label, and mark the current link with `aria-current="page"`.
- Provide a "Skip to content" link before it.
