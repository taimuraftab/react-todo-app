import React, { useState, useEffect } from "react";
import { useTodo } from "../contexts/TodoContext";
import { Pencil, Save, Trash2 } from "lucide-react";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };
  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  useEffect(() => {
  if (todo.completed && isTodoEditable) {
    setIsTodoEditable(false);
  }
}, [todo.completed]);


  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 rounded-xl transition-all duration-300
      ${
        todo.completed
          ? "bg-gray-900 text-gray-100"
          : "bg-gray-700 text-gray-200"
      }`}
    >
      <input
        type="checkbox"
        className="h-4 w-4 md:h-5 md:w-5 shrink-0 cursor-pointer accent-black"
        checked={todo.completed}
        onChange={toggleCompleted}
      />

      <input
        type="text"
        className={`flex-1 min-w-0 text-sm md:text-base bg-white rounded-md px-2 py-2 md:px-3 md:py-2 outline-none transition-all
        ${
          isTodoEditable
            ? "border border-black/20 ring-indigo-300"
            : "border border-transparent"
        }
        ${todo.completed ? "line-through text-gray-500" : "text-gray-900"}
      `}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable || todo.completed}
      />

      <button
        className="h-8 w-8 md:h-9 md:w-9 rounded-lg flex items-center justify-center bg-white border border-black/10 shadow-sm
        transition-all active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
        onClick={() => {
          if (todo.completed) return;

          if (isTodoEditable ) {
            editTodo();
          } else setIsTodoEditable((prev) => !prev);
        }}
        disabled={todo.completed}
      >
        {isTodoEditable ? (
          <Save size={16} className="text-gray-500 hover:text-green-600" />
        ) : (
          <Pencil size={16} className="text-gray-500 hover:text-green-600" />
        )}
      </button>

      <button
        className="h-8 w-8 md:h-9 md:w-9 rounded-lg flex items-center justify-center bg-white border shadow-sm cursor-pointer
        transition-all active:scale-95"
        onClick={() => deleteTodo(todo.id)}
      >
        <Trash2 size={16} className="text-gray-500 hover:text-gray-900" />
      </button>
    </div>
  );
}

export default TodoItem;
