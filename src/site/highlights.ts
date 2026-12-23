/*
 * The entries on /changelog, newest first: what someone building with the kit would notice, in plain language. The
 * full record stays in CHANGELOG.md. Add an entry at the top when a change is worth telling people about; the page
 * works out its week and link from the date and title. Name the component or the part of the kit in the title. Items take **bold**, `code` and [links](url).
 */
export type ChangeKind = "added" | "refined" | "fixed";

export interface ChangeEntry {
  /** The day it was built, YYYY-MM-DD. */
  date: string;
  title: string;
  /** One sentence under the title, when the bullets need an introduction. */
  intro?: string;
  changes: Partial<Record<ChangeKind, string[]>>;
}

/** Package versions and the day each came out; a week shows the last one released in it. */
export const VERSIONS: { version: string; date: string }[] = [
  { version: "0.3.0", date: "2026-12-11" },
  { version: "0.2.0", date: "2026-12-10" },
];

export const ENTRIES: ChangeEntry[] = [
  {
    date: "2026-12-22",
    title: "Studio Kit is now Canter",
    changes: {
      added: ["A new name for the same kit. The package is still `@omostical/studio-kit`, so you don't need to change your code."],
    },
  },
  {
    date: "2026-12-22",
    title: "Text styles named by role",
    changes: {
      added: ["Text styles have names that say what they're for, such as `page-title`, `card-title` and `helper`. The old names still work."],
      refined: [
        "Titles in modals, side panels, pop-ups and empty states are one small size, so they no longer compete with the content.",
        "Supporting text is lighter in light mode, and still easy to read on every neutral background.",
        "Key numbers in **Stat Card** and **Chart Card** are the same size, so a row of them lines up.",
      ],
    },
  },
  {
    date: "2026-12-22",
    title: "One set of motion values",
    changes: {
      added: ["Three durations and three easings, shared by every component and set in Figma."],
      refined: [
        "Buttons shrink slightly while pressed.",
        "The highlight in a **Dropdown Menu** follows the pointer and arrow keys at once instead of fading behind them.",
        "Switches, chevrons and progress bars stay still for people who ask for reduced motion.",
      ],
    },
  },
  {
    date: "2026-12-22",
    title: "Skeleton and Empty State are stable",
    changes: {
      refined: [
        "**Skeleton** shapes are easier to see, and a loading paragraph keeps its height when the text arrives.",
        "**Empty State** has a smaller title and more room in cards and tables.",
      ],
    },
  },
  {
    date: "2026-12-21",
    title: "App Shell and Command Menu are stable",
    changes: {
      refined: [
        "The header in **App Shell** stays in view while the page scrolls.",
        "On phones, the open sidebar dims the page, and a tap outside closes it.",
      ],
    },
  },
  {
    date: "2026-12-20",
    title: "Action Bar and Select Tile are stable",
    changes: {
      refined: [
        "**Action Bar** has clearer spacing between the count and its actions.",
        "**Select Tile** shows the chosen option with a brand border.",
      ],
    },
  },
  {
    date: "2026-12-19",
    title: "Seven components are stable",
    changes: {
      refined: [
        "**Entity**, **File Upload**, **Filter Button**, **Date Picker**, **Date Range Picker**, **Calendar** and **Media Card** now match Figma and are ready to rely on.",
        "A **Filter Button** shows its value in brand colour while the filter is on, with a clear button inside the border.",
      ],
    },
  },
  {
    date: "2026-12-17",
    title: "Multi Select takes typed values",
    changes: {
      added: ["**Multi Select** can take values that aren't in the list, such as email addresses. Type one, or paste several at once."],
      refined: [
        "Chosen values stay on one line. The ones that don't fit become a “+3” chip that shows the rest.",
        "The close button on a **Toast** sits on its corner and shows on hover, on keyboard focus and always on touch screens.",
      ],
    },
  },
  {
    date: "2026-12-16",
    title: "Tables keep text on one line",
    changes: {
      refined: [
        "Text in a **Table** cell is cut off with “…” and shows in full in a tooltip. Cut the middle instead to keep a file name's ending, or let a cell take two lines.",
        "Links in the **Navigation Bar** scroll sideways when they don't fit.",
      ],
      fixed: [
        "The focus ring shows on the selected item in a **Segmented Control**.",
        "Neutral and warning **System Alerts** are readable in dark mode.",
      ],
    },
  },
  {
    date: "2026-12-15",
    title: "Nine components for data-heavy screens",
    intro: "All nine start in beta.",
    changes: {
      added: [
        "**Spreadsheet** lets people edit many values in place with the keyboard.",
        "**Kanban Card**, **Chart Card** and **Progress Tracker** cover the main parts of a pipeline or dashboard.",
        "**Filter Button** shows which filters are on, and **Action Bar** works on the rows people select.",
        "**Media Card**, **Select Tile** and **Action Tile** join the cards.",
      ],
      refined: ["A **Table** column can stay in place while the rest scrolls."],
    },
  },
  {
    date: "2026-12-12",
    title: "Fields for long lists, dates and files",
    changes: {
      added: [
        "**Combo Box** and **Multi Select** filter a long list as people type.",
        "**Date Picker** and **Date Range Picker** take a typed date or one picked from a **Calendar**.",
        "**File Upload** has a button or a drop area, and shows the progress of each file.",
      ],
      refined: ["Every list now has the same row heights, spacing and check mark, from **Select** to **Command Menu**."],
    },
  },
  {
    date: "2026-12-12",
    title: "App Shell, Stat Card and Spinner",
    changes: {
      added: [
        "**App Shell** puts the sidebar, header and page together, on desktop and phones.",
        "**Stat Card** shows a key number and its change, and **Spinner** covers loading when the shape isn't known.",
      ],
    },
  },
  {
    date: "2026-12-11",
    title: "Command Menu, Skeleton and Empty State",
    changes: {
      added: [
        "**Command Menu** opens with ⌘K to jump to a page or run an action.",
        "**Skeleton** and **Empty State** cover the moments before there's anything to show.",
        "The **Sidebar** can hold a workspace switcher, announcements, a getting-started card and the account menu.",
      ],
    },
  },
  {
    date: "2026-12-10",
    title: "Canter as a package",
    changes: {
      added: ["The components, icons, fonts and tokens install together. [Installation](/docs/installation) sets it up with one command."],
    },
  },
  {
    date: "2026-12-04",
    title: "Sidebar, Navigation Bar and neutral dark mode",
    changes: {
      added: ["**Sidebar** and **Navigation Bar** give every screen the same structure."],
      refined: [
        "Dark mode uses neutral greys on a black background, with lighter surfaces for what sits on top.",
        "Fields are quieter at rest and in focus, and cards lose their heavy outline.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "One icon set for every component",
    changes: {
      added: ["Icons come from one set, drawn in the same outline style."],
      refined: [
        "**Dropdown Menu** can filter its items, select all and show progress.",
        "**Pagination** can use real links, so each page has its own address.",
      ],
      fixed: [
        "The page responds again after closing a dialog opened from a menu.",
        "Actions on coloured **Toasts** and **System Alerts** are readable in dark mode.",
      ],
    },
  },
  {
    date: "2026-11-27",
    title: "Panels, messages and navigation",
    changes: {
      added: [
        "**Side Panel**, **Pop-up** and **Status Modal** cover details, quick forms and confirmations.",
        "**Notifications** and **System Alert** tell people what happened.",
        "**Breadcrumbs**, **Pagination**, **Progress Stepper** and **Accordion** help people through long lists and multi-step tasks.",
      ],
      fixed: ["**Pagination** fits on a phone screen."],
    },
  },
  {
    date: "2026-11-27",
    title: "Six form controls",
    changes: {
      added: ["**Search**, **Text Area**, **Slider**, **Segmented Control**, **Radio Group** and **Checkbox Group**."],
    },
  },
  {
    date: "2026-11-26",
    title: "Avatar and Dropdown Menu",
    changes: {
      added: [
        "**Avatar** shows a photo, initials or an icon, with a dot for who's online.",
        "**Dropdown Menu** keeps several actions behind one button.",
      ],
    },
  },
];
