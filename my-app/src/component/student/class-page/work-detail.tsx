"use client";

import { useRef, useState } from "react";
import { ArrowLeft, Upload, FileText, Check, X, MessageSquare, Send, Paperclip } from "lucide-react";
import { Assignment, AssignmentFile, typeLabel } from "@/component/teacher/class-page/types";

interface Props {
  assignment: Assignment;
  onBack: () => void;
}

interface Submission {
  file: AssignmentFile;
  submittedAt: string;
}

interface Comment {
  id: number;
  author: string;
  avatar: string;
  text: string;
  time: string;
  isMe: boolean;
}

function FileIcon({ ext }: { ext: string }) {
  const colors: Record<string, string> = {
    pdf: "text-red-500", xlsx: "text-green-600", docx: "text-blue-600",
    pptx: "text-orange-500", zip: "text-yellow-600",
  };
  return (
    <span className={`text-xs font-bold shrink-0 ${colors[ext.toLowerCase()] ?? "text-gray-500"}`}>
      {ext.toUpperCase() || "FILE"}
    </span>
  );
}

const TYPE_STYLES: Record<string, string> = {
  homework: "bg-blue-50 text-blue-700",
  quiz:     "bg-amber-50 text-amber-700",
  project:  "bg-green-50 text-green-700",
};

const INITIAL_COMMENTS: Comment[] = [
  { id: 1, author: "ผศ.ดร. สมชาย วงศ์ดี", avatar: "สว", text: "ขอให้นักศึกษาส่งงานในรูปแบบ PDF เท่านั้นนะครับ", time: "10 มี.ค. 2569", isMe: false },
];

