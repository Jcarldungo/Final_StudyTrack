"use client";

// components/Navbar.tsx
// Top navigation bar used on all pages.

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm shadow-indigo-200 group-hover:bg-indigo-700 transition-colors">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <span className="font-bold text-slate-800 tracking-tight text-lg">
            Study<span className="text-indigo-600">Track</span>
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1" aria-label="Main navigation">
          <Link
            href="/"
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              pathname === "/"
                ? "text-indigo-600 bg-indigo-50"
                : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
            }`}
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              pathname === "/dashboard"
                ? "text-indigo-600 bg-indigo-50"
                : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
            }`}
          >
            Dashboard
          </Link>
        </nav>

        {/* CTA */}
        <Link
          href="/dashboard"
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 active:scale-[0.97] transition-all duration-200 shadow-sm shadow-indigo-200"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Task
        </Link>
      </div>
    </header>
  );
}
