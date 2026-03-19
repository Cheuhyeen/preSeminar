"use client";

import Link from "next/link";
import { BookOpen, FileText, TrendingUp, CheckSquare, Clock, AlertCircle, Megaphone } from "lucide-react";
import { STUDENTS, CLASSES, INITIAL_ASSIGNMENTS, INITIAL_ANNOUNCEMENTS } from "@/component/teacher/class-page/types";

const ME = STUDENTS[0]; 
const MY_CLASSES = CLASSES.filter((c) => c.studentIds.includes(ME.student_id));
const MY_ASSIGNMENTS = INITIAL_ASSIGNMENTS.filter((a) => a.status === "open");

const DEFAULT_COLOR = "from-[var(--banner-1)] to-[var(--banner-1)]";


export default function StudentDashboardPage() {
  const pendingCount = MY_ASSIGNMENTS.length;
  const avgScore = ME.grade;
  const attendance = ME.attendance;

  const summaryCards = [
    { label: "วิชาที่ลงทะเบียน",   value: MY_CLASSES.length,      unit: "วิชา",  icon: <BookOpen size={18} />,    color: "text-[var(--primary)]" },
    { label: "งานที่ต้องส่ง",       value: pendingCount,           unit: "งาน",   icon: <FileText size={18} />,   color: "text-amber-600" },
    { label: "คะแนนเฉลี่ย",        value: avgScore,               unit: "คะแนน", icon: <TrendingUp size={18} />, color: "text-emerald-600" },
    { label: "เข้าเรียน",          value: `${attendance}%`,       unit: "",      icon: <CheckSquare size={18} />,color: "text-sky-600" },
  ];

  // Sort assignments by assumed urgency (open ones first, then closed)
  const upcoming = [...MY_ASSIGNMENTS].slice(0, 3);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Classes + Assignments */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* My Classes */}
          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h2 className="text-xl font-semibold text-[var(--foreground)]">ห้องเรียนของฉัน</h2>
              
            </div>
            <div className="divide-y divide-[var(--border)]">
              {MY_CLASSES.map((cls, i) => (
                <Link key={cls.id} href={`/students/classes`} className="flex items-center gap-3 px-4 py-5 hover:bg-[var(--accent)]/10 transition-colors group">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${cls.color ?? DEFAULT_COLOR} flex items-center justify-center shrink-0`}>
                    <BookOpen size={27} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--foreground)] truncate">{cls.name}</p>
                    <p className="text-xs text-[var(--foreground)] opacity-50">{cls.code} · {cls.schedule}</p>
                  </div>
                  <span className="text-xs text-[var(--foreground)] opacity-30 group-hover:opacity-60 transition-opacity">→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Upcoming Assignments */}
          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <p className="text-sm font-semibold text-[var(--foreground)]">งานที่ใกล้ครบกำหนด</p>
              <Link href="/students/assignments" className="text-xs font-medium text-[var(--primary)] hover:opacity-70 transition-opacity">
                ดูทั้งหมด →
              </Link>
            </div>
            {upcoming.length === 0 ? (
              <p className="text-sm text-[var(--foreground)] opacity-30 text-center py-8">ไม่มีงานที่รอส่ง</p>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {upcoming.map((a) => (
                  <div key={a.id} className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--surface)] transition-colors">
                    <div className="w-12 h-12 rounded-full bg-[var(--accent)]/50 flex items-center justify-center shrink-0">
                      <FileText size={27} className="text-[var(--primary)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--foreground)] truncate">{a.title}</p>
                      <div className="flex items-center gap-1 mt-0.5 text-xs text-amber-600">
                        <Clock size={10} />
                        <span>ครบกำหนด {a.due}</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[var(--primary)] shrink-0">{a.points} คะแนน</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Announcements */}
        <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden h-fit">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)]">
            <Megaphone size={14} className="text-[var(--primary)]" />
            <p className="text-sm font-semibold text-[var(--foreground)]">ประกาศล่าสุด</p>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {INITIAL_ANNOUNCEMENTS.map((ann) => (
              <div key={ann.id} className="px-4 py-3 hover:bg-[var(--surface)] transition-colors">
                <p className="text-sm font-medium text-[var(--foreground)] line-clamp-1">{ann.title}</p>
                <p className="text-xs text-[var(--foreground)] opacity-50 mt-0.5">{ann.author} · {ann.time}</p>
                <p className="text-xs text-[var(--foreground)] opacity-60 mt-1.5 line-clamp-2">{ann.body}</p>
              </div>
            ))}
          </div>
          {MY_ASSIGNMENTS.some((a) => a.status === "open") && (
            <div className="mx-4 mb-4 mt-2 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5">
              <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">มีงานที่รอส่ง {pendingCount} งาน โปรดส่งก่อนครบกำหนด</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
