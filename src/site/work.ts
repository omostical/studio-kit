import { screens, templates, type PrototypeStatus } from "@/app/prototypes/catalog";
import { scenes } from "@/app/showcase/catalog";

/**
 * Everything built from the kit, for the docs sidebar and Library: Pages (whole screens), Templates (starting
 * points), Patterns (one module or component in a product moment) and Labs (options compared side by side). Read from the prototype and showcase
 * catalogs, so adding an entry there adds it here.
 */
export interface WorkItem {
  /** Route under /pages or /patterns (may contain "/", e.g. "tidewater/tabs-lab"). */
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

export const STATUS_LABEL: Record<PrototypeStatus, string> = { draft: "Draft", review: "Review", approved: "Approved" };

export function pages(): WorkItem[] {
  return screens
    .filter((s) => !s.kind || s.kind === "page")
    .map((s) => ({ ...s, slug: s.path, src: `/prototypes/${s.path}`, source: "prototype" as const }));
}

export function labs(): WorkItem[] {
  return screens
    .filter((s) => s.kind === "lab")
    .map((s) => ({ ...s, slug: s.path, src: `/prototypes/${s.path}`, source: "prototype" as const }));
}

export function pageTemplates(): WorkItem[] {
  return templates.map((t) => ({ ...t, slug: t.path, src: `/prototypes/${t.path}`, source: "template" as const }));
}

export function patterns(): WorkItem[] {
  return [
    ...screens
      .filter((s) => s.kind === "pattern")
      .map((s) => ({ ...s, slug: s.path, src: `/prototypes/${s.path}`, source: "prototype" as const })),
    ...scenes.map((s) => ({
      slug: s.path,
      title: s.title,
      description: s.description,
      updated: s.updated,
      src: `/showcase/${s.path}`,
      source: "showcase" as const,
    })),
  ];
}
