// Component nav structure (sidebar + content order)
/** `summary` replaces the line taken from the component's description, where that line isn't written for the site. */
export type DocItem = { slug: string; title: string; summary?: string };
export type DocGroup = { name: string; items: DocItem[] };

export const componentGroups: DocGroup[] = [
  {
    name: "Actions",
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
    items: [
      { slug: "input", title: "Input", summary: "A single-line field for short text, such as a name, email or amount." },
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
    items: [
      { slug: "alert", title: "Alert" },
      { slug: "system-alert", title: "System Alert" },
      { slug: "toast", title: "Toast" },
      { slug: "progress-bar", title: "Progress Bar" },
      { slug: "progress-tracker", title: "Progress Tracker" },
      { slug: "spinner", title: "Spinner", summary: "Shows that something is loading when you can't predict its shape, such as a panel or \"Load more\"." },
      { slug: "skeleton", title: "Skeleton", summary: "Grey placeholder shapes that hold the layout while content loads." },
      { slug: "empty-state", title: "Empty State", summary: "Tells people why a list, table or page is empty, and what to do next." },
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
      { slug: "command-menu", title: "Command Menu", summary: "A search box, opened with ⌘K, for jumping to pages and running actions from the keyboard." },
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
      { slug: "typography", title: "Typography", summary: "Text in one of the kit's styles, chosen by the job it does, such as a page title or helper text." },
      { slug: "table", title: "Table", summary: "Rows of data people read, sort and select, with columns that can stay in place as they scroll." },
      { slug: "spreadsheet", title: "Spreadsheet", summary: "A grid for editing many values in place, cell by cell." },
      { slug: "kanban-card", title: "Kanban Card" },
      { slug: "thumbnail", title: "Thumbnail" },
      { slug: "chip", title: "Chip" },
      { slug: "avatar-group", title: "Avatar Group" },
      { slug: "entity", title: "Entity" },
      { slug: "stat-card", title: "Stat Card", summary: "One key number and how it has changed, for the top of a dashboard." },
      { slug: "shortcut", title: "Shortcut" },
    ],
  },
  {
    name: "Layout",
    items: [
      { slug: "card", title: "Card" },
      { slug: "media-card", title: "Media Card" },
      { slug: "chart-card", title: "Chart Card" },
      { slug: "divider", title: "Divider" },
      { slug: "app-shell", title: "App Shell", summary: "The frame of an app screen: sidebar, header and page, with a drawer on phones." },
    ],
  },
];

export const flatComponents: DocItem[] = componentGroups.flatMap((g) => g.items);
