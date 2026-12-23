**Status: stable** — in code as `FileUpload`.

One uploaded or uploading file in **File Upload**: name, size, progress or status, and actions.

---

**Properties**
- **Type** — `Uploading` · `Success` · `Error`
- **Container** — `False` · `True`
- **Show/hide** — Entity, Description

---

**Usage guidelines**
- Show errors on the file itself ("Too large — max 10 MB").
- In code: `FileUploadItem name size status description error errorDescription container thumbnail onRemove onCancel onRetry`; status `danger` is Figma "Error".

---

**Accessibility**
- Label actions with the file name ("Remove report.pdf").
