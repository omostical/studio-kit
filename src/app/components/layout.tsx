import { SiteShell, type ShellGroup } from "@/site/SiteShell";
import { siteComponents } from "@/site/catalog";
import { componentGroups } from "@/site/nav";

/** The docs site: Library, Docs, Foundations, Changelog and a page per component, in Studio Kit's own AppShell. */
export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  const all = siteComponents();
  const groups: ShellGroup[] = componentGroups.map((g) => ({
    name: g.name,
    items: all.filter((c) => c.group === g.name).map((c) => ({ slug: c.slug, title: c.title, status: c.status })),
  }));
  return <SiteShell groups={groups}>{children}</SiteShell>;
}
