"use client";

import { useState } from "react";
import { ChevronDown, FileText, Check, Clock, AlertCircle, Star } from "lucide-react";
import { CLASSES, STUDENTS, INITIAL_ASSIGNMENTS } from "@/component/teacher/class-page/types";

interface Submission {
  studentId: string;
  name: string;
  avatar: string;
  submittedAt: string;
  score: number | null;
  file: string;
  status: "submitted" | "graded" | "late";
}

// Mock submissions per assignment
function mockSubmissions(assignmentId: number, totalStudents: number): Submission[] {
  const pool = STUDENTS.slice(0, totalStudents);
  return pool.map((s, i) => ({
    studentId: s.student_id,
    name: s.name,
    avatar: s.avatar,
    submittedAt: i < totalStudents - 2 ? "17 มี.ค. 2569 · 10:32" : "18 มี.ค. 2569 · 23:55",
    score: assignmentId === 4 ? Math.round(s.grade * 0.2) : null,
    file: `งาน_${s.student_id}.pdf`,
    status: assignmentId === 4 ? "graded" : i === totalStudents - 1 ? "late" : "submitted",
  }));
}

const AVATAR_COLORS = [
  "bg-violet-100 text-violet-700", "bg-teal-100 text-teal-700",
  "bg-rose-100 text-rose-700",     "bg-sky-100 text-sky-700",
  "bg-pink-100 text-pink-700",     "bg-emerald-100 text-emerald-700",
];

function ScoreInput({ value, max, onChange }: { value: number | null; max: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-1.5">
      <input
        type="number"
        min={0}
        max={max}
        value={value ?? ""}
        placeholder="—"
        onChange={(e) => onChange(Math.min(max, Math.max(0, Number(e.target.value))))}
        className="w-14 text-center border border-[var(--border)] rounded-lg py-1.5 text-sm font-bold text-[var(--primary)] outline-none focus:border-[var(--primary)] bg-white"
      />
      <span className="text-xs text-[var(--foreground)] opacity-40">/ {max}</span>
    </div>
  );
}

