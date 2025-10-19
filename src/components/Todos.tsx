import type { Todo } from "./TodoContainer";

const Todos = ({
  todos,
  onDeleteTodo,
}: {
  todos: Todo[];
  onDeleteTodo: (id: string) => void;
}) => {
  if (todos.length <= 0) return <p>No todos yet.</p>;
  return (
    <ul className="flex justify-center flex-col items-center gap-y-4">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex flex-col bg-slate-400 gap-y-4 justify-center p-3 rounded-md shadow-lg shadow-cyan-400"
        >
          <p>{todo.name}</p>
          <button
            onClick={() => onDeleteTodo(todo.id)}
            style={{ backgroundColor: "red" }}
            className="w-fit self-end"
          >
            Delete Todo
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Todos;
