import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Shortcut } from "./Shortcut";

const meta: Meta<typeof Shortcut> = {
  title: "Components/Shortcut",
  component: Shortcut,
  tags: ["autodocs"],
  args: { keys: ["⌘", "K"], emphasis: "strong" },
  argTypes: { emphasis: { control: "inline-radio", options: ["strong", "weak"] } },
};
export default meta;
type Story = StoryObj<typeof Shortcut>;

export const Default: Story = {};

/** Figma Symbols 1–4, Strong and Weak. */
export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-2 items-center gap-gap-9">
      {[["⌘"], ["⌘", "K"], ["⌘", "⇧", "P"], ["⌘", "⌥", "⇧", "D"]].map((keys) => (
        <div key={keys.join()} className="contents">
          <Shortcut keys={keys} />
          <Shortcut keys={keys} emphasis="weak" />
        </div>
      ))}
    </div>
  ),
};

/** In a hint line: each key is its own Shortcut. */
export const InAHint: Story = {
  render: () => (
    <p className="m-0 flex items-center gap-gap-3 type-caption-medium text-secondary">
      <Shortcut keys={["↑"]} />
      <Shortcut keys={["↓"]} /> to move, <Shortcut keys={["↵"]} /> to open
    </p>
  ),
};
