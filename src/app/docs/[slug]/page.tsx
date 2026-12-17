import { notFound } from "next/navigation";
import { DocPage } from "@/site/docs";
import { DOCS, type DocSlug } from "@/site/sitemap";

export const dynamicParams = false;

export function generateStaticParams() {
  return DOCS.filter((d) => d.slug).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = DOCS.find((d) => d.slug === slug);
  return { title: doc ? `${doc.title} — Docs — Studio Kit` : "Studio Kit", description: doc?.summary };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!DOCS.some((d) => d.slug === slug && slug)) notFound();
  return <DocPage slug={slug as DocSlug} />;
}
