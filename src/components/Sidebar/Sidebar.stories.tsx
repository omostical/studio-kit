import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowLeftRight, BarChart3, Box, CreditCard, Download, FileText, Folder, Globe, Home, Info, LayoutGrid, LogOut, Palette, Plus, Settings, User, UserPlus } from "@/icons";
import { Avatar } from "../Avatar";
import { IconButton } from "../IconButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../DropdownMenu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarSeparator,
  SidebarAnnouncements,
  SidebarProgressCard,
  SidebarAccount,
  SidebarSwitcher,
  SidebarSearch,
} from "./Sidebar";
import { CommandMenu, CommandMenuContent, CommandMenuEmpty, CommandMenuGroup, CommandMenuItem, CommandMenuTrigger } from "../CommandMenu";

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

/** The account row: avatar, name and email, opening the account menu. Put it last in SidebarFooter. */
/** The account row and its menu: name and email on top, then preferences, help and Log out last. */
function AccountMenu({ showEmail = false }: { showEmail?: boolean }) {
  const [language, setLanguage] = React.useState("en");
  const [appearance, setAppearance] = React.useState("system");
  return (
    <SidebarAccount name="Adam Smith" email="hello@example.com" status showEmail={showEmail}>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger icon={<Globe />}>Language</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
            <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="fr">Français</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="de">Deutsch</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger icon={<Palette />}>Appearance</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuRadioGroup value={appearance} onValueChange={setAppearance}>
            <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuItem icon={<Settings />}>Settings</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem icon={<Download />}>Download apps</DropdownMenuItem>
      <DropdownMenuItem icon={<FileText />}>Changelog</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem icon={<LogOut />}>Log out</DropdownMenuItem>
    </SidebarAccount>
  );
}

const logo = <Avatar type="square" size="medium" name="Studio Kit" alt="" />;

/** The workspace menu behind the header name ("Acme ▾"): workspace actions, then a submenu to switch. */
function WorkspaceMenu() {
  const [workspace, setWorkspace] = React.useState("acme");
  return (
    <>
      <DropdownMenuItem icon={<UserPlus />}>Invite people</DropdownMenuItem>
      <DropdownMenuItem icon={<Settings />}>Workspace settings</DropdownMenuItem>
      <DropdownMenuItem icon={<CreditCard />}>Billing</DropdownMenuItem>
      <DropdownMenuItem icon={<User />}>Members</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuSub>
        <DropdownMenuSubTrigger icon={<ArrowLeftRight />}>Switch workspace</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuRadioGroup value={workspace} onValueChange={setWorkspace}>
            <DropdownMenuRadioItem value="acme">Acme</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="northwind">Northwind</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem icon={<Plus />}>Create workspace</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </>
  );
}

const acme = <Avatar type="square" size="xsmall" name="Acme" alt="" />;

/** A bordered switcher under the header (Figma "App Switch"), for when the header shows the product, not the workspace. */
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

/**
 * Header switcher: the workspace name in the header opens the workspace menu, so there's no separate switcher row.
 * Collapsed, the workspace mark stays and turns into the expand button on hover. The footer stacks "What's new"
 * cards (close one to see the next), a Getting started card and the account row.
 */
/** The search field opens the CommandMenu; ⌘K (Ctrl K) opens it from anywhere. */
function SearchMenu() {
  return (
    <CommandMenu>
      <CommandMenuTrigger asChild>
        <SidebarSearch />
      </CommandMenuTrigger>
      <CommandMenuContent>
        <CommandMenuGroup heading="Pages">
          <CommandMenuItem icon={<LayoutGrid />}>Dashboard</CommandMenuItem>
          <CommandMenuItem icon={<CreditCard />} keywords={["money", "payouts"]}>Balances</CommandMenuItem>
          <CommandMenuItem icon={<User />}>Customers</CommandMenuItem>
          <CommandMenuItem icon={<BarChart3 />}>Revenue</CommandMenuItem>
        </CommandMenuGroup>
        <CommandMenuGroup heading="Actions">
          <CommandMenuItem icon={<UserPlus />} keywords={["team", "member"]}>Invite people</CommandMenuItem>
          <CommandMenuItem icon={<Settings />}>Workspace settings</CommandMenuItem>
        </CommandMenuGroup>
        <CommandMenuEmpty />
      </CommandMenuContent>
    </CommandMenu>
  );
}

export const Default: Story = {
  render: (args) => (
    <Sidebar {...args}>
      <SidebarHeader logo={acme} title="Acme" menu={<WorkspaceMenu />} />
      <SearchMenu />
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
        <SidebarAnnouncements
          items={[
            { id: "shared-folders", eyebrow: "New in Acme", title: "Shared folders" },
            { id: "scheduled-reports", eyebrow: "New in Acme", title: "Scheduled reports" },
          ]}
          href="#"
        />
        <SidebarProgressCard title="Getting started" value={13} description="Great start! Next: invite your team" href="#" />
        <AccountMenu />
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

/** Figma Template 1: the product in the header, a bordered workspace switcher (SidebarSwitcher), and the account row with the email (`showEmail`). */
export const BorderedSwitcher: Story = {
  render: (args) => (
    <Sidebar {...args}>
      <SidebarHeader logo={logo} title="Studio Kit" />
      <Workspace />
      <SidebarContent>
        <div className="flex flex-col gap-gap-2">
          <SidebarItem label="Dashboard" icon={<LayoutGrid />} href="#" active />
          <SidebarItem label="Balances" icon={<CreditCard />} href="#" />
        </div>
      </SidebarContent>
      <SidebarFooter>
        <AccountMenu showEmail />
      </SidebarFooter>
    </Sidebar>
  ),
};
