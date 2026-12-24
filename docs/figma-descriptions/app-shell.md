**Status: stable** — covered by Not in Figma yet; the app-shell recipe (Sidebar, page panel, header, skip link, mobile drawer) made into one component; stable through the batch 9 review (2026-12-21) until it is designed.

Frames every screen the same way: sidebar, header and page, down to a phone.

---

**When to use**
- You're building an app with a sidebar, and want each screen to start in the same place.

---

**Use something else**
- For the navigation on its own, use **Sidebar** or **Navigation Bar**.
- A marketing page or a sign-in screen doesn't need it.

---

**Guidelines**
- Choose one content area for the whole product: Inset, a panel on grey, or Flat, edge to edge.
- Keep the header for what applies everywhere: search, notifications, the account.
- Give a wide table the full width, and keep forms and reading pages narrow.

---

**In code**

```tsx
<AppShell contentArea="inset" sidebar={<AppSidebar />} header={<HeaderTools />}>
  <Typography variant="page-title">Invoices</Typography>
  {children}
</AppShell>
```
- Pass your `Sidebar` as `sidebar`, and leave its open state to the shell.

---

**Accessibility**
- Built in: a "Skip to content" link, and on phones a drawer that closes with Escape or a press outside.
- You add: one page title (`h1`) inside it.
