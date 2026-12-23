import { screens, templates, type PrototypeStatus } from "@/app/prototypes/catalog";
import { scenes } from "@/app/showcase/catalog";

/**
 * Everything built from the kit, for the docs sidebar: the Playground (two or more components working together, and
 * labs that compare options) and Templates (complete screens). Read from the prototype and showcase catalogs, so
 * adding an entry there adds it here.
 */
export interface WorkItem {
  /** Route under /playground or /templates (may contain "/", e.g. "tidewater/tabs-lab"). */
  slug: string;
  title: string;
  description: string;
  /** draft · review · approved; showcase scenes have none. */
  status?: PrototypeStatus;
  updated: string;
  /** The live page this entry previews. */
  src: string;
  /** Where it comes from, for the page's subtitle. */
  source: "prototype" | "template" | "showcase";
}

export interface WorkGroup {
  name: string;
  items: WorkItem[];
}

export type WorkSection = "playground" | "templates";

export const STATUS_LABEL: Record<PrototypeStatus, string> = { draft: "Draft", review: "Review", approved: "Approved" };

const fromScreen = (s: (typeof screens)[number]): WorkItem => ({ ...s, slug: s.path, src: `/prototypes/${s.path}`, source: "prototype" });
// Template paths start with "templates/"; drop it so the address reads /templates/dashboard.
const fromTemplate = (t: (typeof templates)[number]): WorkItem => ({
  ...t,
  slug: t.path.replace(/^templates\//, ""),
  src: `/prototypes/${t.path}`,
  source: "template",
});

/** Playground: Sales CRM (the series in docs/CRM-BLOCKS.md), Patterns (components together in a product moment) and Labs (options side by side). */
export function playground(): WorkGroup[] {
  return [
    { name: "Sales CRM", items: screens.filter((s) => s.series === "sales-crm").map(fromScreen) },
    {
      name: "Patterns",
      items: [
        ...screens.filter((s) => s.kind === "pattern" && !s.series).map(fromScreen),
        ...scenes.map((s) => ({
          slug: s.path,
          title: s.title,
          description: s.description,
          updated: s.updated,
          src: `/showcase/${s.path}`,
          source: "showcase" as const,
        })),
        ...templates.filter((t) => t.path === "templates/component").map(fromTemplate),
      ],
    },
    { name: "Labs", items: screens.filter((s) => s.kind === "lab").map(fromScreen) },
  ];
}

/** Templates: starting points to copy, and complete screens built from the kit. */
export function templateGroups(): WorkGroup[] {
  return [
    { name: "Starting points", items: templates.filter((t) => t.path !== "templates/component").map(fromTemplate) },
    { name: "Screens", items: screens.filter((s) => !s.kind || s.kind === "page").map(fromScreen) },
  ];
}

export function workGroups(section: WorkSection): WorkGroup[] {
  return section === "playground" ? playground() : templateGroups();
}

/** The entry at `/<section>/<slug>`, with the group it sits in. */
export function findWork(section: WorkSection, slug: string): { item: WorkItem; group: string } | undefined {
  for (const g of workGroups(section)) {
    const item = g.items.find((i) => i.slug === slug);
    if (item) return { item, group: g.name };
  }
  return undefined;
}
