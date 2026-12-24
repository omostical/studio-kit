**Status: stable** — in code as `Notifications`.

Collects what happened while people were working on something else.

---

**When to use**
- Things happen without them: a mention, an approval, a payment, a tenant's reply.

---

**Use something else**
- To confirm what they just did, use **Toast**.
- If it affects everyone, use **System Alert**.

---

**Properties**
- **Template** — `1` · `2`

---

**Guidelines**
- Link each one to the record it's about. News without a way in is another thing to look up.
- Group by time, and let people mark everything as read.
- Say who did what: "Priya approved invoice 1042".

---

**In code**

```tsx
<Notifications>
  <NotificationsTrigger asChild>
    <IconButton icon={<Bell />} aria-label="Notifications, 1 unread" />
  </NotificationsTrigger>
  <NotificationsContent>
    <NotificationsHeader />
    <NotificationList>
      <NotificationItem
        avatar={<Avatar name="Priya Shah" alt="" />}
        title="Priya approved invoice 1042"
        time="5 minutes ago"
        href="/invoices/1042"
        unread
      />
    </NotificationList>
  </NotificationsContent>
</Notifications>
```
- Group a long list by time with `NotificationGroupLabel`.

---

**Accessibility**
- Built in: unread is announced in words as well as shown with a dot. Focus returns to the bell on closing.
- You add: the unread count in the bell's name ("Notifications, 3 unread").
