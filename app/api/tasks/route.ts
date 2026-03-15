// app/api/tasks/route.ts
// Handles GET (list all tasks) and POST (create a task)

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/tasks — Fetch all tasks, ordered by createdAt desc
export async function GET() {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(tasks);
  } catch (error) {
    console.error("[GET /api/tasks]", error);
    return NextResponse.json(
      { error: "Failed to fetch tasks. Please try again." },
      { status: 500 }
    );
  }
}

// POST /api/tasks — Create a new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, subject, deadline, priority } = body;

    // Validate required fields
    if (!title || !subject || !deadline || !priority) {
      return NextResponse.json(
        { error: "Missing required fields: title, subject, deadline, priority." },
        { status: 400 }
      );
    }

    // Validate priority value
    if (!["Low", "Medium", "High"].includes(priority)) {
      return NextResponse.json(
        { error: "Priority must be one of: Low, Medium, High." },
        { status: 400 }
      );
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        subject: subject.trim(),
        deadline: new Date(deadline),
        priority,
        completed: false,
      },
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    console.error("[POST /api/tasks]", error);
    return NextResponse.json(
      { error: "Failed to create task. Please try again." },
      { status: 500 }
    );
  }
}
