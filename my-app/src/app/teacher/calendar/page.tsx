"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Plus, X, BookOpen, CalendarDays, LayoutGrid, GripVertical } from "lucide-react";
import { CLASSES, INITIAL_ASSIGNMENTS } from "@/component/teacher/class-page/types";

type EventType = "exam" | "assignment" | "activity" | "holiday" | "class";
type ViewMode = "month" | "week";

interface CalEvent {
  id: number;
  title: string;
  date: string;
  classId: number | null;
  type: EventType;
  note: string;
  readOnly?: boolean;
}

const TYPE_META: Record<EventType, { label: string; dot: string; badge: string; row: string }> = {
  class: { label: "ตารางสอน", dot: "bg-[var(--primary)]", badge: "bg-blue-50 text-blue-700", row: "bg-blue-50 border-l-2 border-blue-400" },
  assignment: { label: "งาน", dot: "bg-amber-400", badge: "bg-amber-50 text-amber-700", row: "bg-amber-50 border-l-2 border-amber-400" },
  exam: { label: "สอบ", dot: "bg-red-400", badge: "bg-red-50 text-red-600", row: "bg-red-50 border-l-2 border-red-400" },
  activity: { label: "กิจกรรม", dot: "bg-green-400", badge: "bg-green-50 text-green-700", row: "bg-green-50 border-l-2 border-green-500" },
  holiday: { label: "วันหยุด", dot: "bg-gray-300", badge: "bg-gray-100 text-gray-500", row: "bg-gray-50 border-l-2 border-gray-300" },
};

const MONTHS_TH = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
const DAYS_TH = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];
const DAYS_FULL = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];

function toKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function keyToDate(k: string) { return new Date(k + "T00:00:00"); }
function addDays(d: Date, n: number) { const r = new Date(d); r.setDate(r.getDate() + n); return r; }
function startOfWeek(d: Date) { const r = new Date(d); r.setDate(r.getDate() - r.getDay()); return r; }

function buildSyncedEvents(): CalEvent[] {
  const monthMap: Record<string, string> = {
    "ม.ค.": "01", "ก.พ.": "02", "มี.ค.": "03", "เม.ย.": "04", "พ.ค.": "05", "มิ.ย.": "06",
    "ก.ค.": "07", "ส.ค.": "08", "ก.ย.": "09", "ต.ค.": "10", "พ.ย.": "11", "ธ.ค.": "12",
  };
  return INITIAL_ASSIGNMENTS.filter(a => a.status === "open").map(a => {
    const parts = a.due.split(" ");
    const d = parts[0]?.padStart(2, "0") ?? "01";
    const m = monthMap[parts[1]] ?? "01";
    const y = parts[2] ? String(parseInt(parts[2]) - 543) : "2026";
    return { id: 10000 + a.id, title: a.title, date: `${y}-${m}-${d}`, classId: 1, type: "assignment" as EventType, note: `${a.points} คะแนน`, readOnly: true };
  });
}

const CLASS_SCHEDULE: { classId: number; dayOfWeek: number; time: string }[] = [
  { classId: 1, dayOfWeek: 2, time: "09:00–11:00" },
  { classId: 1, dayOfWeek: 4, time: "09:00–11:00" },
  { classId: 2, dayOfWeek: 1, time: "13:00–15:00" },
  { classId: 2, dayOfWeek: 3, time: "13:00–15:00" },
  { classId: 3, dayOfWeek: 2, time: "10:00–12:00" },
  { classId: 3, dayOfWeek: 5, time: "10:00–12:00" },
];

const EMPTY_FORM = { title: "", date: "", classId: "" as string, type: "activity" as EventType, note: "" };

