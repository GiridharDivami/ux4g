import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toaster, toast } from "./Toast";

function Fixture() {
  return (
    <>
      <Toaster />
      <button type="button" onClick={() => toast.success("Saved")}>
        Save
      </button>
    </>
  );
}

describe("Toast", () => {
  it("shows a success toast after the action fires", async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Saved")).toBeInTheDocument();
  });
});
