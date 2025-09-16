interface ConfirmModalProps {
  taskName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

function ConfirmModal({ taskName, onCancel, onConfirm }: ConfirmModalProps) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "24px",
          borderRadius: "8px",
          width: "320px",
          fontFamily:"sans-serif"
         
        }}
      >
        <h3>Xác nhận</h3>
        <p>Bạn có chắc chắn muốn xóa công việc <strong>{taskName}</strong> không?</p>
        <div style={{ display: "flex", justifyContent: "right", gap: "12px", marginTop: "16px" }}>
          <button onClick={onCancel}
            style={{
              padding: "8px 16px",
              backgroundColor: "#ccc",
              border: "none",
            }}
          >
            Hủy
          </button>
          <button onClick={onConfirm}
            style={{
              padding: "8px 16px",
              backgroundColor: "#ff4c4f",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
