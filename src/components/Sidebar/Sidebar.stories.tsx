import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BarChart3, Box, CreditCard, FileText, Folder, Home, Info, LayoutGrid, Plus, Settings, User } from "@/icons";
import { Avatar } from "../Avatar";
import { IconButton } from "../IconButton";
import { ProgressBar } from "../ProgressBar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "../DropdownMenu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarSeparator,
  SidebarSwitcher,
  useSidebar,
} from "./Sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="flex h-screen bg-canvas">
        <Story />
        <main className="flex-1 p-gap-12 type-body-medium text-secondary">Page content</main>
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof Sidebar>;

/** The onboarding card only fits the expanded sidebar, so it hides on the 52px rail. */
function OnboardingCard() {
  const { expanded } = useSidebar();
  if (!expanded) return null;
  return (
    <div className="rounded-container-md border border-default p-gap-9">
      <ProgressBar label="Onboarding" value={60} valueText="3/5" description="Add your billing details" />
    </div>
  );
}

const logo = <Avatar type="square" size="medium" name="Studio Kit" alt="" />;

function Workspace() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarSwitcher title="Northwind" description="31 seats" aria-label="Switch workspace, Northwind" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
        <DropdownMenuItem>Northwind</DropdownMenuItem>
        <DropdownMenuItem>Acme Studio</DropdownMenuItem>
        <DropdownMenuItem icon={<Plus />}>Create workspace</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Figma Template 1: header, workspace switcher, pages with one group, an onboarding card and the account. */
export const Default: Story = {
  render: (args) => (
    <Sidebar {...args}>
      <SidebarHeader logo={logo} title="Studio Kit" />
      <Workspace />
      <SidebarContent>
        <div className="flex flex-col gap-gap-2">
          <SidebarItem label="Dashboard" icon={<LayoutGrid />} href="#" active />
          <SidebarItem label="Balances" icon={<CreditCard />} href="#" />
          <SidebarItem label="Customers" icon={<User />} href="#" />
          <SidebarItem label="Products" icon={<Box />} href="#" />
        </div>
        <SidebarGroup label="Reports">
          <SidebarItem label="Revenue" icon={<BarChart3 />} href="#" />
          <SidebarItem label="Invoices" icon={<FileText />} href="#" />
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <OnboardingCard />
        <SidebarItem label="Settings" icon={<Settings />} href="#" />
      </SidebarFooter>
    </Sidebar>
  ),
};

/** Figma Expanded=False: a 52px rail of icons; each label shows in a tooltip. */
export const Collapsed: Story = { ...Default, args: { defaultExpanded: false } };

/** Figma Template 3: shortcuts, a collapsible group with an action, nested items, and a footer with a divider. */
export const Sections: Story = {
  render: () => (
    <Sidebar>
      <SidebarHeader logo={logo} title="Studio Kit" description="Team plan" />
      <SidebarContent>
        <div className="flex flex-col gap-gap-2">
          <SidebarItem label="Home" icon={<Home />} href="#" shortcut="⌘1" />
          <SidebarItem label="Documents" icon={<FileText />} href="#" active shortcut="⌘2" />
        </div>
        <SidebarSeparator />
        <SidebarGroup
          label="Projects"
          collapsible
          action={<IconButton size="xsmall" icon={<Plus />} aria-label="Add project" />}
        >
          <SidebarItem label="Website refresh" icon={<Folder />} href="#" />
          <SidebarItem label="Homepage" level={1} href="#" />
          <SidebarItem label="Pricing page" level={1} href="#" />
          <SidebarItem label="Brand guidelines" icon={<Folder />} href="#" />
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter divider>
        <SidebarItem label="Settings" icon={<Settings />} href="#" />
        <SidebarItem label="Help" icon={<Info />} href="#" />
      </SidebarFooter>
    </Sidebar>
  ),
};
