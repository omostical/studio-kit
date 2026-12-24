import type { NextConfig } from "next";
import { isPublished, screens, templates } from "./src/app/prototypes/catalog";
import { LIVE } from "./src/site/live";

/**
 * The site's pages import the kit as other projects do: `@omostical/studio-kit` and `@omostical/studio-kit/icons`.
 *
 * - `next build` (CI, Vercel) and `tsc` use the built package in packages/ui/dist, so a component, export or type
 *   that the package fails to ship breaks this site's build before it reaches anyone else. `prebuild` builds it.
 * - `next dev` points the same imports at the source in src/components and src/icons, so editing a component,
 *   or saving from the workbench, shows up straight away without rebuilding the package.
 */
const dev = process.env.NODE_ENV === "development";

// The public site has only published work. Each published prototype page stays (Patterns and Templates show it in a
// frame); every other prototype, showcase scene and review image is "not found" there. Local development and pull
// request previews keep them all, at /lab.
const published = [...screens, ...templates].filter(isPublished).map((p) => `${p.path}(?:/|$)`);
const hidden = ["/lab/:path*", "/showcase/:path*", "/review/:path*", `/prototypes/:path(${published.length ? `(?!${published.join("|")})` : ""}.*)`];

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: dev
    ? {
        resolveAlias: {
          "@omostical/studio-kit/icons": "./src/icons/index.ts",
          "@omostical/studio-kit": "./src/components/index.ts",
        },
      }
    : undefined,
  // public/install.sh as plain text, so a browser shows it instead of downloading it (/install is
  // src/app/install/route.ts).
  // The docs site map moved into one sidebar (src/site/DocsLayout.tsx): old addresses go to their new place.
  async redirects() {
    return [
      { source: "/tokens", destination: "/foundations", permanent: true },
      { source: "/components", destination: "/library", permanent: true },
      { source: "/components/docs", destination: "/docs", permanent: true },
      { source: "/components/foundations", destination: "/foundations", permanent: true },
      { source: "/components/changelog", destination: "/changelog", permanent: true },
      { source: "/prototypes", destination: LIVE ? "/patterns" : "/lab", permanent: false },
      { source: "/showcase", destination: LIVE ? "/patterns" : "/lab", permanent: false },
      { source: "/playground/crm/enrichment-waterfall", destination: "/patterns/crm/enrichment-waterfall", permanent: false },
    ];
  },
  // `beforeFiles` runs ahead of pages and public/ files. No route has this address, so people get the 404 page.
  async rewrites() {
    return { beforeFiles: LIVE ? hidden.map((source) => ({ source, destination: "/unpublished" })) : [], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      {
        source: "/install.sh",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=300" },
        ],
      },
    ];
  },
};

export default nextConfig;
