// pages/DashboardPage.tsx — Main task management view
// Shows stats, filters, task list, and handles modals

import { useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import { useTasks } from "../hooks/useTasks";
import { Task, TaskFormData, TaskStatus } from "../types";

type FilterType = "all" | TaskStatus;

export default function DashboardPage() {
  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Active filter
  const [filter, setFilter] = useState<FilterType>("all");

  // Filter tasks based on selected tab 
  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  // Stats for the top row 
  const stats = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  }), [tasks]);

  //Open modal to create a new task
  const handleNew = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  //Open modal to edit existing task 
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  // Save: create or update depending on mode
  const handleSave = async (formData: TaskFormData) => {
    if (editingTask) {
      await updateTask(editingTask._id, formData);
    } else {
      await createTask(formData);
    }
  };

  // Quick toggle task between done / todo
  const handleToggleDone = async (task: Task) => {
    const newStatus = task.status === "done" ? "todo" : "done";
    await updateTask(task._id, { status: newStatus });
  };

  // Confirm and delete 
  const handleDelete = async (id: string) => {
    if (window.confirm("Delete this task?")) {
      await deleteTask(id);
    }
  };

  return (
    <>
      <Navbar />

      <main className="dashboard">
        {/* Page header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">My Tasks</h1>
            <p className="dashboard-subtitle">
              {stats.total} task{stats.total !== 1 ? "s" : ""} total
            </p>
          </div>
          <button className="btn btn-primary" onClick={handleNew}>
            + New Task
          </button>
        </div>

        {/* Stats row */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">Total</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">To Do</div>
            <div className="stat-value" style={{ color: "var(--text-muted)" }}>{stats.todo}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">In Progress</div>
            <div className="stat-value" style={{ color: "var(--yellow)" }}>{stats.inProgress}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Done</div>
            <div className="stat-value" style={{ color: "var(--green)" }}>{stats.done}</div>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="filters">
          {(["all", "todo", "in-progress", "done"] as FilterType[]).map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : f === "todo" ? "To Do" : f === "in-progress" ? "In Progress" : "Done"}
            </button>
          ))}
        </div>

        {/* Task list */}
        {loading ? (
          <div className="loading">
            <div className="spinner" />
            Loading tasks...
          </div>
        ) : error ? (
          <div className="auth-error">{error}</div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"></div>
            <div className="empty-title">
              {filter === "all" ? "No tasks yet" : `No ${filter} tasks`}
            </div>
            <div className="empty-sub">
              {filter === "all" ? "Click '+ New Task' to get started" : "Try a different filter"}
            </div>
          </div>
        ) : (
          <div className="task-list">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleDone={handleToggleDone}
              />
            ))}
          </div>
        )}
      </main>

      {/* Create / Edit modal */}
      {showModal && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}