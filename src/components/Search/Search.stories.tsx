import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Search } from "./Search";

const meta = {
  title: "Forms/Search",
  component: Search,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Accessible search field — a `<form role=\"search\">` wrapping an `Input` with a leading search icon and a clear button that appears when there is text. Supports controlled and uncontrolled usage; fires `onSearch` on submit and `onClear` when cleared.",
      },
    },
  },
  argTypes: {
    searchSize: { control: "inline-radio", options: ["sm", "md", "lg"] },
    placeholder: { control: "text" },
    label: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: { placeholder: "Search services…", label: "Search", searchSize: "md" },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState("");
    return (
      <div className="w-80">
        <Search {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

/** Prefilled value so the clear (X) button is visible by default. */
export const WithClear: Story = {
  render: (args) => {
    const [value, setValue] = useState("Aadhaar");
    return (
      <div className="w-80">
        <Search {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex w-80 flex-col gap-4">
      <Search {...args} searchSize="sm" defaultValue="Small" />
      <Search {...args} searchSize="md" defaultValue="Medium" />
      <Search {...args} searchSize="lg" defaultValue="Large" />
    </div>
  ),
};

/** A search field placed inside a navigation bar context. */
export const InNavbarContext: Story = {
  render: (args) => (
    <div className="flex w-[32rem] items-center gap-4 rounded-md bg-primary px-4 py-3 text-primary-foreground">
      <span className="text-base font-semibold whitespace-nowrap">UX4G</span>
      <div className="flex-1">
        <Search {...args} placeholder="Search government services…" />
      </div>
    </div>
  ),
};
