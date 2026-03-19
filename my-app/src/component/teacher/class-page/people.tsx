"use client";

import { useState } from "react";
import { Student, gradeLabel } from "./types";

interface Props {
  students: Student[];
}

function gradeStyle(g: number) {
  if (g >= 80) return "bg-green-50 text-green-700";
  if (g >= 70) return "bg-blue-50 text-blue-700";
  if (g >= 60) return "bg-amber-50 text-amber-700";
  return "bg-red-50 text-red-600";
}

const AVATAR_COLORS = [
  "bg-violet-100 text-violet-700",
  "bg-teal-100 text-teal-700",
  "bg-rose-100 text-rose-700",
  "bg-sky-100 text-sky-700",
  "bg-pink-100 text-pink-700",
  "bg-emerald-100 text-emerald-700",
];

export default function PeoplePage({ students }: Props) {
  const [search, setSearch] = useState("");

  const filtered = students.filter(
    (s) => s.name.includes(search) || s.student_id.includes(search)
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xl font-medium text-[var(--foreground)]">
          นักศึกษาลงทะเบียน ({students.length} คน)
        </p>
        <input
          type="text"
          placeholder="ค้นหาชื่อหรือรหัส..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-48 border border-[var(--border)] rounded-lg px-3 py-1.5 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
        />
      </div>

      <div className="bg-white border  border-[var(--border)] rounded-lg overflow-hidden">
        <table className="w-full text-sm  border-collapse ">
          <thead>
            <tr className="bg-[var(--accent)]/50 ">
              {["นักศึกษา", "รหัสนักศึกษา", "คะแนน", "เข้าเรียน"].map((h, i) => (
                <th
                  key={h}
                  className={`px-8 py-5 text-xl font-medium text-[var(--primary)] opacity-50 ${i === 0 ? "text-left" : "text-center"}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, idx) => (
              <tr
                key={s.id}
                className="border-t border-[var(--border)] hover:bg-[var(--accent)]/10   transition-colors"
              >
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0 ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
                      {s.avatar}
                    </div>
                    <span className="font-medium text-[var(--foreground)]">{s.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center text-[var(--foreground)] opacity-50 font-semimedium">
                  {s.student_id}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`text-sm font-medium px-2 py-0.5 rounded-md ${gradeStyle(s.grade)}`}>
                    {s.grade}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`font-medium ${s.attendance >= 80 ? "text-green-600" : "text-red-500"}`}>
                    {s.attendance}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}