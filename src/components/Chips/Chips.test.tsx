import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { Chip } from "./Chips";
import * as stories from "./Chips.stories";

const { Playground, Removable } = composeStories(stories);

describe("Chip", () => {
  it("renders default story label", () => {
    render(<Playground />);
    expect(screen.getByText("Chip")).toBeInTheDocument();
  });

  it("fires onRemove when the X is clicked", async () => {
    const onRemove = vi.fn();
    render(
      <Chip removable onRemove={onRemove}>
        Delhi
      </Chip>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("toggles selected via aria-pressed", async () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Chip selectable selected={false} onClick={onClick}>
        Tamil
      </Chip>,
    );
    const chip = screen.getByRole("button", { name: "Tamil" });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(chip);
    expect(onClick).toHaveBeenCalledOnce();
    rerender(
      <Chip selectable selected onClick={onClick}>
        Tamil
      </Chip>,
    );
    expect(screen.getByRole("button", { name: "Tamil" })).toHaveAttribute("aria-pressed", "true");
  });

  it("renders as a non-interactive span by default", () => {
    render(<Chip>Static</Chip>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("removes a chip from the Removable story", async () => {
    render(<Removable />);
    expect(screen.getByText("Design")).toBeInTheDocument();
    const removeButtons = screen.getAllByRole("button", { name: "Remove" });
    await userEvent.click(removeButtons[0]);
    expect(screen.queryByText("Design")).not.toBeInTheDocument();
  });
});
