// lib/utils.ts
// Shared utility functions used across the application

import { Priority } from "./types";

/**
 * Formats a date string into a human-readable format.
 */
export function formatDeadline(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Returns whether a task deadline has passed.
 */
export function isOverdue(dateString: string, completed: boolean): boolean {
  if (completed) return false;
  return new Date(dateString) < new Date();
}

/**
 * Returns the number of days until a deadline.
 * Negative values mean it is overdue.
 */
export function daysUntilDeadline(dateString: string): number {
  const now = new Date();
  const deadline = new Date(dateString);
  const diffTime = deadline.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Returns Tailwind CSS classes for the priority badge.
 */
export function getPriorityStyles(priority: Priority): {
  badge: string;
  dot: string;
  label: string;
} {
  const styles: Record<Priority, { badge: string; dot: string; label: string }> = {
    High: {
      badge: "bg-rose-50 text-rose-700 ring-rose-200",
      dot: "bg-rose-500",
      label: "High",
    },
    Medium: {
      badge: "bg-amber-50 text-amber-700 ring-amber-200",
      dot: "bg-amber-500",
      label: "Medium",
    },
    Low: {
      badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      dot: "bg-emerald-500",
      label: "Low",
    },
  };
  return styles[priority];
}

/**
 * Returns deadline urgency styles.
 */
export function getDeadlineStyles(dateString: string, completed: boolean): string {
  if (completed) return "text-slate-400";
  const days = daysUntilDeadline(dateString);
  if (days < 0) return "text-rose-600 font-semibold";
  if (days <= 2) return "text-amber-600 font-semibold";
  return "text-slate-500";
}
