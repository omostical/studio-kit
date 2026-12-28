#!/usr/bin/env node
// Icon guard: Canter's icons are licensed Nucleo icons (Standard licence, https://nucleoapp.com/license).
// That licence allows up to 100 Nucleo icons in publicly accessible source files, and forbids sharing them as an
// icon pack. This repository is public, so the copied icon components in src/icons/nucleo must stay at 100 or fewer,
// and every one must be exported from src/icons/index.ts (no unused icons kept around).
// Every icon also names how it moves, with a motion that exists in src/styles/icon-motion.css.
import { readdirSync, readFileSync } from "node:fs";

const LIMIT = 100;
const dir = "src/icons/nucleo";
const files = readdirSync(dir).filter((f) => f.endsWith(".tsx"));
const index = readFileSync("src/icons/index.ts", "utf8");
const motions = new Set([...readFileSync("src/styles/icon-motion.css", "utf8").matchAll(/data-icon-motion="([a-z0-9-]+)"/g)].map((m) => m[1]));
const problems = [];

if (files.length > LIMIT) {
  problems.push(
    `${files.length} Nucleo icons in ${dir}; the Nucleo Standard licence allows ${LIMIT} in a public repository. Remove unused icons, or ask the team about the Extended licence or making the repository private.`
  );
}
for (const f of files) {
  const name = f.replace(/\.tsx$/, "");
  if (!index.includes(`./nucleo/${name}"`)) problems.push(`${dir}/${f} is not exported from src/icons/index.ts — export it or delete it.`);
  const used = [...readFileSync(`${dir}/${f}`, "utf8").matchAll(/data-icon-motion="([^"]*)"/g)].map((m) => m[1]);
  if (!used.length) problems.push(`${dir}/${f} has no motion — add data-icon-motion to its <svg> or to a <g> around the part that moves (names: src/styles/icon-motion.css).`);
  for (const m of used) if (!motions.has(m)) problems.push(`${dir}/${f} uses the motion "${m}", which src/styles/icon-motion.css doesn't have.`);
}

if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  process.exit(1);
}
console.log(`✓ ${files.length} of ${LIMIT} Nucleo icons, all exported from @/icons, each with a motion.`);
