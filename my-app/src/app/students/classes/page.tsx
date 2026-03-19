"use client";

import { useState } from "react";
import { BookOpen, Clock, Users, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { STUDENTS, CLASSES } from "@/component/teacher/class-page/types";

const ME         = STUDENTS[0];
const MY_CLASSES = CLASSES.filter((c) => c.studentIds.includes(ME.student_id));

export default function StudentClassesPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-5">

      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-[var(--foreground)]">ห้องเรียนของฉัน</h2>
        <p className="text-sm text-[var(--foreground)] opacity-50 mt-0.5">
          ลงทะเบียนทั้งหมด {MY_CLASSES.length} วิชา · ภาคเรียนที่ 2/2568
        </p>
      </div>

      {/* Class cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MY_CLASSES.map((cls) => (
          <div
            key={cls.id}
            onClick={() => router.push(`/students/classes/${cls.id}`)}
            className="bg-white border border-[var(--border)] rounded-lg overflow-hidden hover:shadow-md hover:border-[var(--primary)]/40 transition-all cursor-pointer group"
          >
            {/* Banner */}
            <div className={`relative h-24 bg-gradient-to-br ${cls.color} p-4 flex flex-col justify-between`}>
              <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-white/10 pointer-events-none" />
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <BookOpen size={15} className="text-white" />
              </div>
              <span className="text-xs font-bold text-white/80">{cls.code}</span>
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="text-sm font-bold text-[var(--foreground)] mb-0.5 line-clamp-1 group-hover:text-[var(--primary)] transition-colors">
                {cls.name}
              </h3>
              <p className="text-xs text-[var(--foreground)] opacity-40 mb-3">
                {cls.faculty}
              </p>

             

              <div className="flex flex-col gap-1.5 mb-3">
                 <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--foreground)] opacity-40">{cls.instructor}</span>
              </div>
                <div className="flex items-center gap-1.5 text-xs text-[var(--foreground)] opacity-60">
                  <Clock size={11} />
                  <span>{cls.schedule}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[var(--foreground)] opacity-60">
                  <Users size={11} />
                  <span>{cls.studentIds.length} คน</span>
                </div>
              </div>

              
            </div>
          </div>
        ))}
      </div>

      {MY_CLASSES.length === 0 && (
        <div className="bg-white border border-[var(--border)] rounded-lg py-16 text-center">
          <BookOpen size={32} className="text-[var(--foreground)] opacity-20 mx-auto mb-3" />
          <p className="text-sm text-[var(--foreground)] opacity-40">ยังไม่ได้ลงทะเบียนวิชาใด</p>
        </div>
      )}

    </div>
  );
}