import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/components/Button/Button";
import { Toaster, toast } from "./Toast";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Themed **Toaster** built on [sonner](https://sonner.emilkowal.ski/). Mount `<Toaster/>` once near the app root, then fire notifications imperatively with the re-exported `toast()` helper (`toast.success`, `toast.error`, etc.). Styled with UX4G tokens and positioned bottom-right.",
      },
    },
  },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Toaster />
      <Button variant="outline" onClick={() => toast("Event has been created")}>
        Default
      </Button>
      <Button
        tone="success"
        onClick={() =>
          toast.success("Profile saved", {
            description: "Your changes are live.",
          })
        }
      >
        Success
      </Button>
      <Button
        tone="danger"
        onClick={() =>
          toast.error("Something went wrong", {
            description: "Please try again later.",
          })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("File deleted", {
            description: "report.pdf was removed.",
            action: { label: "Undo", onClick: () => toast("Restored") },
          })
        }
      >
        With action
      </Button>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Toaster />
      <Button variant="outline" onClick={() => toast("Plain message")}>
        Default
      </Button>
      <Button
        tone="success"
        onClick={() => toast.success("Saved successfully")}
      >
        Success
      </Button>
      <Button tone="danger" onClick={() => toast.error("Failed to save")}>
        Error
      </Button>
      <Button tone="info" onClick={() => toast.info("New update available")}>
        Info
      </Button>
      <Button
        tone="warning"
        onClick={() => toast.warning("Storage almost full")}
      >
        Warning
      </Button>
    </div>
  ),
};
