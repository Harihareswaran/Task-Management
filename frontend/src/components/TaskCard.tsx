// components/TaskCard.tsx — Single task row display
// Shows status dot, title, badges, due date, action buttons

import { Task } from "../types";

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleDone: (task: Task) => void;
}

// Helper: Format due date string
const formatDate = (dateStr?: string): string => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

//Helper: Check if task is overdue 
const isOverdue = (dateStr?: string, status?: string): boolean => {
  if (!dateStr || status === "done") return false;
  return new Date(dateStr) < new Date();
};

export default function TaskCard({ task, onEdit, onDelete, onToggleDone }: Props) {
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div
      className={`task-card ${task.status === "done" ? "done-card" : ""}`}
      onClick={() => onEdit(task)}
    >
      {/* Status dot */}
      <div className={`task-status-dot dot-${task.status}`} />

      {/* Main content */}
      <div className="task-content">
        <div className="task-title" style={{ textDecoration: task.status === "done" ? "line-through" : "none" }}>
          {task.title}
        </div>
        <div className="task-meta">
          {/* Priority badge */}
          <span className={`badge badge-${task.priority}`}>{task.priority}</span>
          {/* Status badge */}
          <span className={`badge badge-${task.status}`}>
            {task.status === "in-progress" ? "In Progress" : task.status === "todo" ? "To Do" : "Done"}
          </span>
          {/* Due date */}
          {task.dueDate && (
            <span className="task-date" style={{ color: overdue ? "var(--red)" : undefined }}>
              {overdue ? "Overdue · " : " "}{formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Action buttons — revealed on hover */}
      <div className="task-actions" onClick={(e) => e.stopPropagation()}>
        {/* Quick toggle done/undone */}
        <button
          className="btn btn-ghost btn-sm"
          title={task.status === "done" ? "Mark as To Do" : "Mark as Done"}
          onClick={() => onToggleDone(task)}
        >
          {task.status === "done" ? " " : " "}
        </button>
        {/* Edit */}
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(task)} title="Edit">
        
        </button>
        {/* Delete */}
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(task._id)} title="Delete">
        
        </button>
      </div>
    </div>
  );
}