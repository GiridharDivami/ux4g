import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { Scrollspy, type ScrollspyItem } from "./Scrollspy";

const items: ScrollspyItem[] = [
  { id: "introduction", label: "Introduction" },
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "accessibility", label: "Accessibility" },
  { id: "api", label: "API Reference" },
];

const meta = {
  title: "Components/Scrollspy",
  component: Scrollspy,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Scroll-position-aware navigation. The `useScrollspy(sectionIds, options)` hook tracks the section in view via IntersectionObserver and returns the active id; the `Scrollspy` component renders a nav list that highlights the active link and smooth-scrolls to a section on click.",
      },
    },
  },
  args: { items },
} satisfies Meta<typeof Scrollspy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
     
    const scrollRef = useRef<HTMLDivElement>(null);
     
    const [root, setRoot] = useState<HTMLDivElement | null>(null);

    return (
      <div className="flex gap-6">
        <aside className="sticky top-0 w-48 shrink-0">
          <Scrollspy {...args} scrollRoot={root} />
        </aside>
        <div
          ref={(node) => {
            scrollRef.current = node;
            setRoot(node);
          }}
          className="h-80 flex-1 overflow-y-auto rounded-md border border-border p-4"
        >
          {args.items.map((item) => (
            <section
              key={item.id}
              id={item.id}
              className="mb-8 scroll-mt-4 last:mb-0"
            >
              <h3 className="mb-2 text-lg font-semibold">{item.label}</h3>
              <p className="text-sm text-muted-foreground">
                {Array.from({ length: 6 })
                  .map(() => `Content for the ${item.label} section.`)
                  .join(" ")}
              </p>
            </section>
          ))}
        </div>
      </div>
    );
  },
};
