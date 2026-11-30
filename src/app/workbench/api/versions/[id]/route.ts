import { NextResponse } from "next/server";
import { deleteVersion, listVersions, saveVersion } from "@/workbench/server/versions";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

const devOnly = () =>
  process.env.NODE_ENV !== "development"
    ? NextResponse.json({ error: "Versions can only be saved in local development. Run npm run dev and try again." }, { status: 403 })
    : null;

const fail = (e: unknown) => NextResponse.json({ error: (e as Error).message }, { status: 400 });

export async function GET(_req: Request, { params }: Ctx) {
  try {
    return NextResponse.json({ versions: listVersions((await params).id) });
  } catch (e) {
    return fail(e);
  }
}

/** POST { name, values, tokenEdits } adds or replaces a version. */
export async function POST(req: Request, { params }: Ctx) {
  const blocked = devOnly();
  if (blocked) return blocked;
  try {
    return NextResponse.json({ versions: saveVersion((await params).id, await req.json()) });
  } catch (e) {
    return fail(e);
  }
}

/** DELETE ?name=… removes a version. */
export async function DELETE(req: Request, { params }: Ctx) {
  const blocked = devOnly();
  if (blocked) return blocked;
  try {
    const name = new URL(req.url).searchParams.get("name") ?? "";
    return NextResponse.json({ versions: deleteVersion((await params).id, name) });
  } catch (e) {
    return fail(e);
  }
}
