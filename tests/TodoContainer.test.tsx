import React from "react";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import TodoContainer from "../src/components/TodoContainer";
import "@testing-library/jest-dom/vitest";

const mockPrompt = vi.spyOn(window, "prompt");
const mockAlert = vi.spyOn(window, "alert");

describe("Tests the TodoContainer component", () => {
  it("renders the component correctly", () => {
    const { getByRole, getByText } = render(<TodoContainer />);

    const deleteBtn = getByRole("button", { name: /delete all todos/i });

    expect(getByText(/no todos yet./i)).toBeInTheDocument();
    expect(getByRole("button", { name: /add todo/i })).toBeInTheDocument();
    expect(deleteBtn).toBeInTheDocument();
    expect(deleteBtn).toBeDisabled();
  });

  it("add todo button works successfully when user input is valid", async () => {
    mockPrompt.mockReturnValue("First todo");
    const user = userEvent.setup();

    const { getByRole, getByText } = render(<TodoContainer />);

    const addTodoButton = getByRole("button", { name: /add todo/i });
    const deleteAllTodosButton = getByRole("button", {
      name: /delete all todos/i,
    });

    await user.click(addTodoButton);

    expect(addTodoButton).toBeInTheDocument();
    expect(deleteAllTodosButton).toBeInTheDocument();
    expect(deleteAllTodosButton).toBeEnabled();
    expect(getByText("First todo")).toBeInTheDocument();
  });

  it("sends alert when user input is invalid", async () => {
    const user = userEvent.setup();
    mockPrompt.mockReturnValue("");
    const { getByText } = render(<TodoContainer />);

    await user.click(getByText("Add Todo"));

    expect(getByText("No todos yet.")).toBeInTheDocument();
    expect(mockAlert).toHaveBeenCalledWith("Enter a valid message");

    mockPrompt.mockReturnValue(null);
    expect(getByText("No todos yet.")).toBeInTheDocument();
  });

  it("deletes todos when user's input is right ", async () => {
    mockPrompt.mockReturnValue("Second todo");
    const { getByRole, getByText, queryByText } = render(<TodoContainer />);
    const user = userEvent.setup();
    const addTodoButton = getByRole("button", { name: /add todo/i });

    await user.click(addTodoButton);
    expect(getByText("Second todo")).toBeInTheDocument();

    mockPrompt.mockReturnValue("y");

    const deleteAllTodosButton = getByRole("button", {
      name: /delete all todos/i,
    });

    await user.click(deleteAllTodosButton);
    expect(queryByText("Second todo")).not.toBeInTheDocument();
  });

  it("doesn't delete todo when user enters wrong input ", async () => {
    mockPrompt.mockReturnValue("Third todo");
    const { getByRole, getByText, queryByText } = render(<TodoContainer />);
    const user = userEvent.setup();
    const addTodoButton = getByRole("button", { name: /add todo/i });

    await user.click(addTodoButton);
    expect(getByText("Third todo")).toBeInTheDocument();

    mockPrompt.mockReturnValue("n");

    const deleteAllTodosButton = getByRole("button", {
      name: /delete all todos/i,
    });

    await user.click(deleteAllTodosButton);
    expect(queryByText("Third todo")).toBeInTheDocument();

    mockPrompt.mockReturnValue(null);
    expect(queryByText("Third todo")).toBeInTheDocument();
  });
});
