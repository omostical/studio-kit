/**
 * Prefer the `AppShell` component, which has both styles built in (`contentArea="inset" | "flat"`). These classes
 * are for a project that builds its own frame (e.g. Tidewater, which also has a NavigationBar layout).
 *
 * The content area of an app shell (Sidebar on the left, the page on the right) comes in two styles. Which one a
 * project uses is the designer's call: ask before building the first screen (.agents/rules/screens.md, "Content
 * area"), then write the answer in the project's shell or layout file and use it on every screen.
 *
 * - `inset`: the page is a white panel with rounded corners and a hairline border, set 8px in from the grey canvas
 *   on the top, right and bottom; the sidebar sits on the canvas with no divider (affectUI's "App Shell Inset").
 *   Below 768px the panel goes edge to edge with square corners.
 * - `flat`: the page fills the rest of the window, straight edges, no gap; the sidebar keeps its own background and
 *   the divider line on its right.
 *
 * Usage:
 *   const content = contentArea("inset");
 *   <div className={content.frame}>
 *     <Sidebar divider={content.sidebarDivider} className={content.sidebar}>…</Sidebar>
 *     <div className={content.wrapper}><main className={cn("…", content.main)}>…</main></div>
 *   </div>
 */
export type ContentAreaStyle = "inset" | "flat";

export interface ContentAreaClasses {
  /** The full-height frame around the sidebar and the page. */
  frame: string;
  /** Extra classes for the Sidebar. */
  sidebar: string;
  /** The Sidebar's `divider` prop. */
  sidebarDivider: boolean;
  /** The column that holds the page: the gap around the panel. */
  wrapper: string;
  /** The page itself (`main`): corners and edge. */
  main: string;
}

const STYLES: Record<ContentAreaStyle, ContentAreaClasses> = {
  inset: {
    frame: "bg-canvas",
    sidebar: "bg-canvas",
    sidebarDivider: false,
    wrapper: "md:pb-gap-5 md:pr-gap-5 md:pt-gap-5",
    main: "md:rounded-container-xl md:border md:border-default",
  },
  flat: {
    frame: "bg-surface",
    sidebar: "",
    sidebarDivider: true,
    wrapper: "",
    main: "",
  },
};

/** The classes for one content-area style. */
export function contentArea(style: ContentAreaStyle): ContentAreaClasses {
  return STYLES[style];
}
