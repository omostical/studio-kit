// Component nav structure (sidebar + content order)
export type DocItem = { slug: string; title: string };
/** `intro` is the line under the group's heading in the Library. */
export type DocGroup = { name: string; intro: string; items: DocItem[] };

export const componentGroups: DocGroup[] = [
  {
    name: "Actions",
    intro: "What people press to change something or go somewhere.",
    items: [
      { slug: "button", title: "Button" },
      { slug: "icon-button", title: "Icon Button" },
      { slug: "link-button", title: "Link Button" },
      { slug: "split-button", title: "Split Button" },
      { slug: "filter-button", title: "Filter Button" },
      { slug: "action-tile", title: "Action Tile" },
      { slug: "action-bar", title: "Action Bar" },
    ],
  },
  {
    name: "Form",
    intro: "How people give answers, correct them and choose between options.",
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
      { slug: "combo-box", title: "Combo Box" },
      { slug: "multi-select", title: "Multi Select" },
      { slug: "date-picker", title: "Date Picker" },
      { slug: "date-range-picker", title: "Date Range Picker" },
      { slug: "calendar", title: "Calendar" },
      { slug: "file-upload", title: "File Upload" },
      { slug: "select-tile", title: "Select Tile" },
    ],
  },
  {
    name: "Feedback",
    intro: "What the app says back: it worked, it's loading, something needs fixing.",
    items: [
      { slug: "alert", title: "Alert" },
      { slug: "system-alert", title: "System Alert" },
      { slug: "toast", title: "Toast" },
      { slug: "progress-bar", title: "Progress Bar" },
      { slug: "progress-tracker", title: "Progress Tracker" },
      { slug: "spinner", title: "Spinner" },
      { slug: "skeleton", title: "Skeleton" },
      { slug: "empty-state", title: "Empty State" },
    ],
  },
  {
    name: "Navigation",
    intro: "How people find their way, and find it again.",
    items: [
      { slug: "tabs", title: "Tabs"},
      { slug: "breadcrumbs", title: "Breadcrumbs"},
      { slug: "pagination", title: "Pagination"},
      { slug: "progress-stepper", title: "Progress Stepper"},
      { slug: "accordion", title: "Accordion" },
      { slug: "sidebar", title: "Sidebar" },
      { slug: "navigation-bar", title: "Navigation Bar" },
      { slug: "command-menu", title: "Command Menu" },
    ],
  },
  {
    name: "Overlays",
    intro: "What opens on top of the page, for a moment or for a task.",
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
    intro: "How records look: in a table, on a board or in a row.",
    items: [
      { slug: "avatar", title: "Avatar" },
      { slug: "badge", title: "Badge" },
      { slug: "tag", title: "Tag" },
      { slug: "typography", title: "Typography" },
      { slug: "table", title: "Table" },
      { slug: "spreadsheet", title: "Spreadsheet" },
      { slug: "kanban-card", title: "Kanban Card" },
      { slug: "thumbnail", title: "Thumbnail" },
      { slug: "chip", title: "Chip" },
      { slug: "avatar-group", title: "Avatar Group" },
      { slug: "entity", title: "Entity" },
      { slug: "stat-card", title: "Stat Card" },
      { slug: "shortcut", title: "Shortcut" },
    ],
  },
  {
    name: "Layout",
    intro: "What holds a screen together.",
    items: [
      { slug: "card", title: "Card" },
      { slug: "media-card", title: "Media Card" },
      { slug: "chart-card", title: "Chart Card" },
      { slug: "divider", title: "Divider" },
      { slug: "app-shell", title: "App Shell" },
    ],
  },
];

export const flatComponents: DocItem[] = componentGroups.flatMap((g) => g.items);
