import { NextResponse } from "next/server";
import { loadTokenIndex } from "@/workbench/server/tokens";

// Read the token files on every request, so the workbench sees a fresh export or a saved edit.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(loadTokenIndex());
}
