**Status: stable** — in code as `Modal`.

Holds people on one short task until they finish it or cancel.

---

**When to use**
- The task is small and needs full attention: editing a contact, recording a payment, inviting a colleague.

---

**Use something else**
- If people need the page while they work, use **Side Panel**.
- For a yes or no, or a result, use **Status Modal**.
- If the form scrolls for long, give it a page.

---

**Properties**
- **Type** — `Form` · `Details` · `Search` · `Task` · `Share` · `Stepper`
- **Show/hide** — Footer, Description, Actions, Details, Tabs, Image, Close Button

---

**Guidelines**
- Name the task in the title and repeat it on the button: "Record payment", then "Record payment".
- Give it one Primary action, placed last, and a clear way out.
- Don't open a modal from a modal. People lose track of what they're closing.

---

**In code**

```tsx
<Modal>
  <ModalTrigger asChild>
    <Button>Record payment</Button>
  </ModalTrigger>
  <ModalContent size="small">
    <ModalHeader title="Record payment" />
    <ModalBody>
      <Input label="Amount" prefix="£" />
    </ModalBody>
    <ModalFooter>
      <ModalClose asChild>
        <Button variant="secondary" appearance="border">Cancel</Button>
      </ModalClose>
      <Button>Record payment</Button>
    </ModalFooter>
  </ModalContent>
</Modal>
```
- To open it from code, set `open` and `onOpenChange` on `Modal`.

---

**Accessibility**
- Built in: focus moves in and stays in, Escape closes it, and focus returns to where people were.
- You add: a warning before closing throws away what they typed.
