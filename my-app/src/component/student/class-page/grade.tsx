import { Assignment, Student, gradeLabel, typeLabel } from "@/component/teacher/class-page/types";

interface Props {
  assignments: Assignment[];
  student: Student;
}

function gradeStyle(g: number) {
  if (g >= 80) return "bg-green-50 text-green-700";
  if (g >= 70) return "bg-blue-50 text-blue-700";
  if (g >= 60) return "bg-amber-50 text-amber-700";
  return "bg-red-50 text-red-600";
}

export default function StudentGradesPage({ assignments, student }: Props) {
  const scores  = assignments.map((a) => ({ ...a, score: Math.round((student.grade * a.points) / 100) }));
  const total   = scores.reduce((s, a) => s + a.score, 0);
  const maxPts  = scores.reduce((s, a) => s + a.points, 0);
  const pct     = maxPts > 0 ? Math.round((total / maxPts) * 100) : 0;

  return (
    <div className="flex flex-col gap-3">

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-[var(--border)] rounded-lg px-4 py-3">
          <p className="text-xs font-semibold text-[var(--foreground)] opacity-50 mb-1">คะแนนรวม</p>
          <p className="text-2xl font-bold text-[var(--primary)]">{total} / {maxPts}</p>
        </div>
        <div className="bg-white border border-[var(--border)] rounded-lg px-4 py-3">
          <p className="text-xs font-semibold text-[var(--foreground)] opacity-50 mb-1">เปอร์เซ็นต์</p>
          <p className="text-2xl font-bold text-[var(--foreground)]">{pct}%</p>
        </div>
        
      </div>

      
      <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[var(--accent)]/20">
              {["งาน",  "วันครบกำหนด", "คะแนนที่ได้", "สถานะ"].map((h, i) => (
                <th key={h} className={`px-4 py-5 text-sm font-bold text-[var(--primary)] opacity-50 ${i === 0 ? "text-left" : "text-center"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {scores.map((a) => {
              const sc = gradeStyle(Math.round((a.score / a.points) * 100));
              return (
                <tr key={a.id} className="border-t border-[var(--border)] hover:bg-[var(--accent)]/20 transition-colors">
                  <td className="px-4 py-4 font-semibold text-[var(--foreground)]">{a.title}</td>
                  <td className="px-4 py-4 text-center text-xs text-[var(--foreground)] opacity-50">{a.due}</td>
                  <td className="px-4 py-4 text-center">
                    {a.status === "closed" ? (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${sc}`}>{a.score} / {a.points}</span>
                    ) : (
                      <span className="text-xs text-[var(--foreground)] opacity-30">รอตรวจ</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${a.status === "open" ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-700"}`}>
                      {a.status === "open" ? "กำลังดำเนิน" : "ตรวจแล้ว"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}