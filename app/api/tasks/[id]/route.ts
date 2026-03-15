// app/api/tasks/[id]/route.ts
// Handles individual task operations: GET, PATCH (update), DELETE

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/tasks/:id — Fetch a single task
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const task = await prisma.task.findUnique({ where: { id } });

    if (!task) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    return NextResponse.json(task);
  } catch (error) {
    console.error("[GET /api/tasks/:id]", error);
    return NextResponse.json(
      { error: "Failed to fetch task." },
      { status: 500 }
    );
  }
}

// PATCH /api/tasks/:id — Update a task (partial update)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, subject, deadline, priority, completed } = body;

    // Build update data only from provided fields
    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title.trim();
    if (subject !== undefined) updateData.subject = subject.trim();
    if (deadline !== undefined) updateData.deadline = new Date(deadline);
    if (priority !== undefined) {
      if (!["Low", "Medium", "High"].includes(priority)) {
        return NextResponse.json(
          { error: "Priority must be one of: Low, Medium, High." },
          { status: 400 }
        );
      }
      updateData.priority = priority;
    }
    if (completed !== undefined) updateData.completed = completed;

    // Check task exists
    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    const task = await prisma.task.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(task);
  } catch (error) {
    console.error("[PATCH /api/tasks/:id]", error);
    return NextResponse.json(
      { error: "Failed to update task. Please try again." },
      { status: 500 }
    );
  }
}

// DELETE /api/tasks/:id — Delete a task
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    await prisma.task.delete({ where: { id } });

    return NextResponse.json({ message: "Task deleted successfully." });
  } catch (error) {
    console.error("[DELETE /api/tasks/:id]", error);
    return NextResponse.json(
      { error: "Failed to delete task. Please try again." },
      { status: 500 }
    );
  }
}
