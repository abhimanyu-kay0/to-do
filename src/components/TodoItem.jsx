import { useContext } from "react";
import TodoContext from "../context/TodoContext.jsx";

function TodoList() {
  const { todos, deleteTodo, toggleTodo } =
    useContext(TodoContext);

  return (
  <div className="space-y-3">
    {todos.map((todo) => (
      <div
        key={todo.id}
        className="flex items-center justify-between bg-gray-100 p-4 rounded-lg shadow-sm"
      >
        <p
          className={`text-lg ${
            todo.completed
              ? "line-through text-gray-500"
              : "text-gray-800"
          }`}
        >
          {todo.text}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => toggleTodo(todo.id)}
            className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition"
          >
            ✓
          </button>

          <button
            onClick={() => deleteTodo(todo.id)}
            className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
          >
            ✕
          </button>
        </div>
      </div>
    ))}
  </div>
);
}

export default TodoList;