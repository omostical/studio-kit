"use client";

import * as React from "react";
import { Mail, MoreHorizontal, RotateCcw, Trash2, UserPlus } from "@omostical/studio-kit/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  Input,
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTrigger,
  RadioButton,
  RadioGroup,
  StatusModal,
  StatusModalClose,
  StatusModalContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  Typography,
  useToast,
} from "@omostical/studio-kit";
import { ME, type Member, MEMBERS, PROJECT, type Role, ROLE_HELP } from "../data";
import { Page } from "../shell";

const ROLES: Role[] = ["Owner", "Editor", "Reviewer"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function TeamPage() {
  const { show } = useToast();
  const [members, setMembers] = React.useState(MEMBERS);
  const [removing, setRemoving] = React.useState<Member | null>(null);
  const moreButtons = React.useRef(new Map<string, HTMLButtonElement>());
  const focusAfterRemove = React.useRef<string | null>(null);

  const owners = members.filter((m) => m.role === "Owner").length;
  const setRole = (m: Member, role: Role) => {
    if (m.role === role) return;
    setMembers((all) => all.map((x) => (x.id === m.id ? { ...x, role } : x)));
    show({ status: "positive", title: `${m.name} is now ${role === "Owner" ? "an" : "a"} ${role.toLowerCase()}` });
  };

  const remove = (m: Member) => {
    const index = members.findIndex((x) => x.id === m.id);
    const next = members[index + 1] ?? members[index - 1];
    focusAfterRemove.current = next?.id ?? null;
    setMembers((all) => all.filter((x) => x.id !== m.id));
    show({ status: "positive", title: `${m.name} removed from ${PROJECT.name}` });
  };

  return (
    <Page
      title="Team"
      description={`${members.length} people work on ${PROJECT.name}. Everyone sees every clip; roles decide what they can change.`}
      actions={<InviteModal onInvite={(added) => setMembers((all) => [...all, ...added])} />}
    >
      <Card className="min-w-0">
        <CardHeader>
          <div>
            <CardTitle>Members</CardTitle>
            <CardDescription>
              {members.filter((m) => m.status === "Invited").length} invite waiting · {owners} owners
            </CardDescription>
          </div>
        </CardHeader>
        <Table className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden w-size-26 sm:table-cell">Role</TableHead>
              <TableHead className="hidden w-size-27 md:table-cell">Last active</TableHead>
              <TableHead className="w-size-19">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((m) => {
              const isMe = m.email === ME.email;
              const lastOwner = m.role === "Owner" && owners === 1;
              return (
                <TableRow key={m.id}>
                  <TableCell>
                    {/* stand-in: Entity — avatar beside a two-line block, so the job lines up under the name */}
                    <span className="flex min-w-0 items-center gap-gap-6">
                      <Avatar size="medium" name={m.name} alt="" />
                      <span className="flex min-w-0 flex-col">
                        <span className="flex min-w-0 items-center gap-gap-4">
                          <span className="truncate">
                            {m.name}
                            {isMe && " (you)"}
                          </span>
                          {m.status === "Invited" && (
                            <Badge status="notice" size="small">
                              Invited
                            </Badge>
                          )}
                        </span>
                        <span className="truncate type-body-small text-secondary">
                          {m.job}
                          <span className="sm:hidden"> · {m.role}</span>
                        </span>
                      </span>
                    </span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {m.role}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{m.lastActive}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <Tooltip content="More">
                        <DropdownMenuTrigger asChild>
                          <IconButton
                            ref={(el) => {
                              if (el) moreButtons.current.set(m.id, el);
                            }}
                            size="small"
                            icon={<MoreHorizontal />}
                            aria-label={`More for ${m.name}`}
                          />
                        </DropdownMenuTrigger>
                      </Tooltip>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Role</DropdownMenuLabel>
                        <DropdownMenuRadioGroup value={m.role} onValueChange={(r) => setRole(m, r as Role)}>
                          {ROLES.map((r) => (
                            <DropdownMenuRadioItem key={r} value={r} disabled={lastOwner && r !== "Owner"} description={ROLE_HELP[r]}>
                              {r}
                            </DropdownMenuRadioItem>
                          ))}
                        </DropdownMenuRadioGroup>
                        <DropdownMenuSeparator />
                        {m.status === "Invited" && (
                          <DropdownMenuItem icon={<RotateCcw />} onSelect={() => show({ status: "positive", title: `Invite sent again to ${m.email}` })}>
                            Resend invite
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem icon={<Mail />} onSelect={() => show({ status: "info", title: `Email to ${m.email} would open here` })}>
                          Email {m.name.split(" ")[0]}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="danger"
                          icon={<Trash2 />}
                          disabled={isMe || lastOwner}
                          description={isMe ? "Ask another owner to remove you." : lastOwner ? "Make someone else an owner first." : undefined}
                          onSelect={() => setRemoving(m)}
                        >
                          {m.status === "Invited" ? "Cancel invite" : "Remove from project"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      <StatusModal open={removing != null} onOpenChange={(o) => !o && setRemoving(null)}>
        <StatusModalContent
          type="danger"
          title={removing?.status === "Invited" ? `Cancel the invite to ${removing?.email}?` : `Remove ${removing?.name} from ${PROJECT.name}?`}
          description={
            removing?.status === "Invited"
              ? "The link in their email stops working. You can invite them again later."
              : "They lose access straight away. Their clips and comments stay in the project."
          }
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            const id = focusAfterRemove.current ?? removing?.id;
            if (id) moreButtons.current.get(id)?.focus();
            focusAfterRemove.current = null;
          }}
          actions={
            <>
              <StatusModalClose asChild>
                <Button variant="secondary" appearance="border">
                  Keep
                </Button>
              </StatusModalClose>
              <StatusModalClose asChild>
                <Button variant="danger" onClick={() => removing && remove(removing)}>
                  {removing?.status === "Invited" ? "Cancel invite" : "Remove"}
                </Button>
              </StatusModalClose>
            </>
          }
        />
      </StatusModal>
    </Page>
  );
}

/* ---------- Invite ---------- */

function InviteModal({ onInvite }: { onInvite: (members: Member[]) => void }) {
  const { show } = useToast();
  const [open, setOpen] = React.useState(false);
  const [emails, setEmails] = React.useState("");
  const [role, setRole] = React.useState<Role>("Editor");
  const [error, setError] = React.useState<string | undefined>();
  const fieldRef = React.useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const list = emails.split(/[\s,]+/).filter(Boolean);
    const bad = list.find((x) => !EMAIL.test(x));
    if (list.length === 0 || bad) {
      setError(list.length === 0 ? "Enter at least one email address." : `Check ${bad}: an email address looks like name@studio.com.`);
      fieldRef.current?.focus();
      return;
    }
    onInvite(
      list.map((email, i) => ({
        id: `inv-${Date.now()}-${i}`,
        name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        email,
        job: "Invited",
        role,
        status: "Invited",
        lastActive: "Invited today",
      }))
    );
    show({ status: "positive", title: list.length === 1 ? `Invite sent to ${list[0]}` : `${list.length} invites sent` });
    setOpen(false);
    setEmails("");
    setRole("Editor");
  };

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setError(undefined);
      }}
    >
      <ModalTrigger asChild>
        <Button prefixIcon={<UserPlus />}>Invite people</Button>
      </ModalTrigger>
      <ModalContent>
        <form noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <ModalHeader title={`Invite people to ${PROJECT.name}`} description="They get an email with a link that works for 7 days." />
          <ModalBody className="grid gap-gap-9">
            <Input
              ref={fieldRef}
              label="Email addresses"
              helperText="Separate several addresses with commas."
              placeholder="name@studio.com"
              value={emails}
              error={error}
              onChange={(e) => {
                setEmails(e.target.value);
                if (error) setError(undefined);
              }}
            />
            <RadioGroup label="Role" value={role} onValueChange={(v) => setRole(v as Role)}>
              {ROLES.map((r) => (
                <RadioButton key={r} value={r} label={r} description={ROLE_HELP[r]} />
              ))}
            </RadioGroup>
            <Typography variant="body-small" tone="subtle">
              Invites come from {ME.name}. Owners can change anyone&rsquo;s role later.
            </Typography>
          </ModalBody>
          <ModalFooter>
            <ModalClose asChild>
              <Button variant="secondary" appearance="border">
                Cancel
              </Button>
            </ModalClose>
            <Button type="submit">Send invites</Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
