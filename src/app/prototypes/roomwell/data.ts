import type { BadgeStatus } from "@/components";

/** Roomwell: an agentic CRM for HMO landlords. Every screen reads from here; changes live in local state only. */

export const BASE = "/prototypes/roomwell";

export const WORKSPACE = { name: "Northgate Lets", description: "8 HMOs · Leeds" };
export const ME = { name: "Priya Shah", role: "Landlord" };
export const AGENT = { name: "Roomwell agent", short: "Agent" };

/* ---------- Houses, rooms, tenants ---------- */

export type RoomStatus = "Let" | "Vacant" | "Notice given";
export const ROOM_STATUS: Record<RoomStatus, BadgeStatus> = {
  Let: "positive",
  Vacant: "neutral",
  "Notice given": "notice",
};

export interface Room {
  name: string;
  size: string;
  rent: number;
  tenant?: string;
  status: RoomStatus;
  contractEnds?: string;
  rentStatus?: "Paid" | "Due" | "Overdue";
}

export type Compliance = "Compliant" | "Expiring soon" | "Action needed";
export const COMPLIANCE_STATUS: Record<Compliance, BadgeStatus> = {
  Compliant: "positive",
  "Expiring soon": "notice",
  "Action needed": "negative",
};

export interface Certificate {
  name: string;
  /** Days left until it expires. */
  daysLeft: number;
  /** Length of the certificate, in days (licence 5 years, gas 1 year, EICR 5 years, fire alarm service 6 months). */
  term: number;
  expires: string;
  issuer: string;
}

export interface HouseDoc {
  name: string;
  type: "pdf" | "image" | "spreadsheet" | "document";
  added: string;
  size: string;
}

export interface House {
  id: string;
  address: string;
  area: string;
  contract: "Joint" | "Per room";
  licensedFor: number;
  rooms: Room[];
  compliance: Compliance;
  certificates: Certificate[];
  docs: HouseDoc[];
  arrears: number;
}

const certs = (licence: number, gas: number, eicr: number, alarm: number, licenceExpires: string, gasExpires: string): Certificate[] => [
  { name: "HMO licence", daysLeft: licence, term: 1825, expires: licenceExpires, issuer: "Leeds City Council" },
  { name: "Gas safety certificate", daysLeft: gas, term: 365, expires: gasExpires, issuer: "Kirkstall Heating (Gas Safe 581204)" },
  { name: "Electrical report (EICR)", daysLeft: eicr, term: 1825, expires: "11 Mar 2029", issuer: "Brightwire Electrical" },
  { name: "Fire alarm service", daysLeft: alarm, term: 182, expires: "2 Apr 2027", issuer: "Firecheck Yorkshire" },
];

const docs: HouseDoc[] = [
  { name: "HMO licence 2022.pdf", type: "pdf", added: "18 Jan 2022", size: "412 KB" },
  { name: "Gas safety record.pdf", type: "pdf", added: "9 Feb 2026", size: "188 KB" },
  { name: "Fire risk assessment.docx", type: "document", added: "4 Sep 2026", size: "96 KB" },
  { name: "Inventory, September.xlsx", type: "spreadsheet", added: "1 Sep 2026", size: "54 KB" },
  { name: "Kitchen after refit.jpg", type: "image", added: "28 Aug 2026", size: "2.1 MB" },
];

