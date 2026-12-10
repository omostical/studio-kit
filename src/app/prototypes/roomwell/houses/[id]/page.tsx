import { Suspense } from "react";
import { notFound } from "next/navigation";
import { HOUSES } from "../../data";
import { HouseDetail } from "./house-detail";

export function generateStaticParams() {
  return HOUSES.map((h) => ({ id: h.id }));
}

export default async function HousePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!HOUSES.some((h) => h.id === id)) notFound();
  // useSearchParams (the ?tab= link from the licence banner) needs a Suspense boundary when prerendered.
  return (
    <Suspense>
      <HouseDetail id={id} />
    </Suspense>
  );
}
