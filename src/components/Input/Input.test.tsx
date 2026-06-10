import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { Input } from "./Input";
import * as stories from "./Input.stories";

const { WithValidation } = composeStories(stories);

describe("Input", () => {
  it("accepts typed text", async () => {
    render(<Input placeholder="name" />);
    const input = screen.getByPlaceholderText("name");
    await userEvent.type(input, "Bharat");
    expect(input).toHaveValue("Bharat");
  });

  it("can be disabled", () => {
    render(<Input disabled placeholder="x" />);
    expect(screen.getByPlaceholderText("x")).toBeDisabled();
  });

  it("shows a zod validation message on invalid submit", async () => {
    render(<WithValidation />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Email is required")).toBeInTheDocument();
  });

  it("sets aria-invalid when the field errors", async () => {
    render(<WithValidation />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Email is required")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });
});
