import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UX4G **Tabs** (Navs and Tabs) built on `@radix-ui/react-tabs`. Two `variant`s — `underline` (default, government style) and `pills` — plus horizontal/vertical orientation.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["underline", "pills"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
  args: { variant: "underline", defaultValue: "overview" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const panels = [
  { value: "overview", label: "Overview", body: "High-level summary of the scheme and its objectives." },
  { value: "eligibility", label: "Eligibility", body: "Who can apply and the qualifying criteria." },
  { value: "documents", label: "Documents", body: "List of documents required to complete the application." },
];

const Demo = (args: Story["args"]) => (
  <Tabs {...args} className="max-w-xl">
    <TabsList>
      {panels.map((p) => (
        <TabsTrigger key={p.value} value={p.value}>
          {p.label}
        </TabsTrigger>
      ))}
    </TabsList>
    {panels.map((p) => (
      <TabsContent key={p.value} value={p.value} className="p-4 text-muted-foreground">
        {p.body}
      </TabsContent>
    ))}
  </Tabs>
);

export const Playground: Story = { render: (args) => Demo(args) };

export const Pills: Story = {
  args: { variant: "pills" },
  render: (args) => Demo(args),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => Demo(args),
};
