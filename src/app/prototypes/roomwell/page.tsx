"use client";

import * as React from "react";
import Link from "next/link";
import { Check, XCircle } from "@/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  LinkButton,
  SidePanel,
  SidePanelBody,
  SidePanelContent,
  SidePanelHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsTrigger,
  TextArea,
  Typography,
  useToast,
} from "@/components";
// Not in the SidePanel index yet (FINDINGS.md #1), so imported from the component file.
import { SidePanelActionBar, SidePanelKeyboardFooter } from "@/components/SidePanel/SidePanel";
import {
  AGENT,
  AGENT_LOG,
  BASE,
  gbp,
  houseById,
  PROPOSAL_STATE,
  type Proposal,
  type ProposalKind,
  type ProposalState,
  RISK_STATUS,
  TICKETS,
  TOTALS,
} from "./data";
import { Page, useInbox } from "./shell";

const FILTERS: { value: string; label: string; kinds: ProposalKind[] }[] = [
  { value: "all", label: "All", kinds: ["Arrears", "Repair", "Renewal", "Viewing", "Compliance"] },
  { value: "money", label: "Money", kinds: ["Arrears", "Renewal"] },
  { value: "repairs", label: "Repairs", kinds: ["Repair", "Compliance"] },
  { value: "lettings", label: "Lettings", kinds: ["Viewing", "Renewal"] },
];

const where = (p: Proposal) => {
  const h = houseById(p.houseId);
  return [h?.address, p.room].filter(Boolean).join(", ");
};

