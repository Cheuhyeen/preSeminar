"use client";

import { use, useState } from "react";
import {
  Announcement,
  Assignment,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSIGNMENTS,
  STUDENTS,
  TabKey,
} from "@/component/teacher/class-page/types";
import ClassBanner from "@/component/teacher/class-page/banner";
import StreamPage from "@/component/teacher/class-page/stream";
import ClassworkPage from "@/component/teacher/class-page/classwork";
import PeoplePage from "@/component/teacher/class-page/people";
import GradesPage from "@/component/teacher/class-page/grade";

const TABS: { key: TabKey; label: string }[] = [
  { key: "stream", label: "ประกาศ" },
  { key: "classwork", label: "งานและแบบฝึกหัด" },
  { key: "people", label: "รายชื่อนักศึกษา" },
  { key: "grades", label: "คะแนน" },
];

interface Props {
  params: Promise<{ id: string }>;
}

export default function ClassDetailPage({ params }: Props) {
  const { id } = use(params);
  const [tab, setTab] = useState<TabKey>("stream");
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [assignments, setAssignments] = useState<Assignment[]>(INITIAL_ASSIGNMENTS);



  return (
    <div
    >
      <ClassBanner classId={Number(id)} assignments={assignments} students={STUDENTS} />

      <nav className="flex gap-6 border-b border-[var(--border)] mb-4">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={[
              "pb-2.5 text-sm font-medium transition-colors whitespace-nowrap border-b-2",
              tab === t.key
                ? "border-[var(--primary)] text-[var(--primary)]"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            ].join(" ")}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "stream" && (
        <StreamPage
          announcements={announcements}
          setAnnouncements={setAnnouncements}
          upcomingAssignments={assignments.filter((a) => a.status === "open")}
        />
      )}
      {tab === "classwork" && (
        <ClassworkPage
          classId={Number(id)}
          assignments={assignments}
          setAssignments={setAssignments}
          totalStudents={STUDENTS.length}
        />
      )}
      {tab === "people" && <PeoplePage students={STUDENTS} />}
      {tab === "grades" && <GradesPage assignments={assignments} students={STUDENTS} />}
    </div>
  );
}