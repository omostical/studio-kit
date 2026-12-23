/** Made-up deals for the CRM on the home page. The totals on screen are worked out from these, never typed in. */

export const STAGES = ["Qualified", "Demo booked", "Proposal sent", "Won"] as const;
export type StageIndex = 0 | 1 | 2 | 3;

/** How likely a deal in each stage is to close, for the weighted forecast. */
const CHANCE = [0.2, 0.4, 0.7, 1] as const;

export interface Person {
  name: string;
  role: string;
}

export interface Deal {
  id: string;
  company: string;
  value: number;
  stage: StageIndex;
  /** The rep who runs it. */
  owner: string;
  close: string;
  champion: Person;
  /** Who signs. `onDeal` is false while nobody has spoken to them yet. */
  buyer: Person & { onDeal: boolean };
}

export const DEALS: Deal[] = [
  {
    id: "kestrel",
    company: "Kestrel Analytics",
    value: 24000,
    stage: 0,
    owner: "Nadia Boateng",
    close: "28 Jan",
    champion: { name: "Amara Okafor", role: "VP Sales" },
    buyer: { name: "Ruth Adeyemi", role: "CFO", onDeal: false },
  },
  {
    id: "fieldpoint",
    company: "Fieldpoint Logistics",
    value: 18500,
    stage: 0,
    owner: "Leo Marsh",
    close: "4 Feb",
    champion: { name: "Tomás Rivera", role: "Sales Director" },
    buyer: { name: "Ines Duarte", role: "Managing Director", onDeal: true },
  },
  {
    id: "juniper",
    company: "Juniper Labs",
    value: 42000,
    stage: 1,
    owner: "Nadia Boateng",
    close: "21 Jan",
    champion: { name: "Jonas Lindqvist", role: "Head of RevOps" },
    buyer: { name: "Clara Voss", role: "CFO", onDeal: true },
  },
  {
    id: "elevate",
    company: "Elevate Dental",
    value: 12800,
    stage: 1,
    owner: "Sam Okoro",
    close: "30 Jan",
    champion: { name: "Mei Tanaka", role: "COO" },
    buyer: { name: "Paul Brandt", role: "Founder", onDeal: false },
  },
  {
    id: "harbor",
    company: "Harbor Media",
    value: 36000,
    stage: 2,
    owner: "Leo Marsh",
    close: "14 Jan",
    champion: { name: "Priya Nair", role: "CRO" },
    buyer: { name: "Owen Hale", role: "CEO", onDeal: true },
  },
  {
    id: "cedar",
    company: "Cedar & Vale",
    value: 9600,
    stage: 2,
    owner: "Sam Okoro",
    close: "9 Jan",
    champion: { name: "Hana Sato", role: "Operations Lead" },
    buyer: { name: "Daniel Fox", role: "Founder", onDeal: true },
  },
  {
    id: "northgate",
    company: "Northgate Energy",
    value: 31000,
    stage: 3,
    owner: "Nadia Boateng",
    close: "18 Dec",
    champion: { name: "Eva Lindholm", role: "Sales Manager" },
    buyer: { name: "Marc Oduya", role: "CFO", onDeal: true },
  },
  {
    id: "saltmarsh",
    company: "Saltmarsh Foods",
    value: 15200,
    stage: 0,
    owner: "Sam Okoro",
    close: "11 Feb",
    champion: { name: "Farah Aziz", role: "Head of Sales" },
    buyer: { name: "Colin Reeve", role: "Finance Director", onDeal: true },
  },
  {
    id: "orbit",
    company: "Orbit Travel",
    value: 27500,
    stage: 2,
    owner: "Nadia Boateng",
    close: "23 Jan",
    champion: { name: "Lucía Romero", role: "VP Revenue" },
    buyer: { name: "Peter Lang", role: "CFO", onDeal: true },
  },
  {
    id: "tallow",
    company: "Tallow & Co",
    value: 14300,
    stage: 3,
    owner: "Leo Marsh",
    close: "11 Dec",
    champion: { name: "Isla Grant", role: "Operations Lead" },
    buyer: { name: "Theo Marin", role: "Founder", onDeal: true },
  },
];

export const pounds = (n: number) => `£${n.toLocaleString("en-GB")}`;

export function totals(deals: Deal[]) {
  const open = deals.filter((d) => d.stage < 3);
  const won = deals.filter((d) => d.stage === 3);
  const sum = (list: Deal[], weigh = false) => list.reduce((n, d) => n + d.value * (weigh ? CHANCE[d.stage] : 1), 0);
  return { open: sum(open), openCount: open.length, forecast: Math.round(sum(open, true)), won: sum(won), wonCount: won.length };
}
