import { notFound } from "next/navigation";
import { WorkPage } from "@/site/WorkPage";
import { findWork, workGroups } from "@/site/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return workGroups("lab").flatMap((g) => g.items.map((i) => ({ slug: i.slug.split("/") })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const found = findWork("lab", (await params).slug.join("/"));
  return { title: found ? `${found.item.title} — Canter` : "Canter", description: found?.item.description };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const found = findWork("lab", (await params).slug.join("/"));
  if (!found) notFound();
  return <WorkPage item={found.item} section="lab" group={found.group} />;
}
