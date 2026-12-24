**Status: stable** — in code as `Tabs`.

Splits a page into sections, or one list into its main views, so each stays short.

---

**When to use**
- One subject has a few parts people visit separately: a customer's Overview, Activity and Files (Regular).
- One list has a few fixed views: All, Overdue, Paid (Pill).

---

**Use something else**
- Inside a card or panel, use **Segmented Control**.
- For steps in a set order, use **Progress Stepper**.
- For filters people combine, use **Filter Button**.

---

**Properties**
- **Variant** — `Regular` · `Full width` · `Pill`
- **Size** — `Small` · `Large`
- **Show/hide** — Show Divider

---

**Guidelines**
- Keep the labels to one or two words, and put the most visited tab first.
- Don't hide something people must act on in a tab they may never open.
- Place Regular tabs on the page itself, with no card around them. With Pill, the list sits in one card below.

---

**In code**

```tsx
<Tabs defaultValue="overview" size="small">
  <TabsList aria-label="Customer">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="files">Files</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">{overview}</TabsContent>
  <TabsContent value="files">{files}</TabsContent>
</Tabs>
```
- Set `variant="pill"` on `Tabs` to filter one list.

---

**Accessibility**
- Built in: arrow keys move between tabs, and each one is tied to its content.
- You add: an `aria-label` for the list when a page has more than one set of tabs.
