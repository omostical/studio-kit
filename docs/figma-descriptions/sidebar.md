**Status: stable** — in code as `Sidebar`.

Gives an app with many sections one steady place to move between them.

---

**When to use**
- The app has more than about five sections, or sections with pages inside them.
- People move between areas all day and need to know where they are.

---

**Use something else**
- For five top-level links or fewer, use **Navigation Bar**.
- For the sections of one page, use **Tabs**.

---

**Properties**
- **Expanded** — `True` · `False`
- **Template** — `1` · `2` · `3`
- **Show/hide** — Divider, App Switch

---

**Guidelines**
- Order it by how often people go there, not by how the company is organised.
- Group long lists under short labels, and keep an item in the same place on every page.
- Let people collapse it. On a wide table, every column counts.

---

**In code**

```tsx
<Sidebar aria-label="Main">
  <SidebarHeader logo={<Logo />} title="Northside Lettings" />
  <SidebarContent>
    <SidebarItem label="Properties" icon={<Building2 />} href="/properties" active />
    <SidebarGroup label="Money" collapsible>
      <SidebarItem label="Invoices" icon={<FileText />} href="/invoices" />
    </SidebarGroup>
  </SidebarContent>
  <SidebarFooter>
    <SidebarAccount name="Priya Shah" email="priya@example.com">
      <DropdownMenuItem>Log out</DropdownMenuItem>
    </SidebarAccount>
  </SidebarFooter>
</Sidebar>
```
- Inside `AppShell`, the shell controls whether it's open.
- With Next.js, use `asChild` on `SidebarItem` around `next/link`.

---

**Accessibility**
- Built in: the current page is announced, collapsed icons get tooltips, and Escape closes it on phones.
- You add: an `aria-label` for the menu, and an icon for each top-level item.
