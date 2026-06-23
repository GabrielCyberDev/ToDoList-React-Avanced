import { memo } from "react";
import { useTodo } from "../context/TodoContext";

const TodoFilters = memo(function TodoFilters() {
  const { filter, setFilter, stats } = useTodo();

  const filters = [
    {
      key: "all",
      label: `Todas (${stats.total})`,
    },
    {
      key: "pending",
      label: `Pendentes (${stats.pending})`,
    },
    {
      key: "done",
      label: `Concluídas (${stats.done})`,
    },
  ];

  return (
    <div className="filters">
      {filters.map((f) => (
        <button key={f.key} onClick={() => setFilter(f.key)}>
          {f.label}
        </button>
      ))}
    </div>
  );
});

export default TodoFilters;