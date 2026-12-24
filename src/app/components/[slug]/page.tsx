import { notFound } from "next/navigation";
import { componentDoc, exampleCounts, siteComponents } from "@/site/catalog";
import { ComponentPage } from "@/site/ComponentPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return siteComponents().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = siteComponents().find((c) => c.slug === slug);
  return { title: item ? `${item.title} — Canter` : "Canter", description: item?.summary };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = siteComponents().find((c) => c.slug === slug);
  if (!item) notFound();
  return <ComponentPage item={item} doc={componentDoc(slug)} examples={exampleCounts().get(slug) ?? 0} />;
}
