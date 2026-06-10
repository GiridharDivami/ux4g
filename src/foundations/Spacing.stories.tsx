import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Spacing & Radius",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Spacing uses Tailwind's 4px base scale. Radii follow the UX4G web kit: sm `.25rem`, base/md `.375rem`, lg `.5rem`, xl `1rem`, plus a pill radius.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const SPACES = [1, 2, 3, 4, 6, 8, 12, 16];
const RADII = [
  { name: "rounded-sm", cls: "rounded-sm", note: "0.25rem" },
  { name: "rounded-md", cls: "rounded-md", note: "0.375rem (base)" },
  { name: "rounded-lg", cls: "rounded-lg", note: "0.5rem" },
  { name: "rounded-xl", cls: "rounded-xl", note: "1rem" },
  { name: "pill", cls: "rounded-[--radius-pill]", note: "6.25rem" },
];

export const Spacing: Story = {
  render: () => (
    <div className="space-y-2 p-6">
      {SPACES.map((s) => (
        <div key={s} className="flex items-center gap-4">
          <div className="w-16 font-mono text-xs text-muted-foreground">
            p-{s}
          </div>
          <div className="bg-primary/20" style={{ width: `${s * 0.25}rem`, height: "1.25rem" }} />
          <span className="font-mono text-xs text-muted-foreground">
            {s * 0.25}rem / {s * 4}px
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6 p-6">
      {RADII.map((r) => (
        <div key={r.name} className="flex flex-col items-center gap-2">
          <div className={`size-24 border-2 border-primary bg-primary/10 ${r.cls}`} />
          <div className="text-center font-mono text-xs text-muted-foreground">
            <div>{r.name}</div>
            <div>{r.note}</div>
          </div>
        </div>
      ))}
    </div>
  ),
};
