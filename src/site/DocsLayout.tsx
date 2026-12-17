import { SiteShell, type ShellGroup, type ShellLink } from "@/site/SiteShell";
import { siteComponents } from "@/site/catalog";
import { componentGroups } from "@/site/nav";
import { labs, pages, patterns, pageTemplates } from "@/site/work";

/**
 * The docs site's frame for every docs route (/library, /docs, /foundations, /changelog, /components/*, /pages/*,
 * /patterns/*): one sidebar that holds the whole site map, as Studio Kit's own AppShell. Each route's layout.tsx
 * renders this.
 */
export function DocsLayout({ children }: { children: React.ReactNode }) {
  const all = siteComponents();
  const groups: ShellGroup[] = componentGroups.map((g) => ({
    name: g.name,
    items: all.filter((c) => c.group === g.name).map((c) => ({ slug: c.slug, title: c.title, status: c.status })),
  }));
  const link = (base: string) => (p: { slug: string; title: string; status?: string }): ShellLink => ({
    href: `${base}/${p.slug}`,
    title: p.title,
    status: p.status,
  });
  return (
    <SiteShell
      groups={groups}
      work={[
        { name: "Pages", items: pages().map(link("/pages")) },
        { name: "Templates", items: pageTemplates().map(link("/pages")) },
        { name: "Patterns", items: patterns().map(link("/patterns")) },
        { name: "Labs", items: labs().map(link("/pages")) },
      ]}
    >
      {children}
    </SiteShell>
  );
}
