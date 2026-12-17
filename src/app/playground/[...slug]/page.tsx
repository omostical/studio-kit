import { notFound } from "next/navigation";
import { WorkPage } from "@/site/WorkPage";
import { findWork, workGroups } from "@/site/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return workGroups("playground").flatMap((g) => g.items.map((i) => ({ slug: i.slug.split("/") })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const found = findWork("playground", (await params).slug.join("/"));
  return { title: found ? `${found.item.title} — Studio Kit` : "Studio Kit", description: found?.item.description };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const found = findWork("playground", (await params).slug.join("/"));
  if (!found) notFound();
  return <WorkPage item={found.item} section="playground" group={found.group} />;
}
