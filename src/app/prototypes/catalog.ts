/**
 * The prototype catalog: every page under /prototypes, listed on the index (/prototypes).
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
  /** draft = being built · review = ready for feedback · approved = agreed, use it as a reference. */
  status: PrototypeStatus;
  /** Last change, ISO date (YYYY-MM-DD). */
  updated: string;
}

export const templates: Prototype[] = [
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
    path: "roomwell",
    title: "Roomwell agent inbox (HMO CRM)",
    description: "An AI lettings agent's proposals waiting for the landlord's approval, with key numbers, a review panel and undo.",
    status: "draft",
    updated: "2026-12-04",
  },
  {
    path: "roomwell/houses",
    title: "Roomwell houses and rooms",
    description: "Shared houses with selection, sorting, filters and pages; each opens rooms, tenants, certificates and documents.",
    status: "draft",
    updated: "2026-12-04",
  },
  {
    path: "roomwell/maintenance",
    title: "Roomwell maintenance",
    description: "Repair tickets the agent triaged, with each ticket's progress, quick reassignment, a contractor note and closing.",
    status: "draft",
    updated: "2026-12-04",
  },
  {
    path: "roomwell/settings",
    title: "Roomwell agent settings",
    description: "What the agent may do without asking: autonomy, spend limit, tone of voice and rules by topic.",
    status: "draft",
    updated: "2026-12-04",
  },
  {
    path: "roomwell/table-lab",
    title: "Table lab",
    description: "The Roomwell houses, tickets and tenants tables together, with clickable names, number alignment, the sort arrow and header alignment to compare. Each table shows its row height.",
    status: "draft",
    updated: "2026-12-05",
  },
  {
    path: "tidewater/layout-lab",
    title: "Layout lab",
    description: "The grey page, full-height sidebar and white content panel in the affectUI arrangement, with the gap, corners, edge, scrolling and phone sidebar to compare.",
    status: "draft",
    updated: "2026-12-04",
  },
  {
    path: "tidewater/fields-lab",
    title: "Fields lab",
    description: "Search, text fields and buttons side by side in a toolbar, a card and a form, plus the breadcrumb above the title, to compare quieter looks.",
    status: "draft",
    updated: "2026-12-04",
  },
  {
    path: "tidewater/tabs-lab",
    title: "Tabs lab",
    description: "The same screens with chips, underline or segments as the switcher, to compare them before writing the rule.",
    status: "draft",
    updated: "2026-12-04",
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
