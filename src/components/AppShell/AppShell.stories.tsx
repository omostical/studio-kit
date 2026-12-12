import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bell, Box, CreditCard, LayoutGrid, Settings, User } from "@/icons";
import { Avatar } from "../Avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../Card";
import { IconButton } from "../IconButton";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarItem } from "../Sidebar";
import { Tooltip } from "../Tooltip";
import { Typography } from "../Typography";
import { AppShell } from "./AppShell";

const meta: Meta<typeof AppShell> = {
  title: "Components/AppShell",
  component: AppShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { contentArea: "inset", width: "4xl" },
  argTypes: {
    contentArea: { control: "inline-radio", options: ["inset", "flat"] },
    width: { control: "inline-radio", options: ["3xl", "4xl", "5xl", "full"] },
  },
};
export default meta;
type Story = StoryObj<typeof AppShell>;

const NAV = [
  { label: "Overview", icon: <LayoutGrid /> },
  { label: "Orders", icon: <Box /> },
  { label: "Customers", icon: <User /> },
  { label: "Payments", icon: <CreditCard /> },
];

function Demo(args: React.ComponentProps<typeof AppShell>) {
  const [page, setPage] = React.useState("Overview");
  return (
    <AppShell
      {...args}
      sidebar={
        <Sidebar>
          <SidebarHeader logo={<Avatar type="square" size="medium" name="Harbour and Co" alt="" />} title="Harbour & Co." />
          <SidebarContent>
            <div className="flex flex-col gap-gap-2">
              {NAV.map((n) => (
                <SidebarItem key={n.label} label={n.label} icon={n.icon} href="#" active={page === n.label} onClick={() => setPage(n.label)} />
              ))}
            </div>
          </SidebarContent>
          <SidebarFooter>
            <SidebarItem label="Settings" icon={<Settings />} href="#" active={page === "Settings"} onClick={() => setPage("Settings")} />
          </SidebarFooter>
        </Sidebar>
      }
      header={
        <div className="ml-auto flex items-center gap-gap-5">
          <Tooltip content="Notifications">
            <IconButton size="small" icon={<Bell />} aria-label="Notifications" />
          </Tooltip>
          <Avatar size="xsmall" name="Mira Patel" alt="Mira Patel" />
        </div>
      }
    >
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          {page}
        </Typography>
        <Typography variant="body-medium" tone="subtle">
          Everything on this page sits in the content column: 896px wide, with the screen gutters.
        </Typography>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Recent orders</CardTitle>
          <CardDescription>The last five orders from your shop.</CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="body-medium" tone="subtle">
            Sections go straight in as children, 32px apart.
          </Typography>
        </CardContent>
      </Card>
    </AppShell>
  );
}

/** Rounded content area: a white panel on the grey canvas. */
export const Inset: Story = { render: (args) => <Demo {...args} /> };

/** Flat content area: straight edges, the sidebar's divider is the only line. */
export const Flat: Story = { args: { contentArea: "flat" }, render: (args) => <Demo {...args} /> };

/** Starts with the sidebar collapsed to its icon rail. On phones, the drawer is closed either way. */
export const Collapsed: Story = { args: { defaultSidebarExpanded: false }, render: (args) => <Demo {...args} /> };
