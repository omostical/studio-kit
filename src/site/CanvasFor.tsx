"use client";

import { buttonMeta } from "@/components/Button/Button.meta";
import { playgrounds } from "@/workbench/playgrounds";
import type { ComponentMeta } from "@/workbench/types";
import { ComponentCanvas } from "./ComponentCanvas";

/** Components with a canvas on the docs site: their workbench metadata and Properties playground. Add one per line. */
const CANVASES = {
  button: { meta: buttonMeta as unknown as ComponentMeta, playground: playgrounds.Button },
};

export type CanvasSlug = keyof typeof CANVASES;

/** The canvas for a component page (a client component, so the page itself can stay on the server). */
export function CanvasFor({ slug }: { slug: CanvasSlug }) {
  const { meta, playground } = CANVASES[slug];
  return <ComponentCanvas meta={meta} playground={playground} />;
}
