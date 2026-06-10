import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Breadcrumb.stories";

const { Playground, WithEllipsis } = composeStories(stories);

describe("Breadcrumb", () => {
  it("renders a navigation landmark labelled breadcrumb", () => {
    render(<Playground />);
    expect(
      screen.getByRole("navigation", { name: "breadcrumb" }),
    ).toBeInTheDocument();
  });

  it("marks the last item as the current page", () => {
    render(<Playground />);
    const current = screen.getByText("Eligibility");
    expect(current).toHaveAttribute("aria-current", "page");
  });

  it("renders links for non-current items", () => {
    render(<Playground />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "#",
    );
  });

  it("renders an ellipsis with accessible label", () => {
    render(<WithEllipsis />);
    expect(screen.getByText("More")).toBeInTheDocument();
  });
});
