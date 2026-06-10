import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Navbar.stories";

const { Playground, Mobile } = composeStories(stories);

describe("Navbar", () => {
  it("renders the brand and navigation links", () => {
    render(<Playground />);
    expect(screen.getByText("UX4G Portal")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Schemes" })).toBeInTheDocument();
  });

  it("marks the active item with aria-current=page", () => {
    render(<Playground />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("toggles the mobile menu and flips aria-expanded", async () => {
    render(<Mobile />);
    const toggle = screen.getByRole("button", { name: /toggle navigation menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
