import { NextResponse } from "next/server";
import { readSizeMap } from "@/workbench/server/components";

export const dynamic = "force-dynamic";

/** The component's size map as it is in the source now; the workbench derives its defaults from it. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const { file, sizes } = readSizeMap(id);
    return NextResponse.json({ file, sizes: Object.fromEntries(sizes.map((s) => [s.size, s.value])) });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 404 });
  }
}
