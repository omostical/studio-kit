import { ENTRIES, VERSIONS, type ChangeEntry } from "@/site/highlights";

const DAY = 86_400_000;
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);
const format = (d: Date, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(d);

export interface DatedEntry extends ChangeEntry {
  /** The entry's anchor on the page. */
  id: string;
  /** "December 22" (the year is in the week's label) */
  day: string;
}

export interface ChangeWeek {
  /** The week's anchor on the page, e.g. "week-2026-12-21". */
  id: string;
  /** "Dec 21 – 27, 2026" */
  range: string;
  version?: string;
  entries: DatedEntry[];
}

/** The week a day falls in, Monday to Sunday. */
function weekOf(iso: string) {
  const day = at(iso);
  const monday = new Date(day.getTime() - ((day.getUTCDay() + 6) % 7) * DAY);
  return { monday, sunday: new Date(monday.getTime() + 6 * DAY) };
}

function rangeLabel(from: Date, to: Date) {
  const sameYear = from.getUTCFullYear() === to.getUTCFullYear();
  const sameMonth = sameYear && from.getUTCMonth() === to.getUTCMonth();
  const start = format(from, { month: "short", day: "numeric", ...(sameYear ? {} : { year: "numeric" }) });
  const end = sameMonth ? `${to.getUTCDate()}, ${to.getUTCFullYear()}` : format(to, { month: "short", day: "numeric", year: "numeric" });
  return `${start} – ${end}`;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The changelog's entries grouped by week, newest first. Weeks without entries are left out. */
export function changelogWeeks(): ChangeWeek[] {
  const weeks = new Map<string, ChangeWeek>();
  ENTRIES.forEach((entry) => {
    const { monday, sunday } = weekOf(entry.date);
    const id = `week-${monday.toISOString().slice(0, 10)}`;
    if (!weeks.has(id)) {
      const released = VERSIONS.filter((v) => at(v.date) >= monday && at(v.date) <= sunday).sort((a, b) => b.date.localeCompare(a.date))[0];
      weeks.set(id, { id, range: rangeLabel(monday, sunday), version: released?.version, entries: [] });
    }
    weeks.get(id)!.entries.push({
      ...entry,
      id: slug(entry.title),
      day: format(at(entry.date), { month: "long", day: "numeric" }),
    });
  });
  return [...weeks.values()];
}
