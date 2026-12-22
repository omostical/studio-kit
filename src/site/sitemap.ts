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
  { slug: "", title: "Introduction", summary: "What Canter is, and where to find each part." },
  { slug: "installation", title: "Installation", summary: "Add the kit to a project with one command." },
  { slug: "usage", title: "Usage", summary: "Import a component, add an icon and set its props." },
  { slug: "theming", title: "Theming", summary: "Match your own layouts to the kit, and turn on dark mode." },
  { slug: "build-with-ai", title: "Build with AI", summary: "Give Claude, Cursor or v0 what they need to use the kit correctly." },
  { slug: "figma-and-workbench", title: "Figma and workbench", summary: "How a design change reaches the code." },
] as const;

export type DocSlug = (typeof DOCS)[number]["slug"];

/** The Foundations sub-pages, in sidebar order: `/foundations/<slug>`. */
export const FOUNDATIONS = [
  { slug: "colour", title: "Colour", summary: `${names.length} colour tokens: surfaces, text, borders, controls, status and categories, Light and Dark.` },
  { slug: "type", title: "Type", summary: `${Object.keys(typeRoles).length} text roles and the ${Object.keys(typeStyles).length} styles behind them, used as type-<name> classes.` },
  { slug: "spacing", title: "Spacing", summary: `${gaps.length} gap steps for padding and gaps (p-gap-9, gap-gap-5).` },
  { slug: "radius", title: "Radius", summary: `${radius.length} corner radii for controls and containers.` },
  { slug: "sizes", title: "Sizes", summary: "Heights of controls and fields, desktop and mobile." },
  { slug: "elevation", title: "Elevation", summary: `${Object.keys(effectStyles).length} shadows, from a hairline to an overlay.` },
] as const;

export type FoundationSlug = (typeof FOUNDATIONS)[number]["slug"];
