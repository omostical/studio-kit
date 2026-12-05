"use client";
import * as React from "react";
import { Branch as DismissableLayerBranch } from "@radix-ui/react-dismissable-layer";
import { FocusScope } from "@radix-ui/react-focus-scope";
import { CheckCircle2, Info, XCircle, X, Bell } from "@/icons";
import { cn } from "@/lib/utils";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";

/**
 * Toast — Figma: StudioKIT 2.0 › Toast (4705:89222). Description: docs/figma-descriptions/toast.md
 *
 * A short, temporary message after an action ("Saved"), optionally with one action (Undo).
 * Figma property → prop:  Status → status · Emphasis → emphasis · Message → title · Description → description ·
 * Action → action / actionLabel · Dismiss → dismissible.
 * High emphasis (default): bg/status/<status>, Corner Radius/Container/md, Elevation/Medium,
 *   Label/Strong/Small in text/on-status-<status>, Inverse Border action + Inverse Ghost close.
 * Low emphasis: bg/surface-overlay card, Corner Radius/Container/lg, Elevation/High, icon in text/status-<status>.
 *
 * Use <ToastProvider> once near the root and call `useToast().show({ … })`. Toasts sit in a polite live region,
 * stay at least 5 s, pause while hovered or focused, and can be dismissed by keyboard. Pressing the action (Undo)
 * runs `onAction` and closes the toast.
 *
 * Over a modal Modal or SidePanel (the inbox's "Approve, then Undo"):
 * - Mouse: the toast region is a Radix DismissableLayer branch, so pressing Undo doesn't count as a click outside
 *   and the panel stays open. Every Radix overlay (Modal, SidePanel, StatusModal, Popup, menus) honours this, so no
 *   overlay needs its own check.
 * - Keyboard: F8 moves focus to the newest toast's first button, even from inside a modal's focus trap; Escape,
 *   F8 again, Tab, or the toast closing returns focus to where it was. Inside the toasts the modal's trap is paused
 *   through Radix's own focus-scope stack. F8 is the shortcut Radix Toast and most toast libraries use, and the
 *   region's name says it ("Messages (F8)"). The region stays readable to screen readers while a modal is open
 *   because modals don't hide `aria-live` regions.
 * Why not render the toasts inside the open dialog instead: Modal centres itself with a transform, which would
 * pin a fixed toast to the modal box, and the toast would vanish (unannounced) when the panel closes.
 */
export type ToastStatus = "neutral" | "info" | "positive" | "error";

const high: Record<ToastStatus, string> = {
  neutral: "bg-status-neutral text-on-status-neutral",
  info: "bg-status-info text-on-status-info",
  positive: "bg-status-success text-on-status-success",
  error: "bg-status-danger text-on-status-danger",
};
const lowIcon: Record<ToastStatus, string> = {
  neutral: "text-body",
  info: "text-status-info",
  positive: "text-status-success",
  error: "text-status-danger",
};
const icons: Record<ToastStatus, React.ComponentType> = { neutral: Bell, info: Info, positive: CheckCircle2, error: XCircle };

export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma Status: neutral · info · positive · error. */
  status?: ToastStatus;
  /** Figma Emphasis: `high` (solid, default) or `low` (light card with description). */
  emphasis?: "high" | "low";
  /** The message itself, short and specific. */
  title: React.ReactNode;
  /** Optional supporting sentence. */
  description?: React.ReactNode;
  /** Replace the status icon; `null` hides it. */
  icon?: React.ReactNode;
  /** Custom action element; overrides actionLabel/onAction. */
  action?: React.ReactNode;
  /** Label for a single action button (e.g. "Undo", "Retry"). */
  actionLabel?: string;
  /** Called when the action button is pressed; the toast then closes (calls `onDismiss`). */
  onAction?: () => void;
  /** Show the dismiss (×) button. */
  dismissible?: boolean;
  /** Accessible name of the dismiss button (default "Dismiss"). */
  dismissLabel?: string;
  /** Called when dismissed. */
  onDismiss?: () => void;
}

/** Short temporary message after an action (Figma Toast). Show it with useToast().show() inside ToastProvider; one action at most. */
const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, status = "neutral", emphasis = "high", title, description, icon, action, actionLabel, onAction, dismissible = true, dismissLabel = "Dismiss", onDismiss, ...props }, ref) => {
    const isHigh = emphasis === "high";
    const Icon = icons[status];
    const iconNode = icon === null ? null : (
      <span aria-hidden className={cn("flex shrink-0 [&_svg]:size-size-11", !isHigh && lowIcon[status])}>{icon ?? <Icon />}</span>
    );
    const actionNode =
      action ??
      (actionLabel ? (
        <Button
          size="small"
          variant={isHigh ? "inverse" : "secondary"}
          appearance="border"
          // Figma: on a coloured toast the action label takes the toast's OnInverse text colour, not the inverse button's.
          className={isHigh && status !== "neutral" ? "text-current hover:text-current active:text-current" : undefined}
          onClick={() => {
            onAction?.();
            onDismiss?.();
          }}
        >
          {actionLabel}
        </Button>
      ) : null);

    return (
      <div
        ref={ref}
        data-slot="toast"
        className={cn(
          "pointer-events-auto flex w-full items-start gap-gap-7",
          isHigh
            // token-lint-ignore: Figma Toast max width, high emphasis 400px; no container-width token exists
            ? cn("max-w-[400px] rounded-container-md py-gap-5 pl-gap-9 pr-gap-5 shadow-elevation-medium", high[status])
            // token-lint-ignore: Figma Toast max width, low emphasis 460px; no container-width token exists
            : "max-w-[460px] rounded-container-lg bg-surface-overlay py-gap-9 pl-gap-9 pr-gap-5 text-primary shadow-elevation-high",
          className
        )}
        {...props}
      >
        <div className={cn("flex min-w-0 flex-1 gap-gap-5", isHigh ? "items-center py-gap-3" : "items-start gap-gap-7 py-gap-3")}>
          {iconNode}
          <div className="flex min-w-0 flex-col gap-gap-3">
            <p className="m-0 type-label-strong-small">{title}</p>
            {description != null && <p className={cn("m-0 type-body-medium", !isHigh && "text-secondary")}>{description}</p>}
          </div>
        </div>
        {(actionNode || dismissible) && (
          <div className="flex shrink-0 items-center gap-gap-3">
            {actionNode}
            {dismissible && (
              <IconButton size="small" variant={isHigh ? "inverse" : "secondary"} appearance="ghost" icon={<X />} aria-label={dismissLabel} onClick={onDismiss} />
            )}
          </div>
        )}
      </div>
    );
  }
);
Toast.displayName = "Toast";

