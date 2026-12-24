"use client";

import * as React from "react";
import { Download, Mail, MoreHorizontal, PauseCircle, PlayCircle, Search as SearchIcon, Settings, Trash2, UserCog, UserPlus, Users } from "@omostical/studio-kit/icons";
import {
  ActionBar,
  Entity,
  Avatar,
  AvatarGroup,
  Badge,
  type BadgeStatus,
  BreadcrumbItem,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Chip,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EmptyState,
  IconButton,
  LinkButton,
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTrigger,
  MultiSelect,
  Pagination,
  Popup,
  PopupAnchor,
  PopupBody,
  PopupContent,
  PopupHeader,
  Search,
  Select,
  SelectItem,
  SidePanel,
  SidePanelBody,
  SidePanelClose,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  Skeleton,
  SkeletonGroup,
  StatusModal,
  StatusModalClose,
  StatusModalContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  type TagColor,
  TextArea,
  ToastProvider,
  Typography,
  useToast,
} from "@omostical/studio-kit";

/* ---------- Data ---------- */

type Role = "admin" | "editor" | "viewer";
type MemberStatus = "active" | "invited" | "suspended";
type Member = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: MemberStatus;
  lastActive: string;
  joined: string;
  online: boolean;
  groups: string[];
};

const ROLES: Record<Role, { label: string; description: string }> = {
  admin: { label: "Admin", description: "Manages members, billing and every project." },
  editor: { label: "Editor", description: "Creates and edits projects they can see." },
  viewer: { label: "Viewer", description: "Views and comments, can't edit." },
};

const STATUS: Record<MemberStatus, { label: string; badge: BadgeStatus }> = {
  active: { label: "Active", badge: "positive" },
  invited: { label: "Invited", badge: "info" },
  suspended: { label: "Suspended", badge: "negative" },
};

const GROUP_COLORS: Record<string, TagColor> = {
  Design: "violet",
  Engineering: "blue",
  Marketing: "orange",
  Research: "teal",
  Leadership: "brand",
  Support: "green",
};

const NAMES = [
  "Amara Okafor", "Lucas Moreau", "Priya Raman", "Jonas Becker", "Sofia Alvarez", "Kenji Watanabe", "Hannah Schultz",
  "Mateo Rossi", "Chloé Dubois", "Tunde Adeyemi", "Ingrid Larsen", "Omar Haddad", "Mei Lin", "Daniel Novak",
  "Fatima Zahra", "Liam O'Connor", "Yara Nasser", "Felix Wagner", "Aisha Bello", "Noah Fischer", "Elena Petrova",
  "Ravi Kapoor", "Grace Mensah", "Tomás Silva", "Nora Lindqvist", "Samuel Owusu", "Isabel Navarro", "Hugo Laurent",
  "Zara Ahmed", "Arjun Mehta", "Lena Hoffmann", "Kwame Asante", "Julia Kowalski", "Emil Svensson", "Leila Karimi",
  "Marco Bianchi", "Ada Eze", "Oscar Nilsson", "Camille Martin", "Yusuf Demir",
];

const LAST_ACTIVE = ["Online now", "12 min ago", "1 hour ago", "3 hours ago", "Yesterday", "2 days ago", "Nov 18, 2026", "Nov 9, 2026"];
const GROUP_SETS = [["Design"], ["Engineering"], ["Design", "Research"], ["Marketing"], ["Engineering", "Support"], ["Leadership", "Design"], ["Research"], ["Support"]];

