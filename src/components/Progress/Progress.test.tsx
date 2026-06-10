import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { Progress, CircularProgress } from "./Progress";
import * as stories from "./Progress.stories";

const { Playground, Indeterminate } = composeStories(stories);

describe("Progress (linear)", () => {
  it("exposes the value via aria-valuenow", () => {
    render(<Progress value={42} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "42");
  });

  it("renders label and percentage when requested", () => {
    render(<Playground />);
    expect(screen.getByText("Uploading application")).toBeInTheDocument();
    expect(screen.getByText("60%")).toBeInTheDocument();
  });

  it("omits aria-valuenow when indeterminate", () => {
    render(<Indeterminate />);
    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  });
});

describe("CircularProgress", () => {
  it("exposes the value via aria-valuenow", () => {
    render(<CircularProgress value={73} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "73");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
  });

  it("renders the centered percentage label by default", () => {
    render(<CircularProgress value={73} />);
    expect(screen.getByText("73%")).toBeInTheDocument();
  });

  it("clamps out-of-range values", () => {
    render(<CircularProgress value={150} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});
