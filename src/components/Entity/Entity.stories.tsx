import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AlertTriangle, Building2, Settings } from "@/icons";
import { Entity, type EntitySize, type EntityType } from "./Entity";

const types: EntityType[] = ["icon-strong", "icon-base", "icon-subtle", "icon-danger", "avatar", "thumbnail", "flag", "payment", "logo"];
const sizes: EntitySize[] = ["xsmall", "small", "medium", "large"];

const meta: Meta<typeof Entity> = {
  title: "Components/Entity",
  component: Entity,
  tags: ["autodocs"],
  args: { type: "avatar", size: "large", name: "Esi Mensah", title: "Esi Mensah", description: "esi@harbourcoffee.co" },
  argTypes: {
    type: { control: "select", options: types, description: "Figma: Type" },
    size: { control: "inline-radio", options: sizes, description: "Figma: Size (16 · 20 · 24 · 32px)" },
  },
};
export default meta;
type Story = StoryObj<typeof Entity>;

/** A person with their email: the usual table-cell and list use. */
export const Default: Story = {};

/** The graphic on its own, every type at every size (Figma's grid). */
export const AllTypes: Story = {
  render: () => (
    <div className="grid grid-cols-4 items-center justify-items-center gap-gap-11">
      {types.flatMap((type) =>
        sizes.map((size) => (
          <Entity
            key={`${type}-${size}`}
            type={type}
            size={size}
            icon={type === "icon-danger" ? <AlertTriangle /> : <Settings />}
            name="Ben Thornton"
            status={type === "avatar"}
            statusLabel="Online"
            thumbnailType="icon"
            alt={type.startsWith("icon") ? "Settings" : type}
          />
        ))
      )}
    </div>
  ),
};

/** Name and one line of detail beside different graphics. */
export const WithText: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-gap-9">
      <Entity type="avatar" name="Ben Thornton" status statusLabel="Online" title="Ben Thornton" description="Owner · ben@thorntonhale.com" />
      <Entity type="thumbnail" thumbnailType="pdf" title="Invoice INV-1042.pdf" description="248 KB · added 12 Dec" />
      <Entity type="icon-base" icon={<Building2 />} title="Harbour Coffee Ltd" description="Company · London" />
      <Entity type="avatar" size="medium" name="Esi Mensah" title="Esi Mensah" description="Smaller rows use 24px and an 8px gap" />
    </div>
  ),
};
