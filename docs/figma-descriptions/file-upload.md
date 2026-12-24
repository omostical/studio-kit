**Status: stable** — in code as `FileUpload`.

Takes files into a form and shows what happened to each one.

---

**When to use**
- A task needs proof or data: receipts, identity documents, a spreadsheet to import.

---

**Use something else**
- To show a file that's already attached, use **Thumbnail** with its name.

---

**Properties**
- **Type** — `Button` · `Dropzone`
- **Show/hide** — Files

---

**Guidelines**
- State the file types and size limit up front. People shouldn't learn them from an error.
- Show each file's progress, and let people cancel or remove one without losing the rest.
- Put a failure on the file it belongs to, with the fix: "Larger than 10 MB. Compress it, then try again."

---

**In code**

```tsx
<FileUpload
  label="Proof of address"
  helperText="PDF or JPG, up to 10 MB"
  accept=".pdf,.jpg"
  onFilesSelected={addFiles}
>
  <FileUploadItem name="lease.pdf" size="1.2 MB" status="success" onRemove={removeFile} />
</FileUpload>
```
- You keep the list of files. Check each one yourself, then set its `status`.

---

**Accessibility**
- Built in: the drop area is also a button, so it works without dragging. Each file's status is announced.
- You add: the checks on type and size, and the message for each.
