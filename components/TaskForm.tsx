"use client";

// components/TaskForm.tsx
// Reusable form component for creating and editing tasks.

import { useState, FormEvent } from "react";
import { Priority, CreateTaskInput } from "@/lib/types";

interface TaskFormProps {
  initialData?: Partial<CreateTaskInput>;
  onSubmit: (data: CreateTaskInput) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string }[] = [
  { value: "Low", label: "Low", color: "text-emerald-600" },
  { value: "Medium", label: "Medium", color: "text-amber-600" },
  { value: "High", label: "High", color: "text-rose-600" },
];

// Get today's date in YYYY-MM-DD format for min date on deadline picker
function getTodayStr() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

export default function TaskForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Task",
}: TaskFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [subject, setSubject] = useState(initialData?.subject ?? "");
  const [deadline, setDeadline] = useState(initialData?.deadline ?? "");
  const [priority, setPriority] = useState<Priority>(initialData?.priority ?? "Medium");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CreateTaskInput, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CreateTaskInput, string>> = {};
    if (!title.trim()) newErrors.title = "Title is required.";
    else if (title.trim().length < 3) newErrors.title = "Title must be at least 3 characters.";
    if (!subject.trim()) newErrors.subject = "Subject is required.";
    if (!deadline) newErrors.deadline = "Deadline is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ title: title.trim(), subject: subject.trim(), deadline, priority });
      // Reset form if no initial data (create mode)
      if (!initialData) {
        setTitle("");
        setSubject("");
        setDeadline("");
        setPriority("Medium");
        setErrors({});
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full px-3.5 py-2.5 text-sm rounded-xl border bg-slate-50 text-slate-800 placeholder-slate-400 transition-all duration-200 outline-none focus:bg-white focus:ring-2 ${
      hasError
        ? "border-rose-300 focus:ring-rose-200 focus:border-rose-400"
        : "border-slate-200 focus:ring-indigo-200 focus:border-indigo-300"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Task form">
      <div className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="task-title" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-widest">
            Task Title <span className="text-rose-400">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
            }}
            placeholder="e.g., Complete Chapter 5 exercises"
            className={inputClass(!!errors.title)}
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "title-error" : undefined}
            maxLength={120}
          />
          {errors.title && (
            <p id="title-error" className="mt-1 text-xs text-rose-500" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="task-subject" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-widest">
            Subject <span className="text-rose-400">*</span>
          </label>
          <input
            id="task-subject"
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
            }}
            placeholder="e.g., Mathematics, Physics"
            className={inputClass(!!errors.subject)}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            maxLength={80}
          />
          {errors.subject && (
            <p id="subject-error" className="mt-1 text-xs text-rose-500" role="alert">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Deadline and Priority row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Deadline */}
          <div>
            <label htmlFor="task-deadline" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-widest">
              Deadline <span className="text-rose-400">*</span>
            </label>
            <input
              id="task-deadline"
              type="date"
              value={deadline}
              onChange={(e) => {
                setDeadline(e.target.value);
                if (errors.deadline) setErrors((p) => ({ ...p, deadline: undefined }));
              }}
              min={getTodayStr()}
              className={inputClass(!!errors.deadline)}
              aria-invalid={!!errors.deadline}
              aria-describedby={errors.deadline ? "deadline-error" : undefined}
            />
            {errors.deadline && (
              <p id="deadline-error" className="mt-1 text-xs text-rose-500" role="alert">
                {errors.deadline}
              </p>
            )}
          </div>

          {/* Priority */}
          <div>
            <label htmlFor="task-priority" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-widest">
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 text-slate-800 transition-all duration-200 outline-none focus:bg-white focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 cursor-pointer"
            >
              {PRIORITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm shadow-indigo-200"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                Saving…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  {submitLabel === "Add Task" ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  )}
                </svg>
                {submitLabel}
              </>
            )}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="px-4 py-2.5 text-sm font-semibold text-slate-500 rounded-xl hover:bg-slate-100 transition-all duration-200 disabled:opacity-60"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
