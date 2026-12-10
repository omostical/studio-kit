/**
 * Tidewater: shared data for every screen of the flow (a documentary team's project space). Fictional people and
 * numbers; replace them freely.
 */

import type { BadgeStatus, TagColor } from "@omostical/studio-kit";

export const BASE = "/prototypes/tidewater";

export const WORKSPACE = { name: "Northlight Films", plan: "Studio plan" };
export const PROJECT = { name: "Tidewater", kind: "Feature documentary", due: "Dec 12, 2026" };
export const ME = { name: "Ama Mensah", email: "ama@northlight.film", role: "Producer" };

export const OTHER_PROJECTS = ["Salt and Iron", "The Lighthouse Keepers"];

/* ---------- People ---------- */

export type Role = "Owner" | "Editor" | "Reviewer";
export type MemberStatus = "Active" | "Invited";

export interface Member {
  id: string;
  name: string;
  email: string;
  job: string;
  role: Role;
  status: MemberStatus;
  lastActive: string;
}

export const MEMBERS: Member[] = [
  { id: "m1", name: "Ama Mensah", email: "ama@northlight.film", job: "Producer", role: "Owner", status: "Active", lastActive: "Now" },
  { id: "m2", name: "Maya Okafor", email: "maya@northlight.film", job: "Director", role: "Owner", status: "Active", lastActive: "5 min ago" },
  { id: "m3", name: "Jonas Berg", email: "jonas@northlight.film", job: "Editor", role: "Editor", status: "Active", lastActive: "1 h ago" },
  { id: "m4", name: "Priya Raman", email: "priya@scorehouse.audio", job: "Composer", role: "Editor", status: "Active", lastActive: "Yesterday" },
  { id: "m5", name: "Leo Duarte", email: "leo@northlight.film", job: "Colourist", role: "Editor", status: "Active", lastActive: "Nov 28" },
  { id: "m6", name: "Sofia Marin", email: "sofia@coastfund.org", job: "Executive producer", role: "Reviewer", status: "Active", lastActive: "Nov 26" },
  { id: "m7", name: "Kenji Watanabe", email: "kenji@northlight.film", job: "Assistant editor", role: "Editor", status: "Invited", lastActive: "Invited Dec 2" },
];

export const ROLE_HELP: Record<Role, string> = {
  Owner: "Everything, including billing, members and deleting the project.",
  Editor: "Upload and edit clips, start renders and comment.",
  Reviewer: "Watch, comment and approve clips. Can't change anything.",
};

/* ---------- Clips ---------- */

export type ClipTag = "Interview" | "B-roll" | "Music" | "Voiceover" | "Archive";
export const CLIP_TAGS: ClipTag[] = ["Interview", "B-roll", "Music", "Voiceover", "Archive"];
export const TAG_COLOR: Record<ClipTag, TagColor> = {
  Interview: "blue",
  "B-roll": "teal",
  Music: "violet",
  Voiceover: "orange",
  Archive: "yellow",
};

export type ClipStatus = "Approved" | "In review" | "Needs changes";
export const CLIP_STATUS: Record<ClipStatus, BadgeStatus> = { Approved: "positive", "In review": "info", "Needs changes": "notice" };

export interface Comment {
  author: string;
  time: string;
  text: string;
  at?: string;
}

export interface Clip {
  id: string;
  name: string;
  duration: string;
  tags: ClipTag[];
  status: ClipStatus;
  owner: string;
  added: string;
  size: string;
  comments: Comment[];
}

