import "./App.css";

import { TodoProvider } from "./context/TodoContext";

import TodoForm from "./components/TodoForm";
import StatsBar from "./components/StatsBar";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";

function App() {
  return (
    <TodoProvider>
      <div className="page">
        <div className="card">
          <h1 className="title">📋 Minhas Tarefas</h1>

          <TodoForm />

          <StatsBar />

          <TodoFilters />

          <TodoList />
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;