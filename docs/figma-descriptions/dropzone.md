**Status: stable** — in code as `FileUpload`.

The drag-and-drop area of **File Upload**, with a button to browse files.

---

**Properties**
- **Type** — `Button` · `Area`
- **State** — `Default` · `Hover` · `Pressed` · `Focused` · `Disabled`

---

**Usage guidelines**
- Highlight the area while a file is dragged over it.
- Always include a "Browse" button for people who can't drag.
- In code: `FileUpload type="dropzone"`. The whole area is a button that opens the file picker, so it works by keyboard and screen reader without a separate Browse button.

---

**Accessibility**
- The browse button is the accessible control; the drop area is an enhancement.
