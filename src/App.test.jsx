import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

const DATA = [
  { id: "todo-0", name: "Eat", completed: true },
  { id: "todo-1", name: "Sleep", completed: false },
];

function renderApp() {
  const user = userEvent.setup();
  render(<App tasks={DATA} />);
  const list = screen.getByRole("list");
  return { user, list };
}

describe("App", () => {
  it("adds a task", async () => {
    const { user, list } = renderApp();

    await user.type(
      screen.getByLabelText("What needs to be done?"),
      "Write tests",
    );
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(within(list).getByLabelText("Write tests")).toBeInTheDocument();
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    expect(
      screen.getByRole("heading", { name: "3 tasks remaining" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("What needs to be done?")).toHaveValue("");
  });

  it("edits a task", async () => {
    const { user, list } = renderApp();

    await user.click(screen.getByRole("button", { name: "Edit Sleep" }));
    const input = screen.getByLabelText("New name for Sleep");
    expect(input).toHaveFocus();
    await user.type(input, "Nap");
    await user.click(
      screen.getByRole("button", { name: "Save new name for Sleep" }),
    );

    expect(within(list).getByLabelText("Nap")).toBeInTheDocument();
    expect(within(list).queryByLabelText("Sleep")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit Nap" })).toHaveFocus();
  });

  it("deletes a task", async () => {
    const { user, list } = renderApp();

    await user.click(screen.getByRole("button", { name: "Delete Eat" }));

    expect(within(list).queryByLabelText("Eat")).not.toBeInTheDocument();
    expect(within(list).getAllByRole("listitem")).toHaveLength(1);
    expect(
      screen.getByRole("heading", { name: "1 task remaining" }),
    ).toHaveFocus();
  });
});
