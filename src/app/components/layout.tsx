import Link from "next/link";
import { ArrowRight, Github } from "@omostical/studio-kit/icons";
import { Sidebar } from "@/site/Sidebar";
import { TOC } from "@/site/TOC";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "var(--bg-canvas)",
        color: "var(--text-primary)",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        letterSpacing: "-0.01em",
      }}
    >
      {/* ── Top nav ───────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md"
        style={{
          borderBottom: "1px solid var(--border-default)",
          background: "color-mix(in srgb, var(--bg-canvas) 85%, transparent)",
        }}
      >
        <div className="mx-auto px-6 h-14 flex items-center justify-between max-w-[1400px]">
          <Link href="/" className="flex items-center gap-2.5">
            <div
              className="size-7 flex items-center justify-center bg-surface-inverse text-inverse text-xs font-bold shrink-0"
              style={{ borderRadius: "0.5rem" }}
            >
              SK
            </div>
            <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              Studio Kit
            </span>
            <span
              className="ml-1 hidden sm:inline-flex items-center px-1.5 py-0.5"
              style={{
                fontFamily: "var(--font-plex-mono), monospace",
                fontSize: "10px",
                color: "var(--text-secondary)",
                border: "1px solid var(--border-default)",
                borderRadius: "4px",
              }}
            >
              v0.1.0
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {[
              { href: "/tokens", label: "Tokens" },
              { href: "/components", label: "Components", active: true },
              { href: "/playground", label: "Playground" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm transition-colors"
                style={{
                  color: l.active ? "var(--text-primary)" : "var(--text-body)",
                  fontWeight: l.active ? 500 : 400,
                }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/omostical/studio-kit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hidden md:inline-flex items-center justify-center size-8"
              style={{ color: "var(--text-body)" }}
            >
              <Github className="size-4" />
            </a>
            <Link
              href="/playground"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              Playground <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* ── 3-col docs grid ───────────────────────────────────────────────── */}
      <div className="mx-auto max-w-[1400px] px-6 flex gap-10">
        {/* Left sidebar */}
        <aside
          className="hidden lg:block shrink-0 py-10"
          style={{ width: 240 }}
        >
          <div
            className="sticky overflow-y-auto pr-2"
            style={{
              top: "72px",
              maxHeight: "calc(100vh - 88px)",
            }}
          >
            <Sidebar />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 py-10" style={{ maxWidth: 760 }}>
          {children}
        </main>

        {/* Right TOC */}
        <aside
          className="hidden xl:block shrink-0 py-10"
          style={{ width: 200 }}
        >
          <div
            className="sticky"
            style={{
              top: "72px",
              maxHeight: "calc(100vh - 88px)",
              overflowY: "auto",
            }}
          >
            <TOC />
          </div>
        </aside>
      </div>
    </div>
  );
}
