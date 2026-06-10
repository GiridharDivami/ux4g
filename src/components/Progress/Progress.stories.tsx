import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress, CircularProgress } from "./Progress";

const meta = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UX4G progress indicators. **Progress** is a linear bar built on `@radix-ui/react-progress` with tone, size, optional label/value and an indeterminate mode. **CircularProgress** is an SVG ring (UX4G 2.0) with a centered label. Both expose `role=\"progressbar\"` and `aria-valuenow`.",
      },
    },
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    tone: {
      control: "inline-radio",
      options: ["primary", "secondary", "success", "info", "warning", "danger", "dark"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    showValue: { control: "boolean" },
  },
  args: { value: 60, tone: "primary", size: "md" },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

const tones = ["primary", "secondary", "success", "info", "warning", "danger", "dark"] as const;

export const Playground: Story = {
  args: { label: "Uploading application", showValue: true },
  render: (args) => (
    <div className="w-80">
      <Progress {...args} />
    </div>
  ),
};

export const Tones: Story = {
  render: (args) => (
    <div className="flex w-80 flex-col gap-3">
      {tones.map((tone, i) => (
        <Progress key={tone} {...args} tone={tone} value={(i + 2) * 12} label={tone} showValue />
      ))}
    </div>
  ),
};

export const Circular: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <CircularProgress value={25} tone="primary" />
      <CircularProgress value={50} tone="success" />
      <CircularProgress value={75} tone="warning" size={80} thickness={8} />
      <CircularProgress value={90} tone="danger" size={96} thickness={10} />
    </div>
  ),
};

export const Indeterminate: Story = {
  render: (args) => (
    <div className="w-80">
      <Progress {...args} value={null} label="Processing…" />
    </div>
  ),
};
