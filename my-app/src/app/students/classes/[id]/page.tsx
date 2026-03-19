"use client";

import { use, useState } from "react";
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSIGNMENTS,
  STUDENTS,
  CLASSES,
} from "@/component/teacher/class-page/types";
import StudentClassBanner   from "@/component/student/class-page/banner";
import StudentStreamPage    from "@/component/student/class-page/steam";
import StudentClassworkPage from "@/component/student/class-page/work";
import StudentPeoplePage    from "@/component/student/class-page/people";
import StudentGradesPage    from "@/component/student/class-page/grade";

type TabKey = "stream" | "classwork" | "people" | "grades";

const TABS: { key: TabKey; label: string }[] = [
  { key: "stream",    label: "ประกาศ" },
  { key: "classwork", label: "งานและแบบฝึกหัด" },
  { key: "people",    label: "เพื่อนร่วมชั้น" },
  { key: "grades",    label: "ผลการเรียน" },
];

// Mock: logged-in student
const CURRENT_STUDENT_ID = "663380456-7";

interface Props {
  params: Promise<{ id: string }>;
}

export default function StudentClassDetailPage({ params }: Props) {
  const { id } = use(params);
  const classId = Number(id);
  const [tab, setTab] = useState<TabKey>("stream");

  const cls           = CLASSES.find((c) => c.id === classId);
  const student       = STUDENTS.find((s) => s.student_id === CURRENT_STUDENT_ID);
  const classStudents = STUDENTS.filter((s) => cls?.studentIds.includes(s.student_id));
  const assignments   = INITIAL_ASSIGNMENTS;

  if (!cls || !student) return (
    <div className="text-center py-20 text-sm text-[var(--foreground)] opacity-40">ไม่พบข้อมูลวิชา</div>
  );

  return (
    <div
     
    >
      {/* Banner */}
      <StudentClassBanner classId={classId} studentId={CURRENT_STUDENT_ID} />

      {/* Navbar */}
      <nav className="flex gap-6 border-b border-[var(--border)] mb-4">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={[
              "pb-2.5 text-sm font-semibold transition-colors whitespace-nowrap border-b-2",
              tab === t.key
                ? "border-[var(--primary)] text-[var(--primary)]"
                : "border-transparent text-[var(--foreground)] opacity-50 hover:opacity-100",
            ].join(" ")}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      {tab === "stream" && (
        <StudentStreamPage
          announcements={INITIAL_ANNOUNCEMENTS}
          upcomingAssignments={assignments.filter((a) => a.status === "open")}
          classCode={cls.code}
        />
      )}
      {tab === "classwork" && (
        <StudentClassworkPage
          assignments={assignments}
          studentId={CURRENT_STUDENT_ID}
        />
      )}
      {tab === "people" && (
        <StudentPeoplePage
          students={classStudents}
          currentStudentId={CURRENT_STUDENT_ID}
        />
      )}
      {tab === "grades" && (
        <StudentGradesPage
          assignments={assignments}
          student={student}
        />
      )}
    </div>
  );
}