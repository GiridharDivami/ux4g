import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Offcanvas.stories";

const { Playground, WithForm } = composeStories(stories);

describe("Offcanvas", () => {
  it("opens on trigger click and closes via the Close button", async () => {
    const user = userEvent.setup();
    render(<Playground />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("applies the requested side class to the content", async () => {
    const user = userEvent.setup();
    render(<Playground />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const content = screen.getByRole("dialog");
    expect(content.className).toContain("right-0");
  });

  it("renders form fields inside the panel", async () => {
    const user = userEvent.setup();
    render(<WithForm />);

    await user.click(screen.getByRole("button", { name: "Edit profile" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("Giridhar");
  });
});
