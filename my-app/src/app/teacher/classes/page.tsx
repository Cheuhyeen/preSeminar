"use client";

import { BookOpen, Users, Plus, MoreVertical, Settings, Trash2, Eye, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CLASSES, ClassRoom } from "@/component/teacher/class-page/types";

const COLOR_OPTIONS = [
  { label: "น้ำเงิน",   value: "from-[var(--banner-1)] to-[var(--banner-1)]" },
  { label: "ม่วง",     value: "from-[var(--banner-2)] to-[var(--banner-2)]" },
  { label: "เขียวน้ำ", value: "from-[var(--banner-3)] to-[var(--banner-3)]" },
  { label: "แดง",      value: "from-[var(--banner-4)] to-[var(--banner-4)]" },
  { label: "เหลือง",   value: "from-[var(--banner-5)] to-[var(--banner-5)]" },
  { label: "เขียว",    value: "from-[var(--banner-6)] to-[var(--banner-6)]" },
];

const DEFAULT_COLOR = "from-[var(--banner-1)] to-[var(--banner-1)]";

const INITIAL_CLASSES: ClassRoom[] = CLASSES.map((c) => ({
  ...c,
  color: c.color ?? DEFAULT_COLOR,
}));

const EMPTY_FORM = {
  name: "", code: "", schedule: "", credits: "",
  faculty: "", semester: "2/2568", color: DEFAULT_COLOR,
};

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-[var(--foreground)] opacity-50">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls = "w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)] transition-colors";

