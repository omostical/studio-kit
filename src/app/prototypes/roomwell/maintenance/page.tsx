"use client";

import * as React from "react";
import { ArrowLeftRight, Calendar, CheckCircle2 } from "@/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Popup,
  PopupBody,
  PopupClose,
  PopupContent,
  PopupFooter,
  PopupHeader,
  PopupTrigger,
  ProgressStep,
  ProgressStepper,
  Select,
  SelectItem,
  StatusModal,
  StatusModalClose,
  StatusModalContent,
  Switch,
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
import { AGENT, CONTRACTORS, houseById, PRIORITY_STATUS, STAGES, type Stage, type Ticket, TICKETS } from "../data";
import { Page } from "../shell";

const VIEWS = [
  { value: "open", label: "Open", test: (t: Ticket) => t.stage !== "Fixed" && t.stage !== "Closed" },
  { value: "fixed", label: "Fixed, to close", test: (t: Ticket) => t.stage === "Fixed" },
  { value: "closed", label: "Closed", test: (t: Ticket) => t.stage === "Closed" },
  { value: "all", label: "All", test: () => true },
];

export default function MaintenancePage() {
  const { show } = useToast();
  const [tickets, setTickets] = React.useState(TICKETS);
  const [view, setView] = React.useState("open");
  const [selectedId, setSelectedId] = React.useState(TICKETS[0].id);
  const [closing, setClosing] = React.useState(false);
  const detailRef = React.useRef<HTMLHeadingElement>(null);

  const visible = tickets.filter(VIEWS.find((v) => v.value === view)!.test);
  const ticket = tickets.find((t) => t.id === selectedId) ?? visible[0];
  const update = (id: string, change: Partial<Ticket>) => setTickets((all) => all.map((t) => (t.id === id ? { ...t, ...change } : t)));

  const select = (id: string) => {
    setSelectedId(id);
    // Bring the details into view on phones, where they sit under the list.
    requestAnimationFrame(() => detailRef.current?.focus());
  };

  return (
    <Page
      title="Maintenance"
      description={`Tenants report repairs to ${AGENT.name}, which triages them, books contractors under your spend limit and keeps tenants updated.`}
    >
      <section aria-labelledby="tickets" className="flex min-w-0 flex-col gap-gap-9">
        <h2 id="tickets" className="sr-only">
          Tickets
        </h2>
        <Tabs value={view} onValueChange={setView} variant="pill" size="small">
          <TabsList aria-label="Filter tickets">
            {VIEWS.map((v) => (
              <TabsTrigger key={v.value} value={v.value}>
                {v.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        {visible.length === 0 ? (
          <Card>
            <CardContent>
              <Typography variant="body-medium">No tickets here. Tenants report repairs by text or email; the agent opens a ticket for each.</Typography>
            </CardContent>
          </Card>
        ) : (
          <Card className="min-w-0">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket</TableHead>
                  <TableHead className="hidden w-size-26 sm:table-cell">Priority</TableHead>
                  <TableHead className="w-size-25">Stage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map((t) => (
                  <TableRow key={t.id} selected={t.id === ticket?.id}>
                    <TableCell
                      description={
                        <span className="block truncate">
                          {t.id} · {houseById(t.houseId)?.address}
                          <span className="sm:hidden"> · {t.priority}</span>
                        </span>
                      }
                    >
                      <Button
                        variant="secondary"
                        appearance="ghost"
                        size="small"
                        className="-ml-gap-5 min-w-0 max-w-full justify-start overflow-hidden"
                        aria-current={t.id === ticket?.id ? "true" : undefined}
                        onClick={() => select(t.id)}
                      >
                        <span className="min-w-0 truncate">{t.title}</span>
                      </Button>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge status={PRIORITY_STATUS[t.priority]}>{t.priority}</Badge>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body-medium" tone="subtle">
                        {t.stage}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </section>

      {ticket && (
        <TicketDetail
          key={ticket.id}
          ticket={ticket}
          headingRef={detailRef}
          onReassign={(contractor, tellTenants) => {
            update(ticket.id, { contractor, visit: "Agent is booking a slot", stage: ticket.stage === "Reported" ? "Triaged" : ticket.stage, problem: undefined });
            show({
              status: "positive",
              title: `Reassigned to ${contractor}`,
              description: tellTenants ? "The agent will tell the tenants who's coming." : undefined,
            });
          }}
          onSaveNote={(note) => {
            update(ticket.id, { note });
            show({ status: "positive", emphasis: "low", title: "Note saved" });
          }}
          onClose={() => setClosing(true)}
        />
      )}

      {ticket && (
        <StatusModal open={closing} onOpenChange={setClosing}>
          <StatusModalContent
            type="success"
            title={`Close ${ticket.id}, ${ticket.title.toLowerCase()}?`}
            description={`The agent will thank ${ticket.reportedBy}, file the invoice from ${ticket.contractor ?? "the contractor"} and ask the tenants to rate the repair. You can reopen it within 30 days.`}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              detailRef.current?.focus();
            }}
            actions={
              <>
                <StatusModalClose asChild>
                  <Button variant="secondary" appearance="border" size="small">
                    Keep open
                  </Button>
                </StatusModalClose>
                <Button
                  size="small"
                  onClick={() => {
                    update(ticket.id, { stage: "Closed" });
                    setClosing(false);
                    show({ status: "positive", title: `${ticket.id} closed` });
                  }}
                >
                  Close ticket
                </Button>
              </>
            }
          />
        </StatusModal>
      )}
    </Page>
  );
}

function stepType(stage: Stage, step: Stage, problem?: string) {
  const at = STAGES.indexOf(stage);
  const i = STAGES.indexOf(step);
  if (stage === "Closed") return "completed" as const;
  if (i < at) return "completed" as const;
  if (i === at) return problem ? ("danger" as const) : ("active" as const);
  return "incomplete" as const;
}

function TicketDetail({
  ticket,
  headingRef,
  onReassign,
  onSaveNote,
  onClose,
}: {
  ticket: Ticket;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onReassign: (contractor: string, tellTenants: boolean) => void;
  onSaveNote: (note: string) => void;
  onClose: () => void;
}) {
  const house = houseById(ticket.houseId);
  const [note, setNote] = React.useState(ticket.note);
  const [noteError, setNoteError] = React.useState<string>();
  const [contractor, setContractor] = React.useState(ticket.contractor ?? "");
  const [tell, setTell] = React.useState(true);
  const [reassignOpen, setReassignOpen] = React.useState(false);
  const noteRef = React.useRef<HTMLTextAreaElement>(null);

  const steps = STAGES.map((s) => (
    <ProgressStep
      key={s}
      label={s}
      type={stepType(ticket.stage, s, ticket.problem)}
      description={s === ticket.stage && ticket.problem ? ticket.problem : s === "Booked" && ticket.visit ? ticket.visit : undefined}
    />
  ));

  return (
    <section aria-labelledby="ticket-title" className="flex min-w-0 flex-col gap-gap-9">
      <div className="flex flex-col gap-gap-3">
        <Typography as="h2" id="ticket-title" ref={headingRef} tabIndex={-1} variant="label-strong-medium" tone="strong" className="outline-none">
          {ticket.id}: {ticket.title}
        </Typography>
        <Typography variant="body-medium" tone="subtle">
          {house?.address}
          {ticket.room ? `, ${ticket.room}` : ""} · reported by {ticket.reportedBy}, {ticket.reported}
        </Typography>
      </div>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle as="h3">Progress</CardTitle>
          <Badge status={PRIORITY_STATUS[ticket.priority]}>{ticket.priority}</Badge>
        </CardHeader>
        {/* relative: ProgressStep's sr-only text is absolutely positioned with no positioned ancestor, so inside the
            scrolling panel it escapes to <body> and makes the whole window scroll (FINDINGS.md). */}
        <CardContent className="relative min-w-0">
          {/* Five steps with descriptions need ~930px laid out horizontally, wider than the 896px column, so vertical only (FINDINGS.md). */}
          <ProgressStepper position="vertical" aria-label={`Progress of ${ticket.id}`}>
            {steps}
          </ProgressStepper>
        </CardContent>
      </Card>

      <div className="grid gap-gap-9 sm:grid-cols-2 sm:gap-gap-12">
        <Card>
          <CardHeader>
            <CardTitle as="h3">Agent&apos;s triage</CardTitle>
          </CardHeader>
          <CardContent className="flex items-start gap-gap-5">
            <Avatar variant="orb" size="small" name={AGENT.name} alt="" />
            <Typography variant="body-medium">{ticket.triage}</Typography>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle as="h3">Contractor</CardTitle>
              <CardDescription>{ticket.contractor ?? "Not assigned yet"}</CardDescription>
            </div>
            {ticket.stage !== "Closed" && (
              <Popup open={reassignOpen} onOpenChange={setReassignOpen}>
                <PopupTrigger asChild>
                  <Button size="small" variant="secondary" appearance="border" prefixIcon={<ArrowLeftRight />}>
                    Reassign
                  </Button>
                </PopupTrigger>
                <PopupContent type="action" align="end">
                  <form
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault();
                      onReassign(contractor, tell);
                      setReassignOpen(false);
                    }}
                  >
                    <PopupHeader title="Reassign ticket" />
                    <PopupBody>
                      <Select label="Contractor" value={contractor} onValueChange={setContractor}>
                        {CONTRACTORS.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </Select>
                    </PopupBody>
                    <PopupFooter start={<Switch size="small" label="Tell tenants" checked={tell} onCheckedChange={setTell} />}>
                      <PopupClose asChild>
                        <Button size="small" variant="secondary" appearance="border">
                          Cancel
                        </Button>
                      </PopupClose>
                      <Button size="small" type="submit" disabled={!contractor || contractor === ticket.contractor}>
                        Reassign
                      </Button>
                    </PopupFooter>
                  </form>
                </PopupContent>
              </Popup>
            )}
          </CardHeader>
          <CardContent className="flex items-center gap-gap-5">
            <Calendar className="size-size-10 shrink-0 text-tertiary" aria-hidden />
            <Typography variant="body-medium">{ticket.visit ?? "No visit booked"}</Typography>
          </CardContent>
        </Card>
      </div>

      <Card>
        <form
          noValidate
          className="flex flex-col gap-gap-7"
          onSubmit={(e) => {
            e.preventDefault();
            if (!note.trim()) {
              setNoteError("Write a note before saving, or leave the field empty and close it.");
              noteRef.current?.focus();
              return;
            }
            onSaveNote(note.trim());
          }}
        >
          <CardHeader>
            <div>
              <CardTitle as="h3">Note for the contractor</CardTitle>
              <CardDescription>The agent adds it to the booking. Tenants don&apos;t see it.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <TextArea
              ref={noteRef}
              label="Note"
              rows={3}
              value={note}
              error={noteError}
              disabled={ticket.stage === "Closed"}
              placeholder="Access details, parts to bring, what to check"
              onChange={(e) => {
                setNote(e.target.value);
                if (noteError) setNoteError(undefined);
              }}
            />
          </CardContent>
          <CardFooter>
            {ticket.stage !== "Closed" && (
              <>
                <Button type="submit" size="small" variant="secondary" appearance="border">
                  Save note
                </Button>
                <Button type="button" size="small" prefixIcon={<CheckCircle2 />} onClick={onClose}>
                  Close ticket
                </Button>
              </>
            )}
            {ticket.stage === "Closed" && (
              <Typography variant="body-medium" tone="subtle">
                Closed. Notes are read-only.
              </Typography>
            )}
          </CardFooter>
        </form>
      </Card>
    </section>
  );
}