export default function StudentAssignmentDetail({ assignment: a, onBack }: Props) {
  const [submission, setSubmission]   = useState<Submission | null>(null);
  const [comments, setComments]       = useState<Comment[]>(INITIAL_COMMENTS);
  const [privateComments, setPrivate] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [privateText, setPrivateText] = useState("");
  const [activeComment, setActive]    = useState<"class" | "private">("class");
  const fileInputRef                  = useRef<HTMLInputElement>(null);

  const isDue = a.status === "open";

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubmission({
      file: {
        name: file.name,
        size: file.size > 1_000_000
          ? `${(file.size / 1_000_000).toFixed(1)} MB`
          : `${Math.round(file.size / 1000)} KB`,
      },
      submittedAt: new Date().toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" }),
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function sendComment(isPrivate: boolean) {
    const text = isPrivate ? privateText : commentText;
    if (!text.trim()) return;
    const newComment: Comment = {
      id: Date.now(),
      author: "กมลชนก สุขใจ",
      avatar: "กส",
      text,
      time: "เมื่อกี้",
      isMe: true,
    };
    if (isPrivate) { setPrivate((p) => [...p, newComment]); setPrivateText(""); }
    else           { setComments((p) => [...p, newComment]); setCommentText(""); }
  }

  return (
    <div className="flex flex-col gap-4">

      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] opacity-60 hover:opacity-100 transition-opacity self-start"
      >
        <ArrowLeft size={15} /> กลับ
      </button>

      <div className="flex gap-4 items-start">

        {/* ── Left: assignment detail ──────────────── */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">

          {/* Header */}
          <div className="bg-white border border-[var(--border)] rounded-lg p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  
                </div>
                <h1 className="text-xl font-bold text-[var(--foreground)] leading-snug">{a.title}</h1>
                <p className="text-sm text-[var(--foreground)] opacity-50 mt-1">
                  ผศ.ดร. สมชาย วงศ์ดี · {new Date().toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" })}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-2xl font-bold text-[var(--primary)]">{a.points}</p>
                <p className="text-xs text-[var(--foreground)] opacity-40">คะแนน</p>
              </div>
            </div>

            <div className="h-px bg-[var(--border)] my-4" />

            {/* Due date */}
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-xs font-semibold text-[var(--foreground)] opacity-50 block mb-0.5">ครบกำหนด</span>
                <span className="font-semibold text-[var(--foreground)]">{a.due}</span>
              </div>
            </div>
              {a.description && (
            <div className="">
              <p className=" pt-4 text-sm font-bold text-[var(--foreground)] mb-3">คำสั่ง</p>
              <p className="text-sm text-[var(--foreground)] opacity-70 leading-relaxed">{a.description}</p>
            </div>
          )}
          </div>

        

          {/* Attached files from teacher */}
          {a.files && a.files.length > 0 && (
            <div className="bg-white border border-[var(--border)] rounded-lg p-5">
              <p className="text-sm font-bold text-[var(--foreground)] mb-3">ไฟล์ประกอบ</p>
              <div className="flex flex-col gap-2">
                {a.files.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-[var(--surface)] rounded-lg px-3 py-2.5 hover:bg-[var(--accent)]/30 transition-colors cursor-pointer">
                    <FileIcon ext={f.name.split(".").pop() ?? ""} />
                    <span className="text-sm font-semibold flex-1 truncate text-[var(--foreground)]">{f.name}</span>
                    <span className="text-xs text-[var(--foreground)] opacity-40 shrink-0">{f.size}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Class comments */}
          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="flex border-b border-[var(--border)]">
              {(["class", "private"] as const).map((t) => (
                <button key={t} onClick={() => setActive(t)}
                  className={`flex-1 py-2.5 text-xs font-medium transition-colors ${activeComment === t ? "text-[var(--primary)] border-b-2 border-[var(--primary)]" : "text-[var(--foreground)] opacity-40 hover:opacity-70"}`}>
                  {t === "class" ? (
                    <span className="flex items-center justify-center gap-1.5"><MessageSquare size={12} /> ความคิดเห็นในชั้นเรียน</span>
                  ) : (
                    <span className="flex items-center justify-center gap-1.5">ส่วนตัว (อาจารย์เท่านั้น)</span>
                  )}
                </button>
              ))}
            </div>

            {/* Comment list */}
            <div className="divide-y divide-[var(--border)]">
              {(activeComment === "class" ? comments : privateComments).map((c) => (
                <div key={c.id} className="flex items-start gap-3 px-4 py-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${c.isMe ? "bg-[var(--accent)] text-[var(--primary)]" : "bg-violet-100 text-violet-700"}`}>
                    {c.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-bold text-[var(--foreground)]">{c.author}</span>
                      <span className="text-xs text-[var(--foreground)] opacity-40">{c.time}</span>
                    </div>
                    <p className="text-sm text-[var(--foreground)] opacity-80 leading-relaxed">{c.text}</p>
                  </div>
                </div>
              ))}

              {(activeComment === "class" ? comments : privateComments).length === 0 && (
                <p className="text-xs text-[var(--foreground)] opacity-30 text-center py-6">ยังไม่มีความคิดเห็น</p>
              )}
            </div>

            {/* Comment input */}
            <div className="px-4 py-3 border-t border-[var(--border)] flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center text-xs font-bold shrink-0">กส</div>
              <input
                type="text"
                className="flex-1 border border-[var(--border)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--primary)] bg-white text-[var(--foreground)]"
                placeholder={activeComment === "class" ? "เพิ่มความคิดเห็นในชั้นเรียน..." : "ความคิดเห็นส่วนตัวถึงอาจารย์..."}
                value={activeComment === "class" ? commentText : privateText}
                onChange={(e) => activeComment === "class" ? setCommentText(e.target.value) : setPrivateText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendComment(activeComment === "private")}
              />
              <button
                onClick={() => sendComment(activeComment === "private")}
                className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
              >
                <Send size={13} className="text-white" />
              </button>
            </div>
          </div>

        </div>

        <div className="w-72 shrink-0 flex flex-col gap-3">
          <div className="bg-white border border-[var(--border)] rounded-lg overflow-hidden">

            <div className="flex items-center justify-between px-4 py-3 ">
              <p className="text-sm font-bold text-[var(--foreground)]">งานของฉัน</p>
              <span className={`text-xs font-bold px-2 py-0.5  ${submission ? "bg-green-50 text-green-700" : isDue ? "bg-amber-50 text-amber-700" : "bg-gray-100 text-gray-500"}`}>
                {submission ? "ส่งแล้ว" : isDue ? "ยังไม่ส่ง" : "ปิดรับ"}
              </span>
            </div>

            <div className="p-4 flex flex-col gap-3">

              {/* Submitted file */}
              {submission && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-100 rounded-lg px-3 py-2.5">
                  <FileText size={14} className="text-green-600 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-green-700 truncate">{submission.file.name}</p>
                    <p className="text-xs text-green-600 opacity-60">{submission.file.size} · {submission.submittedAt}</p>
                  </div>
                  {isDue && (
                    <button onClick={() => setSubmission(null)} className="text-green-400 hover:text-red-500 transition-colors shrink-0">
                      <X size={13} />
                    </button>
                  )}
                </div>
              )}

              {/* Upload button */}
              {isDue && (
                <>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold border border-[var(--border)] rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                  >
                    <Upload size={14} />
                    {submission ? "เพิ่มหรือสร้าง" : "+ เพิ่มอีกไฟล์"}
                  </button>
                  <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />

                  <button
                    onClick={() => { if (submission) alert("ส่งงานสำเร็จ!"); }}
                    disabled={!submission}
                    className={`w-full py-2.5 text-sm font-bold rounded-lg transition-opacity ${submission ? "bg-[var(--primary)] text-white hover:opacity-90" : "bg-[var(--surface)] text-[var(--foreground)] opacity-30 cursor-not-allowed"}`}
                  >
                    {submission ? "ส่งงาน" : ""}
                  </button>
                </>
              )}

              {!isDue && !submission && (
                <p className="text-xs text-[var(--foreground)] opacity-40 text-center py-2">หมดเวลาส่งงานแล้ว</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}