export default function TeacherCalendarPage() {
  const today = new Date();
  const [view, setView] = useState<ViewMode>("month");
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [weekStart, setWeekStart] = useState(startOfWeek(today));
  const [events, setEvents] = useState<CalEvent[]>([
    { id: 1, title: "สอบกลางภาค MATH301", date: "2026-03-25", classId: 1, type: "exam", note: "ห้อง SC-201 09:00–12:00" },
    { id: 2, title: "กิจกรรมสัปดาห์วิทย์", date: "2026-03-28", classId: null, type: "activity", note: "อาคาร SC" },
    { id: 3, title: "วันหยุดนักขัตฤกษ์", date: "2026-04-06", classId: null, type: "holiday", note: "" },
    ...buildSyncedEvents(),
  ]);
  const [selected, setSelected] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filterClass, setFilterClass] = useState<number | "all">("all");

  // ── drag state ────────────────────────────────────────────────────────────
  const dragId = useRef<number | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  function onDragStart(id: number) { dragId.current = id; }
  function onDragOver(e: React.DragEvent, key: string) {
    e.preventDefault();
    setDropTarget(key);
  }
  function onDrop(targetDate: string) {
    if (dragId.current == null) return;
    const ev = events.find(e => e.id === dragId.current);
    if (!ev || ev.readOnly) { dragId.current = null; setDropTarget(null); return; }
    setEvents(prev => prev.map(e => e.id === dragId.current ? { ...e, date: targetDate } : e));
    // If selected was old date of dragged event, update selection
    if (selected === ev.date) setSelected(targetDate);
    dragId.current = null;
    setDropTarget(null);
  }
  function onDragEnd() { dragId.current = null; setDropTarget(null); }

  // ── filtered events ───────────────────────────────────────────────────────
  const visible = filterClass === "all" ? events : events.filter(e => e.classId === filterClass || e.classId === null);
  const byDate: Record<string, CalEvent[]> = {};
  visible.forEach(e => { if (!byDate[e.date]) byDate[e.date] = []; byDate[e.date].push(e); });

  const todayKey = toKey(today);

  function prevPeriod() {
    if (view === "month") { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); }
    else setWeekStart(w => addDays(w, -7));
  }
  function nextPeriod() {
    if (view === "month") { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); }
    else setWeekStart(w => addDays(w, 7));
  }
  function goToday() {
    setYear(today.getFullYear()); setMonth(today.getMonth());
    setWeekStart(startOfWeek(today));
  }

  const firstDay = new Date(year, month, 1).getDay();
  const daysCount = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysCount }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  function handleCreate() {
    if (!form.title.trim() || !form.date) return;
    setEvents(prev => [...prev, { id: Date.now(), title: form.title, date: form.date, classId: form.classId ? Number(form.classId) : null, type: form.type, note: form.note }]);
    setForm(EMPTY_FORM); setShowModal(false);
  }
  function handleDelete(id: number) { setEvents(prev => prev.filter(e => e.id !== id)); }

  const selectedEvents = selected ? (byDate[selected] ?? []) : [];
  const upcoming = visible.filter(e => e.date >= todayKey).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);

  const periodLabel = view === "month"
    ? `${MONTHS_TH[month]} ${year + 543}`
    : `${weekDays[0].getDate()} – ${weekDays[6].getDate()} ${MONTHS_TH[weekDays[6].getMonth()]} ${weekDays[6].getFullYear() + 543}`;

  // ── Draggable event pill ───────────────────────────────────────────────────
  function EventPill({ e }: { e: CalEvent }) {
    return (
      <div
        draggable={!e.readOnly}
        onDragStart={() => onDragStart(e.id)}
        onDragEnd={onDragEnd}
        className={`flex items-center gap-1 px-1 py-0.5 rounded text-[10px] font-semibold leading-tight truncate select-none
          ${TYPE_META[e.type].badge}
          ${e.readOnly ? "cursor-default" : "cursor-grab active:cursor-grabbing active:opacity-60"}`}
      >
        {!e.readOnly && <GripVertical size={8} className="shrink-0 opacity-40" />}
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${TYPE_META[e.type].dot}`} />
        <span className="truncate">{e.title}</span>
      </div>
    );
  }

  // ── Drop cell wrapper ──────────────────────────────────────────────────────
  function DropCell({ dateKey, children, className }: { dateKey: string; children: React.ReactNode; className?: string }) {
    const isTarget = dropTarget === dateKey;
    return (
      <div
        onDragOver={(e) => onDragOver(e, dateKey)}
        onDrop={() => onDrop(dateKey)}
        onDragLeave={() => setDropTarget(null)}
        className={`${className} ${isTarget ? "ring-2 ring-inset ring-[var(--primary)]/50 bg-[var(--accent)]/30" : ""} transition-all`}
      >
        {children}
      </div>
    );
  }

  return (
    <div className="flex gap-4 items-start">

      
      <div className="flex-1 min-w-0 flex flex-col gap-3">

        {/* Toolbar */}
        <div className="bg-white border border-[var(--border)] rounded-lg px-4 py-2.5 flex items-center gap-3">
          <button onClick={prevPeriod} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[var(--surface)] transition-colors">
            <ChevronLeft size={15} className="text-[var(--foreground)] opacity-60" />
          </button>
          <p className="text-sm font-bold text-[var(--foreground)] min-w-[200px] text-center">{periodLabel}</p>
          <button onClick={nextPeriod} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[var(--surface)] transition-colors">
            <ChevronRight size={15} className="text-[var(--foreground)] opacity-60" />
          </button>
          <button onClick={goToday} className="px-2.5 py-1 text-xs font-semibold border border-[var(--border)] rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors">วันนี้</button>
          <div className="flex-1" />
          <div className="flex bg-[var(--surface)] rounded-lg p-0.5 gap-0.5">
            {(["month", "week"] as ViewMode[]).map((v) => (
              <button key={v} onClick={() => setView(v)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${view === v ? "bg-white text-[var(--primary)] shadow-sm" : "text-[var(--foreground)] opacity-50 hover:opacity-80"}`}>
                {v === "month" ? <><LayoutGrid size={12} /> เดือน</> : <><CalendarDays size={12} /> สัปดาห์</>}
              </button>
            ))}
          </div>
        </div>

   
        {view === "month" && (
          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="grid grid-cols-7 border-b border-[var(--border)]">
              {DAYS_TH.map((d, i) => (
                <div key={d} className={`py-2 text-center text-xs font-bold ${i === 0 ? "text-red-400" : i === 6 ? "text-blue-400" : "text-[var(--foreground)] opacity-50"}`}>{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {cells.map((day, idx) => {
                const key = day ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` : "";
                const evs = day ? (byDate[key] ?? []) : [];
                const isTd = key === todayKey;
                const isSel = key === selected;
                return (
                  <DropCell
                    key={idx}
                    dateKey={key}
                    className={`min-h-[84px] p-1.5 border-b border-r border-[var(--border)]
                      ${idx % 7 === 6 ? "border-r-0" : ""}
                      ${day ? "cursor-pointer hover:bg-[var(--surface)]" : "bg-[var(--surface)]/50"}
                      ${isSel ? "bg-[var(--accent)]/30" : ""}`}
                  >
                    {day && (
                      <div onClick={() => setSelected(isSel ? null : key)}>
                        <div className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold mb-1
                          ${isTd ? "bg-[var(--primary)] text-white" : idx % 7 === 0 ? "text-red-400" : idx % 7 === 6 ? "text-blue-400" : "text-[var(--foreground)]"}`}>
                          {day}
                        </div>
                        <div className="flex flex-col gap-0.5">
                          {evs.slice(0, 2).map(e => <EventPill key={e.id} e={e} />)}
                          {evs.length > 2 && <span className="text-[10px] text-[var(--foreground)] opacity-40 px-1">+{evs.length - 2}</span>}
                        </div>
                      </div>
                    )}
                  </DropCell>
                );
              })}
            </div>
          </div>
        )}

        {/* ── WEEK VIEW */}
        {view === "week" && (
          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-[var(--border)]">
              {weekDays.map((d, i) => {
                const k = toKey(d); const isTd = k === todayKey;
                return (
                  <div key={i} onClick={() => setSelected(selected === k ? null : k)}
                    className={`py-3 text-center cursor-pointer hover:bg-[var(--surface)] transition-colors border-r border-[var(--border)] last:border-r-0 ${selected === k ? "bg-[var(--accent)]/30" : ""}`}>
                    <p className={`text-xs font-semibold mb-0.5 ${i === 0 ? "text-red-400" : i === 6 ? "text-blue-400" : "text-[var(--foreground)] opacity-50"}`}>{DAYS_FULL[i]}</p>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold mx-auto ${isTd ? "bg-[var(--primary)] text-white" : "text-[var(--foreground)]"}`}>{d.getDate()}</div>
                  </div>
                );
              })}
            </div>

            {/* Class schedule row */}
            <div className="grid grid-cols-7 border-b border-[var(--border)] bg-[var(--surface)]/40">
              {weekDays.map((d, i) => {
                const cs = CLASS_SCHEDULE.filter(s => s.dayOfWeek === d.getDay() && (filterClass === "all" || s.classId === filterClass));
                return (
                  <div key={i} className="px-1 py-1.5 border-r border-[var(--border)] last:border-r-0 min-h-[48px]">
                    {cs.map(s => {
                      const cls = CLASSES.find(c => c.id === s.classId);
                      return (
                        <div key={`${s.classId}-${s.dayOfWeek}`} className="px-1.5 py-1 rounded mb-0.5 bg-blue-50 border-l-2 border-blue-400">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-blue-700">
                            <BookOpen size={9} />{cls?.code}
                          </div>
                          <p className="text-[10px] text-blue-600 opacity-60">{s.time}</p>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Events rows (droppable) */}
            <div className="grid grid-cols-7 min-h-[160px]">
              {weekDays.map((d, i) => {
                const k = toKey(d);
                const evs = byDate[k] ?? [];
                return (
                  <DropCell key={i} dateKey={k}
                    className={`p-1.5 border-r border-[var(--border)] last:border-r-0 ${selected === k ? "bg-[var(--accent)]/20" : ""}`}>
                    {evs.map(e => (
                      <div key={e.id}
                        draggable={!e.readOnly}
                        onDragStart={() => onDragStart(e.id)}
                        onDragEnd={onDragEnd}
                        className={`px-1.5 py-1 rounded mb-0.5 ${TYPE_META[e.type].row} ${e.readOnly ? "cursor-default" : "cursor-grab active:cursor-grabbing active:opacity-60"}`}
                      >
                        <div className="flex items-center gap-1">
                          {!e.readOnly && <GripVertical size={8} className="opacity-30 shrink-0" />}
                          <p className="text-[10px] font-semibold truncate">{e.title}</p>
                        </div>
                        {e.note && <p className="text-[10px] opacity-50 truncate pl-3">{e.note}</p>}
                      </div>
                    ))}
                  </DropCell>
                );
              })}
            </div>
          </div>
        )}

        {/* ──เลือกวัน*/}
        {selected && (
          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <p className="text-sm font-bold text-[var(--foreground)]">
                {DAYS_FULL[keyToDate(selected).getDay()]} {keyToDate(selected).getDate()} {MONTHS_TH[keyToDate(selected).getMonth()]} {keyToDate(selected).getFullYear() + 543}
              </p>
              <button onClick={() => { setForm({ ...EMPTY_FORM, date: selected }); setShowModal(true); }}
                className="flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] hover:opacity-70 transition-opacity">
                <Plus size={13} /> เพิ่มกิจกรรม
              </button>
            </div>
            {selectedEvents.length === 0
              ? <p className="text-xs text-[var(--foreground)] opacity-30 text-center py-5">ไม่มีกิจกรรมในวันนี้</p>
              : selectedEvents.map(e => (
                <div key={e.id} className="flex items-start gap-3 px-4 py-3 border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface)] transition-colors">
                  <span className={`mt-1 w-2 h-2 rounded-full shrink-0 ${TYPE_META[e.type].dot}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--foreground)]">{e.title}</p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <span className={`text-xs font-bold px-1.5 py-0.5 rounded-md ${TYPE_META[e.type].badge}`}>{TYPE_META[e.type].label}</span>
                      {e.classId && <span className="text-xs text-[var(--foreground)] opacity-50">{CLASSES.find(c => c.id === e.classId)?.code}</span>}
                      {e.note && <span className="text-xs text-[var(--foreground)] opacity-40">{e.note}</span>}
                      {e.readOnly && <span className="text-xs font-semibold text-amber-600 opacity-70">sync</span>}
                    </div>
                  </div>
                  {!e.readOnly && (
                    <button onClick={() => handleDelete(e.id)} className="text-[var(--foreground)] opacity-20 hover:opacity-60 hover:text-red-500 transition-all shrink-0">
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))
            }
          </div>
        )}
      </div>

      {/* ── Sidebar */}
      <div className="w-52 shrink-0 flex flex-col gap-3">
        <button onClick={() => { setForm(EMPTY_FORM); setShowModal(true); }}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[var(--primary)] text-white text-sm font-bold hover:opacity-90 transition-opacity">
          <Plus size={15} /> เพิ่มกิจกรรม
        </button>

        {/* Class filter */}
        <div className="bg-white border border-[var(--border)] rounded-lg p-3">
          <div className="flex flex-col gap-1">
            {([{ id: "all" as const, name: "ทุกวิชา", code: "" }, ...CLASSES] as const).map((c) => (
              <button key={c.id} onClick={() => setFilterClass(c.id as number | "all")}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors ${filterClass === c.id ? "bg-[var(--accent)] text-white" : "text-[var(--foreground)] hover:bg-[var(--accent)]/20"}`}>
                <p className={`text-xs font-semibold ${filterClass === c.id ? "text-[var(--primary)]" : ""}`}>{c.name}</p>
                {c.code && <p className={`text-[10px] ${filterClass === c.id ? "text-[var(--primary)]/60" : "text-[var(--foreground)] opacity-40"}`}>{c.code}</p>}
              </button>
            ))}
          </div>
        </div>



        {/* กิจกรรมที่กำลังจะมาถึง */}
        <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
          <p className="px-3 py-2.5 text-xs font-bold text-[var(--foreground)] opacity-40 uppercase tracking-wide border-b border-[var(--border)]">กำลังจะมาถึง</p>
          {upcoming.length === 0
            ? <p className="text-xs text-[var(--foreground)] opacity-30 text-center py-5">ไม่มีกิจกรรม</p>
            : upcoming.map((e, i) => (
              <div key={e.id} className={`px-3 py-2.5 ${i < upcoming.length - 1 ? "border-b border-[var(--border)]" : ""}`}>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${TYPE_META[e.type].dot}`} />
                  <p className="text-xs font-semibold text-[var(--foreground)] line-clamp-1">{e.title}</p>
                </div>
                <p className="text-xs text-[var(--foreground)] opacity-40 pl-3">
                  {keyToDate(e.date).getDate()} {MONTHS_TH[keyToDate(e.date).getMonth()]}
                  {e.classId && ` · ${CLASSES.find(c => c.id === e.classId)?.code}`}
                </p>
              </div>
            ))
          }
        </div>
      </div>

      {/* ── Modal  */}
     {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl mx-6 overflow-hidden">
 
            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-[var(--border)]">
              <div className="flex flex-col gap-0.5">
                <p className="text-lg font-bold text-[var(--foreground)]">เพิ่มกิจกรรม</p>
                <p className="text-sm text-[var(--foreground)] opacity-50">กรอกรายละเอียดกิจกรรมที่ต้องการเพิ่ม</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--foreground)] opacity-40 hover:opacity-100 hover:bg-[var(--surface)] transition-all">
                <X size={18} />
              </button>
            </div>
 
            {/* Body */}
            <div className="px-7 py-6 flex flex-col gap-5">
 
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[var(--foreground)] opacity-60">ชื่อกิจกรรม <span className="text-red-400">*</span></label>
                <input type="text"
                  className="w-full border border-[var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                  placeholder="เช่น สอบกลางภาค, ส่งรายงาน"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              </div>
 
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[var(--foreground)] opacity-60">วันที่ <span className="text-red-400">*</span></label>
                  <input type="date"
                    className="w-full border border-[var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                    value={form.date}
                    onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[var(--foreground)] opacity-60">ประเภท</label>
                  <select
                    className="w-full border border-[var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                    value={form.type}
                    onChange={e => setForm(f => ({ ...f, type: e.target.value as EventType }))}>
                    {Object.entries(TYPE_META).filter(([k]) => k !== "class").map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                </div>
              </div>
 
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[var(--foreground)] opacity-60">วิชา (ถ้ามี)</label>
                <select
                  className="w-full border border-[var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                  value={form.classId}
                  onChange={e => setForm(f => ({ ...f, classId: e.target.value }))}>
                  <option value="">ไม่ระบุวิชา</option>
                  {CLASSES.map(c => <option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
                </select>
              </div>
 
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[var(--foreground)] opacity-60">หมายเหตุ</label>
                <input type="text"
                  className="w-full border border-[var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                  placeholder="เช่น ห้อง SC-201, เวลา 09:00–12:00"
                  value={form.note}
                  onChange={e => setForm(f => ({ ...f, note: e.target.value }))} />
              </div>
 
            </div>
 
            {/* Footer */}
            <div className="flex gap-3 justify-end px-7 py-5 border-t border-[var(--border)] bg-[var(--surface)]">
              <button onClick={() => setShowModal(false)}
                className="px-5 py-2.5 text-sm font-semibold rounded-lg border border-[var(--border)] text-[var(--foreground)] hover:bg-white transition-colors">
                ยกเลิก
              </button>
              <button onClick={handleCreate} disabled={!form.title.trim() || !form.date}
                className="px-5 py-2.5 text-sm font-bold rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed">
                บันทึกกิจกรรม
              </button>
            </div>
 
          </div>
        </div>
      )}
    </div>
  );
}