// ─── Provider + hook ─────────────────────────────────────────────────────────
type ToastInput = Omit<ToastProps, "onDismiss"> & { duration?: number };
type ToastItem = ToastInput & { toastId: number };
const ToastContext = React.createContext<{ show: (t: ToastInput) => number; dismiss: (id: number) => void } | null>(null);

function TimedToast({ item, dismiss }: { item: ToastItem; dismiss: (id: number) => void }) {
  const onDone = React.useCallback(() => dismiss(item.toastId), [dismiss, item.toastId]);
  const { duration = 5000, toastId: _toastId, ...props } = item;
  void _toastId;
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (paused) return;
    const t = setTimeout(onDone, Math.max(duration, 5000));
    return () => clearTimeout(t);
  }, [paused, duration, onDone]);
  return (
    <Toast
      {...props}
      onDismiss={onDone}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    />
  );
}

/** The key that moves focus to the newest toast (and back). */
const HOTKEY = "F8";

/** Wrap the page once. `label` names the toast region (default "Messages", read as "Messages (F8)"); keep it unique among the page's landmarks. */
export function ToastProvider({ children, label = "Messages" }: { children: React.ReactNode; label?: string }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const regionRef = React.useRef<HTMLElement>(null);
  // True while keyboard focus is in the toasts (after F8). A FocusScope is mounted meanwhile, which pauses any
  // open modal's focus trap; unmounting it resumes the trap and returns focus to where it was.
  const [focused, setFocused] = React.useState(false);
  const nextId = React.useRef(1);
  const dismiss = React.useCallback((id: number) => setItems((all) => all.filter((t) => t.toastId !== id)), []);
  const show = React.useCallback((t: ToastInput) => {
    const id = nextId.current++;
    setItems((all) => [...all, { ...t, toastId: id }]);
    return id;
  }, []);
  const value = React.useMemo(() => ({ show, dismiss }), [show, dismiss]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== HOTKEY || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (!regionRef.current?.querySelector("button")) return;
      e.preventDefault();
      setFocused((f) => !f);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    const region = regionRef.current;
    if (!focused || !region) return;
    // Escape inside the toasts leaves them; stop it before an open modal sees it (window capture runs first).
    const onEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !(e.target instanceof Node) || !region.contains(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      setFocused(false);
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!(e.relatedTarget instanceof Node) || !region.contains(e.relatedTarget)) setFocused(false);
    };
    window.addEventListener("keydown", onEscape, true);
    region.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("keydown", onEscape, true);
      region.removeEventListener("focusout", onFocusOut);
    };
  }, [focused]);

  // The focused toast closed (its action ran, or ×): hand focus back. Checked only when the toasts change, since
  // focus arrives a commit after `focused` turns on.
  const seenItems = React.useRef(items);
  React.useEffect(() => {
    if (seenItems.current === items) return;
    seenItems.current = items;
    if (focused && !regionRef.current?.contains(document.activeElement)) setFocused(false);
  }, [items, focused]);

  const focusNewest = (e: Event) => {
    e.preventDefault();
    const toasts = regionRef.current?.querySelectorAll<HTMLElement>('[data-slot="toast"]');
    const newest = toasts?.[toasts.length - 1];
    const target = newest?.querySelector<HTMLElement>("button");
    if (target) target.focus();
    else setFocused(false);
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Branch: pressing a toast is not a click outside an open Modal, SidePanel or Popup. */}
      <DismissableLayerBranch asChild>
        <section
          ref={regionRef}
          aria-label={`${label} (${HOTKEY})`}
          aria-keyshortcuts={HOTKEY}
          role="status"
          aria-live="polite"
          // token-lint-ignore: z-60 keeps toasts above an open Modal (z-50); 16px gutters; no z-index or width token
          className="pointer-events-none fixed bottom-gap-12 left-1/2 z-[60] flex w-[calc(100%-32px)] max-w-[460px] -translate-x-1/2 flex-col items-center gap-gap-5"
        >
          {items.map((item) => (
            <TimedToast key={item.toastId} item={item} dismiss={dismiss} />
          ))}
        </section>
      </DismissableLayerBranch>
      {focused && (
        <FocusScope asChild onMountAutoFocus={focusNewest}>
          <span hidden />
        </FocusScope>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

export { Toast };
