"use client";

import { useState, useRef } from "react";
import { Upload, Clock, CheckCircle, ChevronDown, FileText, AlertCircle } from "lucide-react";
import { STUDENTS, CLASSES, INITIAL_ASSIGNMENTS } from "@/component/teacher/class-page/types";

const ME = STUDENTS[0];
const MY_CLASSES = CLASSES.filter((c) => c.studentIds.includes(ME.student_id));

// Simulate: open = pending, closed = submitted/graded
const ALL_ASSIGNMENTS = INITIAL_ASSIGNMENTS.map((a) => ({
  ...a,
  classCode: MY_CLASSES[0]?.code ?? "MATH301",
  className: MY_CLASSES[0]?.name ?? "คณิตศาสตร์ขั้นสูง",
  submitted: a.status === "closed",
  score: a.status === "closed" ? Math.round(a.points * 0.85) : null,
}));

type FilterStatus = "all" | "pending" | "submitted";

export default function StudentAssignmentsPage() {
  const [classFilter, setClassFilter]   = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [uploadedId, setUploadedId]     = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = ALL_ASSIGNMENTS.filter((a) => {
    const matchClass  = classFilter === "all" || a.classCode === classFilter;
    const matchStatus =
      statusFilter === "all" ||
      (statusFilter === "pending"   && !a.submitted) ||
      (statusFilter === "submitted" && a.submitted);
    return matchClass && matchStatus;
  });

  function handleUpload(id: number) {
    setUploadedId(id);
    if (fileRef.current) {
      fileRef.current.value = "";
    }
  }

  const pendingCount = ALL_ASSIGNMENTS.filter((a) => !a.submitted).length;

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">งานที่ต้องส่ง</h2>
          
        </div>
      </div>

     

      {/* Assignment list */}
<div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden ">
         {/* Filters */}
      <div className="bg-white  px-4 py-3 flex flex-wrap items-center gap-3">
        {/* Class filter */}
        <div className="relative">
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="appearance-none border border-[var(--border)] rounded-lg pl-3 pr-8 py-1.5 text-sm text-[var(--foreground)] bg-white outline-none focus:border-[var(--primary)] cursor-pointer"
          >
            <option value="all">ทุกวิชา</option>
            {MY_CLASSES.map((c) => (
              <option key={c.id} value={c.code}>{c.name} ({c.code})</option>
            ))}
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--foreground)] opacity-40 pointer-events-none" />
        </div>

        {/* Status filter tabs */}
        <div className="flex rounded-lg border border-[var(--border)] overflow-hidden text-sm font-medium">
          {(["all", "pending", "submitted"] as FilterStatus[]).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 transition-colors ${
                statusFilter === s
                  ? "bg-[var(--primary)] text-white"
                  : "text-[var(--foreground)] opacity-60 hover:bg-[var(--surface)]"
              }`}
            >
              {s === "all" ? "ทั้งหมด" : s === "pending" ? "รอส่ง" : "ส่งแล้ว"}
            </button>
          ))}
        </div>
      </div>
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <FileText size={28} className="text-[var(--foreground)] opacity-20 mx-auto mb-2" />
            <p className="text-xl text-[var(--foreground)] opacity-40">ไม่พบงาน</p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {filtered.map((a) => {
              const isUploaded = uploadedId === a.id;
              const isDone = a.submitted || isUploaded;
              return (
                <div key={a.id} className="flex items-center gap-4 px-4 py-3.5 hover:bg-[var(--accent)]/10 transition-colors">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    isDone ? "bg-[var(--accent)]/50" : "bg-[var(--accent)]/50"
                  }`}>
                    {isDone
                      ? <CheckCircle size={27} className="text-[v ar(--primary)]" />
                      : <FileText size={27} className="text-[var(--primary)]" />
                    }
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 py-3">
                    <p className="text-xl  font-medium text-[var(--foreground)] truncate">{a.title}</p>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-sm text-[var(--foreground)] opacity-50">{a.className}</span>
                      {!isDone && (
                        <span className="flex items-center gap-1 text-sm text-amber-600">
                          <Clock size={10} />
                          ครบกำหนด {a.due}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right: score / badge / upload */}
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm text-[var(--foreground)] opacity-50">{a.points} คะแนน</span>

                    {isDone ? (
                      <span className="text-sm font-medium px-2 py-0.5 rounded-md bg-green-50 text-green-700">
                        {a.score != null ? `${a.score}/${a.points}` : "ส่งแล้ว"}
                      </span>
                    ) : (
                      <>
                        <span className="text-sm font-medium px-2 py-0.5 rounded-md bg-amber-50 text-amber-600 flex items-center gap-1">
                          <AlertCircle size={10} /> รอส่ง
                        </span>
                        <button
                          onClick={() => { fileRef.current?.click(); setUploadedId(a.id); }}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity"
                        >
                          <Upload size={11} /> ส่งงาน
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <input ref={fileRef} type="file" className="hidden" onChange={() => {}} />
    </div>
  );
}
