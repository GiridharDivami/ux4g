import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "./Spinner";
import { Button } from "@/components/Button/Button";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "UX4G loading spinner with `tone`, `size` (sm / md / lg) and `variant` (spinning `border` ring or pulsing `grow` dot). Uses `role=\"status\"` with a visually-hidden, overridable label for screen readers.",
      },
    },
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["primary", "secondary", "success", "info", "warning", "danger", "dark"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "inline-radio", options: ["border", "grow"] },
    label: { control: "text" },
  },
  args: { tone: "primary", size: "md", variant: "border" },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

const tones = ["primary", "secondary", "success", "info", "warning", "danger", "dark"] as const;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      {tones.map((tone) => (
        <Spinner key={tone} {...args} tone={tone} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Spinner {...args} size="sm" />
      <Spinner {...args} size="md" />
      <Spinner {...args} size="lg" />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Spinner {...args} variant="border" />
      <Spinner {...args} variant="grow" />
    </div>
  ),
};

export const InButton: Story = {
  render: () => (
    <Button disabled>
      <Spinner size="sm" tone="primary" className="border-white/40 border-r-transparent" />
      Submitting…
    </Button>
  ),
};
