"use client";

/**
 * Template: list and detail. Copy this folder to src/app/prototypes/<slug>/, add the screen to ../../catalog.ts,
 * then replace the data. Shows: search + filter + one Primary action, a table that fits 375px, one SidePanel for
 * every row (focus goes back to the row on close), pagination, and an empty search result.
 */

import * as React from "react";
import { Plus } from "@omostical/studio-kit/icons";
import {
  Badge,
  type BadgeStatus,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Pagination,
  ProgressBar,
  Search,
  Select,
  SelectItem,
  SidePanel,
  SidePanelBody,
  SidePanelClose,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
} from "@omostical/studio-kit";

/* ---------- Data ---------- */

type Status = "On track" | "At risk" | "Done";

interface Project {
  id: string;
  name: string;
  owner: string;
  due: string;
  status: Status;
  progress: number;
  budget: string;
}

const projects: Project[] = [
  { id: "p1", name: "Spring catalogue", owner: "Ada Mensah", due: "12 Dec", status: "On track", progress: 64, budget: "£18,000" },
  { id: "p2", name: "Checkout redesign", owner: "Tomás Ruiz", due: "19 Dec", status: "At risk", progress: 38, budget: "£42,500" },
  { id: "p3", name: "Loyalty app launch", owner: "Priya Raman", due: "9 Jan", status: "On track", progress: 51, budget: "£67,000" },
  { id: "p4", name: "Warehouse move", owner: "Jonas Becker", due: "20 Jan", status: "At risk", progress: 22, budget: "£120,000" },
  { id: "p5", name: "Holiday campaign", owner: "Sofia Alvarez", due: "28 Nov", status: "Done", progress: 100, budget: "£9,400" },
  { id: "p6", name: "Supplier portal", owner: "Kenji Watanabe", due: "3 Feb", status: "On track", progress: 12, budget: "£31,200" },
  { id: "p7", name: "Returns automation", owner: "Hannah Schultz", due: "14 Feb", status: "On track", progress: 8, budget: "£14,800" },
];

const statusBadge: Record<Status, BadgeStatus> = { "On track": "positive", "At risk": "notice", Done: "neutral" };
const PAGE_SIZE = 5;

/* ---------- Page ---------- */

export default function ListDetailTemplate() {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const rowButtons = React.useRef(new Map<string, HTMLButtonElement>());
  const lastOpened = React.useRef<string | null>(null);

  const filtered = projects.filter(
    (p) =>
      (status === "all" || p.status === status) &&
      (p.name.toLowerCase().includes(query.toLowerCase()) || p.owner.toLowerCase().includes(query.toLowerCase()))
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const open = projects.find((p) => p.id === openId);

  function openProject(id: string) {
    lastOpened.current = id;
    setOpenId(id);
  }

  function clearFilters() {
    setQuery("");
    setStatus("all");
    setPage(1);
  }

  return (
    // Content width for this project: 896px (max-w-4xl); padding sits outside the cap (.agents/rules/screens.md).
    <main className="min-h-screen bg-canvas px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-gap-14">
        <header>
          <Typography as="h1" variant="subtitle-medium" tone="strong">
            Projects
          </Typography>
          <Typography variant="body-medium" tone="subtle" className="mt-gap-3">
            Everything Harbour &amp; Co. is working on this quarter.
          </Typography>
        </header>

        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>All projects</CardTitle>
              <CardDescription>
                {filtered.length} of {projects.length} projects
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-gap-5 sm:flex-row sm:items-end">
            <Search
              label="Search projects"
              placeholder="Search by project or owner"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              onClear={() => setQuery("")}
              searchClassName="sm:flex-1"
            />
            <Select
              wrapperClassName="sm:w-size-28"
              label="Status"
              value={status}
              onValueChange={(v) => {
                setStatus(v);
                setPage(1);
              }}
            >
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="On track">On track</SelectItem>
              <SelectItem value="At risk">At risk</SelectItem>
              <SelectItem value="Done">Done</SelectItem>
            </Select>
            <Button prefixIcon={<Plus />}>New project</Button>
          </CardContent>

          {visible.length === 0 ? (
            <CardContent className="flex flex-col items-start gap-gap-7 border-t border-default">
              <Typography variant="body-medium">No projects match &ldquo;{query || status}&rdquo;.</Typography>
              <Button variant="secondary" appearance="border" onClick={clearFilters}>
                Clear search and filters
              </Button>
            </CardContent>
          ) : (
            <>
              <Table className="table-fixed">
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead className="hidden w-size-27 sm:table-cell">Owner</TableHead>
                    <TableHead className="hidden w-size-24 sm:table-cell">Due</TableHead>
                    <TableHead className="w-size-25">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.map((p) => (
                    <TableRow key={p.id} selected={p.id === openId}>
                      <TableCell
                        description={
                          <>
                            <span className="sm:hidden">{p.owner} · </span>
                            {p.progress}% done
                          </>
                        }
                      >
                        <Button
                          ref={(el) => {
                            if (el) rowButtons.current.set(p.id, el);
                          }}
                          variant="secondary"
                          appearance="ghost"
                          size="small"
                          className="-ml-gap-5 max-w-full"
                          onClick={() => openProject(p.id)}
                        >
                          <span className="truncate">{p.name}</span>
                        </Button>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <span className="block truncate">{p.owner}</span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">{p.due}</TableCell>
                      <TableCell>
                        <Badge status={statusBadge[p.status]}>{p.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {pageCount > 1 && (
                <CardContent className="flex justify-end border-t border-default">
                  <Pagination page={page} pageCount={pageCount} onPageChange={setPage} navLabel="Projects pages" />
                </CardContent>
              )}
            </>
          )}
        </Card>
      </div>

      <SidePanel open={open != null} onOpenChange={(o) => !o && setOpenId(null)}>
        <SidePanelContent
          size="medium"
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (lastOpened.current) rowButtons.current.get(lastOpened.current)?.focus();
          }}
        >
          {open && (
            <>
              <SidePanelHeader title={open.name} description={`Owned by ${open.owner} · due ${open.due}`} />
              <SidePanelBody type="details" className="flex flex-col gap-gap-9">
                <Card>
                  <CardHeader>
                    <CardTitle as="h3">Progress</CardTitle>
                    <Badge status={statusBadge[open.status]}>{open.status}</Badge>
                  </CardHeader>
                  <CardContent>
                    <ProgressBar label="Tasks done" value={open.progress} valueText={`${open.progress}%`} />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle as="h3">Budget</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Typography as="p" variant="subtitle-small">
                      {open.budget}
                    </Typography>
                    <Typography variant="body-small" tone="subtle">
                      Approved for this quarter.
                    </Typography>
                  </CardContent>
                </Card>
              </SidePanelBody>
              <SidePanelFooter>
                <Button>Open project</Button>
                <SidePanelClose asChild>
                  <Button variant="secondary" appearance="border">
                    Close
                  </Button>
                </SidePanelClose>
              </SidePanelFooter>
            </>
          )}
        </SidePanelContent>
      </SidePanel>
    </main>
  );
}
