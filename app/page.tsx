// app/page.tsx
// Landing / home page with hero section, features, and CTA.

import Link from "next/link";

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7l2 2 4-4" />
      </svg>
    ),
    title: "Track Assignments",
    description:
      "Add tasks with subject, deadline, and priority. Never miss a submission again.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Deadline Awareness",
    description:
      "Visual deadline indicators show overdue, due today, and upcoming tasks at a glance.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
      </svg>
    ),
    title: "Smart Filtering",
    description:
      "Filter by All, Pending, Completed, or High Priority to focus on what matters most.",
    color: "bg-rose-50 text-rose-600",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Progress Insights",
    description:
      "See your completion rate and task stats on a clear, motivating dashboard.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

const steps = [
  { step: "01", title: "Add a Task", desc: "Fill in the title, subject, deadline, and priority level." },
  { step: "02", title: "Stay Organized", desc: "Filter your tasks by status or priority to stay focused." },
  { step: "03", title: "Mark Complete", desc: "Check off tasks as you finish them and track your progress." },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ─── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative bg-white border-b border-slate-100 overflow-hidden">
        {/* Dot grid background */}
        <div className="absolute inset-0 hero-grid opacity-60" aria-hidden="true" />

        {/* Gradient orb */}
        <div
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-indigo-100 to-purple-50 opacity-50 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-semibold text-indigo-600 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" aria-hidden="true" />
            Student Assignment Manager
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
            Study smarter, not harder.
            <br />
            <span className="text-indigo-600">Track every deadline.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            StudyTrack is a clean, distraction-free assignment manager that helps students
            organize tasks, meet deadlines, and stay on top of their academic workload.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 active:scale-[0.97] transition-all duration-200 shadow-lg shadow-indigo-200 text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Start Managing Tasks
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 py-3 text-slate-600 font-semibold rounded-xl border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200 text-sm"
            >
              See Features
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>

          {/* Mock dashboard preview */}
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 shadow-xl shadow-slate-200/60">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-rose-300" aria-hidden="true" />
                <div className="w-3 h-3 rounded-full bg-amber-300" aria-hidden="true" />
                <div className="w-3 h-3 rounded-full bg-emerald-300" aria-hidden="true" />
                <div className="flex-1 h-5 bg-white rounded-md mx-4 border border-slate-200" aria-hidden="true" />
              </div>
              <div className="grid sm:grid-cols-3 gap-3" aria-hidden="true">
                {[
                  { subject: "Mathematics", title: "Chapter 5 Exercises", priority: "High", color: "rose" },
                  { subject: "Physics", title: "Lab Report – Wave Motion", priority: "Medium", color: "amber" },
                  { subject: "History", title: "Essay: World War II", priority: "Low", color: "emerald" },
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-xl border border-slate-100 p-3 text-left shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-400 uppercase tracking-widest font-medium">{item.subject}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-${item.color}-50 text-${item.color}-600 ring-1 ring-${item.color}-200`}>
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 leading-snug">{item.title}</p>
                    <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full bg-indigo-400 rounded-full`} style={{ width: `${[45, 70, 20][i]}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">Preview of your StudyTrack dashboard</p>
          </div>
        </div>
      </section>

      {/* ─── Features ──────────────────────────────────────────────────── */}
      <section id="features" className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Everything a student needs
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Designed to be simple, fast, and effective — so you spend less time organizing
            and more time studying.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── How it works ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white border-t border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Get started in 3 steps
          </h2>
          <p className="text-slate-500 mb-14">No setup, no sign-up. Just open the dashboard and go.</p>

          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden sm:block absolute top-6 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-px bg-slate-200" aria-hidden="true" />
                )}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-extrabold text-lg flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
                    {step.step}
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─────────────────────────────────────────────────── */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-3xl p-12 sm:p-16 shadow-xl shadow-indigo-200/50 relative overflow-hidden">
          <div className="absolute inset-0 hero-grid opacity-10" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Ready to take control of your studies?
            </h2>
            <p className="text-indigo-200 mb-8 max-w-xl mx-auto">
              Open the dashboard, add your first task, and start building better study habits today.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 active:scale-[0.97] transition-all duration-200 shadow-lg text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Open Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
