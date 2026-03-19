"use client";

import { useRef, useState } from "react";
import { Assignment, AssignmentFile, typeLabel } from "./types";

interface Props {
  classId: number;
  assignments: Assignment[];
  setAssignments: React.Dispatch<React.SetStateAction<Assignment[]>>;
  totalStudents: number;
}

const TYPE_STYLES: Record<string, { badge: string }> = {
  homework: { badge: "bg-[var(--primary)] text-[var(--accent)]" },
  quiz:     { badge: "bg-[var(--primary)] text-[var(--accent)]" },
  project:  { badge: "bg-[var(--primary)] text-[var(--accent)]" },
};

function FileIcon({ ext }: { ext: string }) {
  const colors: Record<string, string> = {
    pdf:  "text-red-500",
    xlsx: "text-green-600",
    docx: "text-blue-600",
    pptx: "text-orange-500",
    zip:  "text-yellow-600",
  };
  return (
    <span className={`text-sm font-medium shrink-0 ${colors[ext.toLowerCase()] ?? "text-gray-500"}`}>
      {ext.toUpperCase() || "FILE"}
    </span>
  );
}

export default function ClassworkPage({ classId, assignments, setAssignments, totalStudents }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);
  const fileInputRef            = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: "", due: "", points: "", type: "homework" as Assignment["type"], description: "",
  });
  const [attachedFiles, setAttachedFiles] = useState<AssignmentFile[]>([]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const mapped: AssignmentFile[] = files.map((f) => ({
      name: f.name,
      size: f.size > 1_000_000
        ? `${(f.size / 1_000_000).toFixed(1)} MB`
        : `${Math.round(f.size / 1000)} KB`,
    }));
    setAttachedFiles((prev) => [...prev, ...mapped]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeFile(idx: number) {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleSubmit() {
    if (!form.title.trim()) return;
    setAssignments((prev) => [
      {
        id: Date.now(),
        classId,
        title: form.title,
        due: form.due || "ไม่ระบุ",
        points: parseInt(form.points) || 0,
        status: "open",
        submissions: 0,
        total: totalStudents,
        type: form.type,
        description: form.description,
        files: attachedFiles,
      },
      ...prev,
    ]);
    setForm({ title: "", due: "", points: "", type: "homework", description: "" });
    setAttachedFiles([]);
    setShowForm(false);
  }

  function resetForm() {
    setForm({ title: "", due: "", points: "", type: "homework", description: "" });
    setAttachedFiles([]);
    setShowForm(false);
  }

  return (
    <div className="flex flex-col gap-3">

      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-xl font-medium text-[var(--foreground)]">งานทั้งหมด ({assignments.length})</p>
        <button
          onClick={() => setShowForm(true)}
          className="px-3 py-1.5 text-sm font-medium rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity"
        >
          + สร้างงาน
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <div className="bg-white border border-[var(--accent)] rounded-lg p-4">
          <p className="text-xl font-medium text-[var(--primary)] mb-3">สร้างงานใหม่</p>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="col-span-2">
              <label className="text-sm font-semimedium text-[var(--foreground)] opacity-60 mb-1 block">ชื่องาน</label>
              <input
                type="text"
                className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                placeholder="ชื่องาน..."
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-semimedium text-[var(--foreground)] opacity-60 mb-1 block">ประเภท</label>
              <select
                className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as Assignment["type"] }))}
              >
                <option value="homework">งาน</option>
                <option value="quiz">Quiz</option>
                <option value="project">โปรเจกต์</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semimedium text-[var(--foreground)] opacity-60 mb-1 block">คะแนน</label>
              <input
                type="text"
                className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-xl outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                placeholder="เช่น 20"
                value={form.points}
                onChange={(e) => setForm((f) => ({ ...f, points: e.target.value }))}
              />
            </div>
            <div className="col-span-2">
              <label className="text-sm font-semimedium text-[var(--foreground)] opacity-60 mb-1 block">วันครบกำหนด</label>
              <input
                type="text"
                className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                placeholder="เช่น 25 มี.ค. 2569"
                value={form.due}
                onChange={(e) => setForm((f) => ({ ...f, due: e.target.value }))}
              />
            </div>
            <div className="col-span-2">
              <label className="text-sm font-semimedium text-[var(--foreground)] opacity-60 mb-1 block">รายละเอียด</label>
              <textarea
                className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)] resize-none min-h-[72px]"
                placeholder="รายละเอียดงาน..."
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            </div>
          </div>

          {/* File attachment */}
          <div className="mb-3">
            <label className="text-sm font-semimedium text-[var(--foreground)] opacity-60 mb-1 block">แนบไฟล์</label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-[var(--border)] rounded-lg px-4 py-3 text-center cursor-pointer hover:bg-[var(--surface)] transition-colors"
            >
              <p className="text-sm text-[var(--foreground)] opacity-50">
                คลิกเพื่อเลือกไฟล์ หรือลากวางที่นี่
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
            {attachedFiles.length > 0 && (
              <div className="mt-2 flex flex-col gap-1.5">
                {attachedFiles.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[var(--surface)] rounded-lg px-3 py-2">
                    <FileIcon ext={f.name.split(".").pop() ?? ""} />
                    <span className="text-sm font-semimedium flex-1 truncate text-[var(--foreground)]">{f.name}</span>
                    <span className="text-sm text-[var(--foreground)] opacity-50">{f.size}</span>
                    <button
                      onClick={() => removeFile(i)}
                      className="text-xl text-[var(--foreground)] opacity-40 hover:opacity-100 hover:text-red-500 leading-none ml-1 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2 justify-end">
            <button
              onClick={resetForm}
              className="px-3 py-1.5 text-sm font-semimedium rounded-lg border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSubmit}
              className="px-3 py-1.5 text-sm font-medium rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity"
            >
              บันทึก
            </button>
          </div>
        </div>
      )}

      {/* Assignment cards */}
      {assignments.map((a) => {
        const pct    = Math.round((a.submissions / a.total) * 100);
        const styles = TYPE_STYLES[a.type];
        const isOpen = expanded === a.id;

        return (
          <div key={a.id} className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">

            <div className="flex items-start gap-3 p-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-sm font-medium px-2 py-0.5 rounded-md ${styles.badge}`}>
                    {typeLabel(a.type)}
                  </span>
                 
                </div>
                <p className="text-base font-medium mb-1 text-[var(--foreground)]">{a.title}</p>
                <p className="text-sm text-[var(--foreground)] opacity-50">
                  ครบกำหนด {a.due} · {a.points} คะแนน
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xl font-medium text-[var(--primary)]">{a.points}</p>
                <p className="text-sm text-[var(--foreground)] opacity-50">คะแนน</p>
              </div>
            </div>

            {/* Submissions progress */}
            <div className="px-4 pb-3">
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="font-medium text-[var(--foreground)]">
                  ส่งแล้ว{" "}
                  <span className="text-[var(--primary)]">{a.submissions}</span>
                  /{a.total} คน
                </span>
                <span className="text-[var(--foreground)] opacity-50">{pct}%</span>
              </div>
              <div className="h-1.5 bg-[var(--surface)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--accent)] rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            {/* Expand toggle */}
            <button
              onClick={() => setExpanded(isOpen ? null : a.id)}
              className="w-full px-4 py-2 text-sm font-semimedium text-[var(--foreground)] opacity-50 hover:opacity-100 hover:bg-[var(--surface)] transition-all border-t border-[var(--border)] flex items-center justify-center gap-1"
            >
              {isOpen ? "ซ่อนรายละเอียด ↑" : "ดูรายละเอียด ↓"}
            </button>

            {/* Detail panel */}
            {isOpen && (
              <div className="px-4 pb-4 border-t border-[var(--border)]">
                {a.description && (
                  <p className="text-xl text-[var(--foreground)] opacity-70 mt-3 mb-2 leading-relaxed">
                    {a.description}
                  </p>
                )}
                {a.files && a.files.length > 0 && (
                  <div className="flex flex-col gap-1.5 mt-2">
                    <p className="text-sm font-medium text-[var(--foreground)] opacity-60">ไฟล์แนบ</p>
                    {a.files.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 bg-[var(--surface)] rounded-lg px-3 py-2">
                        <FileIcon ext={f.name.split(".").pop() ?? ""} />
                        <span className="text-sm font-semimedium flex-1 truncate text-[var(--foreground)]">{f.name}</span>
                        <span className="text-sm text-[var(--foreground)] opacity-50">{f.size}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        );
      })}
    </div>
  );
}