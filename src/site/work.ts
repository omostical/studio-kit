import { INDUSTRY, isPublished, screens, templates, type Prototype, type PrototypeStatus } from "@/app/prototypes/catalog";
import { scenes } from "@/app/showcase/catalog";
import { LIVE } from "@/site/live";

/**
 * Everything built from the kit's components, for the site's Patterns and Templates and the private lab.
 *
 * - Patterns: small blocks of two or three components. Public.
 * - Templates: complete screens built from many components, such as a dashboard. Public.
 * - Lab: everything not published yet, plus labs and reviews. Only at /lab, which nothing links to and the public
 *   site doesn't have.
 *
 * Read from the prototype and showcase catalogs. An entry moves from the lab to Patterns or Templates when its
 * status there becomes "approved" (labs, reviews and showcase scenes always stay in the lab).
 */
export interface WorkItem {
  /** Route under its section (may contain "/", e.g. "crm/enrichment-waterfall"). */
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

export type WorkSection = "patterns" | "templates" | "lab";

export const STATUS_LABEL: Record<PrototypeStatus, string> = { draft: "Draft", review: "Review", approved: "Approved" };

const all = [...screens, ...templates];
const isTemplate = (p: Prototype) => p.path.startsWith("templates/");
const isPattern = (p: Prototype) => p.kind === "pattern";

const toItem = (p: Prototype): WorkItem => ({
  ...p,
  slug: p.path,
  src: `/prototypes/${p.path}`,
  source: isTemplate(p) ? "template" : "prototype",
});

/** Published work, one group per industry; what fits any industry comes last. */
function published(items: Prototype[]): WorkGroup[] {
  const live = items.filter(isPublished);
  return [
    ...Object.entries(INDUSTRY).map(([id, name]) => ({ name, items: live.filter((p) => p.series === id).map(toItem) })),
    { name: "Any industry", items: live.filter((p) => !p.series).map(toItem) },
  ];
}

function lab(): WorkGroup[] {
  const open = all.filter((p) => !isPublished(p));
  const pages = open.filter((p) => !p.kind || p.kind === "page");
  return [
    {
      name: "Patterns",
      items: [
        ...open.filter(isPattern).map(toItem),
        ...scenes.map((s) => ({
          slug: `scenes/${s.path}`,
          title: s.title,
          description: s.description,
          updated: s.updated,
          src: `/showcase/${s.path}`,
          source: "showcase" as const,
        })),
      ],
    },
    { name: "Templates", items: pages.map(toItem) },
    { name: "Labs", items: open.filter((p) => p.kind === "lab").map(toItem) },
    { name: "Reviews", items: open.filter((p) => p.kind === "review").map(toItem) },
  ];
}

/** A section's groups, without empty ones. The lab has none on the public site. */
export function workGroups(section: WorkSection): WorkGroup[] {
  if (section === "lab") return LIVE ? [] : lab().filter((g) => g.items.length > 0);
  return published(all.filter((p) => isPattern(p) === (section === "patterns"))).filter((g) => g.items.length > 0);
}

/** Whether a section has anything to list; links to it are left out while it doesn't. */
export const hasWork = (section: WorkSection) => workGroups(section).length > 0;

/** For lists of links: drops the ones to a section with nothing in it. */
export const isListed = ({ href }: { href: string }) =>
  !(["/patterns", "/templates"].includes(href) && !hasWork(href.slice(1) as WorkSection));

/** The entry at `/<section>/<slug>`, with the group it sits in. */
export function findWork(section: WorkSection, slug: string): { item: WorkItem; group: string } | undefined {
  for (const g of workGroups(section)) {
    const item = g.items.find((i) => i.slug === slug);
    if (item) return { item, group: g.name };
  }
  return undefined;
}
