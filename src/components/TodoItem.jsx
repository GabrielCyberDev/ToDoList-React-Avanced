import { memo } from "react";
import { useTodo } from "../context/TodoContext";

const TodoItem = memo(function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useTodo();

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => toggleTodo(todo.id)}
      />

      <span
        style={{
          flex: 1,
          textDecoration: todo.done ? "line-through" : "none",
          color: todo.done ? "#999" : "#1a1a2e",
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => removeTodo(todo.id)}>
        ✕
      </button>
    </li>
  );
});

export default TodoItem;