export default function TeacherAssignmentsPage() {
  const [selectedClassId, setSelectedClassId] = useState<number>(CLASSES[0].id);
  const [selectedAssignId, setSelectedAssignId] = useState<number | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const selectedClass = CLASSES.find((c) => c.id === selectedClassId)!;
  const classStudents = STUDENTS.filter((s) => selectedClass.studentIds.includes(s.student_id));
  const assignments   = INITIAL_ASSIGNMENTS;
  const selectedAssign = selectedAssignId != null ? assignments.find((a) => a.id === selectedAssignId) : null;
  const submissions   = selectedAssign ? mockSubmissions(selectedAssign.id, selectedAssign.submissions) : [];

  function handleScore(studentId: string, val: number) {
    setScores((prev) => ({ ...prev, [`${selectedAssignId}-${studentId}`]: val }));
    setSaved((prev) => ({ ...prev, [`${selectedAssignId}-${studentId}`]: false }));
  }

  function handleSave(studentId: string) {
    setSaved((prev) => ({ ...prev, [`${selectedAssignId}-${studentId}`]: true }));
  }

  function handleSaveAll() {
    const keys: Record<string, boolean> = {};
    submissions.forEach((sub) => {
      keys[`${selectedAssignId}-${sub.studentId}`] = true;
    });
    setSaved((prev) => ({ ...prev, ...keys }));
  }

  const gradedCount = submissions.filter((sub) => {
    const key = `${selectedAssignId}-${sub.studentId}`;
    return saved[key] || sub.status === "graded";
  }).length;

  return (
    <div className="flex gap-4 items-start">

      {/* ── Left: class + assignment list ───────────── */}
      <div className="w-64 shrink-0 flex flex-col gap-3">

        {/* Class selector dropdown */}
        <div className="bg-white border border-[var(--border)] rounded-lg p-3">
          <p className="text-xs font-bold text-[var(--foreground)] opacity-40 mb-2 uppercase tracking-wide">วิชา</p>
          <div className="relative">
            <select
              value={selectedClassId}
              onChange={(e) => { setSelectedClassId(Number(e.target.value)); setSelectedAssignId(null); }}
              className="w-full appearance-none border border-[var(--border)] rounded-lg pl-3 pr-8 py-2.5 text-sm font-semibold text-[var(--foreground)] bg-white outline-none focus:border-[var(--primary)] cursor-pointer transition-colors"
            >
              {CLASSES.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} ({cls.code})
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--foreground)] opacity-40 pointer-events-none" />
          </div>
          <p className="text-xs text-[var(--foreground)] opacity-40 mt-2 px-0.5">
            {CLASSES.find((c) => c.id === selectedClassId)?.schedule} · {CLASSES.find((c) => c.id === selectedClassId)?.studentIds.length} คน
          </p>
        </div>

        {/* Assignment list */}
        <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
          <p className="px-3 py-2.5 text-xs font-bold text-[var(--foreground)] opacity-40 uppercase tracking-wide border-b border-[var(--border)]">งานทั้งหมด</p>
          {assignments.map((a) => {
            const pct = Math.round((a.submissions / a.total) * 100);
            const isSelected = selectedAssignId === a.id;
            return (
              <button
                key={a.id}
                onClick={() => setSelectedAssignId(a.id)}
                className={`w-full text-left px-3 py-3 border-b border-[var(--border)] last:border-0 transition-colors ${
                  isSelected ? "bg-[var(--accent)]/40" : "hover:bg-[var(--accent)]/10"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className={`text-sm font-semibold leading-tight line-clamp-2 ${isSelected ? "text-[var(--primary)]" : "text-[var(--foreground)]"}`}>
                    {a.title}
                  </p>
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded shrink-0 ${
                    a.status === "open" ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}>
                    {a.status === "open" ? "เปิด" : "ปิด"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1 bg-[var(--surface)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--primary)] rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-[var(--foreground)] opacity-50 shrink-0">{a.submissions}/{a.total}</span>
                </div>
                <p className="text-xs text-[var(--foreground)] opacity-40 mt-1">{a.points} คะแนน · {a.due}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Right: grading panel ─────────────────────── */}
      <div className="flex-1 min-w-0">
        {!selectedAssign ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white border border-[var(--border)] rounded-lg">
            <div className="w-14 h-14 bg-[var(--accent)]/40 rounded-full flex items-center justify-center mb-4">
              <Star size={24} className="text-[var(--primary)] opacity-60" />
            </div>
            <p className="text-base font-bold text-[var(--foreground)] mb-1">เลือกงานเพื่อให้คะแนน</p>
            <p className="text-sm text-[var(--foreground)] opacity-40">คลิกงานจากรายการทางซ้าย</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">

            {/* Assignment header */}
            <div className="bg-white border border-[var(--border)] rounded-lg p-4">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-xs font-bold text-[var(--foreground)] opacity-40 mb-1 uppercase tracking-wide">
                    {selectedClass.name} · {selectedClass.code}
                  </p>
                  <h3 className="text-lg font-bold text-[var(--foreground)] mb-1">{selectedAssign.title}</h3>
                  <p className="text-sm text-[var(--foreground)] opacity-50">
                    ครบกำหนด {selectedAssign.due} · {selectedAssign.points} คะแนน
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[var(--primary)]">{gradedCount}</p>
                    <p className="text-xs text-[var(--foreground)] opacity-50">ให้คะแนนแล้ว</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[var(--foreground)]">{submissions.length}</p>
                    <p className="text-xs text-[var(--foreground)] opacity-50">ส่งงานทั้งหมด</p>
                  </div>
                  <button
                    onClick={handleSaveAll}
                    className="px-3 py-2 text-xs font-bold rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity"
                  >
                    บันทึกทั้งหมด
                  </button>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[var(--foreground)] opacity-50">ความคืบหน้าการให้คะแนน</span>
                  <span className="font-bold text-[var(--primary)]">{Math.round((gradedCount / Math.max(submissions.length, 1)) * 100)}%</span>
                </div>
                <div className="h-1.5 bg-[var(--surface)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--primary)] rounded-full transition-all"
                    style={{ width: `${Math.round((gradedCount / Math.max(submissions.length, 1)) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Submissions table */}
            <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[var(--accent)]/50  ">
                    {["นักศึกษา", "ไฟล์ที่ส่ง", "เวลาส่ง", "สถานะ", "คะแนน", ""].map((h, i) => (
                      <th key={i} className={`px-4 py-3 text-sm font-medium text-[var(--primary)] opacity-50 ${i === 0 ? "text-left" : "text-center"}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((sub, idx) => {
                    const key        = `${selectedAssignId}-${sub.studentId}`;
                    const scoreVal   = scores[key] ?? sub.score;
                    const isSaved    = saved[key] || sub.status === "graded";
                    return (
                      <tr key={sub.studentId} className="border-t border-[var(--border)] hover:bg-[var(--accent)]/10 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
                              {sub.avatar}
                            </div>
                            <span className="text-sm font-medium text-[var(--foreground)]">{sub.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button className="flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] hover:opacity-70 transition-opacity mx-auto">
                            <FileText size={12} />
                            {sub.file}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-1 text-xs text-[var(--foreground)] opacity-50">
                            {sub.status === "late"
                              ? <><AlertCircle size={11} className="text-amber-500" /><span className="text-amber-600 font-medium">ส่งช้า</span></>
                              : <><Clock size={11} />{sub.submittedAt}</>
                            }
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                            isSaved ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-600"
                          }`}>
                            {isSaved ? "ให้คะแนนแล้ว" : "รอให้คะแนน"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center">
                            <ScoreInput
                              value={scoreVal}
                              max={selectedAssign.points}
                              onChange={(v) => handleScore(sub.studentId, v)}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => handleSave(sub.studentId)}
                            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                              isSaved
                                ? "bg-green-50 text-green-600 cursor-default"
                                : "bg-[var(--primary)] text-white hover:opacity-90"
                            }`}
                          >
                            {isSaved ? <Check size={12} /> : "บันทึก"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {submissions.length === 0 && (
                <p className="text-sm text-[var(--foreground)] opacity-30 text-center py-10">ยังไม่มีนักศึกษาส่งงาน</p>
              )}
            </div>

          </div>
        )}
      </div>

    </div>
  );
}