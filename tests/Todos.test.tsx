import React from "react";
import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Todos from "../src/components/Todos";

describe("Todos component", () => {
  it("should render fallback text if todos array is empty", () => {
    const { getByText } = render(<Todos todos={[]} onDeleteTodo={() => {}} />);
    expect(getByText(/no todos yet./i)).toBeInTheDocument();
  });

  it("should render items correctly when todos is not empty", () => {
    const todos = [
      { id: "1", name: "Firt todo" },
      { id: "2", name: "Second todo" },
    ];
    const { getByText, getAllByRole, getByRole } = render(
      <Todos todos={todos} onDeleteTodo={() => {}} />
    );

    const listItems = getAllByRole("listitem");
    const deleteButtons = getAllByRole("button", { name: /delete todo/i });

    todos.forEach((todo) => expect(getByText(todo.name)).toBeInTheDocument());
    expect(getByRole("list")).toBeInTheDocument();
    expect(listItems).toHaveLength(2);
    expect(deleteButtons).toHaveLength(todos.length);
  });

  it("calls on onDeleteTodo correctly", async () => {
    const mockDelete = vi.fn();
    const user = userEvent.setup();
    const todos = [
      {
        name: "todo 1",
        id: "1",
      },
    ];

    const { getByRole } = render(
      <Todos todos={todos} onDeleteTodo={mockDelete} />
    );
    const button = getByRole("button");

    await user.click(button);

    expect(mockDelete).toHaveBeenCalledTimes(1);
    expect(mockDelete).toHaveBeenCalledWith("1");
  });
});
