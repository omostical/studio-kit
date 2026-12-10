"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { CloudUpload, LayoutGrid, List, PlayCircle } from "@/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Chip,
  SegmentedControl,
  SegmentedControlItem,
  Search,
  Select,
  SelectItem,
  SidePanel,
  SidePanelBody,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableLink,
  TableRow,
  Tag,
  TextArea,
  Thumbnail,
  Typography,
  useToast,
} from "@/components";
import { CLIP_STATUS, CLIP_TAGS, CLIPS, type Clip, type ClipStatus, type ClipTag, ME, TAG_COLOR } from "../data";
import { Page } from "../shell";

export default function ClipsPage() {
  // useSearchParams needs a Suspense boundary when the page is prerendered.
  return (
    <React.Suspense>
      <Clips />
    </React.Suspense>
  );
}

function ClipTags({ tags }: { tags: ClipTag[] }) {
  return (
    <span className="flex flex-wrap gap-gap-3">
      {tags.map((t) => (
        <Tag key={t} color={TAG_COLOR[t]} size="small">
          {t}
        </Tag>
      ))}
    </span>
  );
}

function Clips() {
  const { show } = useToast();
  const params = useSearchParams();
  const [clips, setClips] = React.useState(CLIPS);
  const [query, setQuery] = React.useState("");
  const [tags, setTags] = React.useState<ClipTag[]>([]);
  const [status, setStatus] = React.useState("all");
  const [view, setView] = React.useState("list");
  const [openId, setOpenId] = React.useState<string | null>(params.get("clip"));
  const openers = React.useRef(new Map<string, HTMLButtonElement>());
  const lastOpened = React.useRef<string | null>(params.get("clip"));

  const q = query.trim().toLowerCase();
  const filtered = clips.filter(
    (c) =>
      (status === "all" || c.status === status) &&
      (tags.length === 0 || c.tags.some((t) => tags.includes(t))) &&
      (q === "" || c.name.toLowerCase().includes(q) || c.owner.toLowerCase().includes(q))
  );
  const open = clips.find((c) => c.id === openId);

  const openClip = (id: string) => {
    lastOpened.current = id;
    setOpenId(id);
  };
  const toggleTag = (t: ClipTag, on: boolean) => setTags((all) => (on ? [...all, t] : all.filter((x) => x !== t)));
  const clearFilters = () => {
    setQuery("");
    setTags([]);
    setStatus("all");
  };
  const update = (id: string, change: Partial<Clip>) => setClips((all) => all.map((c) => (c.id === id ? { ...c, ...change } : c)));

  const opener = (c: Clip, className?: string) => (
    <Button
      ref={(el) => {
        if (el) openers.current.set(c.id, el);
      }}
      variant="secondary"
      appearance="ghost"
      size="small"
      className={`min-w-0 max-w-full shrink justify-start overflow-hidden ${className ?? ""}`}
      onClick={() => openClip(c.id)}
    >
      <span className="min-w-0 truncate">{c.name}</span>
    </Button>
  );

  return (
    <Page
      title="Clips"
      description="Everything shot, recorded or licensed for the film. Open a clip to watch it, comment or approve it."
      actions={
        <Button prefixIcon={<CloudUpload />} onClick={() => show({ status: "info", title: "File picker would open here" })}>
          Upload clips
        </Button>
      }
    >
      <section aria-labelledby="clips-list" className="flex min-w-0 flex-col gap-gap-9">
        <Typography as="h2" id="clips-list" variant="subtitle-medium" className="sr-only">
          All clips
        </Typography>

        <div className="flex flex-col gap-gap-7">
          <div className="flex flex-col gap-gap-5 sm:flex-row sm:items-end">
            <Search
              size="small"
              label="Search clips"
              placeholder="Search by clip or owner"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              searchClassName="sm:flex-1"
            />
            <Select size="small" wrapperClassName="sm:w-size-28" label="Status" value={status} onValueChange={setStatus}>
              <SelectItem value="all">All statuses</SelectItem>
              {(Object.keys(CLIP_STATUS) as ClipStatus[]).map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </Select>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-gap-5">
            <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-gap-3">
              {CLIP_TAGS.map((t) => (
                <Chip key={t} size="small" appearance="border" pressed={tags.includes(t)} onPressedChange={(on) => toggleTag(t, on)}>
                  {t}
                </Chip>
              ))}
            </div>
            <SegmentedControl aria-label="Clip view" size="small" value={view} onValueChange={setView}>
              <SegmentedControlItem value="list" icon={<List />} aria-label="List" />
              <SegmentedControlItem value="grid" icon={<LayoutGrid />} aria-label="Grid" />
            </SegmentedControl>
          </div>
          <Typography variant="body-small" tone="subtle" aria-live="polite">
            {filtered.length} of {clips.length} clips
          </Typography>
        </div>

        {filtered.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-start gap-gap-7">
              <Typography variant="body-medium">No clips match these filters.</Typography>
              <Button variant="secondary" appearance="border" onClick={clearFilters}>
                Clear search and filters
              </Button>
            </CardContent>
          </Card>
        ) : view === "list" ? (
          <Card className="min-w-0">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead className="sm:w-1/2">Clip</TableHead>
                  <TableHead className="hidden w-size-28 lg:table-cell">Tags</TableHead>
                  <TableHead className="hidden w-size-26 sm:table-cell">Status</TableHead>
                  <TableHead numeric className="w-size-22">
                    Length
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id} selected={c.id === openId}>
                    <TableCell
                      leading={<Thumbnail type="video" size="medium" />}
                      description={
                        <>
                          <span className="hidden sm:inline">
                            {c.owner} · {c.added}
                          </span>
                          <span className="sm:hidden">{c.status}</span>
                        </>
                      }
                    >
                      <TableLink
                        ref={(el) => {
                          if (el) openers.current.set(c.id, el);
                        }}
                        onClick={() => openClip(c.id)}
                      >
                        {c.name}
                      </TableLink>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <ClipTags tags={c.tags} />
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge status={CLIP_STATUS[c.status]}>{c.status}</Badge>
                    </TableCell>
                    <TableCell numeric>{c.duration}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : (
          <ul className="m-0 grid list-none grid-cols-1 gap-gap-9 p-gap-0 sm:grid-cols-2 sm:gap-gap-12 lg:grid-cols-3">
            {filtered.map((c) => (
              <li key={c.id} className="flex">
                {/* stand-in: Media Card */}
                <Card className="w-full overflow-hidden">
                  <div className="flex aspect-video items-center justify-center border-b border-default bg-surface-muted">
                    <Thumbnail type="video" size="xlarge" />
                  </div>
                  <CardContent className="flex flex-col gap-gap-5">
                    <div className="flex items-start justify-between gap-gap-5">
                      {opener(c, "-ml-gap-5 -mt-gap-3")}
                      <Typography variant="number-small" tone="subtle">
                        {c.duration}
                      </Typography>
                    </div>
                    <div className="flex flex-wrap items-center gap-gap-3">
                      <Badge status={CLIP_STATUS[c.status]} size="small">
                        {c.status}
                      </Badge>
                      <ClipTags tags={c.tags} />
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        )}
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
            <ClipDetails
              clip={open}
              onComment={(text) => update(open.id, { comments: [...open.comments, { author: ME.name, time: "Just now", text }] })}
              onStatus={(s) => {
                update(open.id, { status: s });
                show({ status: "positive", title: s === "Approved" ? `${open.name} approved` : `Changes requested on ${open.name}` });
              }}
            />
          )}
        </SidePanelContent>
      </SidePanel>
    </Page>
  );
}

function ClipDetails({ clip, onComment, onStatus }: { clip: Clip; onComment: (text: string) => void; onStatus: (s: ClipStatus) => void }) {
  const [text, setText] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();
  const fieldRef = React.useRef<HTMLTextAreaElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Write a comment before posting it.");
      fieldRef.current?.focus();
      return;
    }
    onComment(text.trim());
    setText("");
  };

  return (
    <>
      <SidePanelHeader title={clip.name} description={`${clip.duration} · ${clip.size} · added ${clip.added} by ${clip.owner}`} />
      <SidePanelBody type="details" className="flex flex-col gap-gap-9">
        <div className="flex aspect-video items-center justify-center rounded-container-md bg-surface-inverse text-inverse">
          <Button variant="inverse" appearance="ghost" prefixIcon={<PlayCircle />}>
            Play clip
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle as="h3">Review</CardTitle>
            <Badge status={CLIP_STATUS[clip.status]}>{clip.status}</Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-gap-7">
            <ClipTags tags={clip.tags} />
            <Typography variant="body-small" tone="subtle">
              Approved clips are locked for the final cut. Request changes to send it back to {clip.owner}.
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle as="h3">Comments</CardTitle>
            <Typography variant="caption-medium" tone="subtle">
              {clip.comments.length}
            </Typography>
          </CardHeader>
          <CardContent className="flex flex-col gap-gap-9">
            {clip.comments.length === 0 ? (
              <Typography variant="body-medium" tone="subtle">
                No comments yet. Start the conversation below.
              </Typography>
            ) : (
              <ul className="m-0 flex list-none flex-col gap-gap-9 p-gap-0">
                {clip.comments.map((c, i) => (
                  <li key={i} className="flex gap-gap-5">
                    <Avatar size="small" name={c.author} alt="" />
                    <div className="flex min-w-0 flex-col gap-gap-2">
                      <div className="flex flex-wrap items-center gap-gap-3">
                        <Typography variant="label-strong-small" tone="strong">
                          {c.author}
                        </Typography>
                        <Typography variant="caption-medium" tone="subtle">
                          {c.at ? `at ${c.at} · ` : ""}
                          {c.time}
                        </Typography>
                      </div>
                      <Typography variant="body-medium">{c.text}</Typography>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <form noValidate onSubmit={submit} className="flex flex-col items-end gap-gap-5">
              <TextArea
                ref={fieldRef}
                label="Add a comment"
                rows={2}
                value={text}
                error={error}
                wrapperClassName="w-full"
                onChange={(e) => {
                  setText(e.target.value);
                  if (error) setError(undefined);
                }}
              />
              <Button type="submit" size="small" variant="secondary" appearance="border">
                Post comment
              </Button>
            </form>
          </CardContent>
        </Card>
      </SidePanelBody>
      <SidePanelFooter>
        <Button disabled={clip.status === "Approved"} onClick={() => onStatus("Approved")}>
          {clip.status === "Approved" ? "Approved" : "Approve"}
        </Button>
        <Button variant="secondary" appearance="border" disabled={clip.status === "Needs changes"} onClick={() => onStatus("Needs changes")}>
          Request changes
        </Button>
      </SidePanelFooter>
    </>
  );
}
