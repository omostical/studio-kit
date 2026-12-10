"use client";

import * as React from "react";
import { Bell, LayoutGrid, List, Plus, RotateCcw, Settings2 } from "@/icons";
import {
  Accordion,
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
  IconButton,
  NotificationGroupLabel,
  NotificationItem,
  NotificationList,
  Notifications,
  NotificationsContent,
  NotificationsHeader,
  NotificationsToolbar,
  NotificationsTrigger,
  Popup,
  PopupClose,
  PopupContent,
  PopupFooter,
  PopupHeader,
  PopupBody,
  PopupTrigger,
  ProgressBar,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectItem,
  Slider,
  SplitButton,
  Switch,
  SystemAlert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  type TagColor,
  TextArea,
  Thumbnail,
  ToastProvider,
  Tooltip,
  Typography,
  useToast,
} from "@/components";

/* ---------- Data ---------- */

const PROJECT = { name: "Tidewater", summary: "Feature documentary · final cut due Dec 12, 2026" };

const MEMBERS = ["Maya Okafor", "Jonas Berg", "Priya Raman", "Leo Duarte", "Sofia Marin", "Kenji Watanabe", "Ama Mensah"];

type Notice = {
  id: string;
  actor: string;
  kind: "mention" | "comment" | "render";
  title: React.ReactNode;
  content?: string;
  time: string;
  group: "Today" | "Earlier";
  unread: boolean;
};

const NOTICES: Notice[] = [
  { id: "n1", actor: "Maya Okafor", kind: "mention", title: <><strong>Maya Okafor</strong> mentioned you on Harbour master interview</>, content: "@you can we trim the first four seconds before the answer?", time: "5 min ago", group: "Today", unread: true },
  { id: "n2", actor: "Render queue", kind: "render", title: <><strong>Social cut 9:16</strong> finished rendering</>, time: "38 min ago", group: "Today", unread: true },
  { id: "n3", actor: "Jonas Berg", kind: "comment", title: <><strong>Jonas Berg</strong> commented on Fog over the pier</>, content: "Colour looks too cool next to the interview. Warm it a touch?", time: "1 h ago", group: "Today", unread: true },
  { id: "n4", actor: "Priya Raman", kind: "mention", title: <><strong>Priya Raman</strong> mentioned you on Main theme, cue 3</>, content: "@you the swell lands on 01:12 now.", time: "Yesterday", group: "Earlier", unread: false },
  { id: "n5", actor: "Leo Duarte", kind: "comment", title: <><strong>Leo Duarte</strong> commented on Rough cut v3</>, time: "Nov 24", group: "Earlier", unread: false },
];

type ClipTag = "Interview" | "B-roll" | "Music" | "Voiceover" | "Archive";
const TAG_COLOR: Record<ClipTag, TagColor> = {
  Interview: "blue",
  "B-roll": "teal",
  Music: "violet",
  Voiceover: "orange",
  Archive: "yellow",
};

type Clip = { id: string; name: string; duration: string; tags: ClipTag[] };
const CLIPS: Clip[] = [
  { id: "c1", name: "Harbour master interview", duration: "12:48", tags: ["Interview"] },
  { id: "c2", name: "Fog over the pier", duration: "0:42", tags: ["B-roll"] },
  { id: "c3", name: "Main theme, cue 3", duration: "2:16", tags: ["Music"] },
  { id: "c4", name: "Net mender at dawn", duration: "1:05", tags: ["B-roll", "Interview"] },
  { id: "c5", name: "Narration, act one", duration: "6:30", tags: ["Voiceover"] },
  { id: "c6", name: "1974 storm footage", duration: "3:12", tags: ["Archive", "B-roll"] },
  { id: "c7", name: "Ferry crossing, drone", duration: "1:58", tags: ["B-roll"] },
  { id: "c8", name: "Closing theme", duration: "3:44", tags: ["Music"] },
];

type Render = { id: string; name: string; detail: string; value: number; status?: "success" | "danger" };
const RENDERS: Render[] = [
  { id: "r1", name: "Rough cut v4", detail: "1080p · H.264", value: 64 },
  { id: "r2", name: "Trailer 30s", detail: "4K UHD · ProRes 422", value: 18 },
  { id: "r3", name: "Social cut 9:16", detail: "1080p · H.264", value: 100, status: "success" },
  { id: "r4", name: "Rough cut v3, audio stem", detail: "WAV · 48 kHz", value: 47, status: "danger" },
];

