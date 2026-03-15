"use client";

// components/TaskCard.tsx
// Displays a single task with its details and action buttons.

import { useState } from "react";
import { Task } from "@/lib/types";
import {
  formatDeadline,
  getPriorityStyles,
  getDeadlineStyles,
  isOverdue,
  daysUntilDeadline,
} from "@/lib/utils";
import TaskForm from "./TaskForm";

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, data: Partial<Task>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const priorityStyles = getPriorityStyles(task.priority);
  const deadlineStyle = getDeadlineStyles(task.deadline, task.completed);
  const overdue = isOverdue(task.deadline, task.completed);
  const days = daysUntilDeadline(task.deadline);

  const handleToggleComplete = async () => {
    setIsToggling(true);
    try {
      await onUpdate(task.id, { completed: !task.completed });
    } finally {
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const getDeadlineLabel = () => {
    if (task.completed) return formatDeadline(task.deadline);
    if (days < 0) return `${Math.abs(days)} day${Math.abs(days) !== 1 ? "s" : ""} overdue`;
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return formatDeadline(task.deadline);
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 ring-2 ring-indigo-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">
            Edit Task
          </h3>
          <button
            onClick={() => setIsEditing(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors text-xl leading-none"
            aria-label="Cancel editing"
          >
            ×
          </button>
        </div>
        <TaskForm
          initialData={{
            title: task.title,
            subject: task.subject,
            deadline: task.deadline.split("T")[0],
            priority: task.priority,
          }}
          onSubmit={async (data) => {
            await onUpdate(task.id, data);
            setIsEditing(false);
          }}
          onCancel={() => setIsEditing(false)}
          submitLabel="Save Changes"
        />
      </div>
    );
  }

  return (
    <article
      className={`group relative bg-white rounded-2xl border transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
        task.completed
          ? "border-slate-100 opacity-70"
          : overdue
          ? "border-rose-100 shadow-sm shadow-rose-50"
          : "border-slate-100 shadow-sm"
      }`}
      aria-label={`Task: ${task.title}`}
    >
      {/* Priority bar accent */}
      <div
        className={`absolute left-0 top-4 bottom-4 w-1 rounded-full ${priorityStyles.dot}`}
      />

      <div className="p-5 pl-6">
        {/* Top row: subject + priority badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">
              {task.subject}
            </span>
            {overdue && (
              <span className="text-xs font-bold text-rose-500 uppercase tracking-widest animate-pulse">
                Overdue
              </span>
            )}
          </div>
          <span
            className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ring-1 ${priorityStyles.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${priorityStyles.dot}`} />
            {priorityStyles.label}
          </span>
        </div>

        {/* Task title */}
        <h3
          className={`text-base font-semibold leading-snug mb-4 ${
            task.completed ? "line-through text-slate-400" : "text-slate-800"
          }`}
        >
          {task.title}
        </h3>

        {/* Deadline row */}
        <div className="flex items-center gap-2 mb-5">
          <svg
            className={`w-3.5 h-3.5 shrink-0 ${deadlineStyle}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className={`text-xs ${deadlineStyle}`}>{getDeadlineLabel()}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          {/* Complete toggle */}
          <button
            onClick={handleToggleComplete}
            disabled={isToggling}
            className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 ${
              task.completed
                ? "bg-slate-100 text-slate-500 hover:bg-slate-200"
                : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
            } disabled:opacity-50`}
            aria-label={task.completed ? "Mark as pending" : "Mark as completed"}
          >
            {isToggling ? (
              <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                {task.completed ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                )}
              </svg>
            )}
            {task.completed ? "Undo" : "Complete"}
          </button>

          {/* Edit / Delete */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
              aria-label="Edit task"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all duration-200 disabled:opacity-50"
              aria-label="Delete task"
            >
              {isDeleting ? (
                <span className="w-4 h-4 border-2 border-rose-400 border-t-transparent rounded-full animate-spin block" />
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Completed overlay badge */}
      {task.completed && (
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200 px-2 py-0.5 rounded-full">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Done
          </span>
        </div>
      )}
    </article>
  );
}
