**Status: stable** — in code as `NavigationBar`.

The top bar of the app: product logo, main navigation, search and account. Use **Sidebar** when there are many sections.

---

**Properties**
- **Type** — `Navigation` · `Breadcrumbs`
- **Show/hide** — Search, Segmented Control, Menu Button

---

**Usage guidelines**
- Keep top-level links to about 5. An app with more sections puts them in a **Sidebar** and keeps only the menu button, logo, search and actions in the bar.
- Highlight the current section.
- When the links don't fit beside the search and actions, they scroll sideways inside their strip with faded edges, and the current link stays in view. They never slide under the search field.
- In code: `NavigationBar` with `NavigationBarStart` (menu button, logo, then `NavigationBarLinks` of `NavigationBarLink`, or a `Breadcrumbs`) and `NavigationBarEnd` (Search, SegmentedControl, IconButtons); `skipToContentId` adds the skip link.
- The links hide below 768px: give the bar a menu button that opens the Sidebar there.

---

**Accessibility**
- Wrap links in `<nav>` with a label, and mark the current link with `aria-current="page"`.
- Provide a "Skip to content" link before it.
