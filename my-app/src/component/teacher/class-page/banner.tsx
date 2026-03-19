import { Assignment, Student, CLASSES } from "@/component/teacher/class-page/types";

interface Props {
  classId?: number;
  assignments: Assignment[];
  students: Student[];
}

export default function ClassBanner({ classId, assignments, students }: Props) {
  const cls       = CLASSES.find((c) => c.id === classId);
  const openCount = assignments.filter((a) => a.status === "open").length;
  const avgGrade  = Math.round(students.reduce((a, s) => a + s.grade, 0) / students.length);
  const avgAttend = Math.round(students.reduce((a, s) => a + s.attendance, 0) / students.length);

  const bannerColor = cls?.color ?? "from-blue-500 to-blue-700";

  return (
    <div className={`relative rounded-lg bg-gradient-to-br ${bannerColor} text-white px-6 py-5 mb-4 overflow-hidden`}>
      {/* Decorative circles */}
      <div className="absolute -right-4 -top-4 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute right-8 -bottom-6 w-20 h-20 rounded-full bg-white/10 pointer-events-none" />

      <div className="flex flex-wrap gap-4 items-start">
        {/* Left: title & meta */}
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-medium tracking-widest text-white/60 mb-1">
            {cls ? `${cls.code} · ภาคเรียนที่ 2/2568` : "ภาคเรียนที่ 2/2568"}
          </p>
          <h1 className="text-2xl font-semibold mb-1">{cls?.name ?? "ห้องเรียน"}</h1>
          <p className="text-sm text-white/75 mb-3">
            {cls?.instructor ?? ""}{cls?.schedule ? ` · ${cls.schedule}` : ""}
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              cls?.faculty ?? "",
              
            ].filter(Boolean).map((tag) => (
              <span
                key={tag}
                className="bg-white/20 text-white/90 text-sm font-medium px-2.5 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}