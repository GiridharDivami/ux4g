import type { Meta, StoryObj } from "@storybook/react-vite";
import { CloseButton } from "./CloseButton";

const meta = {
  title: "Components/CloseButton",
  component: CloseButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Standalone accessible close (X) button for dismissing alerts, modals, toasts, and offcanvas panels. Defaults to an `aria-label` of \"Close\" and includes a visible focus ring. Use the `onSurface` tone on dark/coloured backgrounds.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    tone: {
      control: "inline-radio",
      options: ["default", "muted", "danger", "onSurface"],
    },
    disabled: { control: "boolean" },
    "aria-label": { control: "text" },
  },
  args: { size: "md", tone: "default" },
} satisfies Meta<typeof CloseButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <CloseButton {...args} size="sm" />
      <CloseButton {...args} size="md" />
      <CloseButton {...args} size="lg" />
    </div>
  ),
};

export const Tones: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <CloseButton {...args} tone="default" />
      <CloseButton {...args} tone="muted" />
      <CloseButton {...args} tone="danger" />
    </div>
  ),
};

export const OnSurface: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="flex items-center justify-between gap-4 rounded-md bg-primary px-4 py-3 text-primary-foreground">
      <span>A primary banner with a dismiss control.</span>
      <CloseButton {...args} tone="onSurface" />
    </div>
  ),
};
