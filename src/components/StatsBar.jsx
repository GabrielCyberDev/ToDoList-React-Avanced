import { memo } from "react";
import { useTodo } from "../context/TodoContext";

const StatsBar = memo(function StatsBar() {
  const { stats } = useTodo();

  const pct =
    stats.total > 0
      ? Math.round((stats.done / stats.total) * 100)
      : 0;

  return (
    <div className="stats-bar">
      <p>
        {stats.done} de {stats.total} concluídas ({pct}%)
      </p>
    </div>
  );
});

export default StatsBar;