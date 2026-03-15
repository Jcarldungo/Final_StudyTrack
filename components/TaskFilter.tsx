"use client";

// components/TaskFilter.tsx
// Filter bar for the dashboard — filters tasks by All, Completed, Pending, High Priority.

import { FilterOption } from "@/lib/types";

interface TaskFilterProps {
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  counts: {
    all: number;
    completed: number;
    pending: number;
    highPriority: number;
  };
}

const FILTER_OPTIONS: {
  value: FilterOption;
  label: string;
  countKey: keyof TaskFilterProps["counts"];
  icon: React.ReactNode;
}[] = [
  {
    value: "All",
    label: "All",
    countKey: "all",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
  },
  {
    value: "Pending",
    label: "Pending",
    countKey: "pending",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    value: "Completed",
    label: "Completed",
    countKey: "completed",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    value: "High Priority",
    label: "High Priority",
    countKey: "highPriority",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
      </svg>
    ),
  },
];

export default function TaskFilter({ activeFilter, onFilterChange, counts }: TaskFilterProps) {
  return (
    <nav aria-label="Task filters" className="flex flex-wrap gap-2">
      {FILTER_OPTIONS.map((opt) => {
        const isActive = activeFilter === opt.value;
        const count = counts[opt.countKey];

        return (
          <button
            key={opt.value}
            onClick={() => onFilterChange(opt.value)}
            aria-pressed={isActive}
            aria-label={`Filter by ${opt.label} (${count} tasks)`}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50"
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
            <span
              className={`inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 text-xs rounded-full font-bold ${
                isActive
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
