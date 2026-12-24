import { SiteShell, type NavGroup, type SiteNav } from "@/site/SiteShell";
import { siteComponents } from "@/site/catalog";
import { componentGroups } from "@/site/nav";
import { DOCS, FOUNDATIONS } from "@/site/sitemap";
import { workGroups, type WorkSection } from "@/site/work";

const work = (section: WorkSection): NavGroup[] =>
  workGroups(section).map((g) => ({
    name: g.name,
    items: g.items.map((i) => ({ href: `/${section}/${i.slug}`, title: i.title })),
  }));

/**
 * The docs site's frame for every docs route (/docs, /foundations, /changelog, /library, /components/*, /patterns,
 * /templates, /playground, /lab): one sidebar that holds the whole site map (all but the private /lab). Each route's layout.tsx renders this.
 */
export function DocsLayout({ children }: { children: React.ReactNode }) {
  const all = siteComponents();
  const nav: SiteNav = {
    docs: DOCS.map((d) => ({ href: d.slug ? `/docs/${d.slug}` : "/docs", title: d.title })),
    foundations: FOUNDATIONS.map((f) => ({ href: `/foundations/${f.slug}`, title: f.title })),
    library: componentGroups.map((g) => ({
      name: g.name,
      items: all
        .filter((c) => c.group === g.name)
        .map((c) => ({ href: `/components/${c.slug}`, title: c.title, status: c.status === "beta" ? "beta" : undefined })),
    })),
    patterns: work("patterns"),
    templates: work("templates"),
  };
  return <SiteShell nav={nav}>{children}</SiteShell>;
}
