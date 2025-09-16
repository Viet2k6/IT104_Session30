interface Props {
  onFilterChange: (value: "all" | "completed" | "active") => void;
  activeFilter: "all" | "completed" | "active";
}

function FilterButtons({ onFilterChange, activeFilter }: Props) {
  const getButtonStyle = (type: "all" | "completed" | "active") => ({
    flex: 1,
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    backgroundColor: activeFilter === type ? "#2363e4" : "white",
    color: activeFilter === type ? "white" : "black",
  });

  return (
    <div
      style={{
        backgroundColor: "#fff",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "16px"
      }}
    >
      <div style={{ display: "flex", gap: "8px" }}>
        <button style={getButtonStyle("all")} onClick={() => onFilterChange("all")}>
          Tất cả
        </button>
        <button style={getButtonStyle("completed")} onClick={() => onFilterChange("completed")}>
          Hoàn thành
        </button>
        <button style={getButtonStyle("active")} onClick={() => onFilterChange("active")}>
          Đang thực hiện
        </button>
      </div>
    </div>
  );
}

export default FilterButtons;
