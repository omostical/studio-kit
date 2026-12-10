"use client";

/**
 * Layout lab: how the grey page, the sidebar and the white content panel sit, compared against affectUI's shell.
 * Not a product screen. Opening it turns on the floating "Layout lab" panel, which stays while you walk the other
 * Tidewater pages from the sidebar, so each choice can be judged on real content. "Copy decisions" copies the
 * current choices. The rule is written once the team picks.
 */

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Typography } from "@omostical/studio-kit";
import { Page, useShellLayout } from "../shell";

const PARTS: [string, string][] = [
  ["Page", "The grey canvas behind everything (bg-canvas). The sidebar sits on it, with no box of its own."],
  ["Sidebar", "Full height, from the very top. Workspace logo and name at the top, project switcher, nav, storage and help at the bottom."],
  ["Panel", "The white surface (bg-surface) for the page's content. It runs to the top of the window, with a small gap above and to the right, and touches the sidebar on the left."],
  ["Header", "Inside the panel, at its top: search, notifications and account. On phones it sticks to the top and adds the menu button that opens the sidebar."],
  ["Content", "Breadcrumb, h1 and sections, centred in the panel. Its width and side padding are lab choices; phones keep a 16px gutter."],
];

const BREAKPOINTS: [string, string][] = [
  ["768px and wider", "Sidebar beside the panel; the panel has the gap, rounded corners and its edge."],
  ["Below 768px", "Drawer: the sidebar hides behind a menu button in the header and opens over the page. Icon rail: a 52px rail stays. The panel goes edge to edge with square corners."],
];

export default function LayoutLabPage() {
  const { setLab } = useShellLayout();
  React.useEffect(() => setLab(true), [setLab]);

  return (
    <Page
      title="Layout lab"
      description="Compare how the page, sidebar and content panel fit together. The choices stay while you open other pages from the sidebar."
    >
      <Card>
        <CardHeader>
          <CardTitle>The parts</CardTitle>
          <CardDescription>What each layer is and which token it uses.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-gap-9">
            {PARTS.map(([term, text]) => (
              <div key={term} className="grid gap-gap-3 sm:grid-cols-4 sm:gap-gap-9">
                <Typography as="dt" variant="label-strong-medium" tone="strong">
                  {term}
                </Typography>
                <Typography as="dd" variant="body-medium" tone="subtle" className="sm:col-span-3">
                  {text}
                </Typography>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Screen sizes</CardTitle>
          <CardDescription>Resize the window or try 375px to see the phone layout.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-gap-9">
            {BREAKPOINTS.map(([term, text]) => (
              <div key={term} className="grid gap-gap-3 sm:grid-cols-4 sm:gap-gap-9">
                <Typography as="dt" variant="label-strong-medium" tone="strong">
                  {term}
                </Typography>
                <Typography as="dd" variant="body-medium" tone="subtle" className="sm:col-span-3">
                  {text}
                </Typography>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Scroll test</CardTitle>
          <CardDescription>Long enough to scroll, so you can see whether the page or the panel moves.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-gap-5">
            {Array.from({ length: 14 }, (_, i) => (
              <div key={i} className="h-size-16 rounded-container-sm bg-surface-muted" />
            ))}
          </div>
        </CardContent>
      </Card>
    </Page>
  );
}
