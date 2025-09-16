import { useRef, useState } from "react";
import axios from "axios";

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

interface Props {
  tasks: Task[];
  onTaskAdded: () => void;
}

function TaskInput({ tasks, onTaskAdded }: Props) {
  const [taskName, setTaskName] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAddTask = async () => {
    const trimmedName = taskName.trim();
    if (!trimmedName) {
      setError("Tên công việc không được để trống.");
      return;
    }

    const isDuplicate =
      Array.isArray(tasks) &&
      tasks.some(
        (task) =>
          typeof task.name === "string" &&
          task.name.toLowerCase() === trimmedName.toLowerCase()
      );

    if (isDuplicate) {
      setError("Tên công việc đã tồn tại.");
      return;
    }

    try {
      await axios.post("http://localhost:3004/tasks", {
        name: trimmedName,
        completed: false
      });

      setTaskName("");
      setError("");
      inputRef.current?.focus();
      onTaskAdded();
    } catch (err) {
      console.error("Lỗi khi thêm công việc:", err);
      setError("Không thể thêm công việc. Vui lòng thử lại.");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#fff",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "16px",
        boxSizing: "border-box"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <input
          ref={inputRef}
          value={taskName}
          onChange={(e) => {
            setTaskName(e.target.value);
            if (error) setError(""); 
          }}
          placeholder="Nhập tên công việc"
          style={{
            width: "100%",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxSizing: "border-box"
          }}
        />
        {error && (
          <p style={{ color: "red", fontSize: "14px", margin: 0 }}>{error}</p>
        )}
        <button
          onClick={handleAddTask}
          style={{
            width: "100%",
            backgroundColor: "#2563ea",
            color: "white",
            border: "none",
            padding: "8px",
            borderRadius: "4px",
            cursor: "pointer",
            boxSizing: "border-box"
          }}
        >
          Thêm công việc
        </button>
      </div>
    </div>
  );
}

export default TaskInput;
