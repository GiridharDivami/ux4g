import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Tabs.stories";

const { Playground, Pills } = composeStories(stories);

describe("Tabs", () => {
  it("shows the default panel and marks its tab selected", () => {
    render(<Playground />);
    expect(
      screen.getByRole("tab", { name: "Overview" }),
    ).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/high-level summary/i)).toBeInTheDocument();
  });

  it("switches panel and aria-selected when another tab is clicked", async () => {
    render(<Playground />);
    const eligibility = screen.getByRole("tab", { name: "Eligibility" });
    await userEvent.click(eligibility);
    expect(eligibility).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("tab", { name: "Overview" }),
    ).toHaveAttribute("aria-selected", "false");
    expect(screen.getByText(/who can apply/i)).toBeInTheDocument();
  });

  it("applies the pills variant active styles", () => {
    render(<Pills />);
    const active = screen.getByRole("tab", { name: "Overview" });
    expect(active.className).toContain("data-[state=active]:bg-background");
  });
});
