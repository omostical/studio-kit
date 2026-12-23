"use client";
import * as React from "react";

/** The caller's `open` prop, for the content of a Modal, StatusModal or SidePanel. Undefined when uncontrolled. */
export const OverlayOpenContext = React.createContext<boolean | undefined>(undefined);

/**
 * Keeps showing the last open content while an overlay animates out. Screens often clear their data as they close
 * (`open={member != null}`), which would otherwise blank or resize the overlay on its way out.
 */
export const FreezeWhileClosing = React.memo(
  ({ children }: { closing: boolean; children: React.ReactNode }) => <>{children}</>,
  (_previous, next) => next.closing
);
FreezeWhileClosing.displayName = "FreezeWhileClosing";

/**
 * For parts that aren't Radix overlays: keeps them mounted until their exit animation (src/styles/motion.css) ends.
 * Put `ref` and `data-state={state}` on the animated element and render it while `mounted`.
 */
export function useExitMotion<T extends HTMLElement>(present: boolean) {
  const [mounted, setMounted] = React.useState(present);
  const ref = React.useRef<T>(null);
  if (present && !mounted) setMounted(true);

  React.useEffect(() => {
    if (present || !mounted) return;
    let current = true;
    // No animations (styles missing, element hidden) resolves at once, so nothing can stay stuck on screen.
    const running = ref.current?.getAnimations?.() ?? [];
    void Promise.allSettled(running.map((animation) => animation.finished)).then(() => {
      if (current) setMounted(false);
    });
    return () => {
      current = false;
    };
  }, [present, mounted]);

  return { mounted: present || mounted, state: present ? ("open" as const) : ("closed" as const), ref };
}
