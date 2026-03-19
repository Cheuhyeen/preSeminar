"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BookOpen, Calendar, Users, FileText, CheckSquare,
  LayoutDashboard, Settings, LogOut
} from "lucide-react";

export default function TeacherSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: "/teacher/classes", icon: <LayoutDashboard />, label: "ห้องเรียนทั้งหมด" },
    { href: "/teacher/calendar", icon: <Calendar />, label: "ปฏิทินและกิจกรรม" },
    { href: "/teacher/attendance", icon: <CheckSquare />, label: "เช็คชื่อ" },
    { href: "/teacher/assignments", icon: <FileText />, label: "งานและการให้คะแนน" },
    { href: "/teacher/students", icon: <Users />, label: "นักเรียน" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col justify-between hidden md:flex h-full">
      <div>
        <div className="p-6 text-center border-b border-gray-100">
          <h1 className="text-2xl font-bold text-[var(--accent)]">EduConnect</h1>
          <p className="text-sm text-gray-500">สำหรับผู้สอน</p>
        </div>
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href} className="block">
                <div
                  className={`flex items-center space-x-3 p-3 rounded-md cursor-pointer transition-colors ${
                    isActive
                      ? "bg-[var(--accent)]  text-[var(--primary)] shadow-sm"
                      : "text-[var(--primary)] hover:bg-[var(--accent)]/50 hover:text-[var(--primary)]"
                  }`}
                >
                  {React.cloneElement(item.icon, { className: "w-5 h-5" })}
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-100">
        <Link href="/teacher/settings" className="block text-gray-600 hover:bg-gray-50 p-3 rounded-md transition-colors flex items-center space-x-3">
            <Settings className="w-5 h-5" />
            <span className="font-medium">ตั้งค่า</span>
        </Link>
        <button className="w-full text-red-500 hover:bg-red-50 p-3 rounded-md transition-colors flex items-center space-x-3 mt-1">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">ออกจากระบบ</span>
        </button>
      </div>
    </aside>
  );
}
