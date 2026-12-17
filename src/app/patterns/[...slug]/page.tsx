import { notFound } from "next/navigation";
import { WorkPage } from "@/site/WorkPage";
import { patterns } from "@/site/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return patterns().map((p) => ({ slug: p.slug.split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const slug = (await params).slug.join("/");
  const item = patterns().find((p) => p.slug === slug);
  return { title: item ? `${item.title} — Studio Kit` : "Studio Kit", description: item?.description };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const slug = (await params).slug.join("/");
  const item = patterns().find((p) => p.slug === slug);
  if (!item) notFound();
  return <WorkPage item={item} section="Patterns" />;
}
