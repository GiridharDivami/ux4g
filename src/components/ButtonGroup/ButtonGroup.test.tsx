import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./ButtonGroup.stories";

const { Playground, Vertical } = composeStories(stories);

describe("ButtonGroup", () => {
  it("renders with role=group and an accessible name", () => {
    render(<Playground />);
    expect(
      screen.getByRole("group", { name: "Text actions" }),
    ).toBeInTheDocument();
  });

  it("renders all child buttons", () => {
    render(<Playground />);
    const group = screen.getByRole("group", { name: "Text actions" });
    expect(within(group).getAllByRole("button")).toHaveLength(3);
  });

  it("reflects the orientation via data attribute and class", () => {
    render(<Vertical />);
    const group = screen.getByRole("group", { name: "Vertical actions" });
    expect(group).toHaveAttribute("data-orientation", "vertical");
    expect(group.className).toContain("flex-col");
  });
});
