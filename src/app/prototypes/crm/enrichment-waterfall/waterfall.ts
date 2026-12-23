/**
 * The enrichment waterfall as plain data and arithmetic, so the screen only draws it.
 *
 * Each lead is looked up in one source after another until an address passes verification. The rules that make it a
 * waterfall rather than a list of lookups:
 * - A source charges only when it returns an address. "No match" is free.
 * - An address that fails verification is still charged, and the lead moves on to the next source.
 * - Nothing after the first verified address is asked, so the order of the sources decides the bill.
 *
 * People, companies and sources are made up.
 */

export type SourceId = "mailgraph" | "northlist" | "peoplebase" | "dataharbor";
/** What a source gives back: a verified address, an address that bounces, or nothing. */
export type Outcome = "verified" | "bounced" | "none";

export interface Source {
  id: SourceId;
  name: string;
  /** Credits charged for each address it returns. */
  credits: number;
}

export interface Lead {
  name: string;
  role: string;
  company: string;
  email: string;
  outcomes: Record<SourceId, Outcome>;
}

export const SOURCES: Record<SourceId, Source> = {
  mailgraph: { id: "mailgraph", name: "Mailgraph", credits: 1 },
  northlist: { id: "northlist", name: "Northlist", credits: 2 },
  peoplebase: { id: "peoplebase", name: "Peoplebase", credits: 3 },
  dataharbor: { id: "dataharbor", name: "Dataharbor", credits: 5 },
};

export type OrderId = "cheapest" | "coverage";

export const ORDERS: Record<OrderId, { label: string; sources: SourceId[] }> = {
  cheapest: { label: "Cheapest first", sources: ["mailgraph", "northlist", "peoplebase", "dataharbor"] },
  coverage: { label: "Best coverage first", sources: ["dataharbor", "peoplebase", "northlist", "mailgraph"] },
};

export const LEADS: Lead[] = [
  {
    name: "Amara Okafor",
    role: "VP Sales",
    company: "Kestrel Analytics",
    email: "amara@kestrel.example",
    outcomes: { mailgraph: "none", northlist: "verified", peoplebase: "verified", dataharbor: "verified" },
  },
  {
    name: "Jonas Lindqvist",
    role: "Head of RevOps",
    company: "Juniper Labs",
    email: "jonas@juniper.example",
    outcomes: { mailgraph: "verified", northlist: "none", peoplebase: "verified", dataharbor: "verified" },
  },
  {
    name: "Priya Nair",
    role: "CRO",
    company: "Harbor Media",
    email: "priya@harbor.example",
    outcomes: { mailgraph: "bounced", northlist: "none", peoplebase: "verified", dataharbor: "verified" },
  },
  {
    name: "Tomás Rivera",
    role: "Sales Director",
    company: "Fieldpoint Logistics",
    email: "t.rivera@fieldpoint.example",
    outcomes: { mailgraph: "none", northlist: "none", peoplebase: "none", dataharbor: "verified" },
  },
  {
    name: "Mei Tanaka",
    role: "COO",
    company: "Elevate Dental",
    email: "mei@elevate.example",
    outcomes: { mailgraph: "bounced", northlist: "verified", peoplebase: "none", dataharbor: "verified" },
  },
  {
    name: "Daniel Fox",
    role: "Founder",
    company: "Cedar & Vale",
    email: "",
    outcomes: { mailgraph: "none", northlist: "none", peoplebase: "none", dataharbor: "none" },
  },
];

/** Seconds one lookup takes, and how long after the lead above each lead starts. */
const LOOKUP = 0.8;
const STAGGER = 0.3;

/** `asking`: waiting for the source. `waiting`: not reached yet. `skipped`: an earlier source already matched. */
export type CellState = Outcome | "asking" | "waiting" | "skipped";

export interface LeadRun {
  lead: Lead;
  cells: { source: Source; state: CellState }[];
  /** The source whose address passed verification, once it has. */
  match?: Source;
  /** Sources that have answered so far. */
  lookups: number;
  /** Credits charged so far, including addresses that bounced. */
  credits: number;
  done: boolean;
}

/** How many sources this lead asks before it stops. */
function asked(lead: Lead, order: SourceId[]) {
  const hit = order.findIndex((id) => lead.outcomes[id] === "verified");
  return hit === -1 ? order.length : hit + 1;
}

/** One lead, `elapsed` seconds into the run. */
function runLead(lead: Lead, index: number, order: SourceId[], elapsed: number): LeadRun {
  const total = asked(lead, order);
  const time = elapsed - index * STAGGER;
  // The small allowance keeps 2.4 / 0.8 from landing just under 3.
  const answered = Math.max(0, Math.min(total, Math.floor(time / LOOKUP + 1e-6)));
  const done = answered === total;
  const answers = order.slice(0, answered).map((id) => SOURCES[id]);
  return {
    lead,
    cells: order.map((id, i) => ({
      source: SOURCES[id],
      state: i < answered ? lead.outcomes[id] : done ? "skipped" : i === answered && time >= 0 ? "asking" : "waiting",
    })),
    match: answers.find((s) => lead.outcomes[s.id] === "verified"),
    lookups: answered,
    credits: answers.reduce((sum, s) => sum + (lead.outcomes[s.id] === "none" ? 0 : s.credits), 0),
    done,
  };
}

export interface Run {
  leads: LeadRun[];
  found: number;
  lookups: number;
  credits: number;
  done: boolean;
}

export function runAt(orderId: OrderId, elapsed: number): Run {
  const leads = LEADS.map((lead, i) => runLead(lead, i, ORDERS[orderId].sources, elapsed));
  return {
    leads,
    found: leads.filter((l) => l.match).length,
    lookups: leads.reduce((sum, l) => sum + l.lookups, 0),
    credits: leads.reduce((sum, l) => sum + l.credits, 0),
    done: leads.every((l) => l.done),
  };
}

/** Seconds the whole run takes. */
export function duration(orderId: OrderId) {
  return Math.max(...LEADS.map((lead, i) => i * STAGGER + asked(lead, ORDERS[orderId].sources) * LOOKUP));
}
