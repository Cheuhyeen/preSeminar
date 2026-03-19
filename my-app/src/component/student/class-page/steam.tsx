"use client";

import { Announcement, Assignment } from "@/component/teacher/class-page/types";

interface Props {
  announcements: Announcement[];
  upcomingAssignments: Assignment[];
  classCode: string;
}

export default function StudentStreamPage({ announcements, upcomingAssignments, classCode }: Props) {
  return (
    <div className="flex gap-4 items-start">

      {/* Main feed */}
      <div className="flex-1 min-w-0 flex flex-col gap-3">
        {announcements.length === 0 && (
          <div className="bg-white border border-[var(--border)] rounded-lg p-8 text-center">
            <p className="text-sm text-[var(--foreground)] opacity-40">ยังไม่มีประกาศ</p>
          </div>
        )}
        {announcements.map((ann) => (
          <div key={ann.id} className="bg-white border border-[var(--border)] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center text-xs font-semibold shrink-0">
                {ann.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight text-[var(--foreground)]">{ann.author}</p>
                <p className="text-xs text-[var(--foreground)] opacity-50">{ann.time}</p>
              </div>
            </div>
            <p className="text-base font-semibold mb-1.5 text-[var(--foreground)]">{ann.title}</p>
            <p className="text-sm text-[var(--foreground)] opacity-70 leading-relaxed">{ann.body}</p>
          </div>
        ))}
      </div>

      {/* Sidebar */}
      <div className="w-52 shrink-0 flex flex-col gap-3">

        {/* Join code */}
        <div className="bg-white border border-[var(--border)] rounded-lg p-4">
          <p className="text-xs font-bold text-[var(--foreground)] opacity-40 mb-2 uppercase tracking-wide">รหัสวิชา</p>
          <div className="bg-[var(--surface)] rounded-lg px-3 py-2.5 text-center">
            <span className="text-base font-bold tracking-widest text-[var(--primary)]">{classCode}</span>
          </div>
        </div>

        {/* Upcoming assignments */}
        <div className="bg-white border border-[var(--border)] rounded-lg p-4">
          <p className="text-xs font-bold text-[var(--foreground)] opacity-40 mb-3 uppercase tracking-wide">งานที่กำลังจะมาถึง</p>
          {upcomingAssignments.length === 0 && (
            <p className="text-xs text-[var(--foreground)] opacity-30 text-center py-2">ไม่มีงานค้างส่ง</p>
          )}
          {upcomingAssignments.slice(0, 4).map((a, i) => (
            <div key={a.id} className={`pb-2.5 mb-2.5 ${i < upcomingAssignments.slice(0,4).length - 1 ? "border-b border-[var(--border)]" : ""}`}>
              <p className="text-xs font-semibold leading-tight mb-0.5 line-clamp-2 text-[var(--foreground)]">{a.title}</p>
              <p className="text-xs text-[var(--foreground)] opacity-50">ครบกำหนด {a.due}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}