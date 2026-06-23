import { memo } from "react";
import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";

const TodoList = memo(function TodoList() {
  const { filteredTodos } = useTodo();

  if (filteredTodos.length === 0) {
    return <p>Nenhuma tarefa aqui. 🎯</p>;
  }

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
});

export default TodoList;