export default function AgentInbox() {
  const { proposals, setProposals } = useInbox();
  const { show, dismiss } = useToast();
  const [filter, setFilter] = React.useState("all");
  const [showDone, setShowDone] = React.useState(false);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [drafts, setDrafts] = React.useState<Record<string, string>>({});
  const openers = React.useRef(new Map<string, HTMLButtonElement>());
  const lastOpened = React.useRef<string | null>(null);

  const kinds = FILTERS.find((f) => f.value === filter)!.kinds;
  const waiting = proposals.filter((p) => p.state === "Waiting");
  const visible = proposals.filter((p) => kinds.includes(p.kind) && (showDone || p.state === "Waiting"));
  const index = visible.findIndex((p) => p.id === openId);
  const open = index >= 0 ? visible[index] : undefined;
  const openTickets = TICKETS.filter((t) => t.stage !== "Closed" && t.stage !== "Fixed");

  const openProposal = (id: string) => {
    lastOpened.current = id;
    setOpenId(id);
  };

  const setState = (id: string, state: ProposalState) =>
    setProposals((all) => all.map((p) => (p.id === id ? { ...p, state } : p)));

  const decide = (p: Proposal, state: "Approved" | "Rejected") => {
    setState(p.id, state);
    // Move on to the next item that still waits, or close the panel when there is none.
    const next = visible.slice(index + 1).find((x) => x.state === "Waiting") ?? visible.find((x) => x.state === "Waiting" && x.id !== p.id);
    if (next) openProposal(next.id);
    else setOpenId(null);
    // The toast's action doesn't close the toast, so keep its id to dismiss it after Undo.
    const toast = { id: 0 };
    toast.id = show({
      status: state === "Approved" ? "positive" : "neutral",
      title: state === "Approved" ? `Approved: ${p.title}` : `Rejected: ${p.title}`,
      description: state === "Approved" ? "The agent will do it in the next minute." : "The agent won't do it, and will note why.",
      actionLabel: "Undo",
      onAction: () => {
        setState(p.id, "Waiting");
        dismiss(toast.id);
        show({ status: "info", emphasis: "low", title: "Undone. It's back in your inbox." });
      },
    });
  };

  return (
    <Page
      title="Agent inbox"
      description={`${AGENT.name} handled 23 routine jobs this week. These need your OK before it goes ahead.`}
    >
      <section aria-labelledby="key-numbers">
        <h2 id="key-numbers" className="sr-only">
          Key numbers
        </h2>
        <ul className="m-0 grid list-none grid-cols-2 gap-gap-9 p-gap-0 lg:grid-cols-4 lg:gap-gap-12">
          <Stat label="Occupancy" value={`${Math.round((TOTALS.let / TOTALS.rooms) * 100)}%`} meta={`${TOTALS.let} of ${TOTALS.rooms} rooms let`} />
          <Stat label="Rent due" value={gbp(TOTALS.rent)} meta="25 Dec · 36 tenants" />
          <Stat
            label="Arrears"
            value={gbp(TOTALS.arrears)}
            meta={
              <Badge status="negative" size="small">
                {TOTALS.late} tenants late
              </Badge>
            }
          />
          <Stat
            label="Open tickets"
            value={String(openTickets.length)}
            meta={
              <LinkButton size="small" asChild>
                <Link href={`${BASE}/maintenance`}>View tickets</Link>
              </LinkButton>
            }
          />
        </ul>
      </section>

      <section aria-labelledby="waiting" className="flex min-w-0 flex-col gap-gap-9">
        <div className="flex flex-col gap-gap-3">
          <Typography as="h2" id="waiting" variant="label-strong-medium" tone="strong">
            Waiting for you
          </Typography>
          <Typography variant="body-medium" tone="subtle">
            {waiting.length === 0
              ? "You're all caught up."
              : `${waiting.length} proposals. Open one to read the agent's reasoning, edit its message, then approve or reject.`}
          </Typography>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gap-7">
          <Tabs value={filter} onValueChange={setFilter} variant="pill" size="small">
            <TabsList aria-label="Filter proposals">
              {FILTERS.map((f) => (
                <TabsTrigger key={f.value} value={f.value}>
                  {f.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Button size="small" variant="secondary" appearance="border" aria-pressed={showDone} onClick={() => setShowDone((v) => !v)}>
            {showDone ? "Hide decided" : "Show decided"}
          </Button>
        </div>

        {visible.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-start gap-gap-7">
              <Typography variant="body-medium">Nothing waits for you in this filter. The agent is handling the rest.</Typography>
              <Button variant="secondary" appearance="border" size="small" onClick={() => setFilter("all")}>
                Show all proposals
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="min-w-0">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead>Proposal</TableHead>
                  <TableHead className="hidden w-size-24 sm:table-cell">Risk</TableHead>
                  <TableHead className="w-size-25">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map((p) => (
                  <TableRow key={p.id} selected={p.id === openId}>
                    <TableCell
                      description={
                        <span className="block truncate">
                          <span className="sm:hidden">{p.risk} risk · </span>
                          {where(p)} · {p.proposed}
                        </span>
                      }
                    >
                      <Button
                        ref={(el) => {
                          if (el) openers.current.set(p.id, el);
                        }}
                        variant="secondary"
                        appearance="ghost"
                        size="small"
                        className="-ml-gap-5 min-w-0 max-w-full justify-start overflow-hidden"
                        onClick={() => openProposal(p.id)}
                      >
                        <span className="min-w-0 truncate">{p.title}</span>
                      </Button>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge status={RISK_STATUS[p.risk]}>{p.risk}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge status={PROPOSAL_STATE[p.state]}>{p.state}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </section>

      <section aria-labelledby="done" className="flex flex-col gap-gap-9">
        <Typography as="h2" id="done" variant="label-strong-medium" tone="strong">
          Done without asking
        </Typography>
        <Card>
          <CardHeader>
            <div>
              <CardTitle as="h3">This week</CardTitle>
              <CardDescription>Routine work inside your rules. Change what the agent may do in Agent settings.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="m-0 flex list-none flex-col gap-gap-9 p-gap-0">
              {AGENT_LOG.map((a) => (
                <li key={a.id} className="flex items-start gap-gap-5">
                  <Avatar variant="orb" size="small" name={AGENT.name} alt="" />
                  <div className="flex min-w-0 flex-col gap-gap-2">
                    <Typography variant="body-medium">{a.text}</Typography>
                    <Typography variant="caption-medium" tone="subtle">
                      {a.time}
                    </Typography>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <SidePanel open={open != null} onOpenChange={(o) => !o && setOpenId(null)}>
        <SidePanelContent
          size="medium"
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (lastOpened.current) openers.current.get(lastOpened.current)?.focus();
          }}
        >
          {open && (
            <>
              <SidePanelActionBar
                start={
                  <>
                    <Avatar variant="orb" size="small" name={AGENT.name} alt="" />
                    <Typography variant="body-medium" tone="subtle" className="truncate">
                      Proposed {open.proposed}
                    </Typography>
                  </>
                }
                end={
                  <>
                    <Badge status={RISK_STATUS[open.risk]}>{open.risk} risk</Badge>
                    <Badge status={PROPOSAL_STATE[open.state]}>{open.state}</Badge>
                  </>
                }
              />
              <SidePanelHeader
                title={open.title}
                description={`${where(open)} · ${index + 1} of ${visible.length}`}
              />
              <SidePanelBody type="task" className="flex flex-col gap-gap-9">
                <Card>
                  <CardHeader>
                    <CardTitle as="h3">Why it&apos;s asking</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Typography variant="body-medium">{open.askedBecause}</Typography>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle as="h3">What it found</CardTitle>
                    {open.amount && (
                      <Typography variant="label-strong-small" tone="strong">
                        {open.amount}
                      </Typography>
                    )}
                  </CardHeader>
                  <CardContent>
                    <ul className="m-0 flex list-disc flex-col gap-gap-3 pl-gap-9">
                      {open.reasoning.map((r) => (
                        <li key={r}>
                          <Typography variant="body-medium">{r}</Typography>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <TextArea
                  label={`Message to ${open.person}`}
                  helperText="The agent sends this exactly as written when you approve."
                  rows={5}
                  value={drafts[open.id] ?? open.draft}
                  disabled={open.state !== "Waiting"}
                  onChange={(e) => setDrafts((d) => ({ ...d, [open.id]: e.target.value }))}
                />
                {/* Task panels have no action footer next to the keyboard footer, so the decision sits at the end of the body. */}
                <div className="flex flex-wrap gap-gap-5">
                  {open.state === "Waiting" ? (
                    <>
                      <Button prefixIcon={<Check />} onClick={() => decide(open, "Approved")}>
                        Approve and send
                      </Button>
                      <Button variant="secondary" appearance="border" prefixIcon={<XCircle />} onClick={() => decide(open, "Rejected")}>
                        Reject
                      </Button>
                    </>
                  ) : (
                    <Button variant="secondary" appearance="border" onClick={() => setState(open.id, "Waiting")}>
                      Move back to waiting
                    </Button>
                  )}
                </div>
              </SidePanelBody>
              <SidePanelKeyboardFooter
                onPrevious={index > 0 ? () => openProposal(visible[index - 1].id) : undefined}
                onNext={index < visible.length - 1 ? () => openProposal(visible[index + 1].id) : undefined}
              />
            </>
          )}
        </SidePanelContent>
      </SidePanel>
    </Page>
  );
}

function Stat({ label, value, meta }: { label: string; value: string; meta: React.ReactNode }) {
  return (
    <li className="flex">
      <Card className="w-full">
        <CardContent className="flex flex-col gap-gap-5">
          <div className="flex flex-col gap-gap-3">
            <Typography variant="caption-medium" tone="subtle">
              {label}
            </Typography>
            <Typography as="p" variant="subtitle-small">
              {value}
            </Typography>
          </div>
          {typeof meta === "string" ? (
            <Typography variant="caption-medium" tone="subtle">
              {meta}
            </Typography>
          ) : (
            <div>{meta}</div>
          )}
        </CardContent>
      </Card>
    </li>
  );
}
