import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { Button } from "./Button";
import * as stories from "./Button.stories";

const { Playground, AsLink } = composeStories(stories);

describe("Button", () => {
  it("renders default story with accessible role", () => {
    render(<Playground />);
    expect(screen.getByRole("button", { name: "Button" })).toBeInTheDocument();
  });

  it("defaults to type=button", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("fires onClick when pressed", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Disabled</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Disabled" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders as an anchor with asChild", () => {
    render(<AsLink />);
    const link = screen.getByRole("link", { name: "Visit UX4G" });
    expect(link).toHaveAttribute("href", "https://ux4g.gov.in");
  });

  it("applies tone + variant classes", () => {
    render(
      <Button tone="danger" variant="outline">
        Delete
      </Button>,
    );
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("border-destructive");
  });
});
