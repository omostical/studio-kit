"use client";
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Tabs — Figma: StudioKIT 2.0 › Tabs (2014:13749) with .Assets / Tab Items. Description: docs/figma-descriptions/tabs.md
 *
 * Figma property → prop:  Variant (Regular / Full width / Pill) → variant + fullWidth · Size → size ·
 * Show Divider → divider.
 * Regular: 40 / 48 tall, 24 between tabs, Label/Strong/Small|Medium in Static/Text/Base; the selected tab gets a
 * 2px Dynamic/Stroke/Secondary/Strong underline (neutral, as in Figma), hover a Dynamic/Stroke/Secondary/Hover one.
 * Pill: 32 / 36 tall, Corner Radius/Control/full, 1px Dynamic/Stroke/Secondary border; selected =
 * Dynamic/Fill/Primary/Alpha/Strong fill with Dynamic/Text/Primary text.
 *
 * The selected underline (Regular) and fill (Pill) are one indicator that slides between tabs (TabsIndicator).
 * Until it has measured the selected tab (server render, hidden list) the tab draws its own selected style.
 * Radix provides the ARIA tabs pattern (tablist / tab / tabpanel, arrow-key navigation).
 */
type TabsVariant = "regular" | "pill";
type TabsSize = "small" | "large";
const TabsContext = React.createContext<{ variant: TabsVariant; size: TabsSize; fullWidth: boolean }>({ variant: "regular", size: "large", fullWidth: false });
/** Whether the list's sliding indicator is showing the selection, so triggers drop their own selected style. */
const TabsIndicatorContext = React.createContext(false);

const useIsomorphicLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/**
 * Trigger classes. `size` is the size map the workbench (/workbench) reads and saves: heights are scoped to the
 * variant with `data-[variant=…]:` because Regular and Pill tabs have different heights at the same size.
 */
export const tabsTriggerVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap transition-[border-color,color,box-shadow] duration-150 focus-visible:outline-none focus-visible:shadow-focus-base disabled:pointer-events-none disabled:text-static-text-subtle",
  {
    variants: {
      variant: {
        regular: "-mb-px rounded-t-control-sm border-b-2 border-transparent text-static-text-base hover:border-dynamic-stroke-secondary-hover",
        pill: "relative rounded-control-full border border-dynamic-stroke-secondary-default px-gap-9 text-static-text-base hover:border-dynamic-stroke-secondary-hover data-[state=active]:border-transparent data-[state=active]:text-dynamic-text-primary-default",
      },
      size: {
        small: "gap-gap-5 type-label-strong-small data-[variant=regular]:h-size-16 data-[variant=pill]:h-size-14",
        large: "gap-gap-5 type-label-strong-medium data-[variant=regular]:h-size-18 data-[variant=pill]:h-size-15",
      },
    },
    defaultVariants: { variant: "regular", size: "large" },
  }
);

/**
 * The tab's own selected style, used only while the sliding indicator isn't showing. Background isn't in the
 * trigger's transition, so the Pill fill doesn't fade out under the indicator (a darker flash) when it takes over.
 */
const triggerSelected: Record<TabsVariant, string> = {
  regular: "data-[state=active]:border-dynamic-stroke-secondary-strong-default",
  pill: "data-[state=active]:bg-dynamic-fill-primary-alpha-strong-default",
};

const indicatorVariants = cva(
  "pointer-events-none absolute left-0 transition-[transform,width,height] duration-200 ease-out motion-reduce:transition-none",
  {
    variants: {
      variant: {
        regular: "-bottom-px h-0 border-b-2 border-dynamic-stroke-secondary-strong-default",
        pill: "top-0 rounded-control-full bg-dynamic-fill-primary-alpha-strong-default",
      },
    },
  }
);

export interface TabsProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> {
  /** Figma Variant: `regular` (underline, default) or `pill`. */
  variant?: TabsVariant;
  /** Figma Size: `large` (48px, default) or `small` (40px). */
  size?: TabsSize;
  /** Tabs share the full width (Figma "Full width"). */
  fullWidth?: boolean;
}

