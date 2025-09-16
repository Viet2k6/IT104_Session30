import TaskList from "./components/TaskList";

function App() {
  return (
    <div style={{ padding: "32px", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
      <div
        style={{
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "20px",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        <h2 style={{ marginBottom: "20px", textAlign: "center", fontFamily: "sans-serif" }}>
          Quản lý công việc
        </h2>
        <TaskList />
      </div>
    </div>
  );
}

export default App;
