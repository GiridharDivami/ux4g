import type { Meta, StoryObj } from "@storybook/react-vite";
import { Home, Settings, User } from "lucide-react";
import { Button } from "@/components/Button/Button";
import {
  Offcanvas,
  OffcanvasClose,
  OffcanvasContent,
  OffcanvasDescription,
  OffcanvasFooter,
  OffcanvasHeader,
  OffcanvasTitle,
  OffcanvasTrigger,
} from "./Offcanvas";

const meta = {
  title: "Components/Offcanvas",
  component: Offcanvas,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Slide-in side panel (offcanvas / sheet) built on Radix Dialog. `OffcanvasContent` accepts a `side` variant (left / right / top / bottom) with directional slide animations. Useful for navigation menus, filters and contextual forms.",
      },
    },
  },
} satisfies Meta<typeof Offcanvas>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Offcanvas>
      <OffcanvasTrigger asChild>
        <Button>Open menu</Button>
      </OffcanvasTrigger>
      <OffcanvasContent side="right">
        <OffcanvasHeader>
          <OffcanvasTitle>Navigation</OffcanvasTitle>
          <OffcanvasDescription>
            Jump to any section of the application.
          </OffcanvasDescription>
        </OffcanvasHeader>
        <nav className="flex flex-col gap-1">
          <a
            href="#"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted"
          >
            <Home className="size-4" /> Home
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted"
          >
            <User className="size-4" /> Profile
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted"
          >
            <Settings className="size-4" /> Settings
          </a>
        </nav>
        <OffcanvasFooter>
          <OffcanvasClose asChild>
            <Button variant="outline" tone="secondary">
              Close menu
            </Button>
          </OffcanvasClose>
        </OffcanvasFooter>
      </OffcanvasContent>
    </Offcanvas>
  ),
};

export const Sides: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(["left", "right", "top", "bottom"] as const).map((side) => (
        <Offcanvas key={side}>
          <OffcanvasTrigger asChild>
            <Button variant="outline">{side}</Button>
          </OffcanvasTrigger>
          <OffcanvasContent side={side}>
            <OffcanvasHeader>
              <OffcanvasTitle>Side: {side}</OffcanvasTitle>
              <OffcanvasDescription>
                This panel slides in from the {side}.
              </OffcanvasDescription>
            </OffcanvasHeader>
            <OffcanvasFooter>
              <OffcanvasClose asChild>
                <Button>Done</Button>
              </OffcanvasClose>
            </OffcanvasFooter>
          </OffcanvasContent>
        </Offcanvas>
      ))}
    </div>
  ),
};

export const WithForm: Story = {
  render: () => (
    <Offcanvas>
      <OffcanvasTrigger asChild>
        <Button>Edit profile</Button>
      </OffcanvasTrigger>
      <OffcanvasContent side="right">
        <OffcanvasHeader>
          <OffcanvasTitle>Edit profile</OffcanvasTitle>
          <OffcanvasDescription>
            Update your details and save when you are done.
          </OffcanvasDescription>
        </OffcanvasHeader>
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-1.5">
            <label htmlFor="oc-name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="oc-name"
              defaultValue="Giridhar"
              className="h-10 rounded-md border bg-input px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="oc-email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="oc-email"
              type="email"
              defaultValue="giridhar@divami.com"
              className="h-10 rounded-md border bg-input px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>
        </form>
        <OffcanvasFooter>
          <Button type="submit">Save changes</Button>
          <OffcanvasClose asChild>
            <Button variant="outline" tone="secondary">
              Cancel
            </Button>
          </OffcanvasClose>
        </OffcanvasFooter>
      </OffcanvasContent>
    </Offcanvas>
  ),
};
