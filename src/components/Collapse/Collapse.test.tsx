import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Collapse.stories";

const { Playground, DefaultOpen } = composeStories(stories);

describe("Collapse", () => {
  it("toggles content visibility when the trigger is clicked", async () => {
    render(<Playground />);
    const trigger = screen.getByRole("button", { name: /toggle details/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(/additional information/i)).not.toBeInTheDocument();

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/additional information/i)).toBeInTheDocument();
  });

  it("renders open by default with defaultOpen", () => {
    render(<DefaultOpen />);
    expect(
      screen.getByRole("button", { name: /toggle details/i }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/starts expanded/i)).toBeInTheDocument();
  });
});
