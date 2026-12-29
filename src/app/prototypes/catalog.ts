/**
 * The prototype catalog: every page under /prototypes. New entries show in the private lab (/lab), which the public site
 * doesn't have; `isPublished` below decides what the public site shows under Patterns and Templates.
 *
 * Add one entry when you add a screen (the /prototype skill does this). `path` is the route without
 * "/prototypes/". Templates are starting points: copy a template's folder to start a new screen.
 */

export type PrototypeStatus = "draft" | "review" | "approved";

export interface Prototype {
  /** Route under /prototypes, e.g. "billing-settings" or "templates/dashboard". */
  path: string;
  title: string;
  /** One sentence: what the screen is for. */
  description: string;
  /** draft = being built · review = ready for feedback · approved = agreed, and published on the public site
   * (never for labs and reviews). Only a person approves. */
  status: PrototypeStatus;
  /** Last change, ISO date (YYYY-MM-DD). */
  updated: string;
  /**
   * `page` (default): a complete screen built from many components, published under Templates. `pattern`: a small
   * block of two or three components on a stage (a `ComponentFrame` prototype), published under Patterns. `lab`:
   * options side by side to pick a design direction. `review`: a component review kept as a record. Labs and reviews
   * stay in the lab.
   */
  kind?: "page" | "pattern" | "lab" | "review";
  /** The industry it's for, which is its group under Patterns and Templates. `sales-crm`: docs/CRM-BLOCKS.md. */
  series?: Industry;
}

/** Industries with their own patterns and templates, in the order the site lists them. */
export const INDUSTRY = { "sales-crm": "Sales CRM" } as const;
export type Industry = keyof typeof INDUSTRY;

/** Whether the public site shows it. Everything else is blocked there (next.config.ts). */
export const isPublished = (p: Prototype) => p.status === "approved" && p.kind !== "lab" && p.kind !== "review";

export const templates: Prototype[] = [
  {
    path: "templates/component",
    title: "Component",
    description: "One component or module on a soft stage, with its title and description underneath. Start here for anything smaller than a page.",
    status: "review",
    updated: "2026-12-05",
  },
  {
    path: "templates/dashboard",
    title: "Dashboard",
    description: "Key numbers, a table of recent activity and progress towards goals, with loading and error states.",
    status: "review",
    updated: "2026-11-30",
  },
  {
    path: "templates/settings",
    title: "Settings",
    description: "Tabbed settings: a validated profile form, notification switches and a danger zone with confirmation.",
    status: "review",
    updated: "2026-11-30",
  },
  {
    path: "templates/sign-in",
    title: "Sign in",
    description: "Email and password sign-in with field errors, a failed-attempt alert and single sign-on.",
    status: "review",
    updated: "2026-11-30",
  },
  {
    path: "templates/list-detail",
    title: "List and detail",
    description: "A searchable, filterable table whose rows open a details panel, with an empty search result.",
    status: "review",
    updated: "2026-11-30",
  },
];

