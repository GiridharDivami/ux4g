import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { ListGroup, ListGroupItem } from "./ListGroup";
import * as stories from "./ListGroup.stories";

const { Playground, ActiveDisabled, WithBadges } = composeStories(stories);

describe("ListGroup", () => {
  it("renders items as a list", () => {
    render(<Playground />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("marks the active item with aria-current", () => {
    render(<ActiveDisabled />);
    const active = screen.getByText("Active item").closest("li")!;
    expect(active).toHaveAttribute("aria-current", "true");
  });

  it("renders a disabled item as non-interactive", () => {
    render(<ActiveDisabled />);
    const disabled = screen.getByText("Disabled item").closest("li")!;
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    expect(disabled.className).toContain("pointer-events-none");
  });

  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <ListGroup>
        <ListGroupItem disabled onClick={onClick}>
          Item
        </ListGroupItem>
      </ListGroup>,
    );
    await userEvent.click(screen.getByText("Item"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("becomes role=button with an onClick handler", async () => {
    const onClick = vi.fn();
    render(
      <ListGroup>
        <ListGroupItem onClick={onClick}>Clickable</ListGroupItem>
      </ListGroup>,
    );
    const item = screen.getByRole("button", { name: "Clickable" });
    await userEvent.click(item);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders trailing content (badge)", () => {
    render(<WithBadges />);
    expect(screen.getByText("14")).toBeInTheDocument();
  });
});
