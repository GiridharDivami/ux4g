import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { CloseButton } from "./CloseButton";
import * as stories from "./CloseButton.stories";

const { Playground } = composeStories(stories);

describe("CloseButton", () => {
  it("defaults to an aria-label of \"Close\"", () => {
    render(<Playground />);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("allows overriding the aria-label", () => {
    render(<CloseButton aria-label="Dismiss notification" />);
    expect(
      screen.getByRole("button", { name: "Dismiss notification" }),
    ).toBeInTheDocument();
  });

  it("fires onClick when pressed", async () => {
    const onClick = vi.fn();
    render(<CloseButton onClick={onClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("applies the size variant class", () => {
    render(<CloseButton size="lg" />);
    expect(screen.getByRole("button").className).toContain("size-10");
  });
});
