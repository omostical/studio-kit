import type { Metadata } from "next";
import { RoomwellShell } from "./shell";

export const metadata: Metadata = { title: "Roomwell — Studio Kit prototype" };

export default function RoomwellLayout({ children }: { children: React.ReactNode }) {
  return <RoomwellShell>{children}</RoomwellShell>;
}
