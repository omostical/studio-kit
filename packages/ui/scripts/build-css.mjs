// Puts the styles next to the built JavaScript: the generated tokens, the fonts, and one styles.css that a project
// imports after Tailwind. Runs after tsup (package.json "build").
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const pkg = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = join(pkg, "..", "..");
const dist = join(pkg, "dist");

await mkdir(join(dist, "fonts"), { recursive: true });
for (const f of ["theme.css", "tokens.css"]) await copyFile(join(repo, "src/styles/generated", f), join(dist, f));
for (const f of ["Inter-Variable-latin.woff2", "Inter-Variable-latin-ext.woff2", "GeistMono-Variable.woff2", "Inter-LICENSE.txt", "Geist-LICENSE.txt"]) {
  await copyFile(join(repo, "public/fonts", f), join(dist, "fonts", f));
}
for (const f of ["motion.css", "icon-motion.css"]) await copyFile(join(repo, "src/styles", f), join(dist, f));
await copyFile(join(repo, "DESIGN.md"), join(dist, "DESIGN.md"));

// The font faces, as in src/app/globals.css but with paths into the package.
const inter = (file, range) => `@font-face {
  font-family: "Inter";
  src: url("./fonts/${file}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
  unicode-range: ${range};
}`;
await writeFile(
  join(dist, "fonts.css"),
  [
    inter(
      "Inter-Variable-latin.woff2",
      "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    ),
    inter(
      "Inter-Variable-latin-ext.woff2",
      "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"
    ),
    `@font-face {
  font-family: "Geist Mono";
  src: url("./fonts/GeistMono-Variable.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}`,
  ].join("\n\n") + "\n"
);

await writeFile(
  join(dist, "styles.css"),
  `/* @omostical/studio-kit styles. In your global CSS, after Tailwind:
 *   @import "tailwindcss";
 *   @import "@omostical/studio-kit/styles.css";
 * theme.css maps the tokens to utilities (bg-fill-brand, p-gap-9, type-label-strong-small …), tokens.css holds their
 * light and dark values ([data-theme="dark"] on any parent switches), fonts.css loads Inter and Geist Mono, motion.css
 * opens and closes the overlays, icon-motion.css moves the icons in buttons, and
 * @source lets Tailwind see the classes the components use. To rebrand, import your own token overrides after this. */
@import "./theme.css";
@import "./tokens.css";
@import "./fonts.css";
@import "./motion.css";
@import "./icon-motion.css";
@source "./index.js";

body {
  background: var(--bg-surface-section);
  color: var(--text-primary);
  font-family: var(--font-family-body), ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
`
);
console.log("✓ styles.css, theme.css, tokens.css, motion.css, icon-motion.css, fonts and DESIGN.md copied to packages/ui/dist");
