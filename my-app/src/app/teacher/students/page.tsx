"use client";

import { useState, useRef } from "react";
import { Download, Upload, Search, ChevronDown, X, Clock, TrendingUp, AlertCircle } from "lucide-react";
import { STUDENTS, CLASSES, Student } from "@/component/teacher/class-page/types";

// ── Mock attendance history per student ───────────────────────────────────────
const ATTENDANCE_HISTORY: Record<string, { date: string; subject: string; status: "มา" | "ขาด" | "สาย" }[]> = {
  "6401001": [
    { date: "18 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "14 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "11 มี.ค. 2569", subject: "PHY101",  status: "สาย" },
    { date: "7 มี.ค. 2569",  subject: "MATH301", status: "มา" },
    { date: "4 มี.ค. 2569",  subject: "PHY101",  status: "มา" },
  ],
  "6401002": [
    { date: "18 มี.ค. 2569", subject: "MATH301", status: "ขาด" },
    { date: "14 มี.ค. 2569", subject: "CS202",   status: "มา" },
    { date: "11 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "7 มี.ค. 2569",  subject: "CS202",   status: "ขาด" },
    { date: "4 มี.ค. 2569",  subject: "MATH301", status: "มา" },
  ],
  "6401003": [
    { date: "18 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "14 มี.ค. 2569", subject: "PHY101",  status: "มา" },
    { date: "11 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "7 มี.ค. 2569",  subject: "PHY101",  status: "มา" },
    { date: "4 มี.ค. 2569",  subject: "MATH301", status: "สาย" },
  ],
  "6401004": [
    { date: "18 มี.ค. 2569", subject: "MATH301", status: "ขาด" },
    { date: "14 มี.ค. 2569", subject: "CS202",   status: "ขาด" },
    { date: "11 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "7 มี.ค. 2569",  subject: "CS202",   status: "มา" },
    { date: "4 มี.ค. 2569",  subject: "MATH301", status: "ขาด" },
  ],
  "6401005": [
    { date: "18 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "14 มี.ค. 2569", subject: "PHY101",  status: "มา" },
    { date: "11 มี.ค. 2569", subject: "MATH301", status: "มา" },
    { date: "7 มี.ค. 2569",  subject: "PHY101",  status: "มา" },
    { date: "4 มี.ค. 2569",  subject: "MATH301", status: "มา" },
  ],
  "6401006": [
    { date: "18 มี.ค. 2569", subject: "MATH301", status: "สาย" },
    { date: "14 มี.ค. 2569", subject: "CS202",   status: "ขาด" },
    { date: "11 มี.ค. 2569", subject: "MATH301", status: "ขาด" },
    { date: "7 มี.ค. 2569",  subject: "CS202",   status: "มา" },
    { date: "4 มี.ค. 2569",  subject: "MATH301", status: "ขาด" },
  ],
};

const AVATAR_COLORS = [
  "bg-violet-100 text-violet-700", "bg-teal-100 text-teal-700",
  "bg-rose-100 text-rose-700",     "bg-sky-100 text-sky-700",
  "bg-pink-100 text-pink-700",     "bg-emerald-100 text-emerald-700",
];

const STATUS_STYLE = {
  "มา":  "bg-green-50 text-green-700",
  "ขาด": "bg-red-50 text-red-500",
  "สาย": "bg-amber-50 text-amber-600",
};

// ── History drawer ─────────────────────────────────────────────────────────────
function HistoryDrawer({ student, onClose }: { student: Student; onClose: () => void }) {
  const history = ATTENDANCE_HISTORY[student.student_id] ?? [];
  const came    = history.filter((h) => h.status === "มา").length;
  const late    = history.filter((h) => h.status === "สาย").length;
  const absent  = history.filter((h) => h.status === "ขาด").length;
  const pct     = history.length > 0 ? Math.round(((came + late) / history.length) * 100) : 0;
  const idx     = STUDENTS.findIndex((s) => s.student_id === student.student_id);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl flex flex-col">

        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border)]">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl font-medium shrink-0 ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
            {student.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xl font-medium text-[var(--foreground)] truncate">{student.name}</p>
            <p className="text-sm text-[var(--foreground)] opacity-50">{student.student_id}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-[var(--foreground)] opacity-40 hover:opacity-100 hover:bg-[var(--surface)] transition-all">
            <X size={16} />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 px-5 py-4 border-b border-[var(--border)]">
          {[
            { label: "มาเรียน",  value: came,   color: "text-green-600" },
            { label: "สาย",      value: late,   color: "text-amber-600" },
            { label: "ขาดเรียน", value: absent, color: "text-red-500" },
          ].map((s) => (
            <div key={s.label} className="bg-[var(--surface)] rounded-lg px-3 py-2 text-center">
              <p className={`text-2xl font-medium ${s.color}`}>{s.value}</p>
              <p className="text-sm text-[var(--foreground)] opacity-50">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Attendance rate */}
        <div className="px-5 py-3 border-b border-[var(--border)]">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-semimedium text-[var(--foreground)] opacity-60 flex items-center gap-1"><TrendingUp size={11} /> อัตราเข้าเรียน</span>
            <span className="font-medium text-[var(--primary)]">{pct}%</span>
          </div>
          <div className="h-1.5 bg-[var(--surface)] rounded-full overflow-hidden">
            <div className="h-full bg-[var(--primary)] rounded-full" style={{ width: `${pct}%` }} />
          </div>
          {pct < 80 && (
            <div className="flex items-center gap-1.5 mt-2 text-sm text-amber-600 font-semimedium">
              <AlertCircle size={11} /> เข้าเรียนต่ำกว่า 80%
            </div>
          )}
        </div>

        {/* History list */}
        <div className="flex-1 overflow-y-auto">
          <p className="px-5 py-3 text-sm font-medium text-[var(--foreground)] opacity-50 uppercase tracking-wide border-b border-[var(--border)]">ประวัติการเข้าเรียน</p>
          {history.length === 0 && (
            <p className="text-sm text-[var(--foreground)] opacity-30 text-center py-10">ยังไม่มีประวัติ</p>
          )}
          {history.map((h, i) => (
            <div key={i} className="flex items-center gap-3 px-5 py-3 border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface)] transition-colors">
              <div className="flex items-center gap-1.5 text-sm text-[var(--foreground)] opacity-50 shrink-0">
                <Clock size={11} />
                {h.date}
              </div>
              <span className="text-sm font-semimedium text-[var(--foreground)] opacity-60 flex-1">{h.subject}</span>
              <span className={`text-sm font-medium px-2 py-0.5 rounded-md ${STATUS_STYLE[h.status]}`}>{h.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function TeacherStudentsPage() {
  const [selectedClassId, setSelectedClassId] = useState<number | "all">("all");
  const [search, setSearch]                   = useState("");
  const [drawerStudent, setDrawerStudent]     = useState<Student | null>(null);
  const fileInputRef                          = useRef<HTMLInputElement>(null);

  // Filter students
  const classFilter = selectedClassId === "all"
    ? STUDENTS
    : STUDENTS.filter((s) => {
        const cls = CLASSES.find((c) => c.id === selectedClassId);
        return cls?.studentIds.includes(s.student_id);
      });

  const filtered = classFilter.filter(
    (s) => s.name.includes(search) || s.student_id.includes(search)
  );


  function handleExport() {
    const rows = [
      ["รหัสนักศึกษา", "ชื่อ-นามสกุล", "คะแนน", "เข้าเรียน(%)"],
      ...filtered.map((s) => [s.student_id, s.name, s.grade, s.attendance + "%"]),
    ];
    const csv  = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const avgAttend = filtered.length > 0
    ? Math.round(filtered.reduce((a, s) => a + s.attendance, 0) / filtered.length)
    : 0;
  const atRisk = filtered.filter((s) => s.attendance < 80).length;

  return (
    <div className="flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[var(--foreground)]">รายชื่อนักศึกษา</h2>
          <p className="text-sm text-[var(--foreground)] opacity-50">ทุกวิชา · {STUDENTS.length} คน</p>
        </div>
       
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white border border-[var(--border)] rounded-lg px-4 py-3">
          <p className="text-xs font-medium text-[var(--foreground)] opacity-50 mb-1">นักศึกษาทั้งหมด</p>
          <p className="text-xl font-semibold text-[var(--foreground)]">{filtered.length}</p>
        </div>
        <div className="bg-white border border-[var(--border)] rounded-lg px-4 py-3">
          <p className="text-xs font-medium text-[var(--foreground)] opacity-50 mb-1">เข้าเรียนเฉลี่ย</p>
          <p className="text-xl font-semibold text-[var(--primary)]">{avgAttend}%</p>
        </div>
        <div className="bg-white border border-[var(--border)] rounded-lg px-4 py-3">
          <p className="text-xs font-medium text-[var(--foreground)] opacity-50 mb-1">เสี่ยงตก (&lt;80%)</p>
          <p className={`text-xl font-semibold ${atRisk > 0 ? "text-red-500" : "text-green-600"}`}>{atRisk} คน</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="bg-white border border-[var(--border)] rounded-lg px-4 py-3 flex flex-wrap items-center gap-3">
        {/* Class dropdown */}
        <div className="relative">
          <select
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="appearance-none border border-[var(--border)] rounded-lg pl-3 pr-8 py-1.5 text-sm text-[var(--foreground)] bg-white outline-none focus:border-[var(--primary)] cursor-pointer"
          >
            <option value="all">ทุกวิชา</option>
            {CLASSES.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
            ))}
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--foreground)] opacity-40 pointer-events-none" />
        </div>

        <div className="flex-1" />

        {/* Search */}
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--foreground)] opacity-40" />
          <input
            type="text"
            placeholder="ค้นหาชื่อหรือรหัส..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 border border-[var(--border)] rounded-lg text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)] w-52"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white  rounded-lg overflow-hidden">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[var(--accent)]/50">
              {["นักศึกษา", "รหัส", "วิชาที่ลงทะเบียน", "คะแนน", "เข้าเรียน", ""].map((h, i) => (
                <th key={i} className={`px-4 py-3 text-xs font-semibold text-[var(--primary)] opacity-60 uppercase tracking-wide ${i === 0 ? "text-left" : "text-center"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, idx) => {
              const subjects = CLASSES.filter((c) => c.studentIds.includes(s.student_id));
              return (
                <tr key={s.id} className="border-t border-[var(--border)] hover:bg-[var(--accent)]/10 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
                        {s.avatar}
                      </div>
                      <span className="text-sm font-medium text-[var(--foreground)]">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-[var(--foreground)] opacity-50 font-mono">{s.student_id}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-wrap gap-1 justify-center">
                      {subjects.map((c) => (
                        <span key={c.id} className="text-sm font-semimedium px-1.5 py-0.5 rounded bg-[var(--accent)]/40 text-[var(--primary)]">{c.code}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-sm font-semibold text-[var(--foreground)]">{s.grade}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-sm font-medium ${s.attendance >= 80 ? "text-green-600" : "text-red-500"}`}>
                      {s.attendance}%
                    </span>
                    {s.attendance < 80 && (
                      <div className="flex justify-center mt-0.5">
                        <AlertCircle size={11} className="text-amber-500" />
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => setDrawerStudent(s)}
                      className="text-sm font-semimedium text-[var(--primary)] hover:opacity-70 transition-opacity"
                    >
                      ประวัติ →
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="text-sm text-[var(--foreground)] opacity-30 text-center py-10">ไม่พบนักศึกษา</p>
        )}
      </div>

      {/* History drawer */}
      {drawerStudent && (
        <HistoryDrawer student={drawerStudent} onClose={() => setDrawerStudent(null)} />
      )}

    </div>
  );
}