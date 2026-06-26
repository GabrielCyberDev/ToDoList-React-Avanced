import styled from "styled-components";
import { memo } from "react";

import { useTodo } from "../context/TodoContext";

const FiltersContainer = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 1rem;

  @media (max-width: 500px) {
    justify-content: center;
  }
`;

const FilterButton = styled.button`
  border: 1px solid #ddd;
  background: ${(props) => (props.active ? "#5b4cf5" : "#ffffff")};
  color: ${(props) => (props.active ? "#ffffff" : "#6b6b80")};
  padding: 8px 14px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: ${(props) => (props.active ? "600" : "400")};
  transition: all 0.2s ease;

  &:hover {
    background: #5b4cf5;
    color: white;
  }
`;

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
    <FiltersContainer>
      {filters.map((item) => (
        <FilterButton
          key={item.key}
          active={filter === item.key}
          onClick={() => setFilter(item.key)}
        >
          {item.label}
        </FilterButton>
      ))}
    </FiltersContainer>
  );
});

export default TodoFilters;