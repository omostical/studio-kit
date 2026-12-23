import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BarChart3, Box, CreditCard, FileText, LayoutGrid, Moon, Plus, Settings, User, UserPlus } from "@/icons";
import { Button } from "../Button/Button";
import { Shortcut } from "../Shortcut/Shortcut";
import { CommandMenu, CommandMenuContent, CommandMenuEmpty, CommandMenuGroup, CommandMenuItem, CommandMenuTrigger } from "./CommandMenu";

const meta: Meta<typeof CommandMenu> = {
  title: "Components/CommandMenu",
  component: CommandMenu,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};
export default meta;
type Story = StoryObj<typeof CommandMenu>;

/** The footer's key hints, drawn as Shortcut key caps. */
const Hints = () => (
  <>
    <span className="flex items-center gap-gap-3">
      <Shortcut keys={["↑"]} />
      <Shortcut keys={["↓"]} /> to move
    </span>
    <span className="flex items-center gap-gap-3">
      <Shortcut keys={["↵"]} /> to open
    </span>
  </>
);

const Items = ({ onRun }: { onRun?: (label: string) => void }) => (
  <>
    <CommandMenuGroup heading="Pages">
      <CommandMenuItem icon={<LayoutGrid />} shortcut={["G", "D"]} onSelect={() => onRun?.("Dashboard")}>Dashboard</CommandMenuItem>
      <CommandMenuItem icon={<Box />} onSelect={() => onRun?.("Orders")}>Orders</CommandMenuItem>
      <CommandMenuItem icon={<User />} onSelect={() => onRun?.("Customers")}>Customers</CommandMenuItem>
      <CommandMenuItem icon={<CreditCard />} keywords={["billing", "money"]} onSelect={() => onRun?.("Payments")}>Payments</CommandMenuItem>
      <CommandMenuItem icon={<BarChart3 />} description="Reports" onSelect={() => onRun?.("Sales")}>Sales</CommandMenuItem>
    </CommandMenuGroup>
    <CommandMenuGroup heading="Actions">
      <CommandMenuItem icon={<Plus />} description="Opens a blank order" shortcut={["N"]} onSelect={() => onRun?.("New order")}>New order</CommandMenuItem>
      <CommandMenuItem icon={<UserPlus />} keywords={["team", "member"]} onSelect={() => onRun?.("Invite people")}>Invite people</CommandMenuItem>
      <CommandMenuItem icon={<FileText />} disabled>Export report</CommandMenuItem>
      <CommandMenuItem icon={<Moon />} keywords={["theme", "appearance"]} onSelect={() => onRun?.("Dark mode")}>Switch to dark mode</CommandMenuItem>
      <CommandMenuItem icon={<Settings />} shortcut={["⌘", ","]} onSelect={() => onRun?.("Settings")}>Settings</CommandMenuItem>
    </CommandMenuGroup>
    <CommandMenuEmpty />
  </>
);

/** Press ⌘K (Ctrl K) or the button. Type to filter ("bill" finds Payments by its keyword), ↑ ↓ to move, Enter to run. */
export const Default: Story = {
  render: () => {
    const [last, setLast] = React.useState<string | null>(null);
    return (
      <div className="flex flex-col items-center gap-gap-7">
        <CommandMenu>
          <CommandMenuTrigger asChild>
            <Button variant="secondary" appearance="border">Open command menu</Button>
          </CommandMenuTrigger>
          <CommandMenuContent footer={<Hints />}>
            <Items onRun={setLast} />
          </CommandMenuContent>
        </CommandMenu>
        <p className="m-0 type-body-medium text-secondary" role="status">{last ? `Ran: ${last}` : "Nothing run yet."}</p>
      </div>
    );
  },
};

/** Open on load, to check the layout and the empty state (type "xyz"). */
export const Open: Story = {
  render: () => (
    <CommandMenu defaultOpen>
      <CommandMenuContent footer={<Hints />}>
        <Items />
      </CommandMenuContent>
    </CommandMenu>
  ),
};
