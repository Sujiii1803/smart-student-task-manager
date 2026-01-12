import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  
  useEffect(() => {
    if (!token || !username) {
      navigate("/", { replace: true });
    }
  }, []);

  const loadTasks = async () => {
    const res = await axios.get(
      `http://localhost:8080/tasks/${username}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setTasks(res.data);
  };

  const addTask = async () => {
    await axios.post(
      `http://localhost:8080/tasks/${username}`,
      { title: task },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setTask("");
    loadTasks();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  useEffect(() => {
    if (token && username) {
      loadTasks();
    }
  }, []);

  const deleteTask = async (id) => {
  await axios.delete(`http://localhost:8080/tasks/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  loadTasks(); 
};

const markCompleted = async (id) => {
  await axios.put(
    `http://localhost:8080/tasks/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  loadTasks();
};
return (
  <div
    style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        width: "400px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        {username}'s Dashboard
      </h2>

      <input
        placeholder="New Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={addTask}
        style={{
          width: "100%",
          padding: "10px",
          background: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Add Task
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "15px" }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              padding: "8px",
              marginBottom: "6px",
              background: "#f3f4f6",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                textDecoration:
                  t.status === "COMPLETED" ? "line-through" : "none",
              }}
            >
              {t.title}
            </span>

            <div>
              {t.status !== "COMPLETED" && (
                <button
                  onClick={() => markCompleted(t.id)}
                  style={{ marginRight: "5px" }}
                >
                  ✅
                </button>
              )}
              <button onClick={() => deleteTask(t.id)}>🗑</button>
            </div>
          </li>
        ))}
      </ul>

      <button
        onClick={logout}
        style={{
          width: "100%",
          marginTop: "15px",
          padding: "8px",
          background: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Logout
      </button>
    </div>
  </div>
);
}

export default Dashboard;
