
import { useEffect, useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>(
    "nettrack-todos",
    []
  );

  const [filter, setFilter] = useLocalStorage<Filter>(
    "nettrack-filter",
    "all"
  );

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    console.log("Data kegiatan berubah!");
  }, [todos]);

  function handleAddTodo(title: string) {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  }

  function handleDeleteTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleToggleTodo(id: number) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  function handleEditTodo(id: number, newTitle: string) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, title: newTitle }
          : todo
      )
    );
  }

  function handleClearCompleted() {
  const confirmed = window.confirm(
    "Apakah kamu yakin ingin menghapus semua kegiatan yang sudah selesai?"
  );

  if (!confirmed) {
    return;
  }

  setTodos(todos.filter((todo) => !todo.completed));
}

  const totalTodos = todos.length;

  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length;

  const activeTodos = todos.filter(
    (todo) => !todo.completed
  ).length;

  const progress =
    totalTodos === 0
      ? 0
      : Math.round((completedTodos / totalTodos) * 100);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <main className="app-container">
      <h1>NETTRACK TODO</h1>

      <p className="subtitle">
        Belajar membuat aplikasi menggunakan React dan TypeScript.
      </p>

      <p>Waktu aplikasi dibuka: {seconds} detik</p>

      <section className="statistics">
        <div className="stat-card">
          <h3>Total Kegiatan</h3>
          <p>{totalTodos}</p>
        </div>

        <div className="stat-card">
          <h3>Kegiatan Aktif</h3>
          <p>{activeTodos}</p>
        </div>

        <div className="stat-card">
          <h3>Kegiatan Selesai</h3>
          <p>{completedTodos}</p>
        </div>
      </section>

      <section className="progress-section">
        <h3>Progress Kegiatan</h3>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p>{progress}% selesai</p>
      </section>

      <AddTodo onAdd={handleAddTodo} />

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>Semua</button>
        <button onClick={() => setFilter("active")}>Aktif</button>
        <button onClick={() => setFilter("completed")}>Selesai</button>
      </div>

      {completedTodos > 0 && (
        <button
          className="clear-completed-button"
          onClick={handleClearCompleted}
        >
          Hapus Semua Kegiatan Selesai
        </button>
      )}

      <TodoList
        todos={filteredTodos}
        onDelete={handleDeleteTodo}
        onToggle={handleToggleTodo}
        onEdit={handleEditTodo}
      />
    </main>
  );
}

export default App;
