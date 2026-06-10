import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UX4G **Accordion** — disclosure sections built on `@radix-ui/react-accordion`. Use `type=\"single\"` (with `collapsible`) to keep one panel open at a time, or `type=\"multiple\"` to allow several. The chevron rotates on open and content animates its height.",
      },
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  {
    value: "item-1",
    q: "What is the UX4G Design System?",
    a: "UX4G is the Indian government design system providing accessible, consistent components for digital public services.",
  },
  {
    value: "item-2",
    q: "Is it accessible?",
    a: "Yes. Components follow WCAG guidelines and ship with keyboard and screen-reader support out of the box.",
  },
  {
    value: "item-3",
    q: "Can I theme it?",
    a: "Yes. Light, dark, and high-contrast themes are supported via semantic CSS variables.",
  },
];

export const Playground: Story = {
  args: { type: "single", collapsible: true, defaultValue: "item-1" },
  render: (args) => (
    <Accordion {...args} className="max-w-xl">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export const Multiple: Story = {
  args: { type: "multiple", defaultValue: ["item-1", "item-2"] },
  render: (args) => (
    <Accordion {...args} className="max-w-xl">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export const Disabled: Story = {
  args: { type: "single", collapsible: true },
  render: (args) => (
    <Accordion {...args} className="max-w-xl">
      <AccordionItem value="item-1">
        <AccordionTrigger>Enabled section</AccordionTrigger>
        <AccordionContent>This section can be toggled.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2" disabled>
        <AccordionTrigger>Disabled section</AccordionTrigger>
        <AccordionContent>This section cannot be opened.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