type Note = { id: string; text: string; author: string; time: string; pinned: boolean };
const NOTES: Note[] = [
  { id: "t1", text: "Picture lock moved to Dec 5. Music edits after that only.", author: "Maya Okafor", time: "Nov 25", pinned: true },
  { id: "t2", text: "Archive licence for the 1974 storm footage is cleared for festival use only.", author: "Jonas Berg", time: "Nov 21", pinned: false },
];

const RESOLUTIONS = [
  { value: "720p", label: "720p HD" },
  { value: "1080p", label: "1080p Full HD" },
  { value: "1440p", label: "1440p QHD" },
  { value: "2160p", label: "4K UHD" },
];
const CODECS = [
  { value: "h264", label: "H.264" },
  { value: "h265", label: "H.265 (HEVC)" },
  { value: "prores", label: "ProRes 422" },
  { value: "av1", label: "AV1" },
];
const AUDIO = [
  { value: "aac", label: "AAC, 320 kbps" },
  { value: "pcm", label: "PCM (WAV), 48 kHz" },
];
const labelOf = (list: { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label ?? v;

/* ---------- Page ---------- */

export default function ProjectOverviewPage() {
  return (
    <ToastProvider label="Confirmations">
      <ProjectOverview />
    </ToastProvider>
  );
}

function ProjectOverview() {
  const { show } = useToast();
  const [storageAlert, setStorageAlert] = React.useState(true);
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
    <main className="min-h-screen bg-canvas">
      {storageAlert && (
        <SystemAlert
          status="warning"
          message="Workspace storage is 92% full (184 of 200 GB). New renders fail when it's full."
          actionLabel="Upgrade storage"
          onAction={() => show({ status: "info", title: "Storage plans would open here" })}
          dismissible
          onDismiss={() => setStorageAlert(false)}
        />
      )}

      <div className="mx-auto flex max-w-5xl flex-col gap-gap-14 px-gap-9 py-gap-16 sm:px-gap-12">
        <ProjectHeader onExport={startRender} />
        <KeyNumbers renderCount={9} />
        <RenderQueue
          renders={renders}
          onRetry={(id) => {
            setRenders((all) => all.map((r) => (r.id === id ? { ...r, value: 0, status: undefined } : r)));
            show({ status: "positive", title: "Render queued again" });
          }}
        />
        <Clips />
        <Notes />
        <ExportSettings />
      </div>
    </main>
  );
}

/* ---------- Header ---------- */

function ProjectHeader({ onExport }: { onExport: (name: string, detail: string) => void }) {
  return (
    <header className="flex flex-col gap-gap-11 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-col gap-gap-5">
        <Typography as="h1" variant="title-small" tone="strong">
          {PROJECT.name}
        </Typography>
        <Typography variant="body-large" tone="subtle">
          {PROJECT.summary}
        </Typography>
      </div>
      <div className="flex flex-wrap items-center gap-gap-5">
        <AvatarGroup aria-label={`${MEMBERS.length} people on this project`} total={MEMBERS.length} max={5}>
          {MEMBERS.map((name) => (
            <Avatar key={name} name={name} />
          ))}
        </AvatarGroup>
        <NotificationsMenu />
        <SplitButton
          onClick={() => onExport("Rough cut v5", "1080p · H.264")}
          menuLabel="More export options"
          menu={
            <>
              <DropdownMenuItem onSelect={() => onExport("Rough cut v5 (draft)", "720p · H.264, watermarked")}>Export as draft</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onExport("Rough cut v5, audio", "WAV · 48 kHz")}>Export audio only</DropdownMenuItem>
            </>
          }
        >
          Export
        </SplitButton>
      </div>
    </header>
  );
}

