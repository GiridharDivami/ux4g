import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { Textarea } from "./Textarea";
import * as stories from "./Textarea.stories";

const { WithValidation } = composeStories(stories);

describe("Textarea", () => {
  it("accepts typed text", async () => {
    render(<Textarea placeholder="msg" />);
    const ta = screen.getByPlaceholderText("msg");
    await userEvent.type(ta, "Hello UX4G");
    expect(ta).toHaveValue("Hello UX4G");
  });

  it("can be disabled", () => {
    render(<Textarea disabled placeholder="x" />);
    expect(screen.getByPlaceholderText("x")).toBeDisabled();
  });

  it("respects the rows attribute", () => {
    render(<Textarea rows={6} placeholder="x" />);
    expect(screen.getByPlaceholderText("x")).toHaveAttribute("rows", "6");
  });

  it("shows a zod validation message when too short", async () => {
    render(<WithValidation />);
    await userEvent.type(screen.getByRole("textbox"), "short");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(
      await screen.findByText("Feedback must be at least 10 characters"),
    ).toBeInTheDocument();
  });

  it("sets aria-invalid when the field errors", async () => {
    render(<WithValidation />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(
      await screen.findByText("Feedback must be at least 10 characters"),
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });
});
