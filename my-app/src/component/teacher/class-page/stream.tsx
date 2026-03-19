"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Announcement, Assignment } from "./types";

interface Props {
  announcements: Announcement[];
  setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>>;
  upcomingAssignments: Assignment[];
  classCode?: string;
}

function QRCode({ value }: { value: string }) {
  // Simple visual QR placeholder — swap with a real QR library (e.g. qrcode.react)
  return (
    <div className="flex items-center justify-center w-full aspect-square bg-white border border-[var(--border)] rounded-lg p-2">
      <svg viewBox="0 0 37 37" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Finder pattern TL */}
        <rect x="1" y="1" width="7" height="7" rx="1" fill="currentColor"/>
        <rect x="2" y="2" width="5" height="5" rx="0.5" fill="white"/>
        <rect x="3" y="3" width="3" height="3" fill="currentColor"/>
        {/* Finder pattern TR */}
        <rect x="29" y="1" width="7" height="7" rx="1" fill="currentColor"/>
        <rect x="30" y="2" width="5" height="5" rx="0.5" fill="white"/>
        <rect x="31" y="3" width="3" height="3" fill="currentColor"/>
        {/* Finder pattern BL */}
        <rect x="1" y="29" width="7" height="7" rx="1" fill="currentColor"/>
        <rect x="2" y="30" width="5" height="5" rx="0.5" fill="white"/>
        <rect x="3" y="31" width="3" height="3" fill="currentColor"/>
        {/* Data dots (decorative, seeded from value) */}
        {Array.from({ length: 60 }).map((_, i) => {
          const x = 10 + (i % 15) * 1.7;
          const y = 10 + Math.floor(i / 15) * 1.7;
          const on = (value.charCodeAt(i % value.length) + i * 7) % 3 !== 0;
          return on ? <rect key={i} x={x} y={y} width="1.2" height="1.2" fill="currentColor" /> : null;
        })}
        {/* Format info strip */}
        {[0,1,2,3,4,5,7].map((i) => (
          <rect key={`h${i}`} x={9 + i * 1.5} y="8" width="1.2" height="1.2" fill="currentColor" opacity="0.5" />
        ))}
      </svg>
    </div>
  );
}

export default function StreamPage({ announcements, setAnnouncements, upcomingAssignments, classCode = "MATH-7X2K" }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle]       = useState("");
  const [body, setBody]         = useState("");
  const [copied, setCopied]     = useState(false);

  function handleSubmit() {
    if (!title.trim() || !body.trim()) return;
    setAnnouncements((prev) => [
      { id: Date.now(), author: "ผศ.ดร. สมชาย วงศ์ดี", avatar: "สว", time: "เมื่อกี้", title, body },
      ...prev,
    ]);
    setTitle("");
    setBody("");
    setShowForm(false);
  }

  function handleCopy() {
    navigator.clipboard.writeText(classCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex gap-4 items-start">

      {/* ── Sidebar left ─────────────────────────────── */}
      <div className="w-52 shrink-0 flex flex-col gap-3">

        {/* Join code card */}
        <div className="bg-white border border-[var(--border)] rounded-lg p-4">
          <p className="text-xs font-bold text-[var(--foreground)] opacity-50 mb-3 tracking-wide uppercase">รหัสเข้าร่วม</p>

          {/* QR code */}
          <div className="text-[var(--foreground)] mb-3">
            <QRCode value={classCode} />
          </div>

          {/* Code display */}
          <div className="bg-[var(--surface)] rounded-lg px-3 py-2.5 flex items-center justify-between gap-2 mb-2">
            <span className="text-base font-bold tracking-widest text-[var(--primary)]">{classCode}</span>
            <button
              onClick={handleCopy}
              className="shrink-0 text-[var(--foreground)] opacity-40 hover:opacity-100 transition-opacity"
              title="คัดลอกรหัส"
            >
              {copied ? <Check size={14} className="text-green-500 opacity-100" /> : <Copy size={14} />}
            </button>
          </div>

          <p className="text-xs text-[var(--foreground)] opacity-40 text-center leading-relaxed">
            แชร์รหัสหรือสแกน QR ให้นักศึกษาเข้าร่วม
          </p>
        </div>

        {/* Upcoming assignments */}
        <div className="bg-white border border-[var(--border)] rounded-lg p-4">
          <p className="text-xs font-bold text-[var(--foreground)] opacity-50 mb-3 tracking-wide uppercase">งานใกล้ครบกำหนด</p>
          {upcomingAssignments.slice(0, 4).map((a, i) => (
            <div
              key={a.id}
              className={`pb-2.5 mb-2.5 ${i < upcomingAssignments.slice(0, 4).length - 1 ? "border-b border-[var(--border)]" : ""}`}
            >
              <p className="text-xs font-semibold leading-tight mb-0.5 line-clamp-2 text-[var(--foreground)]">{a.title}</p>
              <p className="text-xs text-[var(--foreground)] opacity-50">ครบกำหนด {a.due}</p>
            </div>
          ))}
        </div>

      </div>

      {/* ── Main feed ────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col gap-3">

        {/* Compose card */}
        <div className="bg-white border border-dashed border-[var(--border)] rounded-lg p-4">
          <p className="text-sm font-semibold text-[var(--foreground)] mb-2">เพิ่มประกาศ</p>
          {showForm ? (
            <div className="flex flex-col gap-2">
              <input
                type="text"
                className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                placeholder="หัวข้อประกาศ"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)] resize-none min-h-[80px]"
                placeholder="เนื้อหาประกาศ..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => { setShowForm(false); setTitle(""); setBody(""); }}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity"
                >
                  เผยแพร่
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowForm(true)}
              className="w-full text-left text-sm text-[var(--foreground)] opacity-60 border border-[var(--border)] rounded-lg px-3 py-2 hover:bg-[var(--surface)] transition-colors"
            >
              + สร้างประกาศใหม่
            </button>
          )}
        </div>

        {/* Announcement list */}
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

    </div>
  );
}