import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * POST { action: "discard" } puts every token edit not yet in Figma back to Figma's value and rebuilds the
 * tokens (scripts/tokens-figma.mjs discard). Pushing to Figma isn't here: it needs the Figma Console MCP, so
 * it runs from Claude Code (/figma-push). Local development only.
 */
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Token files can only be changed in local development. Run npm run dev and try again." }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  if (body?.action !== "discard") return NextResponse.json({ error: 'Send { "action": "discard" }.' }, { status: 400 });
  try {
    const root = process.cwd();
    const out = execFileSync(process.execPath, [join(root, "scripts/tokens-figma.mjs"), "discard"], { cwd: root, encoding: "utf8" });
    return NextResponse.json({ ok: true, message: out.trim().split("\n").pop()?.replace(/^✓\s*/, "") });
  } catch (e) {
    return NextResponse.json({ error: `Couldn't discard the changes: ${(e as Error).message}` }, { status: 500 });
  }
}
