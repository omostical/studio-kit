**Status: stable** — in code as `AvatarGroup`.

Shows who is on something, and how many, in the space of a word.

---

**When to use**
- Several people share a record: the members of a project, the assignees on a ticket.

---

**Use something else**
- For one person, use **Avatar** or **Entity**.
- If people need to read the names, use a list.

---

**Properties**
- **Layout** — `Row` · `Grid`
- **Size** — `Large` · `Medium` · `Small` · `XSmall`
- **More People** — `True` · `False`

---

**Guidelines**
- Show three to five, then the count. After that, faces are just texture.
- Let people open the full list from the count.
- Put the most relevant person first, such as the owner.

---

**In code**

```tsx
<AvatarGroup aria-label="12 members" total={12} max={4} onMoreClick={openMembers}>
  <Avatar name="Priya Shah" />
  <Avatar name="Tom Reed" />
  <Avatar name="Ada Obi" />
  <Avatar name="Leo Martin" />
</AvatarGroup>
```

---

**Accessibility**
- Built in: the group is announced with its label, and the count is a real button when it opens a list.
- You add: an `aria-label` with the total ("12 members").
