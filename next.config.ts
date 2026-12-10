import type { NextConfig } from "next";

/**
 * The site's pages import the kit as other projects do: `@studio-kit/ui` and `@studio-kit/ui/icons`.
 *
 * - `next build` (CI, Vercel) and `tsc` use the built package in packages/ui/dist, so a component, export or type
 *   that the package fails to ship breaks this site's build before it reaches anyone else. `prebuild` builds it.
 * - `next dev` points the same imports at the source in src/components and src/icons, so editing a component,
 *   or saving from the workbench, shows up straight away without rebuilding the package.
 */
const dev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: dev
    ? {
        resolveAlias: {
          "@studio-kit/ui/icons": "./src/icons/index.ts",
          "@studio-kit/ui": "./src/components/index.ts",
        },
      }
    : undefined,
};

export default nextConfig;