/** Switch between sections of content on one page (Figma Tabs). Compose with TabsList, TabsTrigger and TabsContent. */
const Tabs = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Root>, TabsProps>(
  ({ variant = "regular", size = "large", fullWidth = false, className, ...props }, ref) => (
    <TabsContext.Provider value={{ variant, size, fullWidth }}>
      <TabsPrimitive.Root ref={ref} className={cn("flex flex-col gap-gap-9", className)} {...props} />
    </TabsContext.Provider>
  )
);
Tabs.displayName = "Tabs";

export interface TabsListProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
  /** Bottom divider under Regular tabs (Figma "Show Divider"). */
  divider?: boolean;
}

interface IndicatorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Measures the selected tab inside `list` and keeps the measurement current (selection, resize, tabs added). */
function useSelectedTabRect(list: React.RefObject<HTMLDivElement | null>) {
  const [rect, setRect] = React.useState<IndicatorRect | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const tab = el.querySelector<HTMLElement>('[role="tab"][data-state="active"]');
      // No selection, or the list is hidden (0 wide): let the tab draw its own selected style.
      if (!tab || tab.offsetWidth === 0) return setRect(null);
      const next = { x: tab.offsetLeft, y: tab.offsetTop, width: tab.offsetWidth, height: tab.offsetHeight };
      setRect((prev) =>
        prev && prev.x === next.x && prev.y === next.y && prev.width === next.width && prev.height === next.height ? prev : next
      );
    };
    const resize = new ResizeObserver(measure);
    const observeTabs = () => {
      resize.disconnect();
      resize.observe(el);
      el.querySelectorAll('[role="tab"]').forEach((tab) => resize.observe(tab));
    };
    const mutations = new MutationObserver((records) => {
      if (records.some((r) => r.type === "childList")) observeTabs();
      measure();
    });
    observeTabs();
    mutations.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-state"] });
    measure();
    return () => {
      resize.disconnect();
      mutations.disconnect();
    };
  }, [list]);

  return rect;
}

const TabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, TabsListProps>(({ className, divider = true, children, ...props }, ref) => {
  const { variant, fullWidth } = React.useContext(TabsContext);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      listRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref]
  );
  const rect = useSelectedTabRect(listRef);

  return (
    <TabsPrimitive.List
      ref={setRefs}
      data-part="list"
      className={cn(
        "relative flex items-center",
        variant === "regular" ? "gap-gap-12" : "gap-gap-5",
        variant === "regular" && divider && "border-b border-static-stroke-base",
        fullWidth && "w-full [&>*]:flex-1",
        className
      )}
      {...props}
    >
      {/* First, so Pill triggers (relative) paint their text over the fill; Regular's underline paints over the tab. */}
      {rect && (
        <span
          aria-hidden
          data-part="indicator"
          className={indicatorVariants({ variant })}
          style={{
            width: rect.width,
            height: variant === "pill" ? rect.height : undefined,
            transform: `translate3d(${rect.x}px, ${variant === "pill" ? rect.y : 0}px, 0)`,
          }}
        />
      )}
      <TabsIndicatorContext.Provider value={rect !== null}>{children}</TabsIndicatorContext.Provider>
    </TabsPrimitive.List>
  );
});
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>>(
  ({ className, ...props }, ref) => {
    const { variant, size } = React.useContext(TabsContext);
    const indicator = React.useContext(TabsIndicatorContext);
    return (
      <TabsPrimitive.Trigger
        ref={ref}
        data-part="trigger"
        data-variant={variant}
        className={cn(tabsTriggerVariants({ variant, size }), !indicator && triggerSelected[variant], className)}
        {...props}
      />
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Content>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Content ref={ref} className={cn("rounded-control-sm focus-visible:outline-none focus-visible:shadow-focus-base", className)} {...props} />
  )
);
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
