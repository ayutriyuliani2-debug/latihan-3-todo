
import { useState } from "react";

type AddTodoProps = {
  onAdd: (title: string) => void;
};

function AddTodo({ onAdd }: AddTodoProps) {
  const [todo, setTodo] = useState("");
  const [error, setError] = useState("");

  function handleAddTodo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTodo = todo.trim();

    if (trimmedTodo === "") {
      setError("Kegiatan tidak boleh kosong!");
      return;
    }

    onAdd(trimmedTodo);
    setTodo("");
    setError("");
  }

  return (
    <form className="add-todo" onSubmit={handleAddTodo}>
      <div className="input-group">
        <input
          type="text"
          placeholder="Masukkan kegiatan..."
          value={todo}
          onChange={(event) => {
            setTodo(event.target.value);
            setError("");
          }}
        />

        {error && <p className="error-message">{error}</p>}
      </div>

      <button type="submit">Tambah</button>
    </form>
  );
}

export default AddTodo;
