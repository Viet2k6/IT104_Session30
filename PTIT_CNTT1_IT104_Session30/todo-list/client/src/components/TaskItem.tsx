interface Task {
  id: number;
  name: string;
  completed: boolean;
}

interface Props {
  task: Task;
  onDelete: (task: Task) => void;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
}

function TaskItem({ task, onDelete, onToggle, onEdit }: Props) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "12px",
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
      />

      <span
        style={{
          flex: 1,
          textDecoration: task.completed ? "line-through" : "none"
        }}
      >
        {task.name}
      </span>

      <button onClick={() => onEdit(task)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "16px"
        }}
      >
        ✏️
      </button>

      <button onClick={() => onDelete(task)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "16px"
        }}
      >
        🗑️
      </button>
    </div>
  );
}

export default TaskItem;
