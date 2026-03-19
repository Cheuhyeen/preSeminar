import React from "react";
import TeacherSidebar from "@/component/teacher/sidebar";
import { Bell, Search } from "lucide-react";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-white font-sans text-slate-800">
      {/* Sidebar Navigation */}
      <TeacherSidebar />

      {/* Main UI */}
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
        
        {/* Top Header */}
        <header className="bg-white h-16 flex items-center justify-between px-6 border-b border-gray-100 shrink-0">
         
          <div className="flex items-center space-x-4 shrink-0">
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#e84797] rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#94c2da] flex items-center justify-center text-white font-bold text-sm">
                อ.
              </div>
              <span className="font-medium text-sm hidden sm:block">อาจารย์ สมชาย</span>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content Container */}
        <main className="flex-1 overflow-auto p-6 bg-white shrink-0 scrollbar-thin">
          <div className="max-w-7xl mx-auto w-full">
             {children}
          </div>
        </main>
        
      </div>
    </div>
  );
}
