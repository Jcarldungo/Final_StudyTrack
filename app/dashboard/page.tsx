"use client";

// app/dashboard/page.tsx
// The main dashboard — task list, add form, filters, and stats.

import { useState, useEffect, useCallback, useMemo } from "react";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";
import TaskFilter from "@/components/TaskFilter";
import StatsBar from "@/components/StatsBar";
import { Task, FilterOption, CreateTaskInput } from "@/lib/types";

// ── API helpers ──────────────────────────────────────────────────────────────

async function fetchTasks(): Promise<Task[]> {
  const res = await fetch("/api/tasks", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load tasks.");
  return res.json();
}

async function createTask(data: CreateTaskInput): Promise<Task> {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? "Failed to create task.");
  return json;
}

async function updateTask(id: string, data: Partial<Task>): Promise<Task> {
  const res = await fetch(`/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? "Failed to update task.");
  return json;
}

async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const json = await res.json();
    throw new Error(json.error ?? "Failed to delete task.");
  }
}

// ── Component ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterOption>("All");
  const [showForm, setShowForm] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // ── Toast helper ─────────────────────────────────────────────────────────
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // ── Load tasks ───────────────────────────────────────────────────────────
  const loadTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleCreate = async (data: CreateTaskInput) => {
    const newTask = await createTask(data);
    setTasks((prev) => [newTask, ...prev]);
    setShowForm(false);
    showToast("Task added successfully!");
  };

  const handleUpdate = async (id: string, data: Partial<Task>) => {
    const updated = await updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    if ("completed" in data) {
      showToast(data.completed ? "Task marked as complete! 🎉" : "Task marked as pending.");
    } else {
      showToast("Task updated successfully.");
    }
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast("Task deleted.");
  };

  // ── Filtered tasks ───────────────────────────────────────────────────────
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "Completed":
        return tasks.filter((t) => t.completed);
      case "Pending":
        return tasks.filter((t) => !t.completed);
      case "High Priority":
        return tasks.filter((t) => t.priority === "High");
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // ── Filter counts ────────────────────────────────────────────────────────
  const filterCounts = useMemo(
    () => ({
      all: tasks.length,
      completed: tasks.filter((t) => t.completed).length,
      pending: tasks.filter((t) => !t.completed).length,
      highPriority: tasks.filter((t) => t.priority === "High").length,
    }),
    [tasks]
  );

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Toast notification */}
      {toastMsg && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-lg fade-in"
          role="status"
          aria-live="polite"
        >
          {toastMsg}
        </div>
      )}

      {/* ── Page header ───────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your assignments and stay on top of deadlines.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm ${
            showForm
              ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
              : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 active:scale-[0.97]"
          }`}
          aria-expanded={showForm}
          aria-controls="add-task-form"
        >
          {showForm ? (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Cancel
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Task
            </>
          )}
        </button>
      </div>

      {/* ── Stats ─────────────────────────────────────────────────────── */}
      {!isLoading && !error && <div className="mb-6"><StatsBar tasks={tasks} /></div>}

      {/* ── Add Task Form ──────────────────────────────────────────────── */}
      {showForm && (
        <div
          id="add-task-form"
          className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 mb-6 ring-2 ring-indigo-100 fade-in"
        >
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4">
            New Task
          </h2>
          <TaskForm
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
            submitLabel="Add Task"
          />
        </div>
      )}

      {/* ── Filters ──────────────────────────────────────────────────── */}
      {!isLoading && !error && tasks.length > 0 && (
        <div className="mb-6">
          <TaskFilter
            activeFilter={filter}
            onFilterChange={setFilter}
            counts={filterCounts}
          />
        </div>
      )}

      {/* ── Loading state ─────────────────────────────────────────────── */}
      {isLoading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 p-5 animate-pulse"
              aria-hidden="true"
            >
              <div className="flex justify-between mb-3">
                <div className="h-3 bg-slate-200 rounded-full w-20" />
                <div className="h-5 bg-slate-200 rounded-full w-16" />
              </div>
              <div className="h-4 bg-slate-200 rounded-full w-3/4 mb-4" />
              <div className="h-3 bg-slate-200 rounded-full w-24 mb-5" />
              <div className="flex justify-between">
                <div className="h-7 bg-slate-200 rounded-lg w-24" />
                <div className="flex gap-1">
                  <div className="h-7 w-7 bg-slate-200 rounded-lg" />
                  <div className="h-7 w-7 bg-slate-200 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Error state ───────────────────────────────────────────────── */}
      {error && !isLoading && (
        <div className="text-center py-16">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-slate-800 mb-1">{error}</h3>
          <p className="text-sm text-slate-500 mb-4">Make sure the database is set up correctly.</p>
          <button
            onClick={loadTasks}
            className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* ── Empty state ───────────────────────────────────────────────── */}
      {!isLoading && !error && tasks.length === 0 && (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 14l2 2 4-4" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">No tasks yet</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-xs mx-auto">
            Add your first assignment to get started. Your study tracker awaits!
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Your First Task
          </button>
        </div>
      )}

      {/* ── Filter empty state ────────────────────────────────────────── */}
      {!isLoading && !error && tasks.length > 0 && filteredTasks.length === 0 && (
        <div className="text-center py-16">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-slate-700 mb-1">No tasks match this filter</h3>
          <p className="text-sm text-slate-400 mb-4">Try switching to a different filter.</p>
          <button
            onClick={() => setFilter("All")}
            className="text-sm font-semibold text-indigo-600 hover:underline"
          >
            View all tasks
          </button>
        </div>
      )}

      {/* ── Task grid ─────────────────────────────────────────────────── */}
      {!isLoading && !error && filteredTasks.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-slate-400 font-medium">
              Showing {filteredTasks.length} of {tasks.length} task{tasks.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task, i) => (
              <div
                key={task.id}
                className={`fade-in ${i < 5 ? `stagger-${i + 1}` : ""}`}
              >
                <TaskCard
                  task={task}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
