**Status: beta** — in code as `ProgressTracker`.

A segmented bar that shows progress through a fixed number of stages (for example a status pipeline).

---

**Properties**
- **Type** — `In progress` · `Error` · `Completed`

---

**Usage guidelines**
- In code: `<ProgressTracker label stages={[…]} current={2} status="in-progress" | "danger" | "completed">`; it writes "Stage 2 of 4: In review".
- Label the stages or show the current stage in text.

---

**Accessibility**
- Give it a text equivalent such as "Stage 2 of 4: In review".
