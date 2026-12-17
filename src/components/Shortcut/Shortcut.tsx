import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Shortcut — the keys of a keyboard shortcut (⌘ K) in menus, tooltips and search. Figma "Shortcut".
 *
 * One box holds up to four keys, each at least 16px wide, in Caption/Medium (12/16) text/secondary.
 * Strong: 24px tall with a border/default outline and Control/md corners. Weak: 20px, no outline.
 * Symbols get a spoken name for screen readers (⌘ is read "Command", ↵ "Enter").
 * Only show shortcuts that work, and expose them with `aria-keyshortcuts` on the control they trigger.
 */

const SPOKEN: Record<string, string> = {
  "⌘": "Command",
  "⌃": "Control",
  "⌥": "Option",
  "⇧": "Shift",
  "↵": "Enter",
  "⏎": "Enter",
  "⌫": "Backspace",
  "⇥": "Tab",
  "↑": "Up arrow",
  "↓": "Down arrow",
  "←": "Left arrow",
  "→": "Right arrow",
  esc: "Escape",
};

export interface ShortcutProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** The keys, in order: `["⌘", "K"]`. One to four (Figma Symbols 1–4). Symbols like ⌘ ⇧ ↵ are read by name. */
  keys: string[];
  /** Figma "Emphasis". `strong` (default) draws the key-cap outline inside the box, as in Figma (⌘ K is 44px wide); `weak` is plain text for tight spots like a menu item. */
  emphasis?: "strong" | "weak";
}

const Shortcut = React.forwardRef<HTMLElement, ShortcutProps>(({ keys, emphasis = "strong", className, ...props }, ref) => (
  <kbd
    ref={ref}
    className={cn(
      "inline-flex shrink-0 items-center font-sans type-caption-medium text-secondary",
      emphasis === "strong" ? "h-size-12 rounded-control-md px-gap-4 outline outline-1 -outline-offset-1 outline-border-default" : "h-size-11",
      className
    )}
    {...props}
  >
    {keys.slice(0, 4).map((key, index) => {
      const spoken = SPOKEN[key] ?? SPOKEN[key.toLowerCase()];
      return (
        <kbd key={`${key}-${index}`} className="inline-flex min-w-size-9 justify-center font-sans">
          {spoken ? (
            <>
              <span aria-hidden="true">{key}</span>
              <span className="sr-only">{spoken}</span>
            </>
          ) : (
            key
          )}
        </kbd>
      );
    })}
  </kbd>
));
Shortcut.displayName = "Shortcut";

export { Shortcut };