function seedMembers(): Member[] {
  return NAMES.map((name, i) => {
    const role: Role = i < 4 ? "admin" : i % 3 === 0 ? "viewer" : "editor";
    const status: MemberStatus = i % 11 === 7 ? "suspended" : i % 9 === 5 ? "invited" : "active";
    const online = status === "active" && i % 6 === 0;
    const [first, last] = name.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "").split(" ");
    return {
      id: `m${i + 1}`,
      name,
      email: `${first}.${last}@northwind.studio`,
      role,
      status,
      online,
      lastActive: status === "invited" ? "Not joined yet" : online ? "Online now" : LAST_ACTIVE[1 + (i % (LAST_ACTIVE.length - 1))],
      joined: status === "invited" ? `Invited Nov ${10 + (i % 15)}, 2026` : `Joined ${["Jan", "Mar", "Apr", "Jun", "Aug", "Sep"][i % 6]} ${3 + (i % 25)}, 2025`,
      groups: GROUP_SETS[i % GROUP_SETS.length],
    };
  });
}

const ACTIVITY = [
  { what: "Edited “Spring campaign” brief", when: "Today, 10:42" },
  { what: "Commented on “Homepage hero v3”", when: "Yesterday, 16:05" },
  { what: "Uploaded 12 files to Brand assets", when: "Nov 24, 09:18" },
  { what: "Joined the Research group", when: "Nov 20, 14:30" },
];

/* ---------- Page ---------- */

export default function TeamMembersPage() {
  return (
    <ToastProvider>
      <TeamMembers />
    </ToastProvider>
  );
}

/** Which state of the screen to preview: the prototype has no server, so nothing loads or is empty by itself. */
type ViewState = "ready" | "loading" | "empty";

