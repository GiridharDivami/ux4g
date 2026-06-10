import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Tag, MapPin } from "lucide-react";
import { Chip, ChipGroup } from "./Chips";

const meta = {
  title: "Components/Chips",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "UX4G chip / tag with semantic **tone** and **variant** (solid / subtle / outline) axes. Chips can carry a leading icon or avatar, be removable (trailing X firing `onRemove`), or act as selectable toggles. Use `ChipGroup` to wrap multiple chips with flex-wrap spacing.",
      },
    },
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["primary", "secondary", "success", "info", "warning", "danger", "dark"],
    },
    variant: { control: "inline-radio", options: ["solid", "subtle", "outline"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    removable: { control: "boolean" },
    selectable: { control: "boolean" },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Chip",
    tone: "primary",
    variant: "subtle",
    size: "md",
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const tones = ["primary", "secondary", "success", "info", "warning", "danger", "dark"] as const;

export const Tones: Story = {
  render: (args) => (
    <ChipGroup>
      {tones.map((tone) => (
        <Chip key={tone} {...args} tone={tone}>
          {tone}
        </Chip>
      ))}
    </ChipGroup>
  ),
};

export const Removable: Story = {
  render: (args) => {
    const [chips, setChips] = useState(["Design", "Government", "Accessibility", "India"]);
    return (
      <ChipGroup>
        {chips.map((label) => (
          <Chip
            key={label}
            {...args}
            removable
            onRemove={() => setChips((c) => c.filter((x) => x !== label))}
          >
            {label}
          </Chip>
        ))}
        {chips.length === 0 && (
          <button
            type="button"
            className="text-sm text-primary underline"
            onClick={() => setChips(["Design", "Government", "Accessibility", "India"])}
          >
            Reset
          </button>
        )}
      </ChipGroup>
    );
  },
};

export const Selectable: Story = {
  render: (args) => {
    const options = ["Hindi", "English", "Tamil", "Bengali"];
    const [selected, setSelected] = useState<string[]>(["English"]);
    return (
      <ChipGroup>
        {options.map((label) => (
          <Chip
            key={label}
            {...args}
            variant="outline"
            selectable
            selected={selected.includes(label)}
            onClick={() =>
              setSelected((s) =>
                s.includes(label) ? s.filter((x) => x !== label) : [...s, label],
              )
            }
          >
            {label}
          </Chip>
        ))}
      </ChipGroup>
    );
  },
};

export const WithIcon: Story = {
  render: (args) => (
    <ChipGroup>
      <Chip {...args} icon={<Tag />}>
        Tagged
      </Chip>
      <Chip {...args} tone="info" icon={<MapPin />}>
        New Delhi
      </Chip>
      <Chip
        {...args}
        tone="success"
        variant="solid"
        icon={
          <span className="grid size-4 place-items-center rounded-full bg-white/30 text-[0.6rem] font-bold">
            R
          </span>
        }
      >
        Rahul
      </Chip>
    </ChipGroup>
  ),
};
