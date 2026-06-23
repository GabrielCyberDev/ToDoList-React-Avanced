import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useCallback,
  useState,
  useEffect,
} from "react";

import { useLocalStorage } from "../hooks/useLocalStorage";

const TodoContext = createContext(null);

const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [{ id: Date.now(), text: action.text, done: false }, ...state];

    case "TOGGLE":
      return state.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t
      );

    case "REMOVE":
      return state.filter((t) => t.id !== action.id);

    default:
      return state;
  }
};

export function TodoProvider({ children }) {
  const [savedTodos, setSavedTodos] = useLocalStorage("todos_advanced", []);
  const [todos, dispatch] = useReducer(todoReducer, savedTodos);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    setSavedTodos(todos);
  }, [todos, setSavedTodos]);

  const addTodo = useCallback((text) => {
    if (!text.trim()) return;

    dispatch({
      type: "ADD",
      text: text.trim(),
    });
  }, []);

  const toggleTodo = useCallback((id) => {
    dispatch({
      type: "TOGGLE",
      id,
    });
  }, []);

  const removeTodo = useCallback((id) => {
    dispatch({
      type: "REMOVE",
      id,
    });
  }, []);

  const filteredTodos = useMemo(() => {
    if (filter === "done") {
      return todos.filter((todo) => todo.done);
    }

    if (filter === "pending") {
      return todos.filter((todo) => !todo.done);
    }

    return todos;
  }, [todos, filter]);

  const stats = useMemo(
    () => ({
      total: todos.length,
      done: todos.filter((t) => t.done).length,
      pending: todos.filter((t) => !t.done).length,
    }),
    [todos]
  );

  return (
    <TodoContext.Provider
      value={{
        filteredTodos,
        stats,
        filter,
        setFilter,
        addTodo,
        toggleTodo,
        removeTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodo must be used inside TodoProvider");
  }

  return context;
}