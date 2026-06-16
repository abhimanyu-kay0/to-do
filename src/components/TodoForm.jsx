import { useState, useContext } from "react";
import TodoContext from "../context/TodoContext.jsx";

const TodoForm = () => {
  const [input, setInput] = useState("");

  const { addTodo } = useContext(TodoContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    addTodo(input);
    setInput("");
  };

 return (
  <div className="mb-6">
    <form
      onSubmit={handleSubmit}
      className="flex gap-3"
    >
      <input
        type="text"
        placeholder="Add a new todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Add
      </button>
    </form>
  </div>
);
}

export default TodoForm;