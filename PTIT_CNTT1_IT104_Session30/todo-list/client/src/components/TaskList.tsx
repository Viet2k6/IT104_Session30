import { useEffect, useState } from "react";
import axios from "axios";
import TaskItem from "./TaskItem";
import ConfirmModal from "./ConfirmModal";
import TaskInput from "./TaskInput";
import FilterButtons from "./FilterButtons";
import { Spin, Modal } from "antd";

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [editName, setEditName] = useState<string>("");
  const [editError, setEditError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showCompleteModal, setShowCompleteModal] = useState<boolean>(false);
  const [showDeleteCompletedModal, setShowDeleteCompletedModal] = useState<boolean>(false);
  const [showDeleteAllModal, setShowDeleteAllModal] = useState<boolean>(false);
  const [filter, setFilter] = useState<"all" | "completed" | "active">("all");

  const fetchTasks = async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const res = await axios.get("http://localhost:3004/tasks");
      setTasks(res.data);

      const allCompleted = res.data.length > 0 && res.data.every((task: Task) => task.completed);
      setShowCompleteModal(allCompleted);
    } catch (error) {
      console.error("Lỗi khi tải công việc:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDeleteClick = (task: Task) => {
    setTaskToDelete(task);
  };

  const handleCancelDelete = () => {
    setTaskToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (taskToDelete) {
      await axios.delete(`http://localhost:3004/tasks/${taskToDelete.id}`);
      setTaskToDelete(null);
      await fetchTasks();
    }
  };

  const handleToggleCompleted = async (task: Task) => {
    await axios.patch(`http://localhost:3004/tasks/${task.id}`, {
      completed: !task.completed
    });
    await fetchTasks();
  };

  const handleDeleteCompletedTasks = async () => {
    const completedTasks = tasks.filter((task) => task.completed);
    await Promise.all(
      completedTasks.map((task) =>
        axios.delete(`http://localhost:3004/tasks/${task.id}`)
      )
    );
    await fetchTasks();
  };

  const handleDeleteAllTasks = async () => {
    await Promise.all(
      tasks.map((task) => axios.delete(`http://localhost:3004/tasks/${task.id}`))
    );
    await fetchTasks();
  };

  const handleEditClick = (task: Task) => {
    setTaskToEdit(task);
    setEditName(task.name);
    setEditError("");
  };

  const handleCancelEdit = () => {
    setTaskToEdit(null);
    setEditName("");
    setEditError("");
  };

  const handleConfirmEdit = async () => {
    const trimmedName = editName.trim();

    if (!trimmedName) {
      setEditError("Tên công việc không được để trống");
      return;
    }

    const isDuplicate = tasks.some(
      (task) =>
        task.name.toLowerCase() === trimmedName.toLowerCase() &&
        task.id !== taskToEdit?.id
    );

    if (isDuplicate) {
      setEditError("Tên công việc đã tồn tại");
      return;
    }

    if (taskToEdit) {
      await axios.patch(`http://localhost:3004/tasks/${taskToEdit.id}`, {
        name: trimmedName
      });
      setTaskToEdit(null);
      setEditName("");
      await fetchTasks();
    }
  };

  const handleFilterChange = (value: "all" | "completed" | "active") => {
    setFilter(value);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  return (
    <Spin spinning={loading} size="large">
      <div
        style={{
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "16px"
        }}
      >
        <TaskInput tasks={tasks} onTaskAdded={fetchTasks} />
        <FilterButtons onFilterChange={handleFilterChange} activeFilter={filter} />

        <div
          style={{
            maxHeight: "340px",
            overflowY: filteredTasks.length > 5 ? "auto" : "visible",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            paddingRight: "4px" 
          }}
        >
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={handleDeleteClick}
              onToggle={handleToggleCompleted}
              onEdit={handleEditClick}
            />
          ))}
        </div>

        <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
          <button
            onClick={() => setShowDeleteCompletedModal(true)}
            style={{
              flex: 1,
              backgroundColor: "#ff4c4f",
              color: "white",
              border: "none",
              padding: "8px",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Xóa công việc hoàn thành
          </button>
          <button
            onClick={() => setShowDeleteAllModal(true)}
            style={{
              flex: 1,
              backgroundColor: "#ff4c4f",
              color: "white",
              border: "none",
              padding: "8px",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Xóa tất cả công việc
          </button>
        </div>

        {taskToDelete && (
          <ConfirmModal
            taskName={taskToDelete.name}
            onCancel={handleCancelDelete}
            onConfirm={handleConfirmDelete}
          />
        )}

        <Modal
          open={showCompleteModal}
          onCancel={() => setShowCompleteModal(false)}
          onOk={() => setShowCompleteModal(false)}
          centered
        >
          <p style={{ textAlign: "center", fontSize: "30px", margin: "12px 0" }}>
            Hoàn thành công việc!
          </p>
        </Modal>

        <Modal
          open={!!taskToEdit}
          onCancel={handleCancelEdit}
          onOk={handleConfirmEdit}
          centered
          okText="Cập nhật"
          cancelText="Hủy"
        >
          <h3 style={{ marginBottom: "12px" }}>Sửa công việc</h3>
          <input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          />
          {editError && (
            <p style={{ color: "red", marginTop: "8px" }}>{editError}</p>
          )}
        </Modal>

        <Modal
          open={showDeleteCompletedModal}
          onCancel={() => setShowDeleteCompletedModal(false)}
          onOk={async () => {
            await handleDeleteCompletedTasks();
            setShowDeleteCompletedModal(false);
          }}
          centered
          okText="Xác nhận"
          cancelText="Hủy"
        >
          <p style={{ fontSize: "16px", margin: "12px 0" }}>
            Bạn có chắc muốn xóa tất cả công việc đã hoàn thành không?
          </p>
        </Modal>

        <Modal
          open={showDeleteAllModal}
          onCancel={() => setShowDeleteAllModal(false)}
          onOk={async () => {
            await handleDeleteAllTasks();
            setShowDeleteAllModal(false);
          }}
          centered
          okText="Xác nhận"
          cancelText="Hủy"
        >
          <p style={{ fontSize: "16px", margin: "12px 0" }}>
            Bạn có chắc muốn xóa tất cả công việc không?
          </p>
        </Modal>
      </div>
    </Spin>
  );
}

export default TaskList;
