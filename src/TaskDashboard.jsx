import { useState } from "react";
import { useTasks } from "./useTasks";
import "./App.css";

function TaskDashboard({ user }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const {
    tasks,
    loadingTasks,
    addTask: saveTask,
    updateTask: saveUpdatedTask,
    toggleTask: toggleSavedTask,
    deleteTask: deleteSavedTask
  } = useTasks(user);

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      if (editingId !== null) {
        await saveUpdatedTask(editingId, title.trim(), priority);
        setEditingId(null);
      } else {
        await saveTask(title.trim(), priority);
      }

      setTitle("");
      setPriority("Medium");
    } catch (error) {
      console.error(error);
      alert("Unable to save task. Please try again.");
    }
  };

  const editTask = (task) => {
    setTitle(task.title);
    setPriority(task.priority);
    setEditingId(task.id);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setPriority("Medium");
  };

  const toggleTask = async (id) => {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    try {
      await toggleSavedTask(id, task.completed);
    } catch (error) {
      console.error(error);
      alert("Unable to update task.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await deleteSavedTask(id);

      if (editingId === id) {
        cancelEdit();
      }
    } catch (error) {
      console.error(error);
      alert("Unable to delete task.");
    }
  };

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const filteredTasks = tasks.filter((task) => {
    const searchMatch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const filterMatch =
      filter === "All" ||
      (filter === "Pending" && !task.completed) ||
      (filter === "Completed" && task.completed);

    return searchMatch && filterMatch;
  });

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>TaskFlow</h2>
        <p>WORKSPACE</p>

        <button onClick={() => setFilter("All")}>
          Dashboard
        </button>

        <button onClick={() => setFilter("Pending")}>
          My Tasks
        </button>

        <button onClick={() => setFilter("Completed")}>
          Completed
        </button>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Manage your work.</p>
          </div>
          <span>● Online</span>
        </header>

        <section className="welcome-banner">
          <h2>Welcome to TaskFlow ✨</h2>
          <p>Stay focused. Stay productive. Get things done.</p>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>

          <div className="stat-card">
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>
        </section>

        <section className="progress-card">
          <h3>Overall Progress</h3>
          <p>{progress}% completed</p>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        <section className="task-section">
          <h2>
            {editingId !== null ? "Edit Task" : "Create New Task"}
          </h2>

          <form onSubmit={addTask} className="task-form">
            <input
              type="text"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button type="submit">
              {editingId !== null ? "Update Task" : "Add Task"}
            </button>

            {editingId !== null && (
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </form>

          <div className="task-toolbar">
            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="task-list">
            {loadingTasks ? (
              <p>Loading your tasks...</p>
            ) : filteredTasks.length === 0 ? (
              <p>No tasks found. Add your first task!</p>
            ) : (
              filteredTasks.map((task) => (
                <div className="task-card" key={task.id}>
                  <div>
                    <h3
                      style={{
                        textDecoration: task.completed
                          ? "line-through"
                          : "none"
                      }}
                    >
                      {task.title}
                    </h3>

                    <p>
                      Priority:{" "}
                      <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                    {task.priority}
                      </span>
                    </p>

                    <p>
                      {task.completed ? "Completed" : "Pending"}
                    </p>
                    {task.createdAt && (
                      <p className="task-date">
                        Created: 
                    {task.createdAt.toDate().toLocaleDateString("en-IN")}
                      </p>
                    )}
                  </div>

                  <div className="task-actions">
                    <button onClick={() => toggleTask(task.id)}>
                      {task.completed ? "Undo" : "Complete"}
                    </button>

                    <button onClick={() => editTask(task)}>
                      Edit
                    </button>

                    <button onClick={() => deleteTask(task.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default TaskDashboard;