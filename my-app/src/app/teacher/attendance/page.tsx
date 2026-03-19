"use client";

import { useState, useEffect, useRef } from "react";
import { QrCode, X, RefreshCw, Check, Clock, Download, ChevronDown, BookOpen } from "lucide-react";
import { STUDENTS, CLASSES, ClassRoom } from "@/component/teacher/class-page/types";

type SessionStatus = "idle" | "active" | "closed";

interface AttendRecord {
  studentId: string;
  name: string;
  avatar: string;
  checkedAt: string;
}

// ── QR SVG (decorative — swap with react-qr-code for real scanning) ──────────
function QRDisplay({ code }: { code: string }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-inner border border-[var(--border)] w-48 h-48 flex items-center justify-center mx-auto">
      <svg viewBox="0 0 37 37" className="w-full h-full text-[var(--foreground)]" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="7" height="7" rx="1" fill="currentColor"/>
        <rect x="2" y="2" width="5" height="5" rx="0.5" fill="white"/>
        <rect x="3" y="3" width="3" height="3" fill="currentColor"/>
        <rect x="29" y="1" width="7" height="7" rx="1" fill="currentColor"/>
        <rect x="30" y="2" width="5" height="5" rx="0.5" fill="white"/>
        <rect x="31" y="3" width="3" height="3" fill="currentColor"/>
        <rect x="1" y="29" width="7" height="7" rx="1" fill="currentColor"/>
        <rect x="2" y="30" width="5" height="5" rx="0.5" fill="white"/>
        <rect x="3" y="31" width="3" height="3" fill="currentColor"/>
        {Array.from({ length: 80 }).map((_, i) => {
          const x = 10 + (i % 16) * 1.6;
          const y = 10 + Math.floor(i / 16) * 1.6;
          const on = (code.charCodeAt(i % code.length) + i * 13) % 3 !== 0;
          return on ? <rect key={i} x={x} y={y} width="1.2" height="1.2" fill="currentColor" /> : null;
        })}
      </svg>
    </div>
  );
}

