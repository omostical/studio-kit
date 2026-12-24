**Status: stable** — in code as `NavigationBar`.

Holds the few links and tools people need on every page, along the top.

---

**When to use**
- The app has about five sections or fewer.
- The app has a Sidebar, and needs a bar above the page for search, alerts and the account.

---

**Use something else**
- For more sections, use **Sidebar**.
- To show a page's place in the app, use **Breadcrumbs**. They can sit in this bar.

---

**Properties**
- **Type** — `Navigation` · `Breadcrumbs`
- **Show/hide** — Search, Segmented Control, Menu Button

---

**Guidelines**
- Keep the links to one word where you can.
- Put search and account on the right and leave them there.
- The links hide on phones, so give the bar a menu button that opens them.

---

**In code**

```tsx
<NavigationBar skipToContentId="content">
  <NavigationBarStart>
    <NavigationBarLinks>
      <NavigationBarLink href="/orders" active>Orders</NavigationBarLink>
      <NavigationBarLink href="/customers">Customers</NavigationBarLink>
    </NavigationBarLinks>
  </NavigationBarStart>
  <NavigationBarEnd>
    <Search label="Search orders" size="small" />
  </NavigationBarEnd>
</NavigationBar>
```
- The links hide below 768px.

---

**Accessibility**
- Built in: the links are a named navigation area, and the current one is announced.
- You add: `skipToContentId`, so keyboard users can go straight to the page.
