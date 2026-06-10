import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";
import * as stories from "./RadioGroup.stories";

// jsdom lacks ResizeObserver, which Radix's indicator measures with.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const { Disabled, WithValidation } = composeStories(stories);

describe("RadioGroup", () => {
  it("renders radio options", () => {
    render(
      <RadioGroup defaultValue="a">
        <RadioGroupItem value="a" aria-label="a" />
        <RadioGroupItem value="b" aria-label="b" />
      </RadioGroup>,
    );
    expect(screen.getAllByRole("radio")).toHaveLength(2);
  });

  it("selects an option on click", async () => {
    render(
      <RadioGroup>
        <RadioGroupItem value="a" aria-label="a" />
        <RadioGroupItem value="b" aria-label="b" />
      </RadioGroup>,
    );
    const second = screen.getByRole("radio", { name: "b" });
    await userEvent.click(second);
    expect(second).toBeChecked();
  });

  it("disables all items when the group is disabled", () => {
    render(<Disabled />);
    for (const radio of screen.getAllByRole("radio")) {
      expect(radio).toBeDisabled();
    }
  });

  it("shows a zod validation message when nothing is selected", async () => {
    render(<WithValidation />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(
      await screen.findByText("Please select a contact method"),
    ).toBeInTheDocument();
  });
});
