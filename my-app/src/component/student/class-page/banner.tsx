import { CLASSES, STUDENTS } from "@/component/teacher/class-page/types";

interface Props {
  classId: number;
  studentId: string;
}

export default function StudentClassBanner({ classId, studentId }: Props) {
  const cls     = CLASSES.find((c) => c.id === classId);
  const student = STUDENTS.find((s) => s.student_id === studentId);

  if (!cls) return null;

  return (
    <div className={`relative rounded-lg bg-gradient-to-br ${cls.color} text-white px-6 py-5 mb-4 overflow-hidden`}>
      <div className="absolute -right-4 -top-4 w-28 h-28 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute right-8 -bottom-6 w-20 h-20 rounded-full bg-white/[0.03] pointer-events-none" />

      <div className="flex flex-wrap gap-4 items-start">
        {/* Left */}
        <div className="flex-1 min-w-[200px]">
          <p className="text-xs font-medium tracking-widest text-white/60 mb-1">
            {cls.code} · ภาคเรียนที่ 2/2568
          </p>
          <h1 className="text-2xl font-bold mb-1">{cls.name}</h1>
          <p className="text-sm text-white/75 mb-3">
            {cls.instructor} · {cls.schedule}
          </p>
          
        </div>

      </div>
    </div>
  );
}