function NotificationsMenu() {
  const [items, setItems] = React.useState(NOTICES);
  const unread = items.filter((n) => n.unread).length;
  const markRead = (id: string) => setItems((all) => all.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  const renderList = (list: Notice[]) => {
    if (list.length === 0) {
      return (
        <Typography as="p" variant="body-medium" tone="subtle" className="px-gap-9 py-gap-12 text-center">
          No mentions yet. When someone writes @you in a comment, it shows up here.
        </Typography>
      );
    }
    return (
      <NotificationList>
        {(["Today", "Earlier"] as const).map((group) => {
          const inGroup = list.filter((n) => n.group === group);
          if (inGroup.length === 0) return null;
          return (
            <React.Fragment key={group}>
              <NotificationGroupLabel>{group}</NotificationGroupLabel>
              {inGroup.map((n) => (
                <NotificationItem
                  key={n.id}
                  unread={n.unread}
                  onSelect={() => markRead(n.id)}
                  avatar={<Avatar size="small" name={n.actor} type={n.kind === "render" ? "square" : "rounded"} alt="" />}
                  title={n.title}
                  content={n.content}
                  time={n.time}
                />
              ))}
            </React.Fragment>
          );
        })}
      </NotificationList>
    );
  };

  return (
    <Notifications>
      <Tooltip content="Notifications">
        <NotificationsTrigger asChild>
          <IconButton appearance="border" icon={<Bell />} aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"} />
        </NotificationsTrigger>
      </Tooltip>
      <NotificationsContent align="end">
        <Tabs size="small" defaultValue="all" className="gap-gap-0">
          <NotificationsHeader
            action={
              <Button
                size="small"
                variant="secondary"
                appearance="ghost"
                disabled={unread === 0}
                onClick={() => setItems((all) => all.map((n) => ({ ...n, unread: false })))}
              >
                Mark all as read
              </Button>
            }
          />
          <NotificationsToolbar>
            <TabsList divider={false}>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="mentions">Mentions</TabsTrigger>
            </TabsList>
          </NotificationsToolbar>
          <TabsContent value="all" className="min-h-0 overflow-y-auto">
            {renderList(items)}
          </TabsContent>
          <TabsContent value="mentions" className="min-h-0 overflow-y-auto">
            {renderList(items.filter((n) => n.kind === "mention"))}
          </TabsContent>
        </Tabs>
      </NotificationsContent>
    </Notifications>
  );
}

/* ---------- Key numbers ---------- */

function KeyNumbers({ renderCount }: { renderCount: number }) {
  const stats = [
    { label: "Clips", value: String(CLIPS.length * 6) },
    { label: "Total duration", value: "2 h 37 min" },
    { label: "Open comments", value: "12" },
    { label: "Renders this week", value: String(renderCount) },
  ];
  return (
    <section aria-labelledby="key-numbers" className="flex flex-col gap-gap-9">
      <Typography as="h2" id="key-numbers" variant="subtitle-medium" tone="strong">
        At a glance
      </Typography>
      <div className="grid grid-cols-2 gap-gap-9 sm:gap-gap-12 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex flex-col gap-gap-3">
              <Typography variant="caption-medium" tone="subtle">
                {s.label}
              </Typography>
              <Typography as="p" variant="subtitle-large" tone="strong">
                {s.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

/* ---------- Render queue ---------- */

function RenderQueue({ renders, onRetry }: { renders: Render[]; onRetry: (id: string) => void }) {
  const failed = renders.filter((r) => r.status === "danger").length;
  return (
    <Card>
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
            <li
              key={r.id}
              className="flex flex-col gap-gap-5 border-b border-subtle py-gap-9 first:pt-gap-0 last:border-b-0 last:pb-gap-0 sm:flex-row sm:items-center sm:gap-gap-9"
            >
              <ProgressBar
                className="min-w-0 flex-1"
                label={`${r.name} · ${r.detail}`}
                value={r.status === "danger" ? undefined : r.value}
                status={r.status}
                valueText={r.status === "success" ? "Done" : r.status === "danger" ? "Failed" : `${r.value}%`}
                description={
                  r.status === "danger"
                    ? "Stopped at 47%: the workspace ran out of storage. Free up space or upgrade storage, then retry."
                    : r.status === "success"
                      ? "Ready to download"
                      : r.value === 0
                        ? "Waiting to start"
                        : `About ${Math.max(1, Math.round((100 - r.value) / 8))} min left`
                }
              />
              {r.status === "danger" && (
                <Button size="small" variant="secondary" appearance="border" prefixIcon={<RotateCcw />} onClick={() => onRetry(r.id)} className="self-start sm:self-center">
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

/* ---------- Clips ---------- */

/** Tags in a table cell stay on one line: the first tag, then "+N" with the rest in a Tooltip (screens.md, Table anatomy). */
function ClipTags({ tags }: { tags: ClipTag[] }) {
  const [first, ...rest] = tags;
  return (
    <span className="flex items-center gap-gap-3">
      {first && (
        <Tag color={TAG_COLOR[first]} size="small">
          {first}
        </Tag>
      )}
      {rest.length > 0 && (
        <Tooltip content={rest.join(", ")}>
          <Tag color={TAG_COLOR[rest[0]]} emphasis="border" size="small" tabIndex={0} aria-label={`${rest.length} more: ${rest.join(", ")}`}>
            +{rest.length}
          </Tag>
        </Tooltip>
      )}
    </span>
  );
}

function Clips() {
  const [view, setView] = React.useState("list");
  return (
    <section aria-labelledby="clips-title" className="flex flex-col gap-gap-9">
      <div className="flex flex-wrap items-center justify-between gap-gap-5">
        <div className="flex flex-col gap-gap-3">
          <Typography as="h2" id="clips-title" variant="subtitle-medium" tone="strong">
            Clips
          </Typography>
          <Typography variant="body-medium" tone="subtle">
            Showing the {CLIPS.length} most recent of {CLIPS.length * 6} clips
          </Typography>
        </div>
        <SegmentedControl aria-label="Clip view" size="small" value={view} onValueChange={setView}>
          <SegmentedControlItem value="list" icon={<List />}>
            List
          </SegmentedControlItem>
          <SegmentedControlItem value="grid" icon={<LayoutGrid />}>
            Grid
          </SegmentedControlItem>
        </SegmentedControl>
      </div>

      {view === "list" ? (
        <Card>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead className="sm:w-1/2">Clip</TableHead>
                <TableHead className="hidden w-size-28 sm:table-cell">Tags</TableHead>
                <TableHead numeric className="w-size-22">
                  Duration
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {CLIPS.map((c) => (
                <TableRow key={c.id}>
                  <TableCell leading={<Thumbnail type="video" size="large" />} description={<span className="sm:hidden">{c.tags.join(", ")}</span>}>
                    {c.name}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <ClipTags tags={c.tags} />
                  </TableCell>
                  <TableCell numeric>{c.duration}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-gap-12 p-gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {CLIPS.map((c) => (
            <li key={c.id}>
              {/* stand-in: Media Card */}
              <Card className="h-full">
                <div className="flex aspect-video items-center justify-center border-b border-default bg-surface-muted">
                  <Thumbnail type="video" size="xlarge" />
                </div>
                <CardContent className="flex flex-col gap-gap-5">
                  <div className="flex items-start justify-between gap-gap-5">
                    <Typography as="h3" variant="label-strong-medium" tone="strong">
                      {c.name}
                    </Typography>
                    <Typography variant="number-small" tone="subtle">
                      {c.duration}
                    </Typography>
                  </div>
                  <ClipTags tags={c.tags} />
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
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

/* ---------- Export settings ---------- */

function ExportSettings() {
  const { show } = useToast();
  const [resolution, setResolution] = React.useState("1080p");
  const [quality, setQuality] = React.useState([80]);
  const [captions, setCaptions] = React.useState(true);
  const [codec, setCodec] = React.useState("h264");
  const [audio, setAudio] = React.useState("aac");
  const [hardware, setHardware] = React.useState(true);

  // The slider changes on every step while dragging or pressing arrows: confirm once it settles.
  const qualityTimer = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(qualityTimer.current), []);
  const changeQuality = (v: number[]) => {
    setQuality(v);
    window.clearTimeout(qualityTimer.current);
    qualityTimer.current = window.setTimeout(() => show({ status: "positive", title: `Quality set to ${v[0]}` }), 700);
  };

  const saved = (title: string) => show({ status: "positive", title });

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Export settings</CardTitle>
          <CardDescription>Changes apply to the next export as soon as you make them.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="grid gap-gap-11">
        <div className="grid gap-gap-11 sm:grid-cols-2">
          <Select
            label="Resolution"
            value={resolution}
            onValueChange={(v) => {
              setResolution(v);
              saved(`Resolution set to ${labelOf(RESOLUTIONS, v)}`);
            }}
          >
            {RESOLUTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </Select>
          <Slider
            label="Quality"
            min={1}
            max={100}
            value={quality}
            onValueChange={changeQuality}
            helperText={`${quality[0]} of 100. Higher quality makes larger files.`}
          />
        </div>
        <Switch
          label="Include captions"
          description="Burns the project's English subtitle track into the video."
          checked={captions}
          onCheckedChange={(v) => {
            setCaptions(v);
            saved(v ? "Captions will be included" : "Captions turned off");
          }}
        />
        <Accordion title="Advanced" icon={<Settings2 />} contained headingLevel={3}>
          <div className="grid gap-gap-11 sm:grid-cols-2">
            <Select
              label="Video codec"
              value={codec}
              onValueChange={(v) => {
                setCodec(v);
                saved(`Video codec set to ${labelOf(CODECS, v)}`);
              }}
            >
              {CODECS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </Select>
            <Select
              label="Audio codec"
              value={audio}
              onValueChange={(v) => {
                setAudio(v);
                saved(`Audio codec set to ${labelOf(AUDIO, v)}`);
              }}
            >
              {AUDIO.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </Select>
            <Switch
              label="Hardware encoding"
              description="Faster exports on this machine. Turn it off if a render shows glitches."
              checked={hardware}
              onCheckedChange={(v) => {
                setHardware(v);
                saved(v ? "Hardware encoding turned on" : "Hardware encoding turned off");
              }}
            />
          </div>
        </Accordion>
      </CardContent>
    </Card>
  );
}
