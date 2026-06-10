import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check } from "lucide-react";
import { Badge } from "./Badge";

const TONES = ["primary", "secondary", "success", "info", "warning", "danger", "dark"] as const;

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Small status/labelling element with solid, subtle and outline variants across the UX4G tone palette. Supports pill shape and icons.",
      },
    },
  },
  argTypes: {
    tone: { control: "inline-radio", options: TONES },
    variant: { control: "inline-radio", options: ["solid", "subtle", "outline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    pill: { control: "boolean" },
    children: { control: "text" },
  },
  args: { children: "Badge", tone: "primary", variant: "solid", size: "md" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      {TONES.map((tone) => (
        <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {(["solid", "subtle", "outline"] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap gap-2">
          {TONES.map((tone) => (
            <Badge key={tone} {...args} tone={tone} variant={variant}>
              {tone}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Pill: Story = {
  args: { pill: true, variant: "subtle" },
  render: (args) => (
    <div className="flex gap-2">
      <Badge {...args} tone="success">
        <Check /> Active
      </Badge>
      <Badge {...args} tone="warning">Pending</Badge>
    </div>
  ),
};
