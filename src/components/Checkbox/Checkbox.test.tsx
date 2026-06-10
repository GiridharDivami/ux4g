import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox";
import * as stories from "./Checkbox.stories";

// jsdom lacks ResizeObserver, which Radix's indicator measures with.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const { WithValidation } = composeStories(stories);

describe("Checkbox", () => {
  it("renders a checkbox role", () => {
    render(<Checkbox aria-label="agree" />);
    expect(screen.getByRole("checkbox", { name: "agree" })).toBeInTheDocument();
  });

  it("toggles checked state on click", async () => {
    render(<Checkbox aria-label="agree" />);
    const box = screen.getByRole("checkbox", { name: "agree" });
    expect(box).toHaveAttribute("data-state", "unchecked");
    await userEvent.click(box);
    expect(box).toHaveAttribute("data-state", "checked");
  });

  it("can be disabled", () => {
    render(<Checkbox aria-label="agree" disabled />);
    expect(screen.getByRole("checkbox", { name: "agree" })).toBeDisabled();
  });

  it("supports the indeterminate state", () => {
    render(<Checkbox aria-label="agree" checked="indeterminate" />);
    expect(screen.getByRole("checkbox", { name: "agree" })).toHaveAttribute(
      "data-state",
      "indeterminate",
    );
  });

  it("shows a zod validation message when terms are not accepted", async () => {
    render(<WithValidation />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(
      await screen.findByText("You must accept the terms to continue"),
    ).toBeInTheDocument();
  });

  it("passes validation once the box is checked", async () => {
    render(<WithValidation />);
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(
      screen.queryByText("You must accept the terms to continue"),
    ).not.toBeInTheDocument();
  });
});