export const CLIPS: Clip[] = [
  {
    id: "c1", name: "Harbour master interview", duration: "12:48", tags: ["Interview"], status: "Needs changes", owner: "Jonas Berg", added: "Nov 29", size: "8.4 GB",
    comments: [
      { author: "Maya Okafor", time: "5 min ago", at: "00:04", text: "Can we trim the first four seconds before the answer?" },
      { author: "Jonas Berg", time: "2 min ago", text: "On it. New version this afternoon." },
    ],
  },
  { id: "c2", name: "Fog over the pier", duration: "0:42", tags: ["B-roll"], status: "In review", owner: "Leo Duarte", added: "Nov 29", size: "1.1 GB", comments: [{ author: "Jonas Berg", time: "1 h ago", text: "Colour looks too cool next to the interview. Warm it a touch?" }] },
  { id: "c3", name: "Main theme, cue 3", duration: "2:16", tags: ["Music"], status: "Approved", owner: "Priya Raman", added: "Nov 28", size: "84 MB", comments: [{ author: "Priya Raman", time: "Yesterday", at: "01:12", text: "The swell lands on 01:12 now." }] },
  { id: "c4", name: "Net mender at dawn", duration: "1:05", tags: ["B-roll", "Interview"], status: "Approved", owner: "Jonas Berg", added: "Nov 27", size: "1.6 GB", comments: [] },
  { id: "c5", name: "Narration, act one", duration: "6:30", tags: ["Voiceover"], status: "In review", owner: "Ama Mensah", added: "Nov 26", size: "210 MB", comments: [] },
  { id: "c6", name: "1974 storm footage", duration: "3:12", tags: ["Archive", "B-roll"], status: "Approved", owner: "Sofia Marin", added: "Nov 21", size: "2.3 GB", comments: [{ author: "Jonas Berg", time: "Nov 21", text: "Licence cleared for festival use only." }] },
  { id: "c7", name: "Ferry crossing, drone", duration: "1:58", tags: ["B-roll"], status: "In review", owner: "Leo Duarte", added: "Nov 20", size: "3.0 GB", comments: [] },
  { id: "c8", name: "Closing theme", duration: "3:44", tags: ["Music"], status: "In review", owner: "Priya Raman", added: "Nov 18", size: "96 MB", comments: [] },
  { id: "c9", name: "Lifeboat crew, group interview", duration: "18:05", tags: ["Interview"], status: "Approved", owner: "Jonas Berg", added: "Nov 14", size: "11.9 GB", comments: [] },
  { id: "c10", name: "Gulls at the fish market", duration: "0:36", tags: ["B-roll"], status: "Approved", owner: "Leo Duarte", added: "Nov 12", size: "0.9 GB", comments: [] },
  { id: "c11", name: "Narration, act two", duration: "7:12", tags: ["Voiceover"], status: "Needs changes", owner: "Ama Mensah", added: "Nov 10", size: "232 MB", comments: [{ author: "Maya Okafor", time: "Nov 11", at: "03:40", text: "Slow this paragraph down, it rushes the storm." }] },
  { id: "c12", name: "Harbour plans, 1952", duration: "0:20", tags: ["Archive"], status: "Approved", owner: "Sofia Marin", added: "Nov 8", size: "140 MB", comments: [] },
];

/* ---------- Renders ---------- */

export type Render = { id: string; name: string; detail: string; value: number; status?: "success" | "danger" };
export const RENDERS: Render[] = [
  { id: "r1", name: "Rough cut v4", detail: "1080p · H.264", value: 64 },
  { id: "r2", name: "Trailer 30s", detail: "4K UHD · ProRes 422", value: 18 },
  { id: "r3", name: "Social cut 9:16", detail: "1080p · H.264", value: 100, status: "success" },
  { id: "r4", name: "Rough cut v3, audio stem", detail: "WAV · 48 kHz", value: 47, status: "danger" },
];

/* ---------- Notifications ---------- */

export type Notice = {
  id: string;
  actor: string;
  kind: "mention" | "comment" | "render";
  clip?: string;
  text: string;
  content?: string;
  time: string;
  group: "Today" | "Earlier";
  unread: boolean;
};

export const NOTICES: Notice[] = [
  { id: "n1", actor: "Maya Okafor", kind: "mention", clip: "Harbour master interview", text: "mentioned you on", content: "Can we trim the first four seconds before the answer?", time: "5 min ago", group: "Today", unread: true },
  { id: "n2", actor: "Render queue", kind: "render", clip: "Social cut 9:16", text: "finished rendering", time: "38 min ago", group: "Today", unread: true },
  { id: "n3", actor: "Jonas Berg", kind: "comment", clip: "Fog over the pier", text: "commented on", content: "Colour looks too cool next to the interview. Warm it a touch?", time: "1 h ago", group: "Today", unread: true },
  { id: "n4", actor: "Priya Raman", kind: "mention", clip: "Main theme, cue 3", text: "mentioned you on", content: "The swell lands on 01:12 now.", time: "Yesterday", group: "Earlier", unread: false },
];

export const STORAGE = { used: 184, total: 200 };
