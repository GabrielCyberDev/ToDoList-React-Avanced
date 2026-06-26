import styled from "styled-components";
import { memo } from "react";

import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";

const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: #8f8f9c;
  font-size: 1rem;
  padding: 1rem 0;
`;

const TodoList = memo(function TodoList() {
  const { filteredTodos } = useTodo();

  if (filteredTodos.length === 0) {
    return (
      <EmptyMessage>
        Nenhuma tarefa encontrada. 🎯
      </EmptyMessage>
    );
  }

  return (
    <List>
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
    </List>
  );
});

export default TodoList;