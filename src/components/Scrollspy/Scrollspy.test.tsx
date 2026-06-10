import { describe, it, expect } from "vitest";
import { render, screen, renderHook } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { useScrollspy } from "./Scrollspy";
import * as stories from "./Scrollspy.stories";

const { Playground } = composeStories(stories);

describe("useScrollspy", () => {
  it("returns the first id initially", () => {
    const { result } = renderHook(() =>
      useScrollspy(["alpha", "beta", "gamma"]),
    );
    expect(result.current).toBe("alpha");
  });

  it("returns an empty string when given no sections", () => {
    const { result } = renderHook(() => useScrollspy([]));
    expect(result.current).toBe("");
  });
});

describe("Scrollspy", () => {
  it("renders a navigation landmark", () => {
    render(<Playground />);
    expect(
      screen.getByRole("navigation", { name: "Section navigation" }),
    ).toBeInTheDocument();
  });

  it("renders a link per section with the correct href", () => {
    render(<Playground />);
    const intro = screen.getByRole("link", { name: "Introduction" });
    expect(intro).toHaveAttribute("href", "#introduction");
    expect(screen.getByRole("link", { name: "API Reference" })).toHaveAttribute(
      "href",
      "#api",
    );
  });

  it("marks the first link active initially", () => {
    render(<Playground />);
    expect(
      screen.getByRole("link", { name: "Introduction" }),
    ).toHaveAttribute("aria-current", "true");
  });
});
