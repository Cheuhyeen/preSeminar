"use client";

import { useState } from "react";
import { Upload, Clock, CheckCircle, ChevronDown, FileText, AlertCircle, ChevronRight, Check } from "lucide-react";
import { Assignment, typeLabel } from "@/component/teacher/class-page/types";
import StudentAssignmentDetail from "./work-detail";

interface Props {
  assignments: Assignment[];
  studentId: string;
}

const TYPE_STYLES: Record<string, string> = {
  homework: "bg-blue-50 text-blue-700",
  quiz:     "bg-amber-50 text-amber-700",
  project:  "bg-green-50 text-green-700",
};

export default function StudentClassworkPage({ assignments, studentId }: Props) {
  const [selected, setSelected] = useState<Assignment | null>(null);

  // ── Detail view ────────────────────────────────────────────────────────────
  if (selected) {
    return (
      <StudentAssignmentDetail
        assignment={selected}
        onBack={() => setSelected(null)}
      />
    );
  }

  // ── List view ──────────────────────────────────────────────────────────────
  const open   = assignments.filter((a) => a.status === "open");
  const closed = assignments.filter((a) => a.status === "closed");

  function AssignmentRow({ a }: { a: Assignment }) {
    const isDone = a.status === "closed";
    return (
      <div
        onClick={() => setSelected(a)}
        className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface)] transition-colors cursor-pointer group"
      >
        {/* Icon */}
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    isDone ? "bg-[var(--accent)]/50" : "bg-[var(--accent)]/50"
                  }`}>
                    {isDone
                      ? <CheckCircle size={27} className="text-[var(--primary)]" />
                      : <FileText size={27} className="text-[var(--primary)]" />
                    }
                  </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[var(--foreground)] line-clamp-1">{a.title}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-[var(--foreground)] opacity-40">ครบกำหนด {a.due}</span>
            <span className="text-xs text-[var(--foreground)] opacity-40">· {a.points} คะแนน</span>
          </div>
        </div>

        {/* Status */}
        <div className="shrink-0 flex items-center gap-2">
         
          <ChevronRight size={14} className="text-[var(--foreground)] opacity-30 group-hover:opacity-70 transition-opacity" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">

      {/* Open assignments */}
      {open.length > 0 && (
        <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
          <div className="px-4 py-5 border-b border-[var(--border)] bg-[var(--accent)]/30">
            <p className="text-sm font-semibold text-[var(--foreground)] opacity-50 uppercase tracking-wide">งานที่ต้องส่ง ({open.length})</p>
          </div>
          {open.map((a) => <AssignmentRow key={a.id} a={a} />)}
        </div>
      )}

      {/* Closed assignments */}
      {closed.length > 0 && (
        <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
          <div className="px-4 py-5 border-b border-[var(--border)] bg-[var(--accent)]/30">
            <p className="text-sm font-semibold text-[var(--foreground)] opacity-50 uppercase tracking-wide">งานที่สิ้นสุดแล้ว ({closed.length})</p>
          </div>
          {closed.map((a) => <AssignmentRow key={a.id} a={a} />)}
        </div>
      )}

      {assignments.length === 0 && (
        <div className="bg-white border border-[var(--border)] rounded-lg py-12 text-center">
          <p className="text-sm text-[var(--foreground)] opacity-30">ยังไม่มีงาน</p>
        </div>
      )}
    </div>
  );
}