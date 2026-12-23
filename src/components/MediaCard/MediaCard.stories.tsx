import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "../Badge";
import { Tag } from "../Tag";
import { MediaCard } from "./MediaCard";

const img = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=60";

const meta: Meta<typeof MediaCard> = {
  title: "Components/MediaCard",
  component: MediaCard,
  tags: ["autodocs"],
  args: {
    src: img,
    alt: "A road winding through a green valley",
    title: "Coastline drone pass",
    meta: "Clip · 0:42 · Uploaded 2 days ago",
    description: "Wide shot for the opening sequence, colour-graded.",
    ratio: "16:9",
    container: true,
  },
  argTypes: { ratio: { control: "inline-radio", options: ["16:9", "1:1", "21:9"] } },
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof MediaCard>;

export const Default: Story = { args: { tags: <><Tag size="small" color="teal">Drone</Tag><Tag size="small" color="blue">4K</Tag></>, overlay: <Badge status="info" emphasis="high" size="small">New</Badge> } };
export const Square: Story = { args: { ratio: "1:1" } };
export const NoContainer: Story = { args: { container: false } };
/** The title is the link and covers the card. */
export const Linked: Story = { args: { href: "#clip" } };
