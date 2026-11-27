import { NextResponse } from "next/server";
import { save, type SaveRequest } from "@/workbench/server/save";

export const dynamic = "force-dynamic";

/**
 * POST { dryRun, component?, tokens? } → diffs of the files that would change; with dryRun false, writes them
 * (and runs the token build). Local development only: a production build never writes to disk.
 */
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Saving only works in local development. Run npm run dev and try again." }, { status: 403 });
  }
  let body: SaveRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "The request wasn't valid JSON." }, { status: 400 });
  }
  try {
    return NextResponse.json(save({ ...body, dryRun: body.dryRun !== false }));
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
