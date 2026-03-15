// prisma/seed.ts
// Seeds the database with sample tasks for development / demo purposes.
// Run with: npx prisma db seed

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const sampleTasks = [
  {
    title: "Complete Chapter 5 – Calculus Exercises",
    subject: "Mathematics",
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    priority: "High",
    completed: false,
  },
  {
    title: "Lab Report: Wave Motion Experiment",
    subject: "Physics",
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
    priority: "Medium",
    completed: false,
  },
  {
    title: "Essay: Causes of World War II",
    subject: "History",
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    priority: "High",
    completed: false,
  },
  {
    title: "Read Chapter 3 – Cell Biology",
    subject: "Biology",
    deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day
    priority: "Medium",
    completed: true,
  },
  {
    title: "Prepare Oral Presentation – Climate Change",
    subject: "Environmental Science",
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days
    priority: "Low",
    completed: false,
  },
  {
    title: "Complete Programming Assignment 2",
    subject: "Computer Science",
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
    priority: "High",
    completed: false,
  },
  {
    title: "Book Review: To Kill a Mockingbird",
    subject: "English Literature",
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
    priority: "Low",
    completed: true,
  },
  {
    title: "Study for Midterm Exam",
    subject: "Chemistry",
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days
    priority: "High",
    completed: false,
  },
];

async function main() {
  console.log("🌱 Seeding database with sample tasks...\n");

  // Clear existing tasks
  await prisma.task.deleteMany({});
  console.log("   Cleared existing tasks.");

  // Create sample tasks
  for (const task of sampleTasks) {
    const created = await prisma.task.create({ data: task });
    const status = created.completed ? "✅" : "📋";
    console.log(`   ${status} ${created.title} [${created.priority}]`);
  }

  console.log(`\n✅ Seeded ${sampleTasks.length} sample tasks successfully!`);
  console.log('   Run "npm run dev" and open http://localhost:3000/dashboard to see them.\n');
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
