import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Calendar, Globe } from "@/icons";
import { Badge } from "../Badge";
import { DropdownMenuItem } from "../DropdownMenu";
import { Tag } from "../Tag";
import { KanbanCard, KanbanCardGroup } from "./KanbanCard";

const meta: Meta<typeof KanbanCard> = {
  title: "Components/KanbanCard",
  component: KanbanCard,
  tags: ["autodocs"],
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof KanbanCard>;

const menu = <><DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>Move to…</DropdownMenuItem><DropdownMenuItem variant="danger">Delete</DropdownMenuItem></>;

export const Single: Story = {
  args: {
    title: "Menu redesign for the Lisbon restaurant",
    owner: { name: "Ryan Gosling" },
    date: "21 Jan 2025",
    details: [{ icon: <Globe />, label: "California, USA" }, { icon: <Calendar />, label: "Due 21 Jan 2025" }],
    description: "Incorporate client feedback on a multi-location restaurant menu redesign.",
    badges: <><Badge status="neutral" size="small">Medium</Badge><Tag size="small" color="purple">Required</Tag></>,
    comments: 12,
    attachments: 4,
    onOpen: () => {},
    menu,
  },
};

export const Group: Story = {
  render: () => (
    <KanbanCardGroup owner={{ name: "Ryan Gosling" }} age="6d" date="21 Jan 2025" moreCount={4} onShowMore={() => {}}>
      <KanbanCard compact title="Improve team workflow and reduce bottlenecks" badges={<Badge status="neutral" size="small">Medium</Badge>} comments={3} onOpen={() => {}} menu={menu} />
      <KanbanCard compact title="Enhance client satisfaction" badges={<Tag size="small" color="purple">Required</Tag>} onOpen={() => {}} menu={menu} />
    </KanbanCardGroup>
  ),
};
