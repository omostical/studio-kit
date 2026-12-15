// Component nav structure (sidebar + content order)
/** `classic`: false for components that have no section on the classic all-in-one page (/components/all). */
export type DocItem = { slug: string; title: string; classic?: false };
export type DocGroup = { name: string; items: DocItem[] };

export const componentGroups: DocGroup[] = [
  {
    name: "Actions",
    items: [
      { slug: "button", title: "Button" },
      { slug: "icon-button", title: "Icon Button" },
      { slug: "link-button", title: "Link Button" },
      { slug: "split-button", title: "Split Button" },
    ],
  },
  {
    name: "Form",
    items: [
      { slug: "input", title: "Input" },
      { slug: "select", title: "Select" },
      { slug: "checkbox", title: "Checkbox" },
      { slug: "switch", title: "Switch" },
      { slug: "radio-button", title: "Radio Button" },
      { slug: "radio-group", title: "Radio Group" },
      { slug: "text-area", title: "Text Area" },
      { slug: "checkbox-group", title: "Checkbox Group" },
      { slug: "segmented-control", title: "Segmented Control" },
      { slug: "slider", title: "Slider" },
      { slug: "search", title: "Search" },
      { slug: "combo-box", title: "Combo Box", classic: false },
      { slug: "multi-select", title: "Multi Select", classic: false },
      { slug: "date-picker", title: "Date Picker", classic: false },
      { slug: "date-range-picker", title: "Date Range Picker", classic: false },
      { slug: "calendar", title: "Calendar", classic: false },
      { slug: "file-upload", title: "File Upload", classic: false },
    ],
  },
  {
    name: "Feedback",
    items: [
      { slug: "alert", title: "Alert" },
      { slug: "system-alert", title: "System Alert" },
      { slug: "toast", title: "Toast" },
      { slug: "progress-bar", title: "Progress Bar" },
      { slug: "spinner", title: "Spinner", classic: false },
      { slug: "skeleton", title: "Skeleton", classic: false },
      { slug: "empty-state", title: "Empty State", classic: false },
    ],
  },
  {
    name: "Navigation",
    items: [
      { slug: "tabs", title: "Tabs"},
      { slug: "breadcrumbs", title: "Breadcrumbs"},
      { slug: "pagination", title: "Pagination"},
      { slug: "progress-stepper", title: "Progress Stepper"},
      { slug: "accordion", title: "Accordion" },
      { slug: "sidebar", title: "Sidebar" },
      { slug: "navigation-bar", title: "Navigation Bar" },
      { slug: "command-menu", title: "Command Menu", classic: false },
    ],
  },
  {
    name: "Overlays",
    items: [
      { slug: "modal", title: "Modal" },
      { slug: "tooltip", title: "Tooltip" },
      { slug: "dropdown-menu", title: "Dropdown Menu" },
      { slug: "side-panel", title: "Side Panel" },
      { slug: "popup", title: "Pop-up" },
      { slug: "status-modal", title: "Status Modal" },
      { slug: "notifications", title: "Notifications" },
    ],
  },
  {
    name: "Data display",
    items: [
      { slug: "avatar", title: "Avatar" },
      { slug: "badge", title: "Badge" },
      { slug: "tag", title: "Tag" },
      { slug: "typography", title: "Typography" },
      { slug: "table", title: "Table" },
      { slug: "thumbnail", title: "Thumbnail" },
      { slug: "chip", title: "Chip" },
      { slug: "avatar-group", title: "Avatar Group" },
      { slug: "entity", title: "Entity", classic: false },
      { slug: "stat-card", title: "Stat Card", classic: false },
      { slug: "shortcut", title: "Shortcut", classic: false },
    ],
  },
  {
    name: "Layout",
    items: [
      { slug: "card", title: "Card" },
      { slug: "divider", title: "Divider" },
      { slug: "app-shell", title: "App Shell", classic: false },
    ],
  },
];

export const flatComponents: DocItem[] = componentGroups.flatMap((g) => g.items);
