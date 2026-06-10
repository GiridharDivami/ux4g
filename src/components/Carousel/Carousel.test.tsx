import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Carousel.stories";

const { Playground, WithDots } = composeStories(stories);

describe("Carousel", () => {
  it("renders a carousel region with slides", () => {
    render(<Playground />);
    expect(
      screen.getByRole("region", { name: "Carousel" }),
    ).toBeInTheDocument();
    // each CarouselItem is role=group / roledescription=slide
    const slides = screen
      .getAllByRole("group")
      .filter((el) => el.getAttribute("aria-roledescription") === "slide");
    expect(slides.length).toBe(5);
  });

  it("renders Previous and Next controls", () => {
    render(<Playground />);
    expect(
      screen.getByRole("button", { name: "Previous slide" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next slide" }),
    ).toBeInTheDocument();
  });

  it("clicking Next does not throw", async () => {
    render(<Playground />);
    const next = screen.getByRole("button", { name: "Next slide" });
    // embla does not fully scroll in jsdom; just assert the click is safe.
    await userEvent.click(next);
    expect(next).toBeInTheDocument();
  });

  it("renders dot indicators", () => {
    render(<WithDots />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs.length).toBe(5);
    expect(tabs[0]).toHaveAttribute("aria-label", "Go to slide 1");
  });
});
