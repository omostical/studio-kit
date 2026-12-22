---
"@omostical/studio-kit": patch
---

Overlays now open and close with motion: Modal, StatusModal, SidePanel, DropdownMenu, Select, ComboBox, MultiSelect, DatePicker, DateRangePicker, Popup, Notifications, Tooltip, Toast, ActionBar and the AppShell phone sidebar. They use the motion tokens and only fade under reduced motion. The styles come with `styles.css`; nothing to change. To see a dialog's exit, keep its content rendered and control `open` instead of removing the content. The ProgressBar circle also fills smoothly, the SegmentedControl fill slides, opened Accordion and Sidebar folder content fades in, and Checkbox and RadioButton marks ease in. Focus rings now show at once instead of fading.
