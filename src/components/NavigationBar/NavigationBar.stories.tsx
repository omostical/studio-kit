import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BarChart3, Bell, Box, CheckCircle2, Home, Mail, Menu, Moon, Settings, Sun } from "@/icons";
import { Avatar } from "../Avatar";
import { Breadcrumbs, BreadcrumbItem } from "../Breadcrumbs";
import { IconButton } from "../IconButton";
import { Search } from "../Search";
import { SegmentedControl, SegmentedControlItem } from "../SegmentedControl";
import { Tooltip } from "../Tooltip";
import { NavigationBar, NavigationBarEnd, NavigationBarLink, NavigationBarLinks, NavigationBarStart } from "./NavigationBar";

const meta: Meta<typeof NavigationBar> = {
  title: "Components/NavigationBar",
  component: NavigationBar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};
export default meta;
type Story = StoryObj<typeof NavigationBar>;

function End() {
  const [theme, setTheme] = React.useState("light");
  return (
    <NavigationBarEnd>
      <Search size="small" label="Search" placeholder="Search" wrapperClassName="hidden w-size-28 sm:flex" />
      <SegmentedControl aria-label="Theme" size="small" value={theme} onValueChange={setTheme} className="hidden sm:flex">
        <SegmentedControlItem value="light" icon={<Sun />} aria-label="Light" />
        <SegmentedControlItem value="dark" icon={<Moon />} aria-label="Dark" />
      </SegmentedControl>
      <div className="flex items-center gap-gap-3">
        <Tooltip content="Settings">
          <IconButton size="small" icon={<Settings />} aria-label="Settings" />
        </Tooltip>
        <Tooltip content="Inbox">
          <IconButton size="small" icon={<Mail />} aria-label="Inbox" />
        </Tooltip>
        <Tooltip content="Notifications">
          <IconButton size="small" icon={<Bell />} aria-label="Notifications, 3 unread" />
        </Tooltip>
      </div>
    </NavigationBarEnd>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-gap-5">
      <Tooltip content="Menu">
        <IconButton size="small" icon={<Menu />} aria-label="Open menu" />
      </Tooltip>
      <Avatar type="square" size="medium" name="Studio Kit" alt="Studio Kit" />
    </div>
  );
}

/** Figma Type=Navigation: menu button, logo and top-level links; search, theme and icon buttons on the right. */
export const Navigation: Story = {
  render: () => (
    <NavigationBar skipToContentId="main">
      <NavigationBarStart>
        <Logo />
        <NavigationBarLinks>
          <NavigationBarLink href="#" icon={<Home />} active>
            Dashboard
          </NavigationBarLink>
          <NavigationBarLink href="#" icon={<BarChart3 />}>
            Analytics
          </NavigationBarLink>
          <NavigationBarLink href="#" icon={<Box />}>
            Products
          </NavigationBarLink>
          <NavigationBarLink href="#" icon={<CheckCircle2 />}>
            Tasks
          </NavigationBarLink>
        </NavigationBarLinks>
      </NavigationBarStart>
      <End />
    </NavigationBar>
  ),
};

/**
 * Links that don't fit: in a narrow bar the strip scrolls sideways inside itself with faded edges, and the active
 * link (Reports here, the sixth) starts in view. Tab through the links to scroll them.
 */
export const LinksThatDontFit: Story = {
  render: () => (
    <div className="max-w-3xl">
      <NavigationBar>
        <NavigationBarStart>
          <Logo />
          <NavigationBarLinks>
            <NavigationBarLink href="#" icon={<Home />}>Dashboard</NavigationBarLink>
            <NavigationBarLink href="#" icon={<BarChart3 />}>Analytics</NavigationBarLink>
            <NavigationBarLink href="#" icon={<Box />}>Products</NavigationBarLink>
            <NavigationBarLink href="#" icon={<CheckCircle2 />}>Tasks</NavigationBarLink>
            <NavigationBarLink href="#" icon={<Mail />}>Messages</NavigationBarLink>
            <NavigationBarLink href="#" icon={<BarChart3 />} active>Reports</NavigationBarLink>
          </NavigationBarLinks>
        </NavigationBarStart>
        <End />
      </NavigationBar>
    </div>
  ),
};

/** Figma Type=Breadcrumbs: where the page sits, instead of top-level links. */
export const WithBreadcrumbs: Story = {
  render: () => (
    <NavigationBar skipToContentId="main">
      <NavigationBarStart>
        <Logo />
        <Breadcrumbs className="hidden sm:flex">
          <BreadcrumbItem href="#" icon={<BarChart3 />}>
            Analytics
          </BreadcrumbItem>
          <BreadcrumbItem href="#">Reports</BreadcrumbItem>
          <BreadcrumbItem>January revenue</BreadcrumbItem>
        </Breadcrumbs>
      </NavigationBarStart>
      <End />
    </NavigationBar>
  ),
};
