import { useState } from "react";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import "./App.css";

interface Task {
  id: string;
  title: string;
  status: string;
}

interface GetTasksData {
  getTasks: Task[];
}

interface CreateTaskData {
  createTask: Task;
}

interface CreateTaskVariables {
  title: string;
}

const GET_TASKS = gql`
  query GetTasks {
    getTasks {
      id
      title
      status
    }
  }
`;

const CREATE_TASK = gql`
  mutation CreateTask($title: String!) {
    createTask(title: $title) {
      id
      title
      status
    }
  }
`;

type TaskFilter = "dashboard" | "all" | "completed" | "pending";

function App() {
  const [title, setTitle] = useState("");

  const [activeFilter, setActiveFilter] = useState<TaskFilter>("dashboard");

  const { loading, error, data } = useQuery<GetTasksData>(GET_TASKS);

  const [createTask, { loading: creating, error: createError }] = useMutation<
    CreateTaskData,
    CreateTaskVariables
  >(CREATE_TASK, {
    refetchQueries: [{ query: GET_TASKS }],
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) return;

    try {
      await createTask({
        variables: { title: title.trim() },
      });

      setTitle("");
    } catch (err) {
      console.error("Task creation failed:", err);
    }
  };

  if (loading) {
    return <main className="container">Loading tasks...</main>;
  }

  if (error) {
    return (
      <main className="container">Unable to load tasks: {error.message}</main>
    );
  }

  const tasks = data?.getTasks ?? [];
  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "completed") {
      return task.status === "COMPLETED";
    }

    if (activeFilter === "pending") {
      return task.status === "PENDING";
    }

    return true;
  });

  const pageTitle = {
    dashboard: "Dashboard",
    all: "All Tasks",
    completed: "Completed Tasks",
    pending: "Pending Tasks",
  }[activeFilter];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">TASKFLOW.</div>

        <p className="nav-label">WORKSPACE</p>

        <button
          className={`nav-item ${activeFilter === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveFilter("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={`nav-item ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All Tasks
        </button>

        <p className="nav-label">MANAGEMENT</p>

        <button
          className={`nav-item ${activeFilter === "completed" ? "active" : ""}`}
          onClick={() => setActiveFilter("completed")}
        >
          Completed
        </button>

        <button
          className={`nav-item ${activeFilter === "pending" ? "active" : ""}`}
          onClick={() => setActiveFilter("pending")}
        >
          Pending
        </button>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{pageTitle}</h1>
            <p className="subtitle">Welcome back! Here's your task overview.</p>
          </div>
          <div className="user-avatar">D</div>
        </header>

        <section className="summary-grid">
          <div className="summary-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>
          <div className="summary-card">
            <p>Completed</p>
            <h2>{tasks.filter((t) => t.status === "COMPLETED").length}</h2>
          </div>
          <div className="summary-card">
            <p>Pending</p>
            <h2>{tasks.filter((t) => t.status === "PENDING").length}</h2>
          </div>
        </section>

        <section className="dashboard-section">
          <h2 className="section-heading">Create New Task</h2>

          <form onSubmit={handleSubmit} className="create-form">
            <input
              type="text"
              placeholder="Enter task title..."
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />

            <button type="submit" disabled={creating || !title.trim()}>
              {creating ? "Creating..." : "+ Create Task"}
            </button>
          </form>

          {createError && (
            <p className="error-message">{createError.message}</p>
          )}
        </section>

        <section className="dashboard-section">
          <h2 className="section-heading">{pageTitle}</h2>

          <table className="task-table">
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Task Name</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={3}>No tasks found in this category.</td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td>#{task.id}</td>
                    <td>{task.title}</td>
                    <td>
                      <span className={`status ${task.status.toLowerCase()}`}>
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
