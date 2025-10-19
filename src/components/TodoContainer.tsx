import { useState } from "react";
import Todos from "./Todos";

export type Todo = { name: string; id: string };

const TodoContainer: React.FC = () => {
  const [todos, setTodos] = useState<Array<Todo>>([]);

  const addTodo = () => {
    const message = prompt("Enter a todo message");

    if (!message || !message.trim().length) {
      alert("Enter a valid message");
      return;
    }

    setTodos((t) => [...t, { name: message, id: crypto.randomUUID() }]);
  };

  const deleteTodo = (id: string) => {
    setTodos((t) => t.filter((i) => i.id !== id));
  };

  const deleteAllTodos = () => {
    const confirm = prompt(
      "Are you sure you want to delete all todos? (Enter Y/N)"
    );
    if (!confirm || confirm.trim().toLowerCase() !== "y") return;
    setTodos([]);
  };

  return (
    <div className="space-y-10">
      <Todos todos={todos} onDeleteTodo={deleteTodo} />
      <section
        id="cta-bittons"
        className="flex flex-row gap-x-5 justify-center"
      >
        <button onClick={addTodo}>Add Todo</button>
        <button
          disabled={todos.length < 1}
          onClick={deleteAllTodos}
          style={{ backgroundColor: "red" }}
        >
          Delete all todos
        </button>
      </section>
    </div>
  );
};

export default TodoContainer;
