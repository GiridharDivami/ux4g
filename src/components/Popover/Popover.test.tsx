import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Popover.stories";

const { Playground } = composeStories(stories);

describe("Popover", () => {
  it("hides content initially", () => {
    render(<Playground />);
    expect(screen.queryByText(/this is a popover/i)).not.toBeInTheDocument();
  });

  it("reveals content when the trigger is clicked", async () => {
    render(<Playground />);
    await userEvent.click(screen.getByRole("button", { name: /open popover/i }));
    expect(
      await screen.findByText(/this is a popover/i),
    ).toBeInTheDocument();
  });

  it("exposes the trigger with aria-haspopup", () => {
    render(<Playground />);
    expect(screen.getByRole("button", { name: /open popover/i })).toHaveAttribute(
      "aria-haspopup",
      "dialog",
    );
  });
});
