import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { FeedbackWidget } from "./Feedback";
import * as stories from "./Feedback.stories";

const { Playground } = composeStories(stories);

describe("FeedbackWidget", () => {
  it("renders five star rating buttons", () => {
    render(<Playground />);
    expect(screen.getByRole("radio", { name: "1 star" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "5 stars" })).toBeInTheDocument();
  });

  it("clicking a star sets the rating (aria-checked)", async () => {
    render(<FeedbackWidget />);
    const four = screen.getByRole("radio", { name: "4 stars" });
    await userEvent.click(four);
    expect(four).toHaveAttribute("aria-checked", "true");
  });

  it("submitting without a rating shows the zod error", async () => {
    const onSubmit = vi.fn();
    render(<FeedbackWidget onSubmit={onSubmit} />);
    await userEvent.click(
      screen.getByRole("button", { name: /submit feedback/i }),
    );
    expect(await screen.findByText("Please select a rating")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submitting with a rating calls onSubmit and shows thank-you", async () => {
    const onSubmit = vi.fn();
    render(<FeedbackWidget onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole("radio", { name: "5 stars" }));
    await userEvent.click(
      screen.getByRole("button", { name: /submit feedback/i }),
    );
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ rating: 5 }),
    );
    expect(await screen.findByText("Thank you!")).toBeInTheDocument();
  });
});
