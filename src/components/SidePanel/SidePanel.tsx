"use client";
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowDown, ArrowLeft, ArrowUp, X } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "../IconButton/IconButton";
import { Button } from "../Button/Button";
import { FreezeWhileClosing, OverlayOpenContext } from "../_shared/overlayMotion";

/**
 * SidePanel — Figma: StudioKIT 2.0 › Side Panel (557:76753) with Assets / Side Panel Header.
 * Description: docs/figma-descriptions/side-panel.md
 *
 * A drawer that slides in from the right for item details, filters or secondary editing. Built on Radix Dialog,
 * like Modal: it is modal (focus moves in and is trapped, Escape and the close button close it, focus returns to
 * the trigger, the title is wired to aria-labelledby).
 *
 * Figma property → prop:  Size → SidePanelContent `size` · Type (Details / Form / Task) → SidePanelBody `type` ·
 * Footer → render a SidePanelFooter or not.
 * Scrim bg/scrim with an 8px inset (Space/200 → gap-5); panel bg/surface,
 * Corner Radius/Container/lg, Elevation/High; widths Small 560 / Medium 704 / Large 960 (no container-width token,
 * recorded exception).
 * Header: padding Space/600 (gap-12), avatar → text gap Gap/9, title in the dialog-title role, text/primary,
 * description in the description role, text/secondary, header actions Secondary Border Small icon buttons, bottom divider
 * border/default. Body: padding Space/600, gap Gap/7; Details bg/surface-muted, Form bg/surface,
 * Task bg/surface-section. Footer (Form): padding Space/600, bg/surface, top divider border/default,
 * buttons gap Gap/5, start-aligned as in Figma.
 * Task header action bar (Figma Action Bar): SidePanelActionBar, 64px, padding Gap/9 × Gap/12, gap Gap/7,
 * bg/surface-section with a bottom divider; put it first inside SidePanelContent, before SidePanelHeader.
 * Keyboard-hint footer (Figma Footer, Details/Task): SidePanelKeyboardFooter, padding Gap/9 × Gap/12,
 * bg/surface-muted, hints in Body/Medium text/secondary next to XSmall Secondary Border buttons. Each hint
 * is also a working button and its key works anywhere in the panel (not while typing in a field).
 *
 *   <SidePanel>
 *     <SidePanelTrigger asChild><Button>View details</Button></SidePanelTrigger>
 *     <SidePanelContent size="small">
 *       <SidePanelHeader title="Adam Smith" description="adam.smith@example.com" />
 *       <SidePanelBody type="details">…</SidePanelBody>
 *     </SidePanelContent>
 *   </SidePanel>
 */

/** Holds the open state of a Side Panel. Controlled with `open` and `onOpenChange`, or left to its trigger. */
const SidePanel = (props: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>) => (
  <OverlayOpenContext.Provider value={props.open}>
    <DialogPrimitive.Root {...props} />
  </OverlayOpenContext.Provider>
);
SidePanel.displayName = "SidePanel";
const SidePanelTrigger = DialogPrimitive.Trigger;
const SidePanelClose = DialogPrimitive.Close;

// token-lint-ignore: Figma Side Panel widths Small 560 / Medium 704 / Large 960; no container-width token exists
const widths = { small: "max-w-[560px]", medium: "max-w-[704px]", large: "max-w-[960px]" } as const;

export type SidePanelSize = keyof typeof widths;

export interface SidePanelContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** Figma Size: small (560, default) · medium (704) · large (960). Narrower screens get the full width minus 8px each side. */
  size?: SidePanelSize;
}

/** The panel itself (Figma Side Panel): opens over a scrim on the right; focus is trapped, Escape closes, focus returns to the trigger. Wrap in <SidePanel> with a <SidePanelTrigger>. */
const SidePanelContent = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, SidePanelContentProps>(
  ({ className, size = "small", children, ...props }, ref) => (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="motion-scrim fixed inset-0 z-50 bg-scrim" />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          // token-lint-ignore: viewport-relative width, the panel keeps the 8px Figma inset on each side of small screens
          "fixed bottom-gap-5 right-gap-5 top-gap-5 z-50 flex w-[calc(100%-16px)] flex-col overflow-hidden",
          "motion-drawer rounded-container-lg bg-surface text-primary shadow-elevation-high focus:outline-none",
          widths[size],
          className
        )}
        {...props}
      >
        <FreezeWhileClosing closing={React.useContext(OverlayOpenContext) === false}>{children}</FreezeWhileClosing>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
);
SidePanelContent.displayName = "SidePanelContent";

