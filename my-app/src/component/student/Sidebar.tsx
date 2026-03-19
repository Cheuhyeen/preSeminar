"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen, FileText, CheckSquare,
  LayoutDashboard, Settings, LogOut, BarChart2,
} from "lucide-react";

export default function StudentSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: "/students",            icon: <LayoutDashboard />, label: "แดชบอร์ด" },
    { href: "/students/classes",    icon: <BookOpen />,        label: "ห้องเรียนของฉัน" },
    { href: "/students/assignments",icon: <FileText />,        label: "งานที่ต้องส่ง" },
    { href: "/students/attendance", icon: <CheckSquare />,     label: "เช็คชื่อ" },
    { href: "/students/grades",     icon: <BarChart2 />,       label: "คะแนน" },
  ];

  return (
     <aside className="w-64 bg-white border-r border-gray-100 flex flex-col justify-between hidden md:flex h-full">
      <div>
        <div className="p-6 text-center border-b border-gray-100">
          <h1 className="text-2xl font-bold text-[var(--accent)]">EduConnect</h1>
          <p className="text-xs text-[var(--foreground)] opacity-50 mt-0.5">สำหรับผู้เรียน</p>
        </div>
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive =
              item.href === "/students"
                ? pathname === "/students"
                : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href} className="block">
                <div
                   className={`flex items-center space-x-3 p-3 rounded-md cursor-pointer transition-colors ${
                    isActive
                      ? "bg-[var(--accent)]  text-[var(--primary)] shadow-sm"
                      : "text-[var(--primary)] hover:bg-[var(--accent)]/50 hover:text-[var(--primary)]"
                  }`}
                >
                  {React.cloneElement(item.icon, { className: "w-4 h-4 shrink-0" })}
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-[var(--border)] space-y-1">
        <Link
          href="/students/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--foreground)] opacity-60 hover:opacity-100 hover:bg-[var(--surface)] transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>ตั้งค่า</span>
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
          <LogOut className="w-4 h-4" />
          <span>ออกจากระบบ</span>
        </button>
      </div>
    </aside>
  );
}
