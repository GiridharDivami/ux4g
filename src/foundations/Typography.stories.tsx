import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Typography",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "UX4G uses **Noto Sans** across the system for broad Indic-script support. The scale below maps Tailwind text utilities to UX4G's Heading / Subheading / Label / Body roles.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const SCALE = [
  { role: "Display", cls: "text-5xl font-bold", sample: "Digital India" },
  { role: "Heading 1", cls: "text-4xl font-bold", sample: "Government Services" },
  { role: "Heading 2", cls: "text-3xl font-semibold", sample: "Citizen Portal" },
  { role: "Heading 3", cls: "text-2xl font-semibold", sample: "Apply for Services" },
  { role: "Subheading", cls: "text-xl font-medium", sample: "Section subtitle" },
  { role: "Body Large", cls: "text-lg", sample: "Accessible, inclusive content for every citizen." },
  { role: "Body", cls: "text-base", sample: "The quick brown fox jumps over the lazy dog." },
  { role: "Label", cls: "text-sm font-medium", sample: "Form field label" },
  { role: "Caption", cls: "text-xs text-muted-foreground", sample: "Helper / caption text" },
];

export const TypeScale: Story = {
  render: () => (
    <div className="space-y-6 p-6">
      {SCALE.map((t) => (
        <div
          key={t.role}
          className="flex flex-col gap-1 border-b pb-4 sm:flex-row sm:items-baseline sm:gap-6"
        >
          <div className="w-32 shrink-0 font-mono text-xs text-muted-foreground">
            <div>{t.role}</div>
            <div>{t.cls}</div>
          </div>
          <div className={t.cls}>{t.sample}</div>
        </div>
      ))}
    </div>
  ),
};

export const Weights: Story = {
  render: () => (
    <div className="space-y-3 p-6 text-2xl">
      {[
        ["font-light", "Light 300"],
        ["font-normal", "Regular 400"],
        ["font-medium", "Medium 500"],
        ["font-semibold", "Semibold 600"],
        ["font-bold", "Bold 700"],
      ].map(([cls, label]) => (
        <p key={cls} className={cls}>
          {label} — Noto Sans
        </p>
      ))}
    </div>
  ),
};
