/*
 * The entries on /changelog, newest first: what someone building with the kit would notice, in plain language. The
 * full record stays in CHANGELOG.md. Add an entry at the top when a change is worth telling people about; the page
 * works out its week and link from the date and title. The title says what is better for the reader, and the intro why
 * it matters (.agents/rules/writing.md). Items take **bold**, `code` and [links](url).
 */
export type ChangeKind = "added" | "refined" | "fixed";

export interface ChangeEntry {
  /** The day it was built, YYYY-MM-DD. */
  date: string;
  title: string;
  /** Why it matters, in a sentence or two under the title. */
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
    date: "2026-12-24",
    title: "Every component page helps you choose",
    intro: "Most of the time you know the problem, not the component. Each page now starts with when to use it and names what to use instead.",
    changes: {
      added: [
        "[About Canter](/docs), with the vision, everything in the library and the industries it's for.",
        "A short example on each component page, ready to copy.",
        "What each component already does for keyboard and screen reader users, apart from what you need to add.",
        "[Usage](/docs/usage) has a guide to the components people mix up, and a list of difficult cases to test.",
      ],
      refined: [
        "[Installation](/docs/installation) says what you should see when it works, and what to do when it doesn't.",
        "Assistants read the same text through [Copy prompt and /llms.txt](/docs/build-with-ai), so they choose by the same rules.",
      ],
    },
  },
  {
    date: "2026-12-22",
    title: "Studio Kit is now Canter",
    intro: "The name is new and the system is the same. The package is still `@omostical/studio-kit`, so your code doesn't change.",
    changes: {},
  },
  {
    date: "2026-12-22",
    title: "Choose text by its job, not its size",
    intro: "You no longer have to work out which size a title should be. Pick the role, such as `page-title`, `card-title` or `helper`, and it matches every other screen. The old names still work.",
    changes: {
      refined: [
        "Titles in modals, side panels, pop-ups and empty states are smaller, so the content comes first.",
        "Supporting text is lighter in light mode, and still readable on every neutral background.",
        "Key numbers in **Stat Card** and **Chart Card** are the same size, so a row of them lines up.",
      ],
    },
  },
  {
    date: "2026-12-22",
    title: "Movement that keeps up with people",
    intro: "When people use a menu a hundred times a day, a slow fade gets in the way. Every component now shares three short durations and three easings, set in Figma.",
    changes: {
      refined: [
        "The highlight in a **Dropdown Menu** follows the pointer and arrow keys at once.",
        "Buttons shrink slightly while pressed, so people can feel that it worked.",
        "Switches, chevrons and progress bars stay still for people who ask for less motion.",
      ],
    },
  },
  {
    date: "2026-12-22",
    title: "Loading and empty screens you can rely on",
    intro: "**Skeleton** and **Empty State** are stable, so their props won't change under you.",
    changes: {
      refined: [
        "A loading paragraph keeps its height when the text arrives, so the page doesn't jump.",
        "**Skeleton** shapes are easier to see.",
        "**Empty State** has a smaller title and more room in cards and tables.",
      ],
    },
  },
  {
    date: "2026-12-21",
    title: "The frame of your app is ready",
    intro: "**App Shell** and **Command Menu** are stable. Together they give every screen its sidebar, its header and a way to jump anywhere with ⌘K.",
    changes: {
      refined: [
        "The header stays in view while the page scrolls.",
        "On phones, the open sidebar dims the page, and a press outside closes it.",
      ],
    },
  },
  {
    date: "2026-12-20",
    title: "Clearer choices, clearer selections",
    intro: "**Action Bar** and **Select Tile** are stable.",
    changes: {
      refined: [
        "The count in an **Action Bar** stands apart from its actions, so people see how many records they're about to change.",
        "The chosen **Select Tile** has a brand border.",
      ],
    },
  },
  {
    date: "2026-12-19",
    title: "People can see which filters are on",
    intro: "A **Filter Button** shows its value in the brand colour, with a clear button inside it. It's one of seven components that are now stable.",
    changes: {
      refined: [
        "**Entity**, **File Upload**, **Date Picker**, **Date Range Picker**, **Calendar** and **Media Card** are stable too, and match Figma.",
      ],
    },
  },
  {
    date: "2026-12-17",
    title: "Paste a whole list into one field",
    intro: "**Multi Select** takes values that aren't in its list, such as the email addresses of a new team. Type one or paste them all, and each is added on its own.",
    changes: {
      refined: [
        "Chosen values stay on one line, so the form keeps its height. The ones that don't fit become a “+3” that shows the rest.",
        "The close button on a **Toast** sits on its corner. It shows on hover and keyboard focus, and always on touch screens.",
      ],
    },
  },
  {
    date: "2026-12-16",
    title: "Long text no longer breaks a table",
    intro: "One long company name used to push a whole row out of line. Text in a **Table** now stays on one line and shows in full on hover or focus.",
    changes: {
      refined: [
        "You can cut the middle to keep the end of a file name or ID, or let a note take two lines.",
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
    title: "Nine components for heavier work",
    intro: "Boards, dashboards and bulk edits each needed parts Canter didn't have. All nine start in beta.",
    changes: {
      added: [
        "**Spreadsheet**, for correcting many values in place from the keyboard.",
        "**Kanban Card**, **Chart Card** and **Progress Tracker**, for boards and dashboards.",
        "**Filter Button** and **Action Bar**, for narrowing a list and acting on the rows people select.",
        "**Media Card**, **Select Tile** and **Action Tile**, for choosing by eye.",
      ],
      refined: ["A **Table** column can stay in place while the rest scrolls."],
    },
  },
  {
    date: "2026-12-12",
    title: "Find an answer in a long list by typing",
    intro: "Scrolling through two hundred countries is slow. The new fields let people type what they know.",
    changes: {
      added: [
        "**Combo Box** and **Multi Select** filter a long list as people type.",
        "**Date Picker** and **Date Range Picker** take a typed date, or one picked from a **Calendar**.",
        "**File Upload** has a button or a drop area, and shows the progress of each file.",
      ],
      refined: ["Every list has the same row height, spacing and check mark, from **Select** to **Command Menu**."],
    },
  },
  {
    date: "2026-12-12",
    title: "Start every screen from the same frame",
    changes: {
      added: [
        "**App Shell** puts the sidebar, header and page together, on desktop and phones.",
        "**Stat Card** shows a key number and how it has changed.",
        "**Spinner** covers loading when you can't tell what shape the content will take.",
      ],
    },
  },
  {
    date: "2026-12-11",
    title: "Go anywhere with ⌘K",
    intro: "People who use an app all day shouldn't have to look for a page. **Command Menu** opens from the keyboard and runs actions too.",
    changes: {
      added: [
        "**Skeleton** and **Empty State** cover the moments before there's anything to show.",
        "The **Sidebar** can hold a workspace switcher, announcements, a getting-started card and the account menu.",
      ],
    },
  },
  {
    date: "2026-12-10",
    title: "Install everything with one command",
    intro: "The components, icons, fonts and tokens come as one package. [Installation](/docs/installation) sets it up for you.",
    changes: {},
  },
  {
    date: "2026-12-04",
    title: "A calmer dark mode",
    intro: "Dark mode uses neutral greys on black, with lighter surfaces for what sits on top, so the data stands out and the frame doesn't.",
    changes: {
      added: ["**Sidebar** and **Navigation Bar** give every screen the same structure."],
      refined: ["Fields are quieter at rest and in focus, and cards lose their heavy outline."],
    },
  },
  {
    date: "2026-11-30",
    title: "One icon set for every component",
    intro: "Every icon is drawn in the same outline style, so they look right side by side.",
    changes: {
      refined: [
        "**Dropdown Menu** can filter its items, select all and show progress.",
        "**Pagination** can use real links, so each page has its own address to share.",
      ],
      fixed: [
        "The page responds again after closing a dialog opened from a menu.",
        "Actions on coloured **Toasts** and **System Alerts** are readable in dark mode.",
      ],
    },
  },
  {
    date: "2026-11-27",
    title: "Open a record without leaving the list",
    intro: "**Side Panel** keeps the page in view while people check the details. **Pop-up** and **Status Modal** cover quick forms and confirmations.",
    changes: {
      added: [
        "**Notifications** and **System Alert** tell people what happened.",
        "**Breadcrumbs**, **Pagination**, **Progress Stepper** and **Accordion** help people through long lists and tasks with several steps.",
      ],
      fixed: ["**Pagination** fits on a phone screen."],
    },
  },
  {
    date: "2026-11-27",
    title: "Six more ways to ask a question",
    changes: {
      added: ["**Search**, **Text Area**, **Slider**, **Segmented Control**, **Radio Group** and **Checkbox Group**."],
    },
  },
  {
    date: "2026-11-26",
    title: "Put a face to a record",
    changes: {
      added: [
        "**Avatar** shows a photo, initials or an icon, with a dot for who's online.",
        "**Dropdown Menu** keeps several actions behind one button.",
      ],
    },
  },
];