export default function ClassesPage() {
  const router = useRouter();
  const [classes, setClasses]     = useState<ClassRoom[]>(INITIAL_CLASSES);
  const [menuOpen, setMenuOpen]   = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm]           = useState(EMPTY_FORM);

  function handleCreate() {
    if (!form.name.trim() || !form.code.trim()) return;
    setClasses((prev) => [...prev, {
      id: Date.now(),
      name: form.name,
      code: form.code,
      studentIds: [],
      semester: form.semester || "2/2568",
      schedule: form.schedule || "ยังไม่ระบุ",
      color: form.color,
      credits: form.credits || "ยังไม่ระบุ",
      faculty: form.faculty || "ยังไม่ระบุ",
      instructor: "",
    }]);
    setForm(EMPTY_FORM);
    setShowModal(false);
  }

  function handleDelete(id: number) {
    setClasses((prev) => prev.filter((c) => c.id !== id));
    setMenuOpen(null);
  }

  function closeModal() { setShowModal(false); setForm(EMPTY_FORM); }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[var(--foreground)]">ห้องเรียนทั้งหมด</h2>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-4 rounded-lg bg-[var(--primary)] text-white text-xl font-semibold hover:opacity-90 transition-opacity"
        >
          <Plus size={20} />
          สร้างห้องเรียนใหม่
        </button>
      </div>

      {/* Class cards grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="bg-white rounded-lg border border-[var(--border)] overflow-hidden hover:shadow-md hover:border-[var(--primary)]/40 transition-all cursor-pointer group"
            onClick={() => router.push(`/teacher/classes/${cls.id}`)}
          >
            {/* Banner */}
            <div className={`relative h-34 bg-gradient-to-br ${cls.color ?? DEFAULT_COLOR} p-4 flex flex-col justify-between`}>
              <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-white/10 pointer-events-none" />
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-md bg-white/20 flex items-center justify-center">
                  <BookOpen size={27} className="text-white" />
                </div>
                <div className="relative" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => setMenuOpen(menuOpen === cls.id ? null : cls.id)}
                    className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/25 flex items-center justify-center transition-colors"
                  >
                    <MoreVertical size={14} className="text-white" />
                  </button>
                  {menuOpen === cls.id && (
                    <div className="absolute right-0 top-8 w-44 bg-white rounded-lg border border-[var(--border)] shadow-lg z-10 overflow-hidden">
                      
                      <button onClick={() => { router.push(`/teacher/classes/${cls.id}/settings`); setMenuOpen(null); }} className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors">
                        <Settings size={14} className="opacity-50" /> จัดการห้องเรียน
                      </button>
                      <div className="border-t border-[var(--border)]" />
                      <button onClick={() => handleDelete(cls.id)} className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                        <Trash2 size={14} /> ลบห้องเรียน
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <span className="text-sm font-bold text-white">{cls.code}</span>
            </div>

            {/* Card body */}
            <div className="p-4">
              <h3 className="text-sm font-bold text-[var(--foreground)] mb-0.5 group-hover:text-[var(--primary)] transition-colors line-clamp-1">{cls.name}</h3>
              <p className="text-xs text-[var(--foreground)] opacity-40 mb-3">{cls.schedule}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-[var(--foreground)] opacity-50">
                  <Users size={13} /><span>{cls.studentIds.length} คน</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {menuOpen !== null && <div className="fixed inset-0 z-0" onClick={() => setMenuOpen(null)} />}

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 overflow-hidden">

            {/* Modal  */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
              <div className="flex flex-col gap-0.5">
                <p className="text-base font-bold text-[var(--foreground)]">สร้างห้องเรียนใหม่</p>
                <p className="text-xs text-[var(--foreground)] opacity-50">กรอกข้อมูลวิชาที่ต้องการสร้าง</p>
              </div>
              <button onClick={closeModal} className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--foreground)] opacity-40 hover:opacity-100 hover:bg-[var(--surface)] transition-all">
                <X size={16} />
              </button>
            </div>

            {/* Banner preview */}
            <div className={`h-20 bg-gradient-to-br ${form.color} relative overflow-hidden flex items-end px-5 pb-3`}>
              <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute right-10 -bottom-4 w-14 h-14 rounded-full bg-white/10 pointer-events-none" />
              <div className="flex flex-col gap-0.5">
                <p className="text-xs font-semibold text-white/70">{form.code || "รหัสวิชา"}</p>
                <p className="text-sm font-bold text-white line-clamp-1">{form.name || "ชื่อวิชา"}</p>
              </div>
            </div>

            {/* Form body */}
            <div className="px-6 py-5 flex flex-col gap-5">

              {/* Color picker */}
              <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold text-[var(--foreground)] opacity-50">สีแบนเนอร์</p>
                <div className="flex gap-2.5">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setForm((f) => ({ ...f, color: c.value }))}
                      title={c.label}
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${c.value} transition-transform hover:scale-110 ${form.color === c.value ? "ring-2 ring-offset-2 ring-[var(--primary)] scale-110" : ""}`}
                    />
                  ))}
                </div>
              </div>

              <Field label="ชื่อวิชา" required>
                <input type="text" className={inputCls}  value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </Field>

              {/* Row 2: รหัสวิชา + หน่วยกิต */}
              <div className="grid grid-cols-2 gap-4">
                <Field label="รหัสวิชา" required>
                  <input type="text" className={inputCls} value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))} />
                </Field>
                <Field label="หน่วยกิต">
                  <input type="text" className={inputCls} value={form.credits} onChange={(e) => setForm((f) => ({ ...f, credits: e.target.value }))} />
                </Field>
              </div>

              {/* Row 3: ตารางสอน + ภาคเรียน */}
              <div className="grid grid-cols-2 gap-4">
                <Field label="ตารางสอน">
                  <input type="text" className={inputCls} value={form.schedule} onChange={(e) => setForm((f) => ({ ...f, schedule: e.target.value }))} />
                </Field>
                <Field label="ภาคเรียน">
                  <input type="text" className={inputCls} value={form.semester} onChange={(e) => setForm((f) => ({ ...f, semester: e.target.value }))} />
                </Field>
              </div>

              {/* Row 4: คณะ (full width) */}
              <Field label="คณะ / สาขา">
                <input type="text" className={inputCls} value={form.faculty} onChange={(e) => setForm((f) => ({ ...f, faculty: e.target.value }))} />
              </Field>

            </div>

            {/* Modal footer */}
            <div className="flex gap-2 justify-end px-6 py-4 border-t border-[var(--border)] bg-[var(--surface)]">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-semibold rounded-lg border border-[var(--border)] text-[var(--foreground)] hover:bg-white transition-colors">
                ยกเลิก
              </button>
              <button
                onClick={handleCreate}
                disabled={!form.name.trim() || !form.code.trim()}
                className="px-4 py-2 text-sm font-bold rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              >
                สร้างห้องเรียน
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}