export const screens: Prototype[] = [
  {
    path: "icon-motion-lab",
    title: "Icon motion lab",
    description: "When icons move inside real buttons, how one swaps for another and how the motion ends, plus all 100 icons with their motion.",
    status: "draft",
    updated: "2026-12-28",
    kind: "lab",
  },
  {
    path: "homepage-lab",
    title: "Homepage lab",
    description: "The top of the home page three ways, each telling the AI-ready, one-industry-at-a-time story: a quiet list, an industry switch and three industries side by side, with two headlines to choose from.",
    status: "draft",
    updated: "2026-12-24",
    kind: "lab",
  },
  {
    path: "crm/enrichment-waterfall",
    title: "Enrichment waterfall",
    description: "Finds a verified email for each lead by asking one data source after another, and stops at the first that has it. Change the order to see what it does to the bill.",
    status: "approved",
    updated: "2026-12-22",
    kind: "pattern",
    series: "sales-crm",
  },
  {
    path: "text-size-review",
    title: "Text size review",
    description: "The change to affectUI's text style, before and after, on one screen and component by component: titles, key numbers and group labels.",
    status: "review",
    updated: "2026-12-22",
    kind: "lab",
  },
  {
    path: "typography-lab",
    title: "Typography lab",
    description: "Today's text style names next to a simpler set (group, size, weight), on their own and on real screens, with three naming choices to settle before anything is renamed.",
    status: "review",
    updated: "2026-12-22",
    kind: "lab",
  },
  {
    path: "table-review",
    title: "Table review",
    description: "Today's Table beside the one built for Roomwell: nine differences, every option rendered live, with the decision for each (built into Table).",
    status: "approved",
    updated: "2026-12-24",
    kind: "review",
  },
  {
    path: "stable-batch-10",
    title: "Stable batch 10 review",
    description: "Skeleton and Empty State: the choices the code made without a Figma design, every option rendered live side by side, with the decision for each (both promoted to stable).",
    status: "approved",
    updated: "2026-12-22",
    kind: "review",
  },
  {
    path: "stable-batch-9",
    title: "Stable batch 9 review",
    description: "Command Menu and App Shell, the code-only components already in use: the choices the code made without a Figma design, every option rendered live, with the decision for each (both promoted to stable).",
    status: "approved",
    updated: "2026-12-21",
    kind: "review",
  },
  {
    path: "stable-batch-8",
    title: "Stable batch 8 review",
    description: "Code vs Figma for Action Bar and Select Tile, every option rendered live side by side, with the decision for each difference (both promoted to stable).",
    status: "approved",
    updated: "2026-12-20",
    kind: "review",
  },
  {
    path: "stable-batch-7",
    title: "Stable batch 7 review",
    description: "Code vs Figma for Entity, File Upload, Filter Button, the date pickers, Calendar and Media Card, with the decision for each difference (all seven promoted to stable).",
    status: "approved",
    updated: "2026-12-19",
    kind: "review",
  },
  {
    path: "weekly-usage-report",
    title: "Weekly usage report",
    description: "A weekly AI adoption report: summary, this week's numbers, highlights and power users going quiet.",
    status: "draft",
    updated: "2026-12-17",
  },
  {
    path: "agent-run-timeline",
    title: "Agent run timeline",
    description: "One agent run on a timeline: each step's time and type, a failed test and its retry, live while it runs.",
    status: "draft",
    updated: "2026-12-05",
    kind: "pattern",
  },
  {
    path: "account-monitoring",
    title: "Account monitoring",
    description: "A campaign's enriched company list: pinned columns, AI-filled columns, row selection and export.",
    status: "draft",
    updated: "2026-12-14",
  },
  {
    path: "ticket-reply",
    title: "Ticket reply",
    description: "A support ticket for reviewing System Alert, Segmented Control, Text Area and Toast together: banner statuses, view switching, reply validation and toasts with Undo.",
    status: "draft",
    updated: "2026-12-16",
  },
  {
    path: "sidebar-item-lab",
    title: "Sidebar item lab",
    description: "The Sidebar Item as it works today: icon, count, Badge, shortcut, arrow and the combinations, active, disabled, nested and collapsed, each in a real Sidebar, before reworking it.",
    status: "draft",
    updated: "2026-12-17",
    kind: "lab",
  },
  {
    path: "motion-lab",
    title: "Motion lab",
    description: "The motion choices from the animations audit that need a person: instant or fading row hover, a press shrink on buttons, and the kit's motion tokens compared with Material 3 and Carbon, with a 4× slow-down.",
    status: "approved",
    updated: "2026-12-18",
    kind: "lab",
  },
  {
    path: "toast-close-lab",
    title: "Toast close lab",
    description: "Where the Toast's × sits (inside, or a round button on the top-right or top-left corner) and whether it shows only on hover, with live toasts to try it.",
    status: "draft",
    updated: "2026-12-17",
    kind: "lab",
  },
  {
    path: "command-menu-lab",
    title: "Command menu lab",
    description: "The command menu drawn four ways (today, Calm, Compact, Guided) with switches for search size, row height, second text, headings, shortcuts, icons and footer, to pick a direction before the component changes.",
    status: "draft",
    updated: "2026-12-12",
    kind: "lab",
  },
  {
    path: "new-invoice",
    title: "New invoice",
    description: "An invoice form that uses the Combo Box (customer, country) and Date picker (issue and due date, linked to payment terms), with validation and a toast.",
    status: "draft",
    updated: "2026-12-12",
  },
  {
    path: "tidewater/layout-lab",
    title: "Layout lab",
    description: "The grey page, full-height sidebar and white content panel in the affectUI arrangement, with the gap, corners, edge, scrolling and phone sidebar to compare.",
    status: "draft",
    updated: "2026-12-04",
    kind: "lab",
  },
  {
    path: "tidewater/fields-lab",
    title: "Fields lab",
    description: "Search, text fields and buttons side by side in a toolbar, a card and a form, plus the breadcrumb above the title, to compare quieter looks.",
    status: "draft",
    updated: "2026-12-04",
    kind: "lab",
  },
  {
    path: "tidewater/tabs-lab",
    title: "Tabs lab",
    description: "The same screens with chips, underline or segments as the switcher, to compare them before writing the rule.",
    status: "draft",
    updated: "2026-12-04",
    kind: "lab",
  },
  {
    path: "tidewater",
    title: "Tidewater (app flow)",
    description: "A documentary team's project space in the app shell: overview, clips with review, team and settings.",
    status: "review",
    updated: "2026-12-04",
  },
  {
    path: "billing-settings",
    title: "Billing settings",
    description: "Plan, payment method and invoices for a workspace.",
    status: "draft",
    updated: "2026-11-21",
  },
  {
    path: "team-members",
    title: "Team members",
    description: "Workspace members with search, role filters, a details panel and invites.",
    status: "draft",
    updated: "2026-11-27",
  },
  {
    path: "checkout",
    title: "Checkout",
    description: "A three-step print-shop checkout with an order summary, a holiday banner and FAQs.",
    status: "draft",
    updated: "2026-11-27",
  },
  {
    path: "project-overview",
    title: "Project overview",
    description: "Project home for a video-editing team: numbers, render queue, clips and activity.",
    status: "draft",
    updated: "2026-11-27",
  },
];
