**Status: stable** — in code as `FileUpload`.

One file in the list, with its progress or its problem.

---

**Properties**
- **Type** — `Uploading` · `Success` · `Error`
- **Container** — `False` · `True`
- **Show/hide** — Entity, Description

---

**Guidelines**
- Put the problem and its fix on the file: "Larger than 10 MB. Compress it, then try again."

---

**In code**
- `FileUploadItem`: give a failed file `status="danger"`, with an `error` and an `onRetry`.

---

**Accessibility**
- Built in: its actions carry the file's name ("Remove lease.pdf").