export interface SidePanelHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The panel title (role dialog-title). Wired to the dialog's aria-labelledby. */
  title: React.ReactNode;
  /** Supporting line under the title (role description), e.g. an email or "Step 1 of 4". Wired to aria-describedby. */
  description?: React.ReactNode;
  /** Optional leading visual, e.g. an `<Avatar size="xlarge" alt="" />` in the Details type. */
  avatar?: React.ReactNode;
  /** Extra header icon buttons shown before the close button, e.g. a DropdownMenu behind a "More" IconButton. */
  actions?: React.ReactNode;
  /** Optional TabsList (wrap the SidePanelContent's children in <Tabs>); sits flush on the header's bottom divider. */
  tabs?: React.ReactNode;
  /** Show the close button (default true). */
  closeButton?: boolean;
  /** Accessible name of the close button (default "Close"). */
  closeLabel?: string;
}

/** Title row of a Side Panel (Figma Assets / Side Panel Header). Children (a button row, a progress bar) render under the title with the same padding. */
const SidePanelHeader = ({
  className,
  title,
  description,
  avatar,
  actions,
  tabs,
  closeButton = true,
  closeLabel = "Close",
  children,
  ...props
}: SidePanelHeaderProps) => (
  <div className={cn("flex shrink-0 flex-col border-b border-default", className)} {...props}>
    <div className="flex items-start gap-gap-9 p-gap-12">
      {avatar != null && <div className="shrink-0">{avatar}</div>}
      <div className="flex min-w-0 flex-1 flex-col gap-gap-3">
        <div className="flex items-start gap-gap-5">
          <DialogPrimitive.Title className="m-0 min-w-0 flex-1 py-gap-3 type-dialog-title text-primary">{title}</DialogPrimitive.Title>
          {actions}
          {closeButton && (
            <DialogPrimitive.Close asChild>
              <IconButton size="small" variant="secondary" appearance="border" icon={<X />} aria-label={closeLabel} />
            </DialogPrimitive.Close>
          )}
        </div>
        {description != null && (
          <DialogPrimitive.Description className="m-0 type-description text-secondary">{description}</DialogPrimitive.Description>
        )}
      </div>
    </div>
    {children != null && <div className="flex flex-col gap-gap-5 px-gap-12 pb-gap-12">{children}</div>}
    {tabs != null && <div className="px-gap-12">{tabs}</div>}
  </div>
);

const bodyType = {
  details: "bg-surface-muted",
  form: "bg-surface",
  task: "bg-surface-section",
} as const;

export interface SidePanelBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Type: `details` (read-only info in Cards on a subtle background, default) · `form` (fields on the panel colour) · `task` (task content on the foreground colour). */
  type?: keyof typeof bodyType;
}

/** Scrolling content area of a Side Panel. In the details type put each group in a <Card>. */
const SidePanelBody = ({ className, type = "details", ...props }: SidePanelBodyProps) => (
  <div
    className={cn("flex min-h-0 flex-1 flex-col gap-gap-7 overflow-y-auto p-gap-12 type-body-medium text-body [&>*]:shrink-0", bodyType[type], className)}
    {...props}
  />
);

/** Action row at the bottom of a Side Panel (Figma Footer, Form type): primary action first, then Cancel. */
const SidePanelFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex shrink-0 flex-wrap items-center gap-gap-5 border-t border-default bg-surface p-gap-12", className)}
    {...props}
  />
);

export interface SidePanelActionBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controls on the left, e.g. a "Private" Switch or secondary Buttons. */
  start?: React.ReactNode;
  /** Controls on the right, e.g. an AvatarGroup and Secondary Border icon buttons (each with an aria-label). */
  end?: React.ReactNode;
}

/** The Task type's 64px action bar above the header (Figma Side Panel Header › Action Bar). Put it first in SidePanelContent. */
const SidePanelActionBar = ({ className, start, end, children, ...props }: SidePanelActionBarProps) => (
  <div
    className={cn(
      "flex h-size-20 shrink-0 items-center justify-between gap-gap-7 border-b border-default bg-surface-section px-gap-12 py-gap-9",
      className
    )}
    {...props}
  >
    <div className="flex min-w-0 items-center gap-gap-5">{start}</div>
    {children}
    <div className="flex shrink-0 items-center gap-gap-5">{end}</div>
  </div>
);

