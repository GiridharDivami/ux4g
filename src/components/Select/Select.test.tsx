import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./Select";
import * as stories from "./Select.stories";

const { Disabled, WithValidation } = composeStories(stories);

function Basic() {
  return (
    <Select>
      <SelectTrigger aria-label="fruit">
        <SelectValue placeholder="Pick one" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="mango">Mango</SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("renders a combobox trigger with placeholder", () => {
    render(<Basic />);
    const trigger = screen.getByRole("combobox", { name: "fruit" });
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveTextContent("Pick one");
  });

  it("applies the sm size classes to the trigger", () => {
    render(
      <Select>
        <SelectTrigger size="sm" aria-label="sized">
          <SelectValue placeholder="x" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(screen.getByRole("combobox", { name: "sized" })).toHaveClass("h-8");
  });

  it("renders a disabled trigger", () => {
    render(<Disabled />);
    expect(screen.getByRole("combobox", { name: "Disabled" })).toBeDisabled();
  });

  it("shows a zod validation message when nothing is selected", async () => {
    render(<WithValidation />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(
      await screen.findByText("Please select a state"),
    ).toBeInTheDocument();
  });
});