export const HOUSES: House[] = [
  {
    id: "ashgrove",
    address: "14 Ashgrove Road",
    area: "Hyde Park, LS6",
    contract: "Per room",
    licensedFor: 6,
    compliance: "Expiring soon",
    arrears: 475,
    certificates: certs(45, 62, 840, 120, "18 Jan 2027", "4 Feb 2027"),
    docs,
    rooms: [
      { name: "Room 1", size: "13 m²", rent: 525, tenant: "Jade Mensah", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 2", size: "11 m²", rent: 495, tenant: "Luca Romano", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 3", size: "12 m²", rent: 475, tenant: "Tom Okafor", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Overdue" },
      { name: "Room 4", size: "10 m²", rent: 460, tenant: "Hana Sato", status: "Notice given", contractEnds: "31 Jan 2027", rentStatus: "Paid" },
      { name: "Room 5", size: "14 m²", rent: 540, tenant: "Owen Price", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Due" },
      { name: "Attic room", size: "16 m²", rent: 575, status: "Vacant" },
    ],
  },
  {
    id: "brudenell",
    address: "27 Brudenell Street",
    area: "Hyde Park, LS6",
    contract: "Joint",
    licensedFor: 5,
    compliance: "Compliant",
    arrears: 0,
    certificates: certs(1310, 240, 1500, 140, "2 Jul 2030", "1 Aug 2027"),
    docs: docs.slice(0, 3),
    rooms: [
      { name: "Room 1", size: "12 m²", rent: 480, tenant: "Ellie Turner", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
      { name: "Room 2", size: "12 m²", rent: 480, tenant: "Sam Whitfield", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
      { name: "Room 3", size: "11 m²", rent: 480, tenant: "Ravi Gill", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
      { name: "Room 4", size: "10 m²", rent: 480, tenant: "Marta Nowak", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
      { name: "Room 5", size: "13 m²", rent: 480, tenant: "Chloe Byrne", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
    ],
  },
  {
    id: "cardigan",
    address: "9 Cardigan Road",
    area: "Headingley, LS6",
    contract: "Per room",
    licensedFor: 7,
    compliance: "Compliant",
    arrears: 0,
    certificates: certs(980, 300, 1210, 160, "11 Aug 2029", "30 Sep 2027"),
    docs: docs.slice(1, 4),
    rooms: [
      { name: "Room 1", size: "14 m²", rent: 545, tenant: "Isaac Bello", status: "Let", contractEnds: "31 Jan 2027", rentStatus: "Paid" },
      { name: "Room 2", size: "12 m²", rent: 520, tenant: "Nina Kowalski", status: "Let", contractEnds: "31 Jan 2027", rentStatus: "Paid" },
      { name: "Room 3", size: "12 m²", rent: 520, tenant: "Daniel Reyes", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 4", size: "11 m²", rent: 500, tenant: "Amara Eze", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 5", size: "11 m²", rent: 500, tenant: "Felix Brandt", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 6", size: "10 m²", rent: 480, tenant: "Grace Lin", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 7", size: "9 m²", rent: 450, tenant: "Yusuf Ali", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
    ],
  },
  {
    id: "mayville",
    address: "41 Mayville Avenue",
    area: "Burley, LS4",
    contract: "Per room",
    licensedFor: 5,
    compliance: "Compliant",
    arrears: 0,
    certificates: certs(1500, 190, 1600, 90, "8 Jan 2031", "12 Jun 2027"),
    docs: docs.slice(0, 2),
    rooms: [
      { name: "Room 1", size: "12 m²", rent: 470, tenant: "Kofi Asante", status: "Let", contractEnds: "31 Jul 2027", rentStatus: "Paid" },
      { name: "Room 2", size: "11 m²", rent: 460, tenant: "Lena Fischer", status: "Let", contractEnds: "31 Jul 2027", rentStatus: "Paid" },
      { name: "Room 3", size: "11 m²", rent: 460, tenant: "Ben Carter", status: "Let", contractEnds: "31 Jul 2027", rentStatus: "Due" },
      { name: "Room 4", size: "10 m²", rent: 440, tenant: "Aisha Rahman", status: "Let", contractEnds: "31 Jul 2027", rentStatus: "Paid" },
      { name: "Room 5", size: "13 m²", rent: 495, status: "Vacant" },
    ],
  },
  {
    id: "victoria",
    address: "18 Victoria Road",
    area: "Hyde Park, LS6",
    contract: "Joint",
    licensedFor: 6,
    compliance: "Action needed",
    arrears: 910,
    certificates: certs(700, -6, 1100, 30, "4 Nov 2028", "28 Nov 2026"),
    docs: docs.slice(0, 4),
    rooms: [
      { name: "Room 1", size: "13 m²", rent: 455, tenant: "Mia Johansson", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Overdue" },
      { name: "Room 2", size: "12 m²", rent: 455, tenant: "Callum Reid", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Overdue" },
      { name: "Room 3", size: "12 m²", rent: 455, tenant: "Priyanka Das", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
      { name: "Room 4", size: "11 m²", rent: 455, tenant: "Jonah Webb", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
      { name: "Room 5", size: "11 m²", rent: 455, tenant: "Sofia Marin", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
      { name: "Room 6", size: "10 m²", rent: 455, tenant: "Theo Grant", status: "Let", contractEnds: "30 Jun 2027", rentStatus: "Paid" },
    ],
  },
  {
    id: "royal-park",
    address: "6 Royal Park Grove",
    area: "Hyde Park, LS6",
    contract: "Per room",
    licensedFor: 4,
    compliance: "Compliant",
    arrears: 0,
    certificates: certs(1100, 280, 1700, 150, "9 Dec 2029", "10 Sep 2027"),
    docs: docs.slice(0, 2),
    rooms: [
      { name: "Room 1", size: "13 m²", rent: 510, tenant: "Oliver Hughes", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 2", size: "12 m²", rent: 495, tenant: "Zara Khan", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 3", size: "11 m²", rent: 480, tenant: "Marcus Lee", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 4", size: "10 m²", rent: 465, tenant: "Ivy Morgan", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
    ],
  },
  {
    id: "harold",
    address: "33 Harold Mount",
    area: "Hyde Park, LS6",
    contract: "Per room",
    licensedFor: 5,
    compliance: "Expiring soon",
    arrears: 0,
    certificates: certs(1250, 21, 1400, 100, "1 May 2030", "25 Dec 2026"),
    docs: docs.slice(1, 3),
    rooms: [
      { name: "Room 1", size: "12 m²", rent: 470, tenant: "Ada Nwosu", status: "Let", contractEnds: "31 Jul 2027", rentStatus: "Paid" },
      { name: "Room 2", size: "12 m²", rent: 470, tenant: "Rory Doyle", status: "Let", contractEnds: "31 Jul 2027", rentStatus: "Paid" },
      { name: "Room 3", size: "11 m²", rent: 455, tenant: "Elif Yilmaz", status: "Let", contractEnds: "31 Jul 2027", rentStatus: "Paid" },
      { name: "Room 4", size: "11 m²", rent: 455, status: "Vacant" },
      { name: "Room 5", size: "10 m²", rent: 440, tenant: "Noah Evans", status: "Notice given", contractEnds: "31 Dec 2026", rentStatus: "Paid" },
    ],
  },
  {
    id: "kirkstall",
    address: "120 Kirkstall Lane",
    area: "Kirkstall, LS5",
    contract: "Joint",
    licensedFor: 5,
    compliance: "Compliant",
    arrears: 0,
    certificates: certs(1600, 330, 1650, 170, "15 Apr 2031", "30 Oct 2027"),
    docs: docs.slice(0, 3),
    rooms: [
      { name: "Room 1", size: "14 m²", rent: 500, tenant: "Holly Fraser", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 2", size: "13 m²", rent: 500, tenant: "Kai Thompson", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 3", size: "12 m²", rent: 500, tenant: "Bea Collins", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 4", size: "12 m²", rent: 500, tenant: "Josh Patel", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
      { name: "Room 5", size: "11 m²", rent: 500, tenant: "Lily Shaw", status: "Let", contractEnds: "31 Aug 2027", rentStatus: "Paid" },
    ],
  },
];

export const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
export const letCount = (h: House) => h.rooms.filter((r) => r.status !== "Vacant").length;
export const monthlyRent = (h: House) => h.rooms.filter((r) => r.status !== "Vacant").reduce((s, r) => s + r.rent, 0);

export const TOTALS = (() => {
  const rooms = HOUSES.reduce((s, h) => s + h.rooms.length, 0);
  const let_ = HOUSES.reduce((s, h) => s + letCount(h), 0);
  const rent = HOUSES.reduce((s, h) => s + monthlyRent(h), 0);
  const arrears = HOUSES.reduce((s, h) => s + h.arrears, 0);
  const late = HOUSES.reduce((s, h) => s + h.rooms.filter((r) => r.rentStatus === "Overdue").length, 0);
  return { rooms, let: let_, rent, arrears, late };
})();

/* ---------- Agent proposals (the inbox) ---------- */

export type ProposalKind = "Arrears" | "Repair" | "Renewal" | "Viewing" | "Compliance";
export type ProposalState = "Waiting" | "Approved" | "Rejected";
export const PROPOSAL_STATE: Record<ProposalState, BadgeStatus> = {
  Waiting: "notice",
  Approved: "positive",
  Rejected: "neutral",
};
export type Risk = "Low" | "Medium" | "High";
export const RISK_STATUS: Record<Risk, BadgeStatus> = { Low: "info", Medium: "notice", High: "negative" };

export interface Proposal {
  id: string;
  kind: ProposalKind;
  title: string;
  houseId: string;
  room?: string;
  person: string;
  risk: Risk;
  /** Why the agent asks instead of doing it: the rule it hit. */
  askedBecause: string;
  /** What the agent found and plans to do. */
  reasoning: string[];
  /** The message the agent will send if you approve; you can edit it. */
  draft: string;
  /** Money the action commits you to (or changes), if any. */
  amount?: string;
  proposed: string;
  state: ProposalState;
}

export const PROPOSALS: Proposal[] = [
  {
    id: "p1",
    kind: "Arrears",
    title: "Send a rent reminder to Tom Okafor",
    houseId: "ashgrove",
    room: "Room 3",
    person: "Tom Okafor",
    risk: "Medium",
    askedBecause: "Second reminder: your rules ask before any message that mentions arrears more than once.",
    reasoning: [
      "December rent of £475 was due on 25 November and hasn't arrived (9 days late).",
      "Tom paid late twice last year, each time within 14 days of a friendly reminder.",
      "No reply to the first reminder on 28 November. The guarantor hasn't been contacted.",
    ],
    draft:
      "Hi Tom, a quick nudge: December's rent for Room 3 (£475) is now 9 days late. If something's come up, reply here and we can agree a date that works. Thanks, Northgate Lets",
    amount: "£475 owed",
    proposed: "12 min ago",
    state: "Waiting",
  },
  {
    id: "p2",
    kind: "Repair",
    title: "Book Kirkstall Heating for the boiler at 27 Brudenell Street",
    houseId: "brudenell",
    person: "Kirkstall Heating",
    risk: "Medium",
    askedBecause: "The quote (£180) is over your £150 spend limit.",
    reasoning: [
      "Ellie Turner reported no hot water at 07:40; two other tenants confirmed.",
      "Kirkstall Heating serviced this boiler in August and can come tomorrow, 8–10am.",
      "Their fixed call-out and first hour is £180. Two other firms quoted £210 and £245.",
    ],
    draft:
      "Hi Kirkstall Heating, please book the call-out for 27 Brudenell Street tomorrow 8–10am: no hot water, combi boiler serviced by you in August. Tenants will let you in; Ellie is on 07700 900412.",
    amount: "£180",
    proposed: "34 min ago",
    state: "Waiting",
  },
  {
    id: "p3",
    kind: "Renewal",
    title: "Offer Nina Kowalski a renewal at +3%",
    houseId: "cardigan",
    room: "Room 2",
    person: "Nina Kowalski",
    risk: "Low",
    askedBecause: "Rent changes always need your approval.",
    reasoning: [
      "Nina's contract ends on 31 January. She told the agent she'd like to stay.",
      "Similar rooms in Headingley let for £530–£560 this autumn.",
      "+3% takes Room 2 from £520 to £535.60 a month, still under the local range.",
    ],
    draft:
      "Hi Nina, great news that you'd like to stay. We can renew Room 2 from 1 February for 12 months at £535.60 a month (up 3%). Reply yes and we'll send the contract to sign online.",
    amount: "£520 → £535.60",
    proposed: "1 hr ago",
    state: "Waiting",
  },
  {
    id: "p4",
    kind: "Viewing",
    title: "Reply to a viewing request for the Attic room",
    houseId: "ashgrove",
    room: "Attic room",
    person: "Femi Adeyemi",
    risk: "Low",
    askedBecause: "Viewings in a house with tenants need 24 hours' notice to them; you asked to approve the first one in each house.",
    reasoning: [
      "Femi (postgraduate, starting in January) asked to see the Attic room this week.",
      "Saturday 11am suits the five current tenants; nobody has objected to viewings.",
      "The agent will text the tenants 24 hours before.",
    ],
    draft:
      "Hi Femi, thanks for your interest in the Attic room at 14 Ashgrove Road. Could you view it on Saturday at 11am? The room is £575 a month, bills included. Reply to confirm and we'll send the address details.",
    proposed: "2 hr ago",
    state: "Waiting",
  },
  {
    id: "p5",
    kind: "Compliance",
    title: "Book the gas safety check at 33 Harold Mount",
    houseId: "harold",
    person: "Kirkstall Heating",
    risk: "Low",
    askedBecause: "The certificate expires in 21 days and the only free slot is outside your usual contractor hours.",
    reasoning: [
      "The current gas safety certificate expires on 25 December.",
      "Kirkstall Heating's first slot is Saturday 14 December, 9am.",
      "£75, under your spend limit, but a weekend booking.",
    ],
    draft:
      "Hi Kirkstall Heating, please book the annual gas safety check at 33 Harold Mount for Saturday 14 December, 9am. Tenants have been told.",
    amount: "£75",
    proposed: "Yesterday",
    state: "Waiting",
  },
  {
    id: "p6",
    kind: "Arrears",
    title: "Contact the guarantors for 18 Victoria Road",
    houseId: "victoria",
    person: "Guarantors of Mia Johansson and Callum Reid",
    risk: "High",
    askedBecause: "The agent never contacts a guarantor without asking.",
    reasoning: [
      "Mia and Callum's shares of the joint rent (£910) are 21 days late.",
      "Two reminders, no reply from either of them.",
      "Under a joint tenancy all six tenants are liable; the agent suggests the guarantors first.",
    ],
    draft:
      "Dear guarantor, we're writing about rent for 18 Victoria Road, which is now 21 days late. Please contact us within 7 days so we can agree how it will be paid.",
    amount: "£910 owed",
    proposed: "Yesterday",
    state: "Waiting",
  },
];

/** Things the agent did on its own, inside the rules. */
export const AGENT_LOG = [
  { id: "a1", text: "Confirmed November rent from 36 tenants and sent receipts", time: "Today, 08:02" },
  { id: "a2", text: "Replied to 4 maintenance messages and opened 2 tickets", time: "Today, 07:45" },
  { id: "a3", text: "Booked Firecheck Yorkshire to test the alarms at 18 Victoria Road (£60)", time: "Yesterday" },
  { id: "a4", text: "Sent a friendly first reminder to Tom Okafor", time: "28 Nov" },
];

/* ---------- Maintenance ---------- */

export const STAGES = ["Reported", "Triaged", "Booked", "Fixed", "Closed"] as const;
export type Stage = (typeof STAGES)[number];
export type Priority = "Emergency" | "Urgent" | "Routine";
export const PRIORITY_STATUS: Record<Priority, BadgeStatus> = { Emergency: "negative", Urgent: "notice", Routine: "neutral" };

export interface Ticket {
  id: string;
  title: string;
  houseId: string;
  room?: string;
  reportedBy: string;
  reported: string;
  priority: Priority;
  stage: Stage;
  contractor?: string;
  visit?: string;
  triage: string;
  note: string;
  /** A stage that went wrong, e.g. the contractor didn't turn up. */
  problem?: string;
}

export const CONTRACTORS = ["Kirkstall Heating", "Brightwire Electrical", "Hyde Park Handyman", "Firecheck Yorkshire", "AquaFix Plumbing"];

export const TICKETS: Ticket[] = [
  {
    id: "MT-214",
    title: "No hot water",
    houseId: "brudenell",
    reportedBy: "Ellie Turner",
    reported: "Today, 07:40",
    priority: "Urgent",
    stage: "Triaged",
    contractor: "Kirkstall Heating",
    visit: "Waiting for your approval",
    triage: "Affects all 5 tenants. Boiler shows fault F28 (no ignition). Not an emergency: heating still works on the electric radiators.",
    note: "",
  },
  {
    id: "MT-213",
    title: "Leak under the kitchen sink",
    houseId: "ashgrove",
    reportedBy: "Jade Mensah",
    reported: "Yesterday, 18:12",
    priority: "Urgent",
    stage: "Booked",
    contractor: "AquaFix Plumbing",
    visit: "Tomorrow, 12–2pm",
    triage: "Slow drip from the waste trap; tenants put a bowl under it. The agent asked them to turn off the isolation valve when not in use.",
    note: "Ask AquaFix to check the dishwasher hose too.",
  },
  {
    id: "MT-211",
    title: "Smoke alarm beeping on the landing",
    houseId: "victoria",
    reportedBy: "Jonah Webb",
    reported: "2 Dec",
    priority: "Emergency",
    stage: "Booked",
    contractor: "Firecheck Yorkshire",
    visit: "Missed on 3 Dec, rebooking",
    problem: "The contractor didn't turn up on 3 Dec.",
    triage: "A beeping mains alarm usually means a failing backup battery. In an HMO a faulty alarm must be fixed within 24 hours.",
    note: "",
  },
  {
    id: "MT-209",
    title: "Bedroom window won't close",
    houseId: "harold",
    room: "Room 2",
    reportedBy: "Rory Doyle",
    reported: "29 Nov",
    priority: "Routine",
    stage: "Fixed",
    contractor: "Hyde Park Handyman",
    visit: "Done on 2 Dec",
    triage: "Swollen frame; handyman can plane it. Not a security risk: the window locks.",
    note: "Rory confirmed it closes now.",
  },
  {
    id: "MT-204",
    title: "Shower extractor fan broken",
    houseId: "cardigan",
    reportedBy: "Amara Eze",
    reported: "24 Nov",
    priority: "Routine",
    stage: "Closed",
    contractor: "Brightwire Electrical",
    visit: "Done on 27 Nov",
    triage: "Fan motor failed; replaced under the spend limit (£68).",
    note: "",
  },
];

/* ---------- Notifications ---------- */

export interface Notice {
  id: string;
  title: string;
  detail?: string;
  time: string;
  group: "Today" | "Earlier";
  unread: boolean;
  needsYou: boolean;
  from: "agent" | string;
  href: string;
}

export const NOTICES: Notice[] = [
  { id: "n1", from: "agent", title: "Boiler quote is over your spend limit", detail: "27 Brudenell Street · £180", time: "34 min", group: "Today", unread: true, needsYou: true, href: BASE },
  { id: "n2", from: "Ellie Turner", title: "reported no hot water", detail: "27 Brudenell Street", time: "1 hr", group: "Today", unread: true, needsYou: false, href: `${BASE}/maintenance` },
  { id: "n3", from: "agent", title: "Nina Kowalski wants to renew", detail: "9 Cardigan Road, Room 2", time: "1 hr", group: "Today", unread: true, needsYou: true, href: BASE },
  { id: "n4", from: "Hana Sato", title: "gave notice on Room 4", detail: "14 Ashgrove Road · leaves 31 January", time: "Yesterday", group: "Earlier", unread: false, needsYou: false, href: `${BASE}/houses/ashgrove` },
  { id: "n5", from: "agent", title: "Gas certificate expired at 18 Victoria Road", detail: "Engineer booked for 6 Dec", time: "2 Dec", group: "Earlier", unread: false, needsYou: false, href: `${BASE}/houses/victoria` },
];

export const houseById = (id: string) => HOUSES.find((h) => h.id === id);
