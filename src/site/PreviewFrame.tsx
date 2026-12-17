"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** True inside the preview stage at the top of a component page: frames there drop their own box. */
export const PreviewBareContext = React.createContext(false);

export function PreviewBare({ children }: { children: React.ReactNode }) {
  return <PreviewBareContext.Provider value={true}>{children}</PreviewBareContext.Provider>;
}

/** A box for one live example. `dark` shows it in dark mode whatever the page's mode. */
export function PreviewFrame({
  children,
  dark = false,
  align = "center",
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  align?: "center" | "start";
  className?: string;
}) {
  const bare = React.useContext(PreviewBareContext);
  const inner = cn("flex flex-wrap gap-gap-9", align === "center" ? "items-center justify-center" : "items-start justify-start");
  if (bare) {
    return (
      <div className={cn(inner, "max-w-full", dark && "rounded-container-lg bg-canvas p-gap-12", className)} {...(dark ? { "data-theme": "dark" as const } : {})}>
        {children}
      </div>
    );
  }
  return (
    <div className={cn("overflow-hidden rounded-container-lg border border-subtle", className)}>
      <div className={cn(inner, "min-h-size-28 bg-canvas p-gap-9 sm:p-gap-14")} {...(dark ? { "data-theme": "dark" as const } : {})}>
        {children}
      </div>
    </div>
  );
}
