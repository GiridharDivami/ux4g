import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { Search } from "./Search";
import * as stories from "./Search.stories";

const { Playground, WithClear } = composeStories(stories);

describe("Search", () => {
  it("renders a search role region with a searchbox", () => {
    render(<Playground />);
    expect(screen.getByRole("search")).toBeInTheDocument();
    expect(screen.getByRole("searchbox", { name: "Search" })).toBeInTheDocument();
  });

  it("typing and submitting fires onSearch with the value", async () => {
    const onSearch = vi.fn();
    render(<Search onSearch={onSearch} label="Find" />);
    const box = screen.getByRole("searchbox", { name: "Find" });
    await userEvent.type(box, "passport{enter}");
    expect(onSearch).toHaveBeenCalledWith("passport");
  });

  it("clear button empties the value and fires onClear", async () => {
    const onClear = vi.fn();
    render(<Search defaultValue="hello" onClear={onClear} label="Find" />);
    const box = screen.getByRole<HTMLInputElement>("searchbox", { name: "Find" });
    expect(box.value).toBe("hello");
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(box.value).toBe("");
    expect(onClear).toHaveBeenCalledOnce();
  });

  it("clear button is hidden when there is no text", () => {
    render(<Search label="Find" />);
    expect(
      screen.queryByRole("button", { name: "Clear search" }),
    ).not.toBeInTheDocument();
  });

  it("prefilled story shows the clear button", () => {
    render(<WithClear />);
    expect(
      screen.getByRole("button", { name: "Clear search" }),
    ).toBeInTheDocument();
  });
});
