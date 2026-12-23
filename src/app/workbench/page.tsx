import type { Metadata } from "next";
import { Workbench } from "@/workbench/Workbench";

export const metadata: Metadata = {
  title: "Workbench — Canter",
  description: "Tune Canter components visually and keep the result.",
};

export default function WorkbenchPage() {
  return <Workbench />;
}
