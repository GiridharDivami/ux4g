import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Pagination.stories";

const { Playground, ManyPages } = composeStories(stories);

describe("Pagination", () => {
  it("exposes a pagination navigation landmark with prev/next", () => {
    render(<Playground />);
    expect(
      screen.getByRole("navigation", { name: "pagination" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /go to previous page/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /go to next page/i }),
    ).toBeInTheDocument();
  });

  it("marks the active page with aria-current=page", () => {
    render(<ManyPages />);
    expect(screen.getByRole("link", { name: "2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("moves the active page when another page link is clicked", async () => {
    render(<Playground />);
    expect(screen.getByRole("link", { name: "1" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await userEvent.click(screen.getByRole("link", { name: "3" }));
    expect(screen.getByRole("link", { name: "3" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "1" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});
