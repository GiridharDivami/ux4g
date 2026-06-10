import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./Alert";

const TONES = ["primary", "secondary", "success", "info", "warning", "danger"] as const;

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Contextual feedback message across the UX4G tone palette, with an optional title, status icon, and a dismiss action.",
      },
    },
  },
  argTypes: {
    tone: { control: "inline-radio", options: TONES },
    icon: { control: "boolean" },
    dismissible: { control: "boolean" },
    title: { control: "text" },
    children: { control: "text" },
  },
  args: {
    tone: "info",
    title: "Heads up!",
    children: "This is an informational alert with helpful context.",
    icon: true,
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div className="flex w-full max-w-xl flex-col gap-3">
      {TONES.map((tone) => (
        <Alert key={tone} {...args} tone={tone} title={`${tone} alert`}>
          A {tone} contextual message for the user.
        </Alert>
      ))}
    </div>
  ),
};

export const Dismissible: Story = {
  args: { dismissible: true, tone: "success", title: "Saved", children: "Your changes were saved." },
  parameters: { layout: "padded" },
};

export const WithoutIcon: Story = {
  args: { icon: false, tone: "warning", title: undefined, children: "A compact alert with no icon or title." },
};
