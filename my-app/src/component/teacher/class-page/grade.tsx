import { Assignment, Student, gradeLabel, typeLabel } from "./types";

interface Props {
  assignments: Assignment[];
  students: Student[];
}

function gradeStyle(g: number) {
  if (g >= 80) return "bg-green-50 text-green-700";
  if (g >= 70) return "bg-blue-50 text-blue-700";
  if (g >= 60) return "bg-amber-50 text-amber-700";
  return "bg-red-50 text-red-600";
}

export default function GradesPage({ assignments, students }: Props) {
  const avg = Math.round(students.reduce((a, s) => a + s.grade, 0) / students.length);
  const max = Math.max(...students.map((s) => s.grade));
  const min = Math.min(...students.map((s) => s.grade));
  const passed = students.filter((s) => s.grade >= 50).length;

  const stats = [
    { label: "คะแนนเฉลี่ย", value: avg, color: "text-[var(--foreground)]" },
    { label: "สูงสุด", value: max, color: "text-green-600" },
    { label: "ต่ำสุด", value: min, color: "text-red-500" },
    { label: "ผ่านทั้งหมด", value: `${passed}/${students.length}`, color: "text-[var(--foreground)]" },
  ];

  return (
    <div className="flex flex-col gap-3">

      {/* Summary */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="bg-[var(--foreground)]/5 rounded-lg px-4 py-3">
            <p className="text-sm font-semimedium text-[var(--primary)] opacity-50 mb-1">{s.label}</p>
            <p className={`text-2xl font-medium ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Scores table */}
      <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--accent)]/50">
                <th className="px-4 py-2.5 text-left text-xl font-medium text-[var(--primary)] opacity-50 sticky left-0 bg-[var(--accent)]/10">
                  นักศึกษา
                </th>
                {assignments.map((a) => (
                  <th
                    key={a.id}
                    className="px-3 py-5 text-center text-sm font-medium text-[var(--primary)] opacity-60 whitespace-nowrap"
                  >
                    {typeLabel(a.type)} {a.id}
                    <br />
                    <span className="font-semimedium">{a.points} คะแนน</span>
                  </th>
                ))}
                <th className="px-4 py-2.5 text-center text-sm font-medium text-[var(--foreground)] opacity-60">
                  รวม
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const scores = assignments.map((a) => Math.round((s.grade * a.points) / 100));
                return (
                  <tr
                    key={s.id}
                    className="border-t border-[var(--border)] hover:bg-[var(--accent)]/20 transition-colors"
                  >
                    <td className="px-4 py-5 text-sm font-medium text-[var(--foreground)] sticky left-0 bg-white">
                      {s.name}
                    </td>
                    {scores.map((sc, i) => (
                      <td key={i} className="px-3 py-3 text-center text-sm text-[var(--foreground)] opacity-60 font-semimedium">
                        {sc}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-center">
                      <span className={`text-sm font-medium px-2 py-0.5 rounded-md ${gradeStyle(s.grade)}`}>
                        {s.grade}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}