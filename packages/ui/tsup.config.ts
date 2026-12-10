import { defineConfig } from "tsup";
import pkg from "./package.json";

/**
 * Builds @omostical/studio-kit from the components and icons where they live today (src/components, src/icons), so nothing
 * moves and open branches keep merging cleanly. The `@/` paths resolve through the root tsconfig.
 *
 * Every export is a client component ("use client" at the top of each bundle): the components use state, effects
 * and Radix, so a Next.js server component can render them but they hydrate on the client.
 */

// React and every runtime dependency stay imports, so a project installs them once and shares them with its own code.
const external = [...Object.keys(pkg.peerDependencies), ...Object.keys(pkg.dependencies)].map(
  (name) => new RegExp(`^${name.replace("/", "\\/")}(\\/.*)?$`)
);

export default defineConfig({
  entry: {
    index: "../../src/components/index.ts",
    icons: "../../src/icons/index.ts",
  },
  tsconfig: "../../tsconfig.json",
  format: ["esm"],
  dts: { compilerOptions: { incremental: false, composite: false, baseUrl: "../..", paths: { "@/*": ["./src/*"] } } },
  clean: true,
  sourcemap: true,
  target: "es2022",
  outDir: "dist",
  external,
  outExtension: () => ({ js: ".js", dts: ".d.ts" }),
  banner: { js: '"use client";' },
});
