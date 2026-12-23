import Link from "next/link";
import { CanterLogo, CanterMark } from "./CanterLogo";

/** The logo for a SidebarHeader: the whole logo, linking home, or only the mark in the collapsed rail. */
export function SidebarLogo({ expanded }: { expanded: boolean }) {
  if (!expanded) return <CanterMark className="h-size-8" />;
  return (
    <Link href="/" aria-label="Canter home" className="rounded-control-lg py-gap-3 outline-none focus-visible:shadow-focus-base">
      <CanterLogo className="h-size-8" />
    </Link>
  );
}
