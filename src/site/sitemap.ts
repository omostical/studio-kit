import { color, effectStyles, measurements, typeRoles, typeStyles } from "@/tokens/generated";

/*
 * The docs sidebar's sub-pages as plain data (no components), so the shared layout can list them without loading the
 * pages themselves. src/site/docs.tsx and src/site/foundations.tsx render them.
 */

const m = measurements.desktop as Record<string, string>;
const radius = Object.keys(m).filter((k) => k.startsWith("Corner Radius/"));
const gaps = Object.keys(m).filter((k) => k.startsWith("Gap/"));
const names = Object.keys(color.light);

/** The Docs pages in sidebar order. `slug` "" is /docs itself. */
export const DOCS = [
  { slug: "", title: "About Canter", summary: "The AI-ready design system for data-heavy apps: what it is, why we're making it and what's inside." },
  { slug: "installation", title: "Installation", summary: "Add Canter to a project and see your first component on the page." },
  { slug: "usage", title: "Usage", summary: "Build a first screen, choose the right component and test it with real data." },
  { slug: "theming", title: "Theming", summary: "Make your own layouts match the components, in light and dark." },
  { slug: "build-with-ai", title: "Build with AI", summary: "Give your assistant the rules, so it looks things up and doesn't guess." },
  { slug: "figma-and-workbench", title: "Figma and workbench", summary: "How a design decision becomes code, for people who change Canter." },
] as const;

export type DocSlug = (typeof DOCS)[number]["slug"];

/** The Foundations sub-pages, in sidebar order: `/foundations/<slug>`. */
export const FOUNDATIONS = [
  { slug: "colour", title: "Colour", summary: `${names.length} colours named for their job, such as a card's background or a danger label. Each has a light and a dark value.` },
  { slug: "type", title: "Type", summary: `${Object.keys(typeRoles).length} roles for the text on a screen, from page title to helper, and the ${Object.keys(typeStyles).length} styles behind them.` },
  { slug: "spacing", title: "Spacing", summary: `${gaps.length} steps. Small ones hold a record together, and large ones keep sections apart.` },
  { slug: "radius", title: "Radius", summary: `${radius.length} corners for controls and containers, made to nest: the inner corner is always the smaller one.` },
  { slug: "sizes", title: "Sizes", summary: "One set of heights for buttons and fields, so a row of them lines up. They grow on phones." },
  { slug: "elevation", title: "Elevation", summary: `${Object.keys(effectStyles).length} shadows that show what sits above the page, from a card's edge to an open dialog.` },
] as const;

export type FoundationSlug = (typeof FOUNDATIONS)[number]["slug"];
