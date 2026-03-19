import React from "react";
import StudentSidebar from "@/component/student/Sidebar";
import { Bell } from "lucide-react";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[var(--background)] font-sans">
      <StudentSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white h-14 flex items-center justify-between px-6 border-b border-[var(--border)] shrink-0">
          <span className="text-sm font-semibold text-[var(--foreground)] opacity-60">ระบบจัดการการเรียนการสอน</span>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-[var(--surface)] transition-colors">
              <Bell className="w-4 h-4 text-[var(--foreground)] opacity-60" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[var(--primary)] flex items-center justify-center text-white text-xs font-bold">
                กส
              </div>
              <span className="text-sm font-medium text-[var(--foreground)] hidden sm:block">กมลชนก สุขใจ</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
