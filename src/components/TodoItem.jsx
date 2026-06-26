import styled from "styled-components";
import { memo } from "react";

import { useTodo } from "../context/TodoContext";

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fafafa;
  border: 1px solid #f0f0f8;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 8px;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

const Text = styled.span`
  flex: 1;
  color: ${(props) => (props.done ? "#999999" : "#1a1a2e")};
  text-decoration: ${(props) =>
    props.done ? "line-through" : "none"};
  transition: all 0.2s ease;
`;

const RemoveButton = styled.button`
  border: none;
  background: transparent;
  color: #dc3545;
  cursor: pointer;
  font-size: 18px;
  transition: 0.2s;

  &:hover {
    color: #a71d2a;
    transform: scale(1.15);
  }
`;

const TodoItem = memo(function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useTodo();

  return (
    <Item>
      <Checkbox
        type="checkbox"
        checked={todo.done}
        onChange={() => toggleTodo(todo.id)}
      />

      <Text done={todo.done}>
        {todo.text}
      </Text>

      <RemoveButton onClick={() => removeTodo(todo.id)}>
        ✕
      </RemoveButton>
    </Item>
  );
});

export default TodoItem;