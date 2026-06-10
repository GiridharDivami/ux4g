import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Modal.stories";

const { Playground, FormInModal } = composeStories(stories);

describe("Modal", () => {
  it("is closed initially and opens on trigger click", async () => {
    const user = userEvent.setup();
    render(<Playground />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Delete project" }),
    ).toBeInTheDocument();
  });

  it("closes when the X close button is clicked", async () => {
    const user = userEvent.setup();
    render(<Playground />);

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders a form inside the dialog when opened", async () => {
    const user = userEvent.setup();
    render(<FormInModal />);

    await user.click(screen.getByRole("button", { name: "Edit profile" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveValue(
      "giridhar@divami.com",
    );
  });
});
