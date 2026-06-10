import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { Skeleton, SkeletonText, SkeletonCard } from "./Placeholders";
import * as stories from "./Placeholders.stories";

const { Card } = composeStories(stories);

describe("Skeleton", () => {
  it("renders a decorative block with data-slot and aria-hidden", () => {
    const { container } = render(<Skeleton />);
    const el = container.querySelector('[data-slot="skeleton"]')!;
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("aria-hidden", "true");
  });

  it("applies the pulse animation by default", () => {
    const { container } = render(<Skeleton />);
    expect(container.querySelector('[data-slot="skeleton"]')!.className).toContain("animate-pulse");
  });

  it("respects the requested line count in SkeletonText", () => {
    const { container } = render(<SkeletonText lines={5} />);
    expect(container.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(5);
  });

  it("hides the SkeletonCard wrapper from assistive tech", () => {
    const { container } = render(<SkeletonCard />);
    expect(container.querySelector('[data-slot="skeleton-card"]')).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("renders the Card story", () => {
    render(<Card />);
    expect(document.querySelector('[data-slot="skeleton-card"]')).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
