import { notFound } from "next/navigation";
import { FOUNDATIONS, FoundationPage, type FoundationSlug } from "@/site/foundations";

export const dynamicParams = false;

export function generateStaticParams() {
  return FOUNDATIONS.map((f) => ({ section: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const f = FOUNDATIONS.find((x) => x.slug === section);
  return { title: f ? `${f.title} — Foundations — Studio Kit` : "Studio Kit", description: f?.summary };
}

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!FOUNDATIONS.some((f) => f.slug === section)) notFound();
  return <FoundationPage slug={section as FoundationSlug} />;
}
