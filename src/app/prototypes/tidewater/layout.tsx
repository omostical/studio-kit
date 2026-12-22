import type { Metadata } from "next";
import { TidewaterShell } from "./shell";

export const metadata: Metadata = { title: "Tidewater — Canter prototype" };

export default function TidewaterLayout({ children }: { children: React.ReactNode }) {
  return <TidewaterShell>{children}</TidewaterShell>;
}
