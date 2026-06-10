import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./DatePicker.stories";

const { Playground, Preselected } = composeStories(stories);

describe("DatePicker", () => {
  it("renders a trigger with the placeholder when empty", () => {
    render(<Playground />);
    expect(
      screen.getByRole("button", { name: /pick a date/i }),
    ).toBeInTheDocument();
  });

  it("opening the popover shows a calendar grid", async () => {
    render(<Playground />);
    await userEvent.click(screen.getByRole("button", { name: /pick a date/i }));
    expect(await screen.findByRole("grid")).toBeInTheDocument();
  });

  it("selecting a day updates the trigger label", async () => {
    render(<Playground />);
    await userEvent.click(screen.getByRole("button", { name: /pick a date/i }));
    const grid = await screen.findByRole("grid");
    const days = within(grid).getAllByRole("gridcell");
    const target = days.find(
      (cell) => within(cell).queryByRole("button") && cell.textContent === "15",
    );
    const button = within(target!).getByRole("button");
    await userEvent.click(button);
    expect(
      screen.queryByRole("button", { name: /pick a date/i }),
    ).not.toBeInTheDocument();
  });

  it("preselected story shows a formatted date, not the placeholder", () => {
    render(<Preselected />);
    expect(
      screen.queryByRole("button", { name: /pick a date/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/January 26th, 2026/i)).toBeInTheDocument();
  });
});
