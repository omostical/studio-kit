# @omostical/studio-kit

## 0.6.0

### Minor Changes

- f80a534: LinkButton and ActionTile: icons move when pressed. LinkButton icons also cross-fade when one replaces another, and take `iconMotion="hover"` for a standalone link.
- b732cb7: Button and IconButton: icons move when pressed and cross-fade when one replaces another (copy, then check). New `iconMotion="hover"` for a standalone action.
- bb181d7: Table: add `TableLink` for names that open something, and `align` on `TableHead` and `TableCell` (use `numeric align="start"` for counts). Two-line rows are now 56px and large rows 64px, columns are 24px apart, sort arrows show on the sorted column only, a missing value shows a dash, and selected rows keep their tint on hover. The last row has no line under it, and a Card that ends with a Table has no empty strip. Badges inside a Table are small unless you set `size`.
  
  Entity: a link or button used as the title now shows its focus ring.

### Patch Changes

- 5a0199f: Faster motion: no animation takes longer than 150ms. Modal, StatusModal, SidePanel, Toast and the phone sidebar open in 150ms (were 240ms) and close in 110ms; ProgressBar fills in 150ms.

## 0.5.1

### Patch Changes

- 2da9334: ActionBar: on phones it stays 16px from the screen edges and shows a short "3 selected" count, so its buttons are no longer cut off. Move extra actions into `moreActions` there.

## 0.5.0

### Minor Changes

- b86c56b: `text-secondary` is lighter in light mode: black at 56% (`#707070` on white) instead of 61% (`#636363`). It colours descriptions, helper text, captions and column headers, and keeps at least 4.5:1 on every neutral background. Dark mode is unchanged.

### Patch Changes

- 1524032: Overlays now open and close with motion: Modal, StatusModal, SidePanel, DropdownMenu, Select, ComboBox, MultiSelect, DatePicker, DateRangePicker, Popup, Notifications, Tooltip, Toast, ActionBar and the AppShell phone sidebar. They use the motion tokens and only fade under reduced motion. The styles come with `styles.css`; nothing to change. To see a dialog's exit, keep its content rendered and control `open` instead of removing the content. The ProgressBar circle also fills smoothly, the SegmentedControl fill slides, opened Accordion and Sidebar folder content fades in, and Checkbox and RadioButton marks ease in. Focus rings now show at once instead of fading.
- b6d8a95: Studio Kit is now called Canter. The package description and README use the new name and introduce it as the interface kit for data-heavy apps. The package name is still `@omostical/studio-kit`, and no component, prop or token changes.

## 0.4.0

### Minor Changes

- c84d37f: Motion fixes: the Dropdown Menu highlight is instant; Switch, Sidebar and Accordion chevrons and the Action Tile arrow don't move under reduced motion; the Progress Bar fill moves with transform; a loading Button uses the kit Spinner.
  
  Motion tokens (Carbon productive): `duration-fast` 110ms, `duration-base` 150ms, `duration-slow` 240ms and `ease-standard`, `ease-enter`, `ease-move`, now used by every component; a bare `transition-*` defaults to them. Button and IconButton shrink to 96% while pressed.
- 313c2cd: Fewer text sizes. Titles of Modal, SidePanel, Popup, StatusModal, Notifications and large EmptyState are 15px, their descriptions 13px, and the key numbers of StatCard and ChartCard 24px. The `md` text size is 15px on desktop (was 16px), which also affects large controls, `label-medium` and `body-large`. Group labels in DropdownMenu and Notifications are 10px capitals. Names in notification titles are medium instead of bold.
- 313c2cd: Text roles and simpler style names. Typography's `variant` takes a role (`page-title`, `card-title`, `helper` …) or a style named group-size-weight (`text-sm-medium`, `heading-2xl`), where a size word always means the same size. New `numeric` prop lines up digits. The old names still work and look the same.
  
  Fixes: `label-strong-medium` keeps its 20px line on phones, and the `type-number-*` classes line up digits by themselves.

### Patch Changes

- 13224be: File Upload: screen readers now hear which file finished or failed ("document.png uploaded").
- cf0121b: Sidebar: a folder group's chevron now sits after its label, every chevron in the Sidebar is 12px, and a folder label's hover area is as tall as an item (32px). Nested (level 1) items are grey and regular weight; they turn dark on hover and when active.
- 2444e03: Stable batch 10: Skeleton and Empty State are stable. Skeleton shapes are one step darker and each text line is now 20px high, like the text it stands in for. The small Empty State has a 13px title and 40px of space above and below.
- 13224be: Stable batch 7: Entity, File Upload, Filter Button, Date Picker, Date Range Picker, Calendar and Media Card are stable. Filter Button takes Figma's look (neutral label, value in brand, × inside the border, no icon by default); Entity's base and subtle icons are a step darker; the drop area uses the tray-arrow `Upload` icon (`CloudUpload` still works and now draws the same icon); a ghost Date Picker puts the calendar icon first and fits the date.
- a82c075: Stable batch 8: Action Bar and Select Tile are stable. Action Bar takes Figma's padding, medium shadow and Border clear and More buttons, with space instead of a divider before the actions. Select Tile takes Figma's corners, padding and control borders; a selected tile shows the brand edge without the check marker, and a disabled one greys its border and text instead of fading.
- 2fa9d81: Stable batch 9: App Shell and Command Menu are stable. App Shell's header row now stays at the top while the page scrolls, at every size, and on phones the open sidebar drawer dims the page behind it.

## 0.3.0

### Minor Changes

- 318c96a: Add 15 icons used by Bishop: Mic, MicOff, VideoOff, PhoneOff, Volume2, Users, BookOpen, Clock, Lock, HelpCircle, Sparkles, Share, Play, Pause and MailCheck (`@omostical/studio-kit/icons`).

## 0.2.0

### Minor Changes

- 539e698: First installable build of Studio Kit: the components, the icons (`@omostical/studio-kit/icons`), the tokens with light and dark values, the Inter and Geist Mono fonts, and `DESIGN.md` for AI agents, in one package.
