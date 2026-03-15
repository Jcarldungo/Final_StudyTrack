// lib/types.ts
// Shared TypeScript interfaces and types used across the application

export type Priority = "Low" | "Medium" | "High";
export type FilterOption = "All" | "Completed" | "Pending" | "High Priority";

export interface Task {
  id: string;
  title: string;
  subject: string;
  deadline: string; // ISO string from API
  priority: Priority;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  subject: string;
  deadline: string;
  priority: Priority;
}

export interface UpdateTaskInput {
  title?: string;
  subject?: string;
  deadline?: string;
  priority?: Priority;
  completed?: boolean;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
