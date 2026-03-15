// app/layout.tsx
// Root layout — wraps all pages with fonts, metadata, and the Navbar.

import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StudyTrack – Student Assignment Manager",
  description:
    "A clean, modern task manager built for students to track assignments, deadlines, and study goals.",
  keywords: ["student", "assignment manager", "task tracker", "study planner", "deadline tracker"],
  authors: [{ name: "StudyTrack" }],
  openGraph: {
    title: "StudyTrack – Student Assignment Manager",
    description: "Manage your assignments, deadlines, and study tasks — all in one place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-outfit bg-slate-50 text-slate-800 antialiased min-h-screen">
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-slate-100 bg-white mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span className="text-sm font-bold text-slate-700">
                Study<span className="text-indigo-600">Track</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Built with Next.js, Prisma &amp; Tailwind CSS · Student Portfolio Project
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
