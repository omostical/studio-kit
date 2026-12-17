import { notFound } from "next/navigation";
import { WorkPage } from "@/site/WorkPage";
import { labs, pageTemplates, pages } from "@/site/work";

export const dynamicParams = false;

const all = () => [...pages(), ...pageTemplates(), ...labs()];

export function generateStaticParams() {
  return all().map((p) => ({ slug: p.slug.split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const slug = (await params).slug.join("/");
  const item = all().find((p) => p.slug === slug);
  return { title: item ? `${item.title} — Studio Kit` : "Studio Kit", description: item?.description };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const slug = (await params).slug.join("/");
  const template = pageTemplates().find((p) => p.slug === slug);
  const lab = labs().find((p) => p.slug === slug);
  const item = template ?? lab ?? pages().find((p) => p.slug === slug);
  if (!item) notFound();
  return <WorkPage item={item} section={template ? "Templates" : lab ? "Labs" : "Pages"} />;
}
