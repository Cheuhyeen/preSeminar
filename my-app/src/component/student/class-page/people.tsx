import { Student } from "@/component/teacher/class-page/types";

interface Props {
  students: Student[];
  currentStudentId: string;
}

export default function StudentPeoplePage({ students, currentStudentId }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-bold text-[var(--foreground)]">
        เพื่อนร่วมชั้น ({students.length} คน)
      </p>

      <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
        {students.map((s, i) => (
          <div
            key={s.id}
            className={`flex items-center gap-3 px-4 py-3 hover:bg-[var(--surface)] transition-colors ${
              i !== 0 ? "border-t border-[var(--border)]" : ""
            }`}
          >
            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center text-xs font-bold shrink-0">
              {s.avatar}
            </div>

            {/* Name */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--foreground)] flex items-center gap-2">
                {s.name}
                {s.student_id === currentStudentId && (
                  <span className="text-xs font-medium bg-[var(--accent)] text-[var(--primary)] px-2 py-0.5 rounded-md">
                    คุณ
                  </span>
                )}
              </p>
              <p className="text-xs text-[var(--foreground)] opacity-40">{s.student_id}</p>
            </div>
          </div>
        ))}

        {students.length === 0 && (
          <div className="py-12 text-center text-sm text-[var(--foreground)] opacity-30">
            ไม่มีข้อมูลนักศึกษา
          </div>
        )}
      </div>
    </div>
  );
}
