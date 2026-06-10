import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton, SkeletonText, SkeletonCard } from "./Placeholders";

const meta = {
  title: "Components/Placeholders",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UX4G placeholders (Bootstrap-style skeleton loaders). **Skeleton** is the base shimmering block with `shape` (line / circle / rect) and `animation` (pulse / wave) variants. **SkeletonText** renders N paragraph lines and **SkeletonCard** is a ready-made media-card placeholder. All are `aria-hidden`.",
      },
    },
  },
  argTypes: {
    shape: { control: "inline-radio", options: ["line", "circle", "rect"] },
    animation: { control: "inline-radio", options: ["pulse", "wave", "none"] },
  },
  args: { shape: "line", animation: "pulse" },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-80">
      <Skeleton {...args} className={args.shape === "circle" ? "size-12" : args.shape === "rect" ? "h-24 w-full" : "w-full"} />
    </div>
  ),
};

export const Text: Story = {
  render: () => (
    <div className="w-80">
      <SkeletonText lines={4} />
    </div>
  ),
};

export const Card: Story = {
  render: () => <SkeletonCard />,
};

export const Shapes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Skeleton shape="circle" className="size-16" />
      <Skeleton shape="rect" className="h-16 w-24" />
      <div className="w-48">
        <Skeleton shape="line" className="mb-2" />
        <Skeleton shape="line" className="w-2/3" />
      </div>
      <Skeleton shape="rect" animation="wave" className="h-16 w-24" />
    </div>
  ),
};
