"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Plus, RotateCcw } from "@omostical/studio-kit/icons";
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DropdownMenuItem,
  LinkButton,
  Popup,
  PopupBody,
  PopupClose,
  PopupContent,
  PopupFooter,
  PopupHeader,
  PopupTrigger,
  ProgressBar,
  SplitButton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TextArea,
  Thumbnail,
  Typography,
  useToast,
} from "@omostical/studio-kit";
import { BASE, CLIP_STATUS, CLIPS, MEMBERS, PROJECT, RENDERS, type Render } from "./data";
import { Page } from "./shell";

type Note = { id: string; text: string; author: string; time: string; pinned: boolean };
const NOTES: Note[] = [
  { id: "t1", text: "Picture lock moved to Dec 5. Music edits after that only.", author: "Maya Okafor", time: "Nov 25", pinned: true },
  { id: "t2", text: "Archive licence for the 1974 storm footage is cleared for festival use only.", author: "Jonas Berg", time: "Nov 21", pinned: false },
];

export default function OverviewPage() {
  const { show } = useToast();
  const [renders, setRenders] = React.useState(RENDERS);

  // Renders in progress move on their own so the queue feels live.
  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setRenders((all) =>
        all.map((r) => {
          if (r.status) return r;
          const value = Math.min(100, r.value + 2);
          return value === 100 ? { ...r, value, status: "success" } : { ...r, value };
        })
      );
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  const startRender = (name: string, detail: string) => {
    setRenders((all) => [{ id: `r${Date.now()}`, name, detail, value: 0 }, ...all]);
    show({ status: "positive", title: `${name} added to the render queue` });
  };

  return (
    <Page
      title={PROJECT.name}
      description={`${PROJECT.kind} · final cut due ${PROJECT.due}`}
      actions={
        <>
          <Link href={`${BASE}/team`} className="rounded-control-full outline-none focus-visible:shadow-focus-base">
            <AvatarGroup aria-label={`${MEMBERS.length} people on this project, see the team`} total={MEMBERS.length} max={4}>
              {MEMBERS.map((m) => (
                <Avatar key={m.id} name={m.name} />
              ))}
            </AvatarGroup>
          </Link>
          <SplitButton
            onClick={() => startRender("Rough cut v5", "1080p · H.264")}
            menuLabel="More export options"
            menu={
              <>
                <DropdownMenuItem onSelect={() => startRender("Rough cut v5 (draft)", "720p · H.264, watermarked")}>Export as draft</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => startRender("Rough cut v5, audio", "WAV · 48 kHz")}>Export audio only</DropdownMenuItem>
              </>
            }
          >
            Export
          </SplitButton>
        </>
      }
    >
      <KeyNumbers renderCount={renders.length + 5} />
      <div className="grid gap-gap-12 lg:grid-cols-5">
        <NeedsReview className="lg:col-span-3" />
        <RenderQueue
          className="lg:col-span-2"
          renders={renders}
          onRetry={(id) => {
            setRenders((all) => all.map((r) => (r.id === id ? { ...r, value: 0, status: undefined } : r)));
            show({ status: "positive", title: "Render queued again" });
          }}
        />
      </div>
      <Notes />
    </Page>
  );
}

/* ---------- Key numbers ---------- */

