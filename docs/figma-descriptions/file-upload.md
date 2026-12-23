**Status: stable** — in code as `FileUpload`.

A field for attaching files, combining a **Dropzone** with the list of uploaded **File** items.

---

**Properties**
- **Type** — `Button` · `Dropzone`
- **Show/hide** — Files

---

**Usage guidelines**
- State accepted file types and size limit before people choose a file.
- Show progress and allow cancelling or removing each file.
- In code: `FileUpload label helperText error type accept multiple onFilesSelected` (Type `button` or `dropzone`) with one `FileUploadItem` per file. FileUpload keeps no list: hold the files in state, check type and size, and set each item's `status` uploading · success · danger.

---

**Accessibility**
- Keep a real file input (or a button that opens it) so the field works without drag and drop.
- Announce upload progress and errors in text.
