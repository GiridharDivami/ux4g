import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import { Alert } from "./Alert";
import * as stories from "./Alert.stories";

const { Playground, Dismissible } = composeStories(stories);

describe("Alert", () => {
  it("renders with role=alert", () => {
    render(<Playground />);
    expect(screen.getByRole("alert")).toHaveTextContent("Heads up!");
  });

  it("hides after dismiss is clicked", async () => {
    render(<Dismissible />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /dismiss/i }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("omits the icon when icon=false", () => {
    const { container } = render(
      <Alert tone="warning" icon={false}>
        No icon
      </Alert>,
    );
    expect(container.querySelector("svg")).toBeNull();
  });
});
