import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * The one-line setup: `curl -fsSL <site>/install | sh` runs public/install.sh (also served as /install.sh).
 * Plain text, so opening /install in a browser shows the script to read instead of downloading it.
 * Static: read once at build time.
 */
export const dynamic = "force-static";

export async function GET() {
  const script = await readFile(join(process.cwd(), "public", "install.sh"), "utf8");
  return new Response(script, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}
