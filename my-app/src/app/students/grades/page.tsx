"use client";

import { useState } from "react";
import { STUDENTS, CLASSES, INITIAL_ASSIGNMENTS, gradeLabel } from "@/component/teacher/class-page/types";

const ME = STUDENTS[0];
const MY_CLASSES = CLASSES.filter((c) => c.studentIds.includes(ME.student_id));

// Build per-class grade data from mock assignments + student grade
type ClassGrade = {
  classId: number;
  className: string;
  code: string;
  assignments: { title: string; maxScore: number; score: number; type: string }[];
  average: number;
  grade: string;
};

function buildClassGrades(): ClassGrade[] {
  return MY_CLASSES.map((cls, i) => {
    const items = INITIAL_ASSIGNMENTS.map((a) => ({
      title:    a.title,
      maxScore: a.points,
      score:    a.status === "closed" ? Math.round(a.points * (ME.grade / 100)) : 0,
      type:     a.type,
    }));

    const avg = i === 0 ? ME.grade : Math.max(50, ME.grade - i * 7);

    return {
      classId:     cls.id,
      className:   cls.name,
      code:        cls.code,
      assignments: items,
      average:     avg,
      grade:       gradeLabel(avg),
    };
  });
}

const CLASS_GRADES = buildClassGrades();




const TYPE_LABEL: Record<string, string> = {
  homework: "งาน", quiz: "Quiz", project: "โปรเจกต์",
};



export default function StudentGradesPage() {
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);

  const selectedClass = CLASS_GRADES.find((c) => c.classId === selectedClassId) ?? null;

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[var(--foreground)]">คะแนนรวม</h2>
          <p className="text-sm text-[var(--foreground)] opacity-50 mt-0.5">
            ภาคเรียนที่ 2 / 2568 
          </p>
        </div>
      </div>

      {/* รายวิชา */}
      <div className="flex flex-col gap-3">
        {CLASS_GRADES.map((c) => (
          <div
            key={c.classId}
            onClick={() => setSelectedClassId(selectedClassId === c.classId ? null : c.classId)}
            className={`cursor-pointer bg-white border rounded-lg px-5 py-5 flex items-center gap-3 transition
              ${selectedClassId === c.classId ? "border-[var(--primary)]  ring-[var(--primary)]" : "border-[var(--border)] hover:bg-[var(--accent)]/20"}
            `}
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold `}>
              {c.grade}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xl font-medium text-[var(--foreground)] truncate">{c.className}</p>
              <p className="text-sm text-[var(--foreground)] opacity-50">{c.code}</p>
            </div>
          </div>
        ))}
      </div>


      {selectedClass && (
        <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">

          {/* header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[var(--accent)]/30 border-b border-[var(--border)]">
            <div>
              <span className="text-xl font-semibold text-[var(--foreground)]">{selectedClass.className}</span>
              <span className="ml-2 text-sm opacity-50">{selectedClass.code}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl font-semibold text-[var(--primary)]">{selectedClass.average} / 100</span>
            </div>
          </div>

          {/* Assignments table */}
          <table className="w-full text-xl border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)]">
                {["ชื่องาน", "ประเภท", "คะแนน", "สถานะ"].map((h, i) => (
                  <th
                    key={h}
                    className={`px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] opacity-50 uppercase tracking-wide ${i === 0 ? "text-left" : "text-center"}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {selectedClass.assignments.map((a, i) => {
                const isGraded = INITIAL_ASSIGNMENTS[i]?.status === "closed";
                const pct      = isGraded ? Math.round((a.score / a.maxScore) * 100) : null;
                return (
                  <tr key={i} className="border-t border-[var(--border)] hover:bg-[var(--accent)]/20 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-[var(--foreground)] max-w-xs truncate">{a.title}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[var(--accent)]/30 text-[var(--primary)]">
                        {TYPE_LABEL[a.type] ?? a.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {isGraded ? (
                        <span className="text-sm font-semibold text-[var(--foreground)]">
                          {a.score}
                          <span className="text-xs opacity-40 font-normal">/{a.maxScore}</span>
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--foreground)] opacity-40">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {isGraded ? (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${(pct ?? 0) >= 80 ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-600"}`}>
                          ตรวจแล้ว ({pct}%)
                        </span>
                      ) : (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[var(--surface)] text-[var(--foreground)] opacity-50">
                          รอตรวจ
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Progress bar */}
          <div className="px-4 pb-4 pt-2">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[var(--foreground)] opacity-40">คะแนนรวม</span>
              <span className="font-semibold text-[var(--primary)]">{selectedClass.average}%</span>
            </div>
            <div className="h-1.5 bg-[var(--surface)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--primary)] rounded-full transition-all"
                style={{ width: `${selectedClass.average}%` }}
              />
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
