import styled from "styled-components";
import { memo } from "react";

import { useTodo } from "../context/TodoContext";

const Container = styled.div`
  background: #f8f8fc;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 1rem;
  text-align: center;
`;

const ProgressText = styled.p`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) =>
    props.completed ? "#198754" : "#6c757d"};
`;

const StatsBar = memo(function StatsBar() {
  const { stats } = useTodo();

  const pct =
    stats.total > 0
      ? Math.round((stats.done / stats.total) * 100)
      : 0;

  return (
    <Container>
      <ProgressText completed={pct === 100 && stats.total > 0}>
        {stats.done} de {stats.total} concluídas ({pct}%)
      </ProgressText>
    </Container>
  );
});

export default StatsBar;