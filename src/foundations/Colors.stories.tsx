import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Colors",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "UX4G semantic colour tokens. Each swatch is backed by a CSS variable that re-points across the Light / Dark / High-contrast themes — switch the theme from the toolbar to preview. Brand primary is `#613AF5`.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

interface Swatch {
  name: string;
  className: string;
  text?: string;
}

function SwatchGrid({ title, items }: { title: string; items: Swatch[] }) {
  return (
    <section className="mb-8">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((s) => (
          <div key={s.name} className="overflow-hidden rounded-lg border">
            <div
              className={`flex h-20 items-end p-2 text-xs font-medium ${s.className} ${s.text ?? "text-white"}`}
            >
              {s.name}
            </div>
            <div className="bg-card px-2 py-1.5 font-mono text-[11px] text-muted-foreground">
              {s.className}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const SEMANTIC: Swatch[] = [
  { name: "primary", className: "bg-primary" },
  { name: "secondary", className: "bg-secondary" },
  { name: "success", className: "bg-success" },
  { name: "info", className: "bg-info" },
  { name: "warning", className: "bg-warning" },
  { name: "destructive", className: "bg-destructive" },
  { name: "foreground", className: "bg-foreground" },
  { name: "muted", className: "bg-muted", text: "text-foreground" },
];

const SUBTLE: Swatch[] = [
  { name: "success-subtle", className: "bg-success-subtle", text: "text-success" },
  { name: "info-subtle", className: "bg-info-subtle", text: "text-info" },
  { name: "warning-subtle", className: "bg-warning-subtle", text: "text-warning" },
  { name: "destructive-subtle", className: "bg-destructive-subtle", text: "text-destructive" },
];

const GRAY: Swatch[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map(
  (n) => ({
    name: `gray-${n}`,
    className: `bg-gray-${n}`,
    text: n >= 400 ? "text-white" : "text-foreground",
  }),
);

export const Palette: Story = {
  render: () => (
    <div className="p-6">
      <SwatchGrid title="Semantic" items={SEMANTIC} />
      <SwatchGrid title="Subtle surfaces" items={SUBTLE} />
      <SwatchGrid title="Neutral ramp" items={GRAY} />
    </div>
  ),
};