export interface SidePanelKeyboardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Go to the previous item in the list the panel belongs to (↑ key). Leave out when there is no previous item. */
  onPrevious?: () => void;
  /** Go to the next item (↓ key). Leave out when there is no next item. */
  onNext?: () => void;
  /** Go back to the parent item (← key), e.g. from a subtask to its task. Shows "Return to parent" only when set. */
  onBack?: () => void;
  /** Text of the navigate hint (default "Navigate"). */
  navigateLabel?: string;
  /** Text of the back hint (default "Return to parent"). */
  backLabel?: string;
  /** Text of the close hint (default "Close"). */
  closeLabel?: string;
}

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || !!el.closest('[role="menu"],[role="listbox"]'));

/**
 * Footer of keyboard hints for the Details and Task types (Figma Footer): Navigate ↑ ↓, Return to parent ←, Close esc.
 * Each hint is a button that does the same as its key, and the keys work anywhere in the panel except while typing.
 * Only the hints whose handler you pass are shown; Close (Escape) is always there.
 */
const SidePanelKeyboardFooter = ({
  className,
  onPrevious,
  onNext,
  onBack,
  navigateLabel = "Navigate",
  backLabel = "Return to parent",
  closeLabel = "Close",
  ...props
}: SidePanelKeyboardFooterProps) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const handlers = React.useRef({ onPrevious, onNext, onBack });
  React.useEffect(() => {
    handlers.current = { onPrevious, onNext, onBack };
  });
  React.useEffect(() => {
    const panel = ref.current?.closest('[role="dialog"]');
    if (!panel) return;
    const onKey = (e: Event) => {
      const k = e as KeyboardEvent;
      if (k.defaultPrevented || k.altKey || k.ctrlKey || k.metaKey || isTyping(k.target)) return;
      const h = handlers.current;
      const run = k.key === "ArrowUp" ? h.onPrevious : k.key === "ArrowDown" ? h.onNext : k.key === "ArrowLeft" ? h.onBack : undefined;
      if (run) {
        k.preventDefault();
        run();
      }
    };
    panel.addEventListener("keydown", onKey);
    return () => panel.removeEventListener("keydown", onKey);
  }, []);
  const hint = "type-body-medium text-secondary";
  return (
    <div
      ref={ref}
      className={cn("flex shrink-0 flex-wrap items-center justify-between gap-gap-5 bg-surface-muted px-gap-12 py-gap-9", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-gap-12">
        {(onPrevious || onNext) && (
          <div className="flex items-center gap-gap-5">
            <div className="flex items-center gap-gap-3">
              <IconButton size="xsmall" appearance="border" icon={<ArrowUp />} aria-label="Previous item" aria-keyshortcuts="ArrowUp" disabled={!onPrevious} onClick={onPrevious} />
              <IconButton size="xsmall" appearance="border" icon={<ArrowDown />} aria-label="Next item" aria-keyshortcuts="ArrowDown" disabled={!onNext} onClick={onNext} />
            </div>
            <span className={hint} aria-hidden="true">{navigateLabel}</span>
          </div>
        )}
        {onBack && (
          <div className="flex items-center gap-gap-5">
            <IconButton size="xsmall" appearance="border" icon={<ArrowLeft />} aria-label={backLabel} aria-keyshortcuts="ArrowLeft" onClick={onBack} />
            <span className={hint} aria-hidden="true">{backLabel}</span>
          </div>
        )}
      </div>
      <div className="flex items-center gap-gap-5">
        <DialogPrimitive.Close asChild>
          <Button size="xsmall" variant="secondary" appearance="border" aria-label={closeLabel} aria-keyshortcuts="Escape">
            esc
          </Button>
        </DialogPrimitive.Close>
        <span className={hint} aria-hidden="true">{closeLabel}</span>
      </div>
    </div>
  );
};

export {
  SidePanel,
  SidePanelTrigger,
  SidePanelClose,
  SidePanelContent,
  SidePanelActionBar,
  SidePanelHeader,
  SidePanelBody,
  SidePanelFooter,
  SidePanelKeyboardFooter,
};
