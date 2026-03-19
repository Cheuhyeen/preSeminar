"use client";

import { useState } from "react";
import { QrCode, Hash, CheckCircle, AlertCircle, Clock, TrendingUp, ChevronDown } from "lucide-react";
import { STUDENTS, CLASSES } from "@/component/teacher/class-page/types";

const ME = STUDENTS[0];
const MY_CLASSES = CLASSES.filter((c) => c.studentIds.includes(ME.student_id));

type AttendRecord = { date: string; subject: string; status: "มา" | "สาย" | "ขาด" };

const HISTORY: AttendRecord[] = [
  { date: "18 มี.ค. 2569", subject: "MATH301", status: "มา" },
  { date: "14 มี.ค. 2569", subject: "MATH301", status: "มา" },
  { date: "11 มี.ค. 2569", subject: "PHY101",  status: "สาย" },
  { date: "7 มี.ค. 2569",  subject: "MATH301", status: "มา" },
  { date: "4 มี.ค. 2569",  subject: "PHY101",  status: "มา" },
  { date: "28 ก.พ. 2569",  subject: "MATH301", status: "มา" },
  { date: "25 ก.พ. 2569",  subject: "PHY101",  status: "ขาด" },
];

const STATUS_STYLE: Record<string, string> = {
  "มา":  "bg-green-50 text-green-700",
  "สาย": "bg-amber-50 text-amber-600",
  "ขาด": "bg-red-50 text-red-500",
};

const WRONG_PIN_MSG  = "PIN ไม่ถูกต้อง โปรดลองใหม่";
const CORRECT_PIN    = "123456";

export default function StudentAttendancePage() {
  const [mode, setMode]             = useState<"pin" | "qr">("pin");
  const [pin, setPin]               = useState("");
  const [result, setResult]         = useState<"" | "success" | "fail">("");
  const [classFilter, setClassFilter] = useState("all");

  function handleCheck() {
    if (pin === CORRECT_PIN) {
      setResult("success");
      setPin("");
    } else {
      setResult("fail");
    }
  }

  const filtered = classFilter === "all"
    ? HISTORY
    : HISTORY.filter((h) => h.subject === classFilter);

  const came   = HISTORY.filter((h) => h.status === "มา").length;
  const late   = HISTORY.filter((h) => h.status === "สาย").length;
  const absent = HISTORY.filter((h) => h.status === "ขาด").length;
  const total  = HISTORY.length;
  const pct    = total > 0 ? Math.round(((came + late) / total) * 100) : 0;

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-[var(--foreground)]">เช็คชื่อเข้าเรียน</h2>
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Check-in card */}
        <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
          {/* Mode tabs */}
          <div className="flex border-b border-[var(--border)]">
            {(["pin", "qr"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setResult(""); setPin(""); }}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors ${
                  mode === m
                    ? "border-b-2 border-[var(--primary)] text-[var(--primary)]"
                    : "text-[var(--foreground)] opacity-50 hover:opacity-80"
                }`}
              >
                {m === "pin" ? <><Hash size={14} /> กรอก PIN</> : <><QrCode size={14} /> สแกน QR</>}
              </button>
            ))}
          </div>

          <div className="p-5">
            {mode === "pin" ? (
              <>
                
                <input
                  inputMode="numeric"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setResult(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleCheck()}
                  placeholder="● ● ● ● ● ●"
                  className="w-full text-center text-2xl tracking-[0.5em] border border-[var(--border)] rounded-lg py-3 outline-none focus:border-[var(--primary)] bg-[var(--accent)]/20 font-mono mb-3"
                />
                <button
                  onClick={handleCheck}
                  disabled={pin.length !== 6}
                  className="w-full py-4 rounded-lg bg-[var(--primary)] text-white text-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-40"
                >
                  เช็คชื่อ
                </button>

                {result === "success" && (
                  <div className="mt-3 flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2.5">
                    <CheckCircle size={14} className="text-green-600 shrink-0" />
                    <p className="text-sm text-green-700 font-medium">เช็คชื่อสำเร็จ! บันทึกการเข้าเรียนแล้ว</p>
                  </div>
                )}
                {result === "fail" && (
                  <div className="mt-3 flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5">
                    <AlertCircle size={14} className="text-red-500 shrink-0" />
                    <p className="text-sm text-red-600">{WRONG_PIN_MSG}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="w-40 h-40 bg-[var(--surface)] border-2 border-dashed border-[var(--border)] rounded-lg flex items-center justify-center">
                  <QrCode size={48} className="text-[var(--foreground)] opacity-20" />
                </div>
                <p className="text-sm text-[var(--foreground)] opacity-50 text-center">
                  ให้อาจารย์แสดง QR Code แล้วกดสแกน
                </p>
                <button className="px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-sm font-medium hover:opacity-90 transition-opacity">
                  เปิดกล้องสแกน
                </button>
              </div>
            )}
          </div>

          {/* Overall rate */}
          <div className="px-5 pb-5">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-[var(--foreground)] opacity-50 flex items-center gap-1">
                <TrendingUp size={10} /> อัตราเข้าเรียนรวม
              </span>
              <span className={`font-semibold ${pct < 80 ? "text-red-500" : "text-[var(--primary)]"}`}>{pct}%</span>
            </div>
            <div className="h-1.5 bg-[var(--surface)] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${pct < 80 ? "bg-red-500" : "bg-[var(--primary)]"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {pct < 80 && (
              <p className="text-xs text-amber-600 mt-1.5 flex items-center gap-1">
                <AlertCircle size={10} /> เข้าเรียนต่ำกว่า 80%
              </p>
            )}
          </div>
        </div>

        {/* Attendance history */}
        <div className="lg:col-span-2 bg-white border border-[var(--border)] rounded-lg overflow-hidden">
          {/* Summary row */}
          <div className="grid grid-cols-3 border-b border-[var(--border)]">
            {[
              { label: "มาเรียน",  value: came,   color: "text-green-600" },
              { label: "สาย",      value: late,   color: "text-amber-600" },
              { label: "ขาดเรียน", value: absent, color: "text-red-500" },
            ].map((s) => (
              <div key={s.label} className="px-4 py-3 text-center border-r last:border-0 border-[var(--border)]">
                <p className={`text-xl font-semibold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-[var(--foreground)] opacity-50">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Filter */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)]">
            <p className="text-xs font-semibold text-[var(--foreground)] opacity-50 uppercase tracking-wide">ประวัติ</p>
            <div className="relative">
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="appearance-none border border-[var(--border)] rounded-lg pl-2.5 pr-7 py-1 text-xs text-[var(--foreground)] bg-white outline-none focus:border-[var(--primary)] cursor-pointer"
              >
                <option value="all">ทุกวิชา</option>
                {MY_CLASSES.map((c) => (
                  <option key={c.id} value={c.code}>{c.code}</option>
                ))}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--foreground)] opacity-40 pointer-events-none" />
            </div>
          </div>

          {/* List */}
          <div className="divide-y divide-[var(--border)]">
            {filtered.map((h, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--surface)] transition-colors">
                <Clock size={11} className="text-[var(--foreground)] opacity-30 shrink-0" />
                <span className="text-xs text-[var(--foreground)] opacity-50 w-32 shrink-0">{h.date}</span>
                <span className="text-sm text-[var(--foreground)] opacity-70 flex-1 font-medium">{h.subject}</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${STATUS_STYLE[h.status]}`}>{h.status}</span>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-[var(--foreground)] opacity-30 text-center py-10">ไม่มีประวัติ</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
