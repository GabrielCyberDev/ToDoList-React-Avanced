import styled from "styled-components";

import { useTodo } from "../context/TodoContext";
import { useInput } from "../hooks/useInput";

const Form = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 1.5rem;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: 12px 16px;
  border: none;
  outline: none;
  border-radius: 8px;
  background: #1f1f1f;
  color: #ffffff;
  font-size: 1rem;

  &::placeholder {
    color: #c7c7c7;
  }
`;

const Button = styled.button`
  border: none;
  background: #5b4cf5;
  color: white;
  padding: 12px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.2s;

  &:hover {
    background: #4737ef;
  }

  @media (max-width: 500px) {
    width: 100%;
  }
`;

function TodoForm() {
  const { addTodo } = useTodo();
  const input = useInput("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.value.trim()) return;

    addTodo(input.value);
    input.reset();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Nova tarefa..."
        value={input.value}
        onChange={input.onChange}
      />

      <Button type="submit">
        + Adicionar
      </Button>
    </Form>
  );
}

export default TodoForm;