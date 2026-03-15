# 📚 StudyTrack — Student Assignment Manager

A clean, modern full-stack web application for students to manage assignments, deadlines, and study tasks. Built as a portfolio project with Next.js, Prisma, and Tailwind CSS.

![StudyTrack Dashboard](https://via.placeholder.com/1200x630/6366f1/ffffff?text=StudyTrack+Dashboard)

---

## ✨ Features

- **Dashboard** — Overview of all tasks with live stats and completion progress
- **Create Tasks** — Add assignments with title, subject, deadline, and priority
- **Edit Tasks** — Update any task inline, without leaving the dashboard
- **Delete Tasks** — Remove tasks with a confirmation prompt
- **Complete/Undo** — Toggle task completion with a single click
- **Smart Filters** — Filter by All, Pending, Completed, or High Priority
- **Deadline Awareness** — Visual indicators for overdue and due-today tasks
- **Responsive Design** — Fully functional on mobile, tablet, and desktop

---

## 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Framework  | Next.js 15 (App Router)             |
| Language   | TypeScript                          |
| Styling    | Tailwind CSS v3                     |
| ORM        | Prisma ORM v5                       |
| Database   | SQLite (dev) / PostgreSQL (prod)    |
| Hosting    | Vercel (zero-config deployment)     |
| Font       | Outfit (Google Fonts)               |

---

## 📁 Project Structure

```
studytrack/
├── app/
│   ├── api/
│   │   └── tasks/
│   │       ├── route.ts          # GET all tasks, POST new task
│   │       └── [id]/
│   │           └── route.ts      # GET, PATCH, DELETE single task
│   ├── dashboard/
│   │   └── page.tsx              # Dashboard page (task list + form)
│   ├── globals.css               # Tailwind + custom animations
│   ├── layout.tsx                # Root layout with Navbar & Footer
│   └── page.tsx                  # Landing / home page
├── components/
│   ├── Navbar.tsx                # Sticky top navigation
│   ├── TaskCard.tsx              # Task card with edit/delete/complete
│   ├── TaskForm.tsx              # Reusable create/edit form
│   ├── TaskFilter.tsx            # Filter tabs with counts
│   └── StatsBar.tsx              # Stats overview + progress bar
├── lib/
│   ├── prisma.ts                 # Prisma client singleton
│   ├── types.ts                  # Shared TypeScript interfaces
│   └── utils.ts                  # Date formatting, style helpers
├── prisma/
│   ├── schema.prisma             # Database schema (Task model)
│   └── seed.ts                   # Sample data seeder
├── .env                          # Local environment variables
├── .env.example                  # Environment variable template
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
└── tsconfig.json                 # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm 9+ (or pnpm / yarn)

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/studytrack.git
cd studytrack
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

The default `.env` uses SQLite — no extra setup needed locally.

### 4. Set up the database

```bash
npm run db:push
```

### 5. (Optional) Seed sample data

```bash
npx prisma db seed
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 🗄️ Database Schema

```prisma
model Task {
  id        String   @id @default(cuid())
  title     String
  subject   String
  deadline  DateTime
  priority  String   @default("Medium") // "Low" | "Medium" | "High"
  completed Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## 📡 API Routes

| Method   | Endpoint           | Description              |
|----------|--------------------|--------------------------|
| `GET`    | `/api/tasks`       | Fetch all tasks          |
| `POST`   | `/api/tasks`       | Create a new task        |
| `GET`    | `/api/tasks/:id`   | Fetch a single task      |
| `PATCH`  | `/api/tasks/:id`   | Update a task (partial)  |
| `DELETE` | `/api/tasks/:id`   | Delete a task            |

### Example: Create a Task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete Lab Report",
    "subject": "Physics",
    "deadline": "2025-02-15",
    "priority": "High"
  }'
```

---

## ☁️ Deploying to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: StudyTrack"
git remote add origin https://github.com/yourusername/studytrack.git
git push -u origin main
```

### 2. Import to Vercel

1. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**
2. Import your GitHub repository
3. Set environment variables in the Vercel dashboard

### 3. Set up PostgreSQL for production

Use [Vercel Postgres](https://vercel.com/storage/postgres), [Neon](https://neon.tech), or [Supabase](https://supabase.com):

1. Create a PostgreSQL database
2. Copy the connection string
3. In Vercel Project Settings → Environment Variables, add:
   ```
   DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
   ```
4. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"  // ← change from "sqlite"
     url      = env("DATABASE_URL")
   }
   ```
5. Redeploy — Prisma runs `prisma generate` automatically via the `postinstall` script

---

## 🎨 Design Decisions

- **Font:** Outfit — geometric, clean, modern — perfect for a productivity app
- **Color:** Indigo-600 accent on a white/slate base for focus and calm
- **Cards:** Subtle priority accent bars (left edge) for instant visual scanning
- **Animations:** CSS-based `fade-in` with stagger delays for smooth task list rendering
- **Accessibility:** ARIA labels, roles, `aria-live` for toasts, focus-visible rings

---

## 📋 Available Scripts

| Script              | Description                            |
|---------------------|----------------------------------------|
| `npm run dev`       | Start local development server        |
| `npm run build`     | Build for production                  |
| `npm run start`     | Start production server               |
| `npm run db:push`   | Push Prisma schema to the database    |
| `npm run db:studio` | Open Prisma Studio (database UI)      |
| `npx prisma db seed`| Seed sample data                      |

---

## 🤝 Contributing

This is a portfolio project, but contributions are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m 'Add my feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — feel free to use this project as a portfolio template or starting point for your own apps.

---

**Built with ❤️ using Next.js, Prisma & Tailwind CSS**
