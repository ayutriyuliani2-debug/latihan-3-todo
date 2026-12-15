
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
  const [activeMenu, setActiveMenu] = useState("Dashboard");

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

    if (!confirmed) return;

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

  // KOMPONEN RINGKASAN PROGRESS
  const progressPanel = (
    <div className="progress-card">
      <div className="panel-heading">
        <div>
          <h2>Progress Kamu</h2>
          <p>Perkembangan kegiatan</p>
        </div>
        <span className="progress-icon">↗</span>
      </div>

      <div
        className="progress-circle"
        style={{
          background: `conic-gradient(#3978f6 ${
            progress * 3.6
          }deg, #e8eef8 0deg)`,
        }}
      >
        <div className="progress-circle-inner">
          <strong>{progress}%</strong>
          <span>Selesai</span>
        </div>
      </div>

      <p className="progress-note">
        {completedTodos} dari {totalTodos} kegiatan telah
        diselesaikan.
      </p>
    </div>
  );

  // KOMPONEN WAKTU PRODUKTIF
  const timerPanel = (
    <div className="timer-card">
      <div className="timer-icon">◷</div>
      <h3>Waktu Produktif</h3>
      <strong>
        {Math.floor(seconds / 3600)} jam{" "}
        {Math.floor((seconds % 3600) / 60)} menit{" "}
        {seconds % 60} detik
      </strong>
      <p>Waktu sejak aplikasi dibuka.</p>
    </div>
  );

  // KOMPONEN TIPS
  const motivationPanel = (
    <div className="motivation-card">
      <span>✦ TIPS HARI INI</span>
      <p>
        Mulai dari kegiatan kecil. Selesaikan satu per satu
        untuk mencapai targetmu.
      </p>
    </div>
  );

  // KOMPONEN STATISTIK
  const statisticsPanel = (
    <section className="statistics">
      <div className="stat-card stat-blue">
        <div className="stat-top">
          <span>Total Kegiatan</span>
          <div className="stat-icon">▦</div>
        </div>
        <strong>{totalTodos}</strong>
        <p>Seluruh kegiatan</p>
      </div>

      <div className="stat-card stat-orange">
        <div className="stat-top">
          <span>Kegiatan Aktif</span>
          <div className="stat-icon">◷</div>
        </div>
        <strong>{activeTodos}</strong>
        <p>Belum diselesaikan</p>
      </div>

      <div className="stat-card stat-green">
        <div className="stat-top">
          <span>Kegiatan Selesai</span>
          <div className="stat-icon">✓</div>
        </div>
        <strong>{completedTodos}</strong>
        <p>Berhasil diselesaikan</p>
      </div>
    </section>
  );

  // KOMPONEN DAFTAR KEGIATAN
  const taskPanel = (
    <div className="task-panel">
      <div className="panel-heading">
        <div>
          <h2>Daftar Kegiatan</h2>
          <p>Kelola semua kegiatanmu di sini.</p>
        </div>

        <span className="task-count">
          {totalTodos} kegiatan
        </span>
      </div>

      <AddTodo onAdd={handleAddTodo} />

      <div className="filter-buttons">
        <button
          className={filter === "all" ? "selected" : ""}
          onClick={() => setFilter("all")}
        >
          Semua
        </button>

        <button
          className={filter === "active" ? "selected" : ""}
          onClick={() => setFilter("active")}
        >
          Aktif
        </button>

        <button
          className={filter === "completed" ? "selected" : ""}
          onClick={() => setFilter("completed")}
        >
          Selesai
        </button>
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
    </div>
  );

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <div>
            <h2>NETTRACK</h2>
            <span>PRODUCTIVITY</span>
          </div>
        </div>

        <div className="sidebar-label">MENU UTAMA</div>

        <nav className="sidebar-menu">
          <div
            className={`sidebar-link ${
              activeMenu === "Dashboard" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Dashboard")}
          >
            <span>▦</span>
            Dashboard
          </div>

          <div
            className={`sidebar-link ${
              activeMenu === "Daftar Kegiatan" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Daftar Kegiatan")}
          >
            <span>☷</span>
            Daftar Kegiatan
          </div>

          <div
            className={`sidebar-link ${
              activeMenu === "Produktivitas" ? "active" : ""
            }`}
            onClick={() => setActiveMenu("Produktivitas")}
          >
            <span>◷</span>
            Produktivitas
          </div>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">?</div>
          <div>
            <strong>NETTRACK TODO</strong>
            <p>Versi latihan 1.0</p>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <p className="topbar-small">
              WORKSPACE / {activeMenu.toUpperCase()}
            </p>
            <h2>{activeMenu}</h2>
          </div>

          <div className="profile">
            <div className="profile-avatar">N</div>
            <div>
              <strong>Pengguna</strong>
              <span>Personal Workspace</span>
            </div>
          </div>
        </header>

        {/* HALAMAN DASHBOARD */}
        {activeMenu === "Dashboard" && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">
                  YOUR PRODUCTIVITY SPACE
                </span>
                <h1>Kelola kegiatanmu dengan lebih mudah.</h1>
                <p>
                  Atur tugas, pantau perkembangan, dan selesaikan
                  kegiatanmu satu per satu.
                </p>
              </div>

              <div className="welcome-decoration">✦</div>
            </section>

            <section className="section-heading">
              <div>
                <h2>Ringkasan Aktivitas</h2>
                <p>Lihat perkembangan kegiatanmu hari ini.</p>
              </div>
            </section>

            {statisticsPanel}

            <section className="dashboard-content">
              {taskPanel}

              <aside className="right-panel">
                {progressPanel}
                {timerPanel}
                {motivationPanel}
              </aside>
            </section>
          </>
        )}

        {/* HALAMAN DAFTAR KEGIATAN */}
        {activeMenu === "Daftar Kegiatan" && (
          <section className="dashboard-content">
            {taskPanel}

            <aside className="right-panel">
              {progressPanel}
              {timerPanel}
              {motivationPanel}
            </aside>
          </section>
        )}

        {/* HALAMAN PRODUKTIVITAS */}
        {activeMenu === "Produktivitas" && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">
                  YOUR PRODUCTIVITY SPACE
                </span>
                <h1>Pantau produktivitasmu.</h1>
                <p>
                  Lihat waktu produktif dan perkembangan
                  kegiatanmu.
                </p>
              </div>

              <div className="welcome-decoration">✦</div>
            </section>

            <section className="statistics">
              {timerPanel}
              {progressPanel}
              {motivationPanel}
            </section>
          </>
        )}

        <footer className="dashboard-footer">
          NETTRACK TODO © 2026 · Built with React & TypeScript
        </footer>
      </main>
    </div>
  );
}

export default App;
