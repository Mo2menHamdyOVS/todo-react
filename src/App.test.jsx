import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const DATA = [
  { id: "todo-0", name: "Eat", completed: true },
  { id: "todo-1", name: "Sleep", completed: false },
];

afterEach(cleanup);

function taskNames() {
  const list = screen.getByRole("list");
  return within(list)
    .getAllByRole("listitem")
    .map((item) => item.querySelector(".todo-label").textContent);
}

describe("App", () => {
  it("adds a task", async () => {
    const user = userEvent.setup();
    render(<App tasks={DATA} />);

    await user.type(screen.getByLabelText("What needs to be done?"), "Code");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(taskNames()).toEqual(["Eat", "Sleep", "Code"]);
    expect(screen.getByRole("heading", { name: "3 tasks remaining" })).toBeTruthy();
    expect(screen.getByLabelText("What needs to be done?").value).toBe("");
  });

  it("edits a task's name", async () => {
    const user = userEvent.setup();
    render(<App tasks={DATA} />);

    await user.click(screen.getByRole("button", { name: "Edit Sleep" }));
    await user.type(screen.getByLabelText("New name for Sleep"), "Nap");
    await user.click(screen.getByRole("button", { name: "Save new name for Sleep" }));

    expect(taskNames()).toEqual(["Eat", "Nap"]);
    expect(screen.getByRole("button", { name: "Edit Nap" })).toBeTruthy();
  });

  it("deletes a task", async () => {
    const user = userEvent.setup();
    render(<App tasks={DATA} />);

    await user.click(screen.getByRole("button", { name: "Delete Eat" }));

    expect(taskNames()).toEqual(["Sleep"]);
    expect(screen.getByRole("heading", { name: "1 task remaining" })).toBeTruthy();
  });
});
