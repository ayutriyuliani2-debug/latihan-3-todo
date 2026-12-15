
import { useState } from "react";
import TodoItem from "./TodoItem";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type TodoListProps = {
  todos: Todo[];
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, newTitle: string) => void;
};

function TodoList({
  todos,
  onDelete,
  onToggle,
  onEdit,
}: TodoListProps) {
  const [search, setSearch] = useState("");

  const searchedTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Daftar Kegiatan</h2>

      <input
        type="text"
        className="search-input"
        placeholder="Cari kegiatan..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {todos.length === 0 ? (
        <p>Belum ada tugas</p>
      ) : searchedTodos.length === 0 ? (
        <p>Kegiatan tidak ditemukan.</p>
      ) : (
        searchedTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            title={todo.title}
            completed={todo.completed}
            onDelete={() => onDelete(todo.id)}
            onToggle={() => onToggle(todo.id)}
            onEdit={(newTitle) => onEdit(todo.id, newTitle)}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
