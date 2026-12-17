/**
 * The showcase catalog: every scene under /showcase, listed on the index (/showcase).
 *
 * A scene is one component on an empty stage, in a realistic product moment, made to be looked at, recorded and
 * shared (a short screen recording, a post, a design review). Screens with many parts belong in /prototypes.
 * Add one entry when you add a scene (the /showcase skill does this). `path` is the route without "/showcase/".
 */

export interface Scene {
  /** Route under /showcase, e.g. "segmented-control". */
  path: string;
  title: string;
  /** The Studio Kit components the scene shows, by their code name. */
  components: string[];
  /** One sentence: the product moment it shows. */
  description: string;
  /** Last change, ISO date (YYYY-MM-DD). */
  updated: string;
}

export const scenes: Scene[] = [
  {
    path: "segmented-control",
    title: "Filtering expense claims",
    components: ["SegmentedControl"],
    description: "Status filters, a smaller filter with icons and an icon-only view switcher, each changing the view right away.",
    updated: "2026-12-01",
  },
  {
    path: "tabs",
    title: "A person's profile",
    components: ["Tabs"],
    description: "Underline tabs across a person's profile, and pill tabs that narrow the people list, with the indicator sliding between them.",
    updated: "2026-12-01",
  },
  {
    path: "dropdown-menu",
    title: "Actions on a payroll run",
    components: ["DropdownMenu", "IconButton", "Tooltip"],
    description: "A More menu on a payroll run: grouped actions with icons, descriptions and shortcuts, and the destructive one last.",
    updated: "2026-12-01",
  },
  {
    path: "dropdown-menu-account",
    title: "The account menu",
    components: ["DropdownMenu", "Avatar", "Button", "Toast"],
    description: "A user menu opened from the account button: plan, usage in a submenu, a toggle with a working shortcut, an external link and Help.",
    updated: "2026-12-03",
  },
];
