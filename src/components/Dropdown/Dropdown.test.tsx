import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./Dropdown";
import * as stories from "./Dropdown.stories";

const { Playground, WithCheckboxes } = composeStories(stories);

describe("Dropdown", () => {
  it("opens the menu and shows its items on trigger click", async () => {
    const user = userEvent.setup();
    render(<Playground />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /open menu/i }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: /profile/i }),
    ).toBeInTheDocument();
  });

  it("fires onSelect when an item is clicked", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={onSelect}>Action</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(screen.getByRole("menuitem", { name: "Action" }));
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it("renders checkbox and radio items with correct roles", async () => {
    const user = userEvent.setup();
    render(<WithCheckboxes />);

    await user.click(screen.getByRole("button", { name: "View options" }));
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Status Bar" }),
    ).toBeChecked();
    expect(
      screen.getByRole("menuitemradio", { name: "Bottom" }),
    ).toBeChecked();
  });
});
