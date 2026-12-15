
import { useState } from "react";

type TodoItemProps = {
  title: string;
  completed: boolean;
  onDelete: () => void;
  onToggle: () => void;
  onEdit: (newTitle: string) => void;
};

function TodoItem({
  title,
  completed,
  onDelete,
  onToggle,
  onEdit,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);

  function handleSave() {
    if (editTitle.trim() === "") {
      return;
    }

    onEdit(editTitle.trim());
    setIsEditing(false);
  }

  function handleCancel() {
    setEditTitle(title);
    setIsEditing(false);
  }

  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={completed}
        onChange={onToggle}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(event) =>
              setEditTitle(event.target.value)
            }
          />

          <button onClick={handleSave}>Simpan</button>
          <button onClick={handleCancel}>Batal</button>
        </>
      ) : (
        <>
          <span
            className="todo-title"
            style={{
              textDecoration: completed
                ? "line-through"
                : "none",
              color: completed ? "#94a3b8" : "#1e293b",
            }}
          >
            {title}
          </span>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button
            className="delete-button"
            onClick={onDelete}
          >
            Hapus
          </button>
        </>
      )}
    </div>
  );
}

export default TodoItem;