function KeyNumbers({ renderCount }: { renderCount: number }) {
  const approved = CLIPS.filter((c) => c.status === "Approved").length;
  const stats = [
    { label: "Clips", value: String(CLIPS.length), hint: `${approved} approved` },
    { label: "Total runtime", value: "58 min", hint: "Target 85 min" },
    { label: "Open comments", value: String(CLIPS.reduce((n, c) => n + c.comments.length, 0)), hint: `On ${CLIPS.filter((c) => c.comments.length > 0).length} clips` },
    { label: "Renders this week", value: String(renderCount), hint: "1 failed" },
  ];
  return (
    <section aria-labelledby="key-numbers">
      <Typography as="h2" id="key-numbers" variant="subtitle-medium" className="sr-only">
        At a glance
      </Typography>
      <ul className="m-0 grid list-none grid-cols-2 gap-gap-9 p-gap-0 sm:gap-gap-12 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="flex">
            <Card className="w-full">
              <CardContent className="flex flex-col gap-gap-3">
                <Typography variant="caption-medium" tone="subtle">
                  {s.label}
                </Typography>
                <Typography as="p" variant="subtitle-small" tone="strong">
                  {s.value}
                </Typography>
                <Typography variant="caption-medium" tone="subtle">
                  {s.hint}
                </Typography>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Needs review ---------- */

function NeedsReview({ className }: { className?: string }) {
  const waiting = CLIPS.filter((c) => c.status !== "Approved").slice(0, 5);
  return (
    <Card className={`min-w-0 ${className ?? ""}`}>
      <CardHeader>
        <div>
          <CardTitle>Waiting on review</CardTitle>
          <CardDescription>Clips that aren&rsquo;t approved yet, newest first.</CardDescription>
        </div>
        <LinkButton asChild size="small" suffixIcon={<ArrowRight />}>
          <Link href={`${BASE}/clips`}>All clips</Link>
        </LinkButton>
      </CardHeader>
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead>Clip</TableHead>
            <TableHead className="hidden w-size-28 sm:table-cell">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {waiting.map((c) => (
            <TableRow key={c.id}>
              <TableCell
                description={
                  <>
                    <span className="hidden sm:inline">
                      {c.owner} · {c.duration}
                    </span>
                    <span className="sm:hidden">{c.status}</span>
                  </>
                }
              >
                {/* stand-in: Entity */}
                <span className="flex min-w-0 items-center gap-gap-5">
                  <Thumbnail type="video" size="medium" />
                  <Link href={`${BASE}/clips?clip=${c.id}`} className="truncate rounded-control-sm text-body outline-none hover:underline focus-visible:shadow-focus-base">
                    {c.name}
                  </Link>
                </span>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge status={CLIP_STATUS[c.status]}>{c.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

/* ---------- Render queue ---------- */

function RenderQueue({ renders, onRetry, className }: { renders: Render[]; onRetry: (id: string) => void; className?: string }) {
  const failed = renders.filter((r) => r.status === "danger").length;
  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <CardTitle>Render queue</CardTitle>
          <CardDescription>
            {renders.length} renders{failed > 0 ? ` · ${failed} failed` : ""}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="m-0 flex list-none flex-col p-gap-0">
          {renders.map((r) => (
            <li key={r.id} className="flex flex-col gap-gap-5 border-b border-subtle py-gap-9 first:pt-gap-0 last:border-b-0 last:pb-gap-0">
              <ProgressBar
                label={r.name}
                value={r.status === "danger" ? undefined : r.value}
                status={r.status}
                valueText={r.status === "success" ? "Done" : r.status === "danger" ? "Failed" : `${r.value}%`}
                description={
                  r.status === "danger"
                    ? "Stopped at 47%: storage is full. Free up space or upgrade storage, then retry."
                    : r.status === "success"
                      ? `${r.detail} · ready to download`
                      : r.value === 0
                        ? `${r.detail} · waiting to start`
                        : `${r.detail} · about ${Math.max(1, Math.round((100 - r.value) / 8))} min left`
                }
              />
              {r.status === "danger" && (
                <Button size="small" variant="secondary" appearance="border" prefixIcon={<RotateCcw />} onClick={() => onRetry(r.id)} className="self-start">
                  Retry
                </Button>
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/* ---------- Notes ---------- */

function Notes() {
  const { show } = useToast();
  const [notes, setNotes] = React.useState(NOTES);
  const [open, setOpen] = React.useState(false);
  const [text, setText] = React.useState("");
  const [pin, setPin] = React.useState(false);
  const [error, setError] = React.useState<string | undefined>();
  const fieldRef = React.useRef<HTMLTextAreaElement>(null);

  const reset = () => {
    setText("");
    setPin(false);
    setError(undefined);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Write the note before saving, or press Cancel.");
      fieldRef.current?.focus();
      return;
    }
    setNotes((all) => [{ id: `t${Date.now()}`, text: text.trim(), author: "You", time: "Just now", pinned: pin }, ...all]);
    show({ status: "positive", title: pin ? "Note added and pinned to the top" : "Note added" });
    setOpen(false);
    reset();
  };

  const sorted = [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Notes</CardTitle>
          <CardDescription>Shared with everyone on the project.</CardDescription>
        </div>
        <Popup
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) reset();
          }}
        >
          <PopupTrigger asChild>
            <Button size="small" variant="secondary" appearance="border" prefixIcon={<Plus />}>
              Add note
            </Button>
          </PopupTrigger>
          <PopupContent type="action" align="end">
            <form noValidate onSubmit={save}>
              <PopupHeader title="Add note" />
              <PopupBody>
                <TextArea
                  ref={fieldRef}
                  label="Note"
                  rows={3}
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    if (error) setError(undefined);
                  }}
                  error={error}
                />
              </PopupBody>
              <PopupFooter start={<Switch size="small" label="Pin to top" checked={pin} onCheckedChange={setPin} />}>
                <PopupClose asChild>
                  <Button size="small" variant="secondary" appearance="border">
                    Cancel
                  </Button>
                </PopupClose>
                <Button size="small" type="submit">
                  Save note
                </Button>
              </PopupFooter>
            </form>
          </PopupContent>
        </Popup>
      </CardHeader>
      <CardContent>
        <ul className="m-0 flex list-none flex-col p-gap-0">
          {sorted.map((n) => (
            <li key={n.id} className="flex flex-col gap-gap-3 border-b border-subtle py-gap-9 first:pt-gap-0 last:border-b-0 last:pb-gap-0">
              <div className="flex flex-wrap items-center gap-gap-5">
                <Typography variant="label-strong-small" tone="strong">
                  {n.author}
                </Typography>
                <Typography variant="caption-medium" tone="subtle">
                  {n.time}
                </Typography>
                {n.pinned && (
                  <Badge status="neutral" size="small">
                    Pinned
                  </Badge>
                )}
              </div>
              <Typography variant="body-medium">{n.text}</Typography>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