function TeamMembers() {
  const { show } = useToast();
  const [view, setView] = React.useState<ViewState>("ready");
  const [everyone, setMembers] = React.useState<Member[]>(seedMembers);
  const members = React.useMemo(() => (view === "ready" ? everyone : []), [view, everyone]);
  const [query, setQuery] = React.useState("");
  const [roles, setRoles] = React.useState<Role[]>([]);
  const [page, setPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [panelId, setPanelId] = React.useState<string | null>(null);
  const [removeId, setRemoveId] = React.useState<string | null>(null);
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<string[]>([]);

  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const nameButtons = React.useRef(new Map<string, HTMLButtonElement>());
  const moreButtons = React.useRef(new Map<string, HTMLButtonElement>());

  const q = query.trim().toLowerCase();
  const filtered = members.filter(
    (m) => (roles.length === 0 || roles.includes(m.role)) && (!q || m.name.toLowerCase().includes(q) || m.email.includes(q))
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const current = Math.min(page, pageCount);
  const rows = filtered.slice((current - 1) * rowsPerPage, current * rowsPerPage);
  const online = members.filter((m) => m.online);
  const panelMember = members.find((m) => m.id === panelId) ?? null;
  const removeMember = members.find((m) => m.id === removeId) ?? null;
  const shownRemove = useLastShown(removeMember);

  // Row selection covers the rows on this page; members filtered or paged away stay selected.
  const pageSelected = rows.filter((m) => selected.includes(m.id)).length;
  const allOnPage = rows.length > 0 && pageSelected === rows.length;
  const toggleRow = (id: string, on: boolean) => setSelected((all) => (on ? [...all, id] : all.filter((x) => x !== id)));
  const togglePage = (on: boolean) =>
    setSelected((all) => (on ? [...new Set([...all, ...rows.map((m) => m.id)])] : all.filter((id) => !rows.some((m) => m.id === id))));
  const chosen = members.filter((m) => selected.includes(m.id));
  // The bar closes with the selection. Wait for its More menu to let go of focus, then move it to the title.
  const focusTitle = () => setTimeout(() => titleRef.current?.focus());
  const bulkSuspend = () => {
    const before = chosen.map((m) => ({ id: m.id, status: m.status, online: m.online }));
    setMembers((all) => all.map((m) => (selected.includes(m.id) ? { ...m, status: "suspended", online: false } : m)));
    setSelected([]);
    focusTitle();
    show({
      status: "neutral",
      title: `${before.length} ${before.length === 1 ? "member is" : "members are"} suspended`,
      actionLabel: "Undo",
      onAction: () => setMembers((all) => all.map((m) => ({ ...m, ...before.find((b) => b.id === m.id) }))),
    });
  };
  const bulkRole = (role: Role) => {
    setMembers((all) => all.map((m) => (selected.includes(m.id) ? { ...m, role } : m)));
    show({ status: "positive", title: `${chosen.length} ${chosen.length === 1 ? "member is" : "members are"} now ${ROLES[role].label}s` });
    setSelected([]);
    focusTitle();
  };
  const bulkRemove = () => {
    const snapshot = members;
    setMembers((all) => all.filter((m) => !selected.includes(m.id)));
    show({
      status: "neutral",
      title: `${chosen.length} ${chosen.length === 1 ? "member was" : "members were"} removed from Northwind Studio`,
      actionLabel: "Undo",
      onAction: () => setMembers(snapshot),
    });
    setSelected([]);
    focusTitle();
  };
  const exportCsv = () => show({ status: "positive", title: `Exported ${chosen.length} ${chosen.length === 1 ? "member" : "members"} to CSV` });

  const update = (id: string, patch: Partial<Member>) => setMembers((all) => all.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  const toggleRole = (role: Role, on: boolean) => {
    setRoles((all) => (on ? [...all, role] : all.filter((r) => r !== role)));
    setPage(1);
  };

  const changeRole = (m: Member, role: Role) => {
    if (role === m.role) return;
    update(m.id, { role });
    show({ status: "positive", title: `${m.name} is now ${ROLES[role].label === "Admin" ? "an" : "a"} ${ROLES[role].label}` });
  };

  const setSuspended = (m: Member, suspended: boolean) => {
    update(m.id, { status: suspended ? "suspended" : "active", online: false });
    show({
      status: "neutral",
      title: suspended ? `${m.name} is suspended` : `${m.name} can sign in again`,
      description: suspended ? "They can't sign in until you reactivate them." : undefined,
      actionLabel: "Undo",
      onAction: () => update(m.id, { status: m.status, online: m.online }),
    });
  };

  const resendInvite = (m: Member) => show({ status: "positive", title: `Invite sent again to ${m.email}` });

  // The removed row's buttons are gone: focus the next row's "More" button, or the table title.
  const removeFocusTarget = React.useRef<HTMLElement | null>(null);
  const confirmRemove = () => {
    if (!removeMember) return;
    const index = rows.findIndex((r) => r.id === removeMember.id);
    const next = rows[index + 1] ?? rows[index - 1];
    removeFocusTarget.current = (next && moreButtons.current.get(next.id)) || titleRef.current;
    setMembers((all) => all.filter((m) => m.id !== removeMember.id));
    setRemoveId(null);
    show({ status: "positive", title: `${removeMember.name} was removed from Northwind Studio` });
  };

  const invite = (emails: string[], role: Role) => {
    const added: Member[] = emails.map((email, i) => ({
      id: `inv-${Date.now()}-${i}`,
      name: email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role,
      status: "invited",
      online: false,
      lastActive: "Not joined yet",
      joined: "Invited Nov 27, 2026",
      groups: [],
    }));
    setMembers((all) => (view === "empty" ? added : [...added, ...all]));
    setView("ready");
    setPage(1);
    setInviteOpen(false);
    show({
      status: "positive",
      title: emails.length === 1 ? `Invite sent to ${emails[0]}` : `${emails.length} invites sent`,
      description: `They'll join as ${ROLES[role].label}s once they accept.`,
    });
  };

  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto flex max-w-5xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <header className="flex flex-col gap-gap-9">
          <Breadcrumbs>
            <BreadcrumbItem href="#" icon={<Settings />}>
              Settings
            </BreadcrumbItem>
            <BreadcrumbItem>Team members</BreadcrumbItem>
          </Breadcrumbs>
          <Select
            label="Preview state"
            size="small"
            value={view}
            onValueChange={(v) => {
              setView(v as ViewState);
              setSelected([]);
              setPanelId(null);
              setPage(1);
              if (v === "ready") setMembers(seedMembers());
            }}
            wrapperClassName="w-size-28"
          >
            <SelectItem value="ready">Data</SelectItem>
            <SelectItem value="loading">Loading</SelectItem>
            <SelectItem value="empty">Empty</SelectItem>
          </Select>
          <div className="flex flex-col gap-gap-11 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-gap-5">
              <Typography as="h1" variant="title-small" tone="strong">
                Team members
              </Typography>
              <Typography variant="body-large" tone="subtle">
                People in the Northwind Studio workspace and what they can do.
              </Typography>
            </div>
            <div className="flex flex-wrap items-center gap-gap-9">
              <OnlineNow people={online} />
              <Modal open={inviteOpen} onOpenChange={setInviteOpen}>
                <ModalTrigger asChild>
                  <Button prefixIcon={<UserPlus />}>Invite people</Button>
                </ModalTrigger>
                <ModalContent size="medium">{inviteOpen && <InviteForm existing={members} onInvite={invite} />}</ModalContent>
              </Modal>
            </div>
          </div>
        </header>

        <Card>
          <CardHeader className="flex-col gap-gap-9 sm:flex-col">
            <div>
              <CardTitle ref={titleRef} tabIndex={-1} className="focus-visible:outline-none">
                Members
              </CardTitle>
              <CardDescription>
                {view === "loading"
                  ? "People who can open this workspace"
                  : `${members.length} people · ${members.filter((m) => m.status === "invited").length} invites pending`}
              </CardDescription>
            </div>
            <div className="flex w-full flex-col gap-gap-5 sm:flex-row sm:items-center">
              <Search
                label="Search members"
                placeholder="Search by name or email"
                size="small"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                onClear={() => {
                  setQuery("");
                  setPage(1);
                }}
                wrapperClassName="w-full sm:max-w-sm"
              />
              <div role="group" aria-label="Filter by role" className="flex shrink-0 flex-wrap gap-gap-5">
                {(Object.keys(ROLES) as Role[]).map((r) => (
                  <Chip key={r} size="medium" pressed={roles.includes(r)} onPressedChange={(on) => toggleRole(r, on)}>
                    {ROLES[r].label}
                  </Chip>
                ))}
              </div>
            </div>
          </CardHeader>

          {view === "loading" ? (
            <MembersSkeleton />
          ) : view === "empty" ? (
            <EmptyState
              titleAs="h3"
              icon={<Users />}
              title="No members yet"
              description="Invite the people you work with. They show up here as soon as the invite is sent."
              action={
                <Button variant="secondary" appearance="border" size="small" onClick={() => setInviteOpen(true)}>
                  Invite people
                </Button>
              }
            />
          ) : rows.length === 0 ? (
            <EmptyState
              titleAs="h3"
              icon={<SearchIcon />}
              title={<>No members match {q ? `“${query.trim()}”` : "these roles"}</>}
              description="Check the spelling, or clear the search and role filters to see everyone."
              action={
                <Button
                  variant="secondary"
                  appearance="border"
                  size="small"
                  onClick={() => {
                    setQuery("");
                    setRoles([]);
                    setPage(1);
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-0">
                    <Checkbox
                      size="small"
                      aria-label="Select all members on this page"
                      checked={allOnPage ? true : pageSelected > 0 ? "indeterminate" : false}
                      onCheckedChange={(v) => togglePage(v === true)}
                    />
                  </TableHead>
                  <TableHead>Person</TableHead>
                  <TableHead className="hidden sm:table-cell">Role</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="hidden md:table-cell">Last active</TableHead>
                  <TableHead className="w-0">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((m) => (
                  <TableRow key={m.id} selected={m.id === panelId || selected.includes(m.id)}>
                    <TableCell>
                      <Checkbox
                        size="small"
                        aria-label={`Select ${m.name}`}
                        checked={selected.includes(m.id)}
                        onCheckedChange={(v) => toggleRow(m.id, v === true)}
                      />
                    </TableCell>
                    <TableCell>
                      <Entity
                        type="avatar"
                        name={m.name}
                        status={m.online}
                        statusLabel="Online"
                        title={
                          <LinkButton
                            variant="secondary"
                            // cn() does not merge token padding (px-gap-0 loses to px-gap-5), so cancel the padding with margins to align with the email.
                            className="-mx-gap-5 -my-gap-3"
                            ref={(el) => {
                              if (el) nameButtons.current.set(m.id, el);
                              else nameButtons.current.delete(m.id);
                            }}
                            onClick={() => setPanelId(m.id)}
                            aria-label={`${m.name}, view details`}
                          >
                            {m.name}
                          </LinkButton>
                        }
                        description={
                          <>
                            {/* Role and Status columns are hidden below sm; they take the email's place there. */}
                            <span className="sm:hidden">
                              {ROLES[m.role].label} · {STATUS[m.status].label}
                            </span>
                            <span className="hidden sm:inline">{m.email}</span>
                          </>
                        }
                      />
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{ROLES[m.role].label}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge status={STATUS[m.status].badge} size="small">
                        {STATUS[m.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap md:table-cell">{m.lastActive}</TableCell>
                    <TableCell>
                      <RowActions
                        member={m}
                        triggerRef={(el) => {
                          if (el) moreButtons.current.set(m.id, el);
                          else moreButtons.current.delete(m.id);
                        }}
                        onRole={(r) => changeRole(m, r)}
                        onResend={() => resendInvite(m)}
                        onSuspend={(s) => setSuspended(m, s)}
                        onRemove={() => setRemoveId(m.id)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {filtered.length > 0 && (
            <div className="border-t border-default px-gap-12 py-gap-9">
              <Pagination
                type="less-numbers"
                page={current}
                pageCount={pageCount}
                onPageChange={setPage}
                rowsPerPage={rowsPerPage}
                rowsPerPageOptions={[10, 20, 50]}
                onRowsPerPageChange={(n) => {
                  setRowsPerPage(n);
                  setPage(1);
                }}
                navLabel="Members pages"
              />
            </div>
          )}
        </Card>
      </div>

      <ActionBar
        count={selected.length}
        countLabel={(n) => `${n} ${n === 1 ? "member" : "members"} selected`}
        onClear={() => setSelected([])}
        moreActions={
          <>
            {(Object.keys(ROLES) as Role[]).map((r) => (
              <DropdownMenuItem key={r} icon={<UserCog />} onSelect={() => bulkRole(r)}>
                Make {ROLES[r].label}
              </DropdownMenuItem>
            ))}
            {/* Phones: only Export fits in the bar. */}
            <DropdownMenuItem className="md:hidden" icon={<PauseCircle />} onSelect={bulkSuspend}>
              Suspend
            </DropdownMenuItem>
            <DropdownMenuItem className="md:hidden" variant="danger" icon={<Trash2 />} onSelect={bulkRemove}>
              Remove
            </DropdownMenuItem>
          </>
        }
      >
        <Button size="small" variant="secondary" appearance="border" prefixIcon={<Download />} onClick={exportCsv}>
          Export
        </Button>
        <Button className="max-md:hidden" size="small" variant="secondary" appearance="border" prefixIcon={<PauseCircle />} onClick={bulkSuspend}>
          Suspend
        </Button>
        <Button className="max-md:hidden" size="small" variant="danger" appearance="border" prefixIcon={<Trash2 />} onClick={bulkRemove}>
          Remove
        </Button>
      </ActionBar>

      <MemberPanel
        member={panelMember}
        onOpenChange={(open) => !open && setPanelId(null)}
        returnFocus={(id) => nameButtons.current.get(id)?.focus()}
        onSaveRole={(m, r) => changeRole(m, r)}
      />

      <StatusModal open={removeMember != null} onOpenChange={(open) => !open && setRemoveId(null)}>
        {shownRemove && (
          <StatusModalContent
            type="danger"
            title={`Remove ${shownRemove.name}?`}
            description={`They lose access to Northwind Studio and its ${shownRemove.groups.length || "no"} group${shownRemove.groups.length === 1 ? "" : "s"} right away. Their files stay in the workspace. To bring them back, invite them again.`}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              const target = removeFocusTarget.current ?? moreButtons.current.get(shownRemove.id) ?? titleRef.current;
              removeFocusTarget.current = null;
              target?.focus();
            }}
            actions={
              <>
                <StatusModalClose asChild>
                  <Button variant="secondary" appearance="border" size="small">
                    Cancel
                  </Button>
                </StatusModalClose>
                <Button variant="danger" size="small" onClick={confirmRemove}>
                  Remove member
                </Button>
              </>
            }
          />
        )}
      </StatusModal>
    </main>
  );
}

/* ---------- Online now ---------- */

/** The table while it loads: a header row and ten rows at the real heights, so nothing jumps when members arrive. */
function MembersSkeleton() {
  return (
    <SkeletonGroup label="Loading members">
      <div className="flex h-size-15 items-center border-b border-default px-gap-9">
        <Skeleton className="w-size-20" />
      </div>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="flex h-size-18 items-center gap-gap-9 border-b border-default px-gap-9">
          <Skeleton className="max-w-size-9" />
          <Skeleton shape="circle" size="medium" />
          <Skeleton className={i % 3 === 1 ? "max-w-size-26" : "max-w-size-28"} />
          <Skeleton className="ml-auto hidden max-w-size-20 sm:flex" />
          <Skeleton shape="rect" className="hidden h-size-11 w-size-20 sm:block" />
        </div>
      ))}
      <div className="mt-gap-7 flex items-center justify-between border-t border-default px-gap-12 py-gap-9">
        <Skeleton shape="rect" className="h-size-13 w-size-26" />
        <Skeleton shape="rect" className="h-size-13 w-size-26" />
      </div>
    </SkeletonGroup>
  );
}

function OnlineNow({ people }: { people: Member[] }) {
  const [open, setOpen] = React.useState(false);
  const groupRef = React.useRef<HTMLDivElement>(null);
  if (people.length === 0) return null;
  return (
    <div className="flex items-center gap-gap-5">
      <Popup open={open} onOpenChange={setOpen}>
        <PopupAnchor asChild>
          <AvatarGroup
            ref={groupRef}
            aria-label={`${people.length} members online now`}
            size="medium"
            max={4}
            onMoreClick={() => setOpen(true)}
            moreLabel={`Show all ${people.length} members online now`}
          >
            {people.map((p) => (
              <Avatar key={p.id} name={p.name} />
            ))}
          </AvatarGroup>
        </PopupAnchor>
        <PopupContent
          type="information"
          align="end"
          onCloseAutoFocus={(e) => {
            // The "+N" counter isn't a PopupTrigger, so send focus back to it by hand.
            e.preventDefault();
            groupRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
          }}
        >
          <PopupHeader title="Online now" />
          <PopupBody>
            <ul className="m-0 flex list-none flex-col gap-gap-7 p-gap-0">
              {people.map((p) => (
                <li key={p.id}>
                  <Entity type="avatar" size="medium" name={p.name} title={p.name} status statusLabel="Online" />
                </li>
              ))}
            </ul>
          </PopupBody>
        </PopupContent>
      </Popup>
      <Typography variant="caption-medium" tone="subtle">
        {people.length} online
      </Typography>
    </div>
  );
}

/* ---------- Row actions ---------- */

function RowActions({
  member: m,
  triggerRef,
  onRole,
  onResend,
  onSuspend,
  onRemove,
}: {
  member: Member;
  triggerRef: (el: HTMLButtonElement | null) => void;
  onRole: (role: Role) => void;
  onResend: () => void;
  onSuspend: (suspend: boolean) => void;
  onRemove: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton ref={triggerRef} size="small" icon={<MoreHorizontal />} aria-label={`More actions for ${m.name}`} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={<UserCog />}>Change role</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup value={m.role} onValueChange={(v) => onRole(v as Role)}>
              {(Object.keys(ROLES) as Role[]).map((r) => (
                <DropdownMenuRadioItem key={r} value={r}>
                  {ROLES[r].label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        {m.status === "invited" && (
          <DropdownMenuItem icon={<Mail />} onSelect={onResend}>
            Resend invite
          </DropdownMenuItem>
        )}
        {m.status === "active" && (
          <DropdownMenuItem icon={<PauseCircle />} description="They can't sign in until reactivated" onSelect={() => onSuspend(true)}>
            Suspend
          </DropdownMenuItem>
        )}
        {m.status === "suspended" && (
          <DropdownMenuItem icon={<PlayCircle />} onSelect={() => onSuspend(false)}>
            Reactivate
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" icon={<Trash2 />} onSelect={onRemove}>
          Remove from workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ---------- Member details ---------- */

/** The last item shown, so an overlay keeps its content while it closes. */
function useLastShown<T>(item: T | null) {
  const [last, setLast] = React.useState(item);
  if (item !== null && item !== last) setLast(item);
  return item ?? last;
}

function MemberPanel({
  member: openMember,
  onOpenChange,
  returnFocus,
  onSaveRole,
}: {
  member: Member | null;
  onOpenChange: (open: boolean) => void;
  returnFocus: (id: string) => void;
  onSaveRole: (m: Member, role: Role) => void;
}) {
  const member = useLastShown(openMember);
  const [role, setRole] = React.useState<Role>("viewer");
  const [shownId, setShownId] = React.useState<string | null>(null);
  // Reset the role field each time a different member opens.
  if (member && member.id !== shownId) {
    setShownId(member.id);
    setRole(member.role);
  }

  return (
    <SidePanel open={openMember != null} onOpenChange={onOpenChange}>
      {member && (
        <SidePanelContent
          size="small"
          onCloseAutoFocus={(e) => {
            // Opened from the row's name button, which isn't a SidePanelTrigger.
            e.preventDefault();
            returnFocus(member.id);
          }}
        >
          <SidePanelHeader
            title={member.name}
            description={member.email}
            avatar={<Avatar name={member.name} alt="" size="xlarge" status={member.online} statusLabel="Online" />}
          />
          <SidePanelBody type="details">
            {/* shrink-0: SidePanelBody is a flex column, so Cards would otherwise be squashed to fit. */}
            <Card className="shrink-0">
              <CardHeader>
                <CardTitle as="h3">Profile</CardTitle>
                <Badge status={STATUS[member.status].badge} size="small">
                  {STATUS[member.status].label}
                </Badge>
              </CardHeader>
              <CardContent>
                <dl className="m-0 grid grid-cols-2 gap-gap-9">
                  <Detail term="Last active" value={member.lastActive} />
                  <Detail term="Member since" value={member.joined.replace(/^(Joined|Invited) /, "")} />
                </dl>
              </CardContent>
            </Card>

            <Card className="shrink-0">
              <CardHeader>
                <CardTitle as="h3">Role</CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  label="Workspace role"
                  value={role}
                  onValueChange={(v) => setRole(v as Role)}
                  helperText={ROLES[role].description}
                >
                  {(Object.keys(ROLES) as Role[]).map((r) => (
                    <SelectItem key={r} value={r}>
                      {ROLES[r].label}
                    </SelectItem>
                  ))}
                </Select>
              </CardContent>
            </Card>

            <Card className="shrink-0">
              <CardHeader>
                <CardTitle as="h3">Groups</CardTitle>
              </CardHeader>
              <CardContent>
                {member.groups.length ? (
                  <ul className="m-0 flex list-none flex-wrap gap-gap-5 p-gap-0">
                    {member.groups.map((g) => (
                      <li key={g}>
                        <Tag color={GROUP_COLORS[g] ?? "brand"}>{g}</Tag>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Typography variant="body-medium" tone="subtle">
                    Not in any group yet.
                  </Typography>
                )}
              </CardContent>
            </Card>

            <Card className="shrink-0">
              <CardHeader>
                <CardTitle as="h3">Recent activity</CardTitle>
              </CardHeader>
              <CardContent>
                {member.status === "invited" ? (
                  <Typography variant="body-medium" tone="subtle">
                    No activity until they accept the invite.
                  </Typography>
                ) : (
                  <ul className="m-0 flex list-none flex-col gap-gap-7 p-gap-0">
                    {ACTIVITY.map((a) => (
                      <li key={a.what} className="flex flex-col gap-gap-3">
                        <span className="type-label-small text-body">{a.what}</span>
                        <span className="type-caption-medium text-secondary">{a.when}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </SidePanelBody>
          <SidePanelFooter>
            <Button
              disabled={role === member.role}
              onClick={() => {
                onSaveRole(member, role);
                onOpenChange(false);
              }}
            >
              Save role
            </Button>
            <SidePanelClose asChild>
              <Button variant="secondary" appearance="border">
                Cancel
              </Button>
            </SidePanelClose>
          </SidePanelFooter>
        </SidePanelContent>
      )}
    </SidePanel>
  );
}

function Detail({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-gap-3">
      <dt className="type-caption-medium text-secondary">{term}</dt>
      <dd className="m-0 type-label-strong-small text-primary">{value}</dd>
    </div>
  );
}

/* ---------- Invite ---------- */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function InviteForm({ existing, onInvite }: { existing: Member[]; onInvite: (emails: string[], role: Role) => void }) {
  const [emails, setEmails] = React.useState<string[]>([]);
  const [role, setRole] = React.useState<Role>("editor");
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();
  const [sending, setSending] = React.useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const list = emails.map((s) => s.toLowerCase());
    const found = !list.length ? "Enter at least one email address, for example sam@northwind.studio." : undefined;
    // An address the field rejected is still in it with its error: fix that before sending.
    const rejected = form.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (!found && rejected) return rejected.focus();
    setError(found);
    if (found) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSending(true);
    window.setTimeout(() => onInvite(Array.from(new Set(list)), role), 700);
  };

  return (
    <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
      <ModalHeader title="Invite people" description="They'll get an email with a link to join Northwind Studio." />
      <ModalBody className="grid gap-gap-11">
        <MultiSelect
          label="Email addresses"
          options={[]}
          allowCustomValues
          // Each address is checked as it is added, so a mistake is caught before Send.
          validateCustomValue={(text) => {
            const email = text.toLowerCase();
            if (!EMAIL.test(email)) return `“${text}” isn't a full email address. Check it has a name, an @ and a domain.`;
            if (existing.some((m) => m.email === email)) return `${email} is already in this workspace. Enter someone new.`;
            return undefined;
          }}
          placeholder="sam@northwind.studio"
          value={emails}
          onValueChange={(next) => {
            setEmails(next);
            if (error) setError(undefined);
          }}
          error={error}
          helperText="Press Enter or type a comma after each address."
        />
        <Select label="Role" value={role} onValueChange={(v) => setRole(v as Role)} helperText={ROLES[role].description}>
          {(Object.keys(ROLES) as Role[]).map((r) => (
            <SelectItem key={r} value={r}>
              {ROLES[r].label}
            </SelectItem>
          ))}
        </Select>
        <TextArea
          label="Message"
          optional
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          helperText="Added to the invite email."
        />
      </ModalBody>
      <ModalFooter>
        <ModalClose asChild>
          <Button type="button" variant="secondary" appearance="border" disabled={sending}>
            Cancel
          </Button>
        </ModalClose>
        <Button type="submit" loading={sending}>
          Send invites
        </Button>
      </ModalFooter>
    </form>
  );
}
