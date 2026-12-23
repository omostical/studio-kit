**Status: stable** — in code as `Sidebar`.

The main side navigation of the app, with sections, items and optional collapse. Use **Navigation Bar** when there are only a few top-level sections.

---

**Properties**
- **Expanded** — `True` · `False`
- **Template** — `1` · `2` · `3`
- **Show/hide** — Divider, App Switch

---

**Usage guidelines**
- Group items under short section labels; highlight the current page.
- Collapsed state shows icons with tooltips.
- In code: `Sidebar` holds `SidebarHeader` (logo, name, collapse button; `menu` makes the logo and name a workspace switcher, and collapsed the logo becomes the expand button), or an optional bordered `SidebarSwitcher` in a `DropdownMenuTrigger`; at the bottom, `SidebarFooter` takes `SidebarAnnouncements` (stacked "What's new" cards) and `SidebarProgressCard` (Getting started) above `SidebarAccount`, the account row that opens the account menu (pass its items as children; Log out last), `SidebarContent` (the `<nav>`) with `SidebarItem`, `SidebarGroup` (`collapsible` for a Folder) and `SidebarSeparator`, then `SidebarFooter`. `SidebarItem` takes `label`, `icon`, `href` or `asChild` around `next/link`, `active`, `shortcut`, `badge`, `level`, and `description` + `suffix` for the account row (a medium Avatar, name and email, last in `SidebarFooter` inside a `DropdownMenuTrigger`).
- Below 768px it starts as a 52px rail; expanding it lays the panel over the page, and Escape, a click outside or choosing a link closes it.

---

**Accessibility**
- Wrap it in `<nav>` with a label and mark the current item with `aria-current="page"`.
- The collapse button needs `aria-expanded` and a label.
