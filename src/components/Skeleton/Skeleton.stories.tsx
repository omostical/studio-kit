import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card, CardContent } from "../Card/Card";
import { Skeleton, SkeletonGroup } from "./Skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  args: { shape: "text", lines: 3, size: "medium" },
  argTypes: {
    shape: { control: "inline-radio", options: ["text", "circle", "rect"] },
    size: { control: "inline-radio", options: ["xsmall", "small", "medium", "large", "xlarge"] },
  },
};
export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Playground: Story = {
  render: (args) => (
    <SkeletonGroup label="Loading" className="w-size-28">
      <Skeleton {...args} className={args.shape === "rect" ? "h-size-16 w-full" : undefined} />
    </SkeletonGroup>
  ),
};

/** A list of people: avatar circle (same size as the real Avatar) and two lines. One label for the whole list. */
export const List: Story = {
  render: () => (
    <SkeletonGroup label="Loading team members" className="flex w-size-28 flex-col gap-gap-9">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-gap-7">
          <Skeleton shape="circle" size="medium" />
          <Skeleton lines={2} />
        </div>
      ))}
    </SkeletonGroup>
  ),
};

/** A key-number card: the real label stays, only the value is a placeholder. */
export const StatCard: Story = {
  render: () => (
    <Card className="w-size-28">
      <CardContent className="flex flex-col gap-gap-5">
        <span className="type-caption-medium text-secondary">Revenue</span>
        <SkeletonGroup label="Loading revenue">
          <Skeleton shape="rect" className="h-size-14 w-3/4" />
        </SkeletonGroup>
      </CardContent>
    </Card>
  ),
};
