import type { Meta, StoryObj } from "@storybook/react-vite";
import { Landmark } from "lucide-react";
import { Button } from "@/components/Button/Button";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarToggle,
} from "./Navbar";

const meta = {
  title: "Components/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "UX4G **Navbar** — a native responsive top navigation bar. Brand on the left, links in `NavbarContent`, optional right-aligned actions. On narrow screens the `NavbarToggle` hamburger opens a collapsible menu and toggles `aria-expanded`.",
      },
    },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

const links = ["Home", "Schemes", "Services", "About"];

export const Playground: Story = {
  render: (args) => (
    <Navbar {...args}>
      <NavbarBrand href="#">
        <Landmark className="size-5 text-primary" /> UX4G Portal
      </NavbarBrand>
      <NavbarToggle />
      <NavbarContent>
        {links.map((l, i) => (
          <NavbarItem key={l} href="#" active={i === 0}>
            {l}
          </NavbarItem>
        ))}
      </NavbarContent>
    </Navbar>
  ),
};

export const WithActions: Story = {
  render: (args) => (
    <Navbar {...args}>
      <NavbarBrand href="#">
        <Landmark className="size-5 text-primary" /> UX4G Portal
      </NavbarBrand>
      <NavbarToggle />
      <NavbarContent>
        {links.map((l, i) => (
          <NavbarItem key={l} href="#" active={i === 0}>
            {l}
          </NavbarItem>
        ))}
        <div className="mt-2 flex gap-2 md:ml-auto md:mt-0">
          <Button variant="ghost" size="sm">
            Login
          </Button>
          <Button size="sm">Register</Button>
        </div>
      </NavbarContent>
    </Navbar>
  ),
};

export const Mobile: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: (args) => (
    <div className="max-w-sm border border-border">
      <Navbar {...args}>
        <NavbarBrand href="#">
          <Landmark className="size-5 text-primary" /> UX4G
        </NavbarBrand>
        <NavbarToggle />
        <NavbarContent>
          {links.map((l, i) => (
            <NavbarItem key={l} href="#" active={i === 0}>
              {l}
            </NavbarItem>
          ))}
        </NavbarContent>
      </Navbar>
    </div>
  ),
};