function generatePin()  { return String(Math.floor(100000 + Math.random() * 900000)); }
function generateCode() { return Math.random().toString(36).substring(2, 8).toUpperCase(); }
function nowTime()      { return new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit", second: "2-digit" }); }

const AVATAR_COLORS = [
  "bg-violet-100 text-violet-700", "bg-teal-100 text-teal-700",
  "bg-rose-100 text-rose-700",     "bg-sky-100 text-sky-700",
  "bg-pink-100 text-pink-700",     "bg-emerald-100 text-emerald-700",
];

export default function TeacherAttendancePage() {
  const [selectedClass, setSelectedClass] = useState<ClassRoom | null>(null);
  const [dropdownOpen, setDropdownOpen]   = useState(false);
  const [status, setStatus]               = useState<SessionStatus>("idle");
  const [pin, setPin]                     = useState("");
  const [qrCode, setQrCode]               = useState("");
  const [attended, setAttended]           = useState<AttendRecord[]>([]);
  const [elapsed, setElapsed]             = useState(0);
  const [timeLimit, setTimeLimit]         = useState(10);
  const [tab, setTab]                     = useState<"qr" | "pin">("qr");
  const timerRef                          = useRef<ReturnType<typeof setInterval> | null>(null);
  const simRef                            = useRef<ReturnType<typeof setInterval> | null>(null);

  // Students in the selected class
  const classStudents = selectedClass
    ? STUDENTS.filter((s) => selectedClass.studentIds.includes(s.student_id))
    : [];

  useEffect(() => {
    if (status === "active") {
      timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
      let idx = 0;
      simRef.current = setInterval(() => {
        const remaining = classStudents.filter((s) => !attended.find((a) => a.studentId === s.student_id));
        if (idx < remaining.length) {
          const s = remaining[idx];
          setAttended((prev) => [...prev, { studentId: s.student_id, name: s.name, avatar: s.avatar, checkedAt: nowTime() }]);
          idx++;
        }
      }, 2500);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (simRef.current)   clearInterval(simRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (simRef.current)   clearInterval(simRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  useEffect(() => {
    if (elapsed >= timeLimit * 60 && status === "active") handleClose();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed]);

  function handleStart() {
    if (!selectedClass) return;
    setPin(generatePin());
    setQrCode(generateCode());
    setAttended([]);
    setElapsed(0);
    setStatus("active");
  }

  function handleRefresh() { setPin(generatePin()); setQrCode(generateCode()); }
  function handleClose()   { setStatus("closed"); if (timerRef.current) clearInterval(timerRef.current); if (simRef.current) clearInterval(simRef.current); }
  function handleReset()   { setStatus("idle"); setAttended([]); setElapsed(0); }

  const absent    = classStudents.filter((s) => !attended.find((a) => a.studentId === s.student_id));
  const pct       = classStudents.length > 0 ? Math.round((attended.length / classStudents.length) * 100) : 0;
  const mins      = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const secs      = String(elapsed % 60).padStart(2, "0");
  const remaining = timeLimit * 60 - elapsed;
  const remMins   = String(Math.max(0, Math.floor(remaining / 60))).padStart(2, "0");
  const remSecs   = String(Math.max(0, remaining % 60)).padStart(2, "0");

  return (
    <div className="flex flex-col gap-5">

      {/* ── Header ─────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-[var(--foreground)]">เช็คชื่อเข้าเรียน</h2>
          <p className="text-sm text-[var(--foreground)] opacity-50">
            {new Date().toLocaleDateString("th-TH", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {status === "active" && (
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              กำลังเปิดรับ · {mins}:{secs}
            </div>
          )}
          {status === "closed" && (
            <div className="flex items-center gap-2 bg-gray-100 text-gray-500 px-3 py-1.5 rounded-lg text-sm font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
              ปิดการเช็คชื่อแล้ว
            </div>
          )}
        </div>
      </div>

      {/* ── Class selector ─────────────────────────────── */}
      <div className="bg-white border border-[var(--border)] rounded-lg p-4">
        <p className="text-sm font-semibold text-[var(--foreground)] opacity-50 mb-2">เลือกวิชา</p>
        <div className="relative">
          <button
            onClick={() => status === "idle" && setDropdownOpen((o) => !o)}
            disabled={status !== "idle"}
            className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg border transition-colors text-left
              ${selectedClass ? "border-[var(--primary)] bg-[var(--accent)]/30" : "border-[var(--border)] bg-[var(--surface)]"}
              ${status !== "idle" ? "opacity-60 cursor-not-allowed" : "hover:border-[var(--primary)]/60 cursor-pointer"}`}
          >
            {selectedClass ? (
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-md bg-[var(--primary)] flex items-center justify-center shrink-0">
                  <BookOpen size={14} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--foreground)] truncate">{selectedClass.name}</p>
                  <p className="text-sm text-[var(--foreground)] opacity-50">{selectedClass.code} · {selectedClass.schedule} · {selectedClass.studentIds.length} คน</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                  <BookOpen size={14} className="text-[var(--foreground)] opacity-30" />
                </div>
                <span className="text-sm text-[var(--foreground)] opacity-40">เลือกวิชาที่ต้องการเช็คชื่อ...</span>
              </div>
            )}
            <ChevronDown size={16} className={`text-[var(--foreground)] opacity-40 shrink-0 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
          </button>

          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[var(--border)] rounded-lg shadow-lg z-20 overflow-hidden">
              {CLASSES.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => { setSelectedClass(cls); setDropdownOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[var(--surface)] transition-colors border-b border-[var(--border)] last:border-0
                    ${selectedClass?.id === cls.id ? "bg-[var(--accent)]/30" : ""}`}
                >
                  <div className="w-8 h-8 rounded-md bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
                    <BookOpen size={14} className="text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">{cls.name}</p>
                    <p className="text-sm text-[var(--foreground)] opacity-50">{cls.code} · {cls.schedule} · {cls.studentIds.length} คน</p>
                  </div>
                  {selectedClass?.id === cls.id && <Check size={14} className="ml-auto text-[var(--primary)]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {dropdownOpen && <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />}

      {/* ── IDLE ───────────────────────────────────────── */}
      {status === "idle" && (
        <div className="flex flex-col items-center justify-center py-14 bg-white rounded-lg border border-[var(--border)]">
          <div className="w-14 h-14 bg-[var(--accent)] rounded-full flex items-center justify-center mb-4">
            <QrCode size={24} className="text-[var(--primary)]" />
          </div>
          <p className="text-base font-bold text-[var(--foreground)] mb-1">
            {selectedClass ? `พร้อมเช็คชื่อ: ${selectedClass.name}` : "เลือกวิชาก่อนเริ่ม"}
          </p>
          <p className="text-sm text-[var(--foreground)] opacity-50 mb-6 text-center max-w-sm">
            {selectedClass
              ? `นักศึกษา ${selectedClass.studentIds.length} คน · ${selectedClass.schedule}`
              : "เลือกวิชาจากด้านบนเพื่อเริ่มการเช็คชื่อ"}
          </p>
          <div className="flex items-center gap-2 mb-6">
            <label className="text-sm font-semibold text-[var(--foreground)] opacity-60">เวลาเปิดรับ</label>
            <select
              value={timeLimit}
              onChange={(e) => setTimeLimit(Number(e.target.value))}
              className="border border-[var(--border)] rounded-lg px-2 py-1 text-sm text-[var(--foreground)] bg-white outline-none focus:border-[var(--primary)]"
            >
              {[5, 10, 15, 20, 30].map((m) => <option key={m} value={m}>{m} นาที</option>)}
            </select>
          </div>
          <button
            onClick={handleStart}
            disabled={!selectedClass}
            className="px-6 py-2.5 rounded-lg bg-[var(--primary)] text-white text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
          >
            เริ่มเช็คชื่อ
          </button>
        </div>
      )}

      {/* ── ACTIVE ─────────────────────────────────────── */}
      {status === "active" && (
        <div className="grid grid-cols-5 gap-4 items-start">

          {/* QR / PIN panel */}
          <div className="col-span-2 bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="flex border-b border-[var(--border)]">
              {(["qr", "pin"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`flex-1 py-2.5 text-sm font-bold transition-colors ${tab === t ? "text-[var(--primary)] border-b-2 border-[var(--primary)]" : "text-[var(--foreground)] opacity-40 hover:opacity-70"}`}>
                  {t === "qr" ? "QR Code" : "PIN"}
                </button>
              ))}
            </div>
            <div className="p-5 flex flex-col items-center gap-4">
              {tab === "qr" ? (
                <>
                  <QRDisplay code={qrCode} />
                  <p className="text-sm text-[var(--foreground)] opacity-40 text-center">สแกนด้วยกล้องโทรศัพท์</p>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 py-6">
                  <p className="text-sm font-semibold text-[var(--foreground)] opacity-50">รหัส PIN</p>
                  <div className="flex gap-2">
                    {pin.split("").map((d, i) => (
                      <div key={i} className="w-10 h-12 bg-[var(--surface)] rounded-lg flex items-center justify-center text-2xl font-bold text-[var(--primary)] border border-[var(--border)]">{d}</div>
                    ))}
                  </div>
                  <p className="text-sm text-[var(--foreground)] opacity-40 text-center">กรอก PIN ในแอปนักศึกษา</p>
                </div>
              )}

              <div className="w-full bg-[var(--surface)] rounded-lg px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm text-[var(--foreground)] opacity-60">
                  <Clock size={12} /> เหลือเวลา
                </div>
                <span className={`text-sm font-bold tabular-nums ${remaining < 60 ? "text-red-500" : "text-[var(--foreground)]"}`}>
                  {remMins}:{remSecs}
                </span>
              </div>

              <div className="w-full flex gap-2">
                <button onClick={handleRefresh} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-semibold border border-[var(--border)] rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors">
                  <RefreshCw size={12} /> รีเฟรช
                </button>
                <button onClick={handleClose} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-bold bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors border border-red-100">
                  <X size={12} /> ปิดรับ
                </button>
              </div>
            </div>
          </div>

          {/* Live list */}
          <div className="col-span-3 bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border)]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-bold text-[var(--foreground)]">เข้าเรียนแล้ว</p>
                <p className="text-sm font-bold text-[var(--primary)]">{attended.length}/{classStudents.length} คน · {pct}%</p>
              </div>
              <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                <div className="h-full bg-[var(--primary)] rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="flex border-b border-[var(--border)]">
              <div className="flex-1 py-2 text-center text-sm font-bold text-green-700 bg-green-50">มาเรียน ({attended.length})</div>
              <div className="flex-1 py-2 text-center text-sm font-bold text-red-500 bg-red-50">ขาดเรียน ({absent.length})</div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-[var(--border)]">
              <div className="max-h-72 overflow-y-auto">
                {attended.length === 0 && <p className="text-sm text-[var(--foreground)] opacity-30 text-center py-8">รอนักศึกษาเช็คชื่อ...</p>}
                {attended.map((r, i) => (
                  <div key={r.studentId} className="flex items-center gap-2.5 px-4 py-2.5 border-b border-[var(--border)] last:border-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>{r.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[var(--foreground)] truncate">{r.name}</p>
                      <p className="text-sm text-[var(--foreground)] opacity-40">{r.checkedAt}</p>
                    </div>
                    <Check size={12} className="text-green-500 shrink-0" />
                  </div>
                ))}
              </div>
              <div className="max-h-72 overflow-y-auto">
                {absent.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-2.5 px-4 py-2.5 border-b border-[var(--border)] last:border-0 opacity-50">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>{s.avatar}</div>
                    <p className="text-sm font-semibold text-[var(--foreground)] truncate">{s.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── CLOSED ─────────────────────────────────────── */}
      {status === "closed" && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "เข้าเรียน",  value: attended.length, color: "text-green-600" },
              { label: "ขาดเรียน",  value: absent.length,    color: "text-red-500" },
              { label: "อัตราเข้า",  value: `${pct}%`,       color: "text-[var(--primary)]" },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-[var(--border)] rounded-lg px-4 py-3">
                <p className="text-sm font-semibold text-[var(--foreground)] opacity-50 mb-1">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)]">
              <div>
                <p className="text-sm font-bold text-[var(--foreground)]">ผลการเช็คชื่อ</p>
                <p className="text-sm text-[var(--foreground)] opacity-50">{selectedClass?.name} · {selectedClass?.code}</p>
              </div>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:opacity-70 transition-opacity">
                <Download size={12} /> ส่งออก
              </button>
            </div>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--surface)]">
                  {["นักศึกษา", "รหัส", "เวลาเช็คชื่อ", "สถานะ"].map((h, i) => (
                    <th key={h} className={`px-4 py-2.5 text-sm font-bold text-[var(--foreground)] opacity-50 ${i === 0 ? "text-left" : "text-center"}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {classStudents.map((s, i) => {
                  const rec = attended.find((a) => a.studentId === s.student_id);
                  return (
                    <tr key={s.id} className="border-t border-[var(--border)] hover:bg-[var(--surface)] transition-colors">
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>{s.avatar}</div>
                          <span className="text-sm font-semibold text-[var(--foreground)]">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-center text-sm text-[var(--foreground)] opacity-50">{s.student_id}</td>
                      <td className="px-4 py-2.5 text-center text-sm text-[var(--foreground)] opacity-60">{rec ? rec.checkedAt : "—"}</td>
                      <td className="px-4 py-2.5 text-center">
                        <span className={`text-sm font-bold px-2 py-0.5 rounded-md ${rec ? "bg-green-50 text-green-700" : "bg-red-50 text-red-500"}`}>
                          {rec ? "มาเรียน" : "ขาด"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <button onClick={handleReset} className="px-4 py-2 text-sm font-bold rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity">
              เช็คชื่อรอบใหม่
            </button>
          </div>
        </div>
      )}

    </div>
  );
}