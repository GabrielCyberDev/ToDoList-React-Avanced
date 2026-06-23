import { useTodo } from "../context/TodoContext";
import { useInput } from "../hooks/useInput";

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
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nova tarefa..."
        value={input.value}
        onChange={input.onChange}
      />

      <button type="submit">+ Adicionar</button>
    </form>
  );
}

export default TodoForm;