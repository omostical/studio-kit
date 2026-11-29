import "server-only";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { componentSources } from "./components";

/**
 * Named versions of a component's settings, kept in .workbench/<id>.json so they can be committed and shared.
 * A version is the size values (step names per control) plus any token edits; loading one doesn't touch code.
 */

export interface Version {
  name: string;
  savedAt: string;
  values: Record<string, Record<string, string>>;
  tokenEdits: Record<string, Record<string, string>>;
}

const DIR = join(process.cwd(), ".workbench");

function fileFor(id: string) {
  if (!componentSources[id]) throw new Error(`Unknown component "${id}"`);
  return join(DIR, `${id}.json`);
}

export function listVersions(id: string): Version[] {
  const file = fileFor(id);
  if (!existsSync(file)) return [];
  return (JSON.parse(readFileSync(file, "utf8")).versions ?? []) as Version[];
}

function write(id: string, versions: Version[]) {
  mkdirSync(DIR, { recursive: true });
  writeFileSync(fileFor(id), JSON.stringify({ component: id, versions }, null, 2) + "\n");
}

const isMap = (v: unknown): v is Record<string, Record<string, string>> =>
  !!v &&
  typeof v === "object" &&
  Object.values(v).every((inner) => !!inner && typeof inner === "object" && Object.values(inner).every((x) => typeof x === "string"));

/** Adds a version, or replaces the one with the same name. */
export function saveVersion(id: string, input: { name?: unknown; values?: unknown; tokenEdits?: unknown }): Version[] {
  const name = typeof input.name === "string" ? input.name.trim().slice(0, 60) : "";
  if (!name) throw new Error("Give the version a name.");
  if (!isMap(input.values)) throw new Error("The version's values aren't in the expected shape.");
  const tokenEdits = input.tokenEdits ?? {};
  if (!isMap(tokenEdits)) throw new Error("The version's token edits aren't in the expected shape.");
  const version: Version = { name, savedAt: new Date().toISOString(), values: input.values, tokenEdits };
  const versions = [...listVersions(id).filter((v) => v.name !== name), version];
  write(id, versions);
  return versions;
}

export function deleteVersion(id: string, name: string): Version[] {
  const versions = listVersions(id).filter((v) => v.name !== name);
  write(id, versions);
  return versions;
}
