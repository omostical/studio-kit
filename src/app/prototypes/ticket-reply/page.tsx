"use client";
// Content width: 896px (max-w-4xl), the default. Standalone page, no app shell.
import * as React from "react";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { BreadcrumbItem, Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/Card";
import { SegmentedControl, SegmentedControlItem } from "@/components/SegmentedControl";
import { Select, SelectItem } from "@/components/Select";
import { SystemAlert, type SystemAlertStatus } from "@/components/SystemAlert";
import { TextArea } from "@/components/TextArea";
import { Thumbnail } from "@/components/Thumbnail";
import { ToastProvider, useToast } from "@/components/Toast";
import { Typography } from "@/components/Typography";
import { LayoutGrid, List } from "@/icons";

const MESSAGES = [
  {
    from: "Maya Okafor",
    role: "Customer",
    time: "Today, 09:12",
    text: "I updated my card on Monday but this month's payment still failed. My team can't open their projects. Can you check what's wrong?",
  },
  {
    from: "Jonas Weber",
    role: "Support",
    time: "Today, 09:40",
    text: "Thanks Maya. I can see two failed attempts on the old card ending 4242. I'm checking whether the new card was saved to the right workspace.",
  },
  {
    from: "Maya Okafor",
    role: "Customer",
    time: "Today, 10:05",
    text: "It's the Northwind Studio workspace. I've attached the bank's screenshot and the invoice.",
  },
];

const ACTIVITY = [
  { time: "10:05", text: "Maya Okafor added 3 attachments" },
  { time: "09:41", text: "Jonas Weber changed priority to High" },
  { time: "09:40", text: "Jonas Weber replied" },
  { time: "09:12", text: "Ticket opened by email" },
];

const FILES = [
  { name: "bank-declined-screenshot.png", type: "image" as const, size: "412 KB" },
  { name: "invoice-NW-2026-1214.pdf", type: "pdf" as const, size: "88 KB" },
  { name: "card-update-confirmation.png", type: "image" as const, size: "236 KB" },
];

const BANNER: Record<SystemAlertStatus, { message: string; action?: string }> = {
  warning: { message: "Scheduled maintenance on Sunday 02:00–04:00 UTC. Replies sent then are queued.", action: "View status" },
  danger: { message: "Email delivery is delayed. Replies may reach customers up to 20 minutes late.", action: "View status" },
  info: { message: "New: internal notes now show on the customer's timeline for your team only.", action: "Learn more" },
  success: { message: "Email delivery is back to normal. Queued replies have been sent." },
  neutral: { message: "You're viewing the Northwind Studio inbox as an admin." },
};

function TicketReply() {
  const { show, dismiss } = useToast();
  const [bannerOpen, setBannerOpen] = React.useState(true);
  const [bannerStatus, setBannerStatus] = React.useState<SystemAlertStatus>("warning");
  const [emphasis, setEmphasis] = React.useState<"high" | "low">("low");
  const [section, setSection] = React.useState("conversation");
  const [fileView, setFileView] = React.useState("list");
  const [reply, setReply] = React.useState("");
  const [note, setNote] = React.useState("");
  const [replyError, setReplyError] = React.useState<string>();
  const [noteError, setNoteError] = React.useState<string>();
  const [messages, setMessages] = React.useState(MESSAGES);
  const [activity, setActivity] = React.useState(ACTIVITY);
  const replyRef = React.useRef<HTMLTextAreaElement>(null);
  const noteRef = React.useRef<HTMLTextAreaElement>(null);

  const send = () => {
    const text = reply.trim();
    if (!text) {
      setReplyError("Write a reply before you send it.");
      replyRef.current?.focus();
      return;
    }
    if (text.length < 10) {
      setReplyError("Write at least 10 characters so Maya knows what happens next.");
      replyRef.current?.focus();
      return;
    }
    setReplyError(undefined);
    setMessages((m) => [...m, { from: "Jonas Weber", role: "Support", time: "Just now", text }]);
    setReply("");
    const sentId = show({
      status: "positive",
      title: "Reply sent to Maya Okafor",
      actionLabel: "Undo",
      onAction: () => {
        dismiss(sentId);
        setMessages((m) => m.slice(0, -1));
        setReply(text);
        show({
          emphasis: "low",
          status: "info",
          title: "Reply moved back to draft",
          description: "Maya won't see it. Edit it and send it again when you're ready.",
          actionLabel: "Edit draft",
          onAction: () => replyRef.current?.focus(),
        });
      },
    });
  };

  const saveNote = () => {
    if (!note.trim()) {
      setNoteError("Write a note before you save it.");
      noteRef.current?.focus();
      return;
    }
    setNoteError(undefined);
    setActivity((a) => [{ time: "Now", text: `Jonas Weber added a note: ${note.trim()}` }, ...a]);
    setNote("");
    show({
      emphasis: "low",
      status: "neutral",
      title: "Internal note saved",
      description: "Only your team can see it. It's on the Activity view.",
      actionLabel: "View activity",
      onAction: () => setSection("activity"),
    });
  };

  const banner = BANNER[bannerStatus];

  return (
    <main className="min-h-screen bg-canvas">
      {bannerOpen && (
        <SystemAlert
          status={bannerStatus}
          emphasis={emphasis}
          role={bannerStatus === "danger" ? "alert" : "status"}
          message={banner.message}
          actionLabel={banner.action}
          onAction={() => show({ title: "Status page opens in a new tab" })}
          dismissible
          onDismiss={() => setBannerOpen(false)}
        />
      )}
      <div className="px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-gap-14">
          <div className="flex flex-col">
            <Breadcrumbs className="mb-gap-5">
              <BreadcrumbItem href="#">Inbox</BreadcrumbItem>
              <BreadcrumbItem currentPage>Ticket 4821</BreadcrumbItem>
            </Breadcrumbs>
            <div className="flex flex-wrap items-start justify-between gap-gap-7">
              <div className="flex min-w-0 flex-col gap-gap-3">
                <Typography as="h1" variant="subtitle-medium" tone="strong">
                  Payment failed after card update
                </Typography>
                <Typography variant="body-medium" tone="subtle">
                  Maya Okafor · Northwind Studio · opened today at 09:12
                </Typography>
              </div>
              <div className="flex gap-gap-3">
                <Badge status="notice">High priority</Badge>
                <Badge status="info">Open</Badge>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader className="flex flex-wrap items-center justify-between gap-gap-7">
              <CardTitle>Ticket</CardTitle>
              <SegmentedControl aria-label="Ticket view" size="small" value={section} onValueChange={setSection}>
                <SegmentedControlItem value="conversation">Conversation</SegmentedControlItem>
                <SegmentedControlItem value="details">Details</SegmentedControlItem>
                <SegmentedControlItem value="activity">Activity</SegmentedControlItem>
              </SegmentedControl>
            </CardHeader>

            {section === "conversation" && (
              <>
                <CardContent className="flex flex-col gap-gap-11">
                  <ul className="m-0 flex list-none flex-col gap-gap-9 p-0">
                    {messages.map((m, i) => (
                      <li key={i} className="flex items-start gap-gap-7">
                        <Avatar name={m.from} size="small" alt="" />
                        <div className="flex min-w-0 flex-col gap-gap-2">
                          <p className="m-0 type-label-strong-small text-primary">
                            {m.from} <span className="type-body-small text-secondary">· {m.role} · {m.time}</span>
                          </p>
                          <p className="m-0 type-body-medium text-primary">{m.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="grid gap-gap-9">
                    <TextArea
                      ref={replyRef}
                      label="Reply to Maya"
                      placeholder="Hi Maya, I found the problem…"
                      rows={4}
                      value={reply}
                      onChange={(e) => {
                        setReply(e.target.value);
                        if (replyError) setReplyError(undefined);
                      }}
                      error={replyError}
                      helperText={replyError ? undefined : "Maya gets this by email."}
                    />
                    <TextArea
                      ref={noteRef}
                      label="Internal note"
                      optional
                      size="small"
                      placeholder="Only your team sees this"
                      value={note}
                      onChange={(e) => {
                        setNote(e.target.value);
                        if (noteError) setNoteError(undefined);
                      }}
                      error={noteError}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap justify-end gap-gap-5">
                  <Button variant="secondary" appearance="border" onClick={saveNote}>
                    Save note
                  </Button>
                  <Button onClick={send}>Send reply</Button>
                </CardFooter>
              </>
            )}

            {section === "details" && (
              <CardContent>
                <dl className="m-0 grid gap-gap-9 sm:grid-cols-2">
                  {[
                    ["Customer", "Maya Okafor"],
                    ["Email", "maya@northwind.studio"],
                    ["Workspace", "Northwind Studio"],
                    ["Plan", "Team, 12 seats"],
                    ["Card on file", "Visa ending 4242 (expired)"],
                    ["Last payment", "Failed on 14 Dec 2026"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-gap-2">
                      <dt className="type-body-small text-secondary">{k}</dt>
                      <dd className="m-0 type-body-medium text-primary">{v}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            )}

            {section === "activity" && (
              <CardContent>
                <ol className="m-0 flex list-none flex-col gap-gap-7 p-0">
                  {activity.map((a) => (
                    <li key={a.text} className="flex gap-gap-7 type-body-medium">
                      <span className="w-size-20 shrink-0 text-secondary">{a.time}</span>
                      <span className="text-primary">{a.text}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            )}
          </Card>

          <Card>
            <CardHeader className="flex flex-wrap items-center justify-between gap-gap-7">
              <div className="flex flex-col gap-gap-2">
                <CardTitle>Attachments</CardTitle>
                <CardDescription>3 files from Maya</CardDescription>
              </div>
              <SegmentedControl aria-label="Attachment view" size="small" value={fileView} onValueChange={setFileView}>
                <SegmentedControlItem value="list" icon={<List />} aria-label="List view" />
                <SegmentedControlItem value="grid" icon={<LayoutGrid />} aria-label="Grid view" />
              </SegmentedControl>
            </CardHeader>
            <CardContent>
              {fileView === "list" ? (
                <ul className="m-0 flex list-none flex-col p-0">
                  {FILES.map((f) => (
                    <li key={f.name} className="flex items-center gap-gap-7 border-b border-default py-gap-5 last:border-b-0">
                      <Thumbnail type={f.type} size="large" />
                      <span className="min-w-0 flex-1 truncate type-body-medium text-primary">{f.name}</span>
                      <span className="shrink-0 type-body-small text-secondary">{f.size}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="m-0 grid list-none grid-cols-2 gap-gap-7 p-0 sm:grid-cols-3">
                  {FILES.map((f) => (
                    <li key={f.name} className="flex min-w-0 flex-col items-center gap-gap-5 rounded-container-md border border-default p-gap-9">
                      <Thumbnail type={f.type} size="xlarge" />
                      <span className="w-full truncate text-center type-body-small text-primary">{f.name}</span>
                      <span className="type-caption-medium text-secondary">{f.size}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex flex-col gap-gap-2">
                <CardTitle>Review controls</CardTitle>
                <CardDescription>Change the banner at the top to see every System Alert status and emphasis.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid gap-gap-9 sm:grid-cols-2">
              <Select
                label="Banner status"
                value={bannerStatus}
                onValueChange={(v) => {
                  setBannerStatus(v as SystemAlertStatus);
                  setBannerOpen(true);
                }}
              >
                <SelectItem value="warning">Warning (maintenance)</SelectItem>
                <SelectItem value="danger">Danger (delivery delayed)</SelectItem>
                <SelectItem value="info">Info (new feature)</SelectItem>
                <SelectItem value="success">Success (resolved)</SelectItem>
                <SelectItem value="neutral">Neutral (admin view)</SelectItem>
              </Select>
              <Select
                label="Banner emphasis"
                value={emphasis}
                onValueChange={(v) => {
                  setEmphasis(v as "high" | "low");
                  setBannerOpen(true);
                }}
              >
                <SelectItem value="low">Low (tinted)</SelectItem>
                <SelectItem value="high">High (solid)</SelectItem>
              </Select>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <ToastProvider>
      <TicketReply />
    </ToastProvider>
  );
}
