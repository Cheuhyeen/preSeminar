// ─── Types ───────────────────────────────────────────────────────────────

export interface Announcement {
  id: number;
  author: string;
  avatar: string;
  time: string;
  title: string;
  body: string;
}

export interface AssignmentFile {
  name: string;
  size: string;
}

export interface Assignment {
  id: number;
  classId: number; // 🔥 ผูกกับวิชา
  title: string;
  due: string;
  points: number;
  status: "open" | "closed";
  submissions: number;
  total: number;
  type: "homework" | "quiz" | "project";
  description?: string;
  files?: AssignmentFile[];
}

export interface Student {
  id: number;
  name: string;
  student_id: string;
  avatar: string;
  grade: number;
  attendance: number;
}

export interface ClassRoom {
  id: number;
  name: string;
  code: string;
  schedule: string;
  instructor: string;
  faculty: string;
  studentIds: string[];
  color?: string;
}

export type TabKey = "stream" | "classwork" | "people" | "grades";



export const CLASSES: ClassRoom[] = [
  {
    id: 1,
    name: "วิยุตคณิตและการประยุกต์ (Discrete Mathematics and Applications)",
    code: "SC302200",
    schedule: "อ. พฤ. 09:00–11:00",
    instructor: "ผศ.ดร. จักพงษ์ แสงทอง",
    faculty: "College of Computing",
    color: "from-[var(--banner-1)] to-[var(--banner-2)]",
    studentIds: ["663380456-7","663380457-5","663380458-3","663380459-1","663380460-5","663380461-3","663380462-1","663380463-9"]
  },
  {
    id: 2,
    name: "โครงสร้างระบบเว็บและการเขียนโปรแกรมเบื้องหลัง (Web Infrastructure and Backend Programming)",
    code: "SC301002",
    schedule: "จ. พ. 13:00–15:00",
    instructor: "ผศ.ดร. อนันต์ มหาราช",
    faculty: "College of Computing",
    color: "bg-[var(--banner-4)] to [var(--banner-5)] ",
    studentIds: ["663380456-7","663380457-5","663380458-3"]
  },
  {
    id: 3,
    name: "การวิเคราะห์และออกแบบฐานข้อมูล (Database Analysis and Design)",
    code: "Cp312500",
    schedule: "อ. ศ. 10:00–12:00",
    instructor: "ผศ.ดร. อนันต์ มหาราช",
    faculty: "College of Computing",
    color: "bg-[var(--accent)] ",
    studentIds: ["663380456-7","663380457-5","663380458-3","663380459-1","663380460-5","663380461-3","663380462-1","663380463-9"]
  },
];

// 🔹 Announcements
export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    author: "ผศ.ดร. อนันต์ เทคโนโลยี",
    avatar: "อท",
    time: "12 มี.ค. 2569",
    title: "สอบกลางภาคสายคอมพิวเตอร์",
    body: "สอบกลางภาคครอบคลุมเนื้อหา Discrete Math และ Database Design วันที่ 25 มีนาคม",
  },
  {
    id: 2,
    author: "ผศ.ดร. อนันต์ เทคโนโลยี",
    avatar: "อท",
    time: "5 มี.ค. 2569",
    title: "อัปโหลด Backend Lecture",
    body: "เพิ่มเนื้อหา REST API และ Node.js ในระบบแล้ว",
  },
];

// 🔹 Assignments (ผูกกับ classId)
export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 1,
    classId: 1,
    title: "Logic & Set Theory",
    due: "18 มี.ค. 2569",
    points: 20,
    status: "open",
    submissions: 24,
    total: 35,
    type: "homework",
    description: "โจทย์ตรรกศาสตร์และเซต",
    files: [{ name: "logic_sets.pdf", size: "1.2 MB" }],
  },
  {
    id: 2,
    classId: 2,
    title: "Quiz: Backend Fundamentals",
    due: "20 มี.ค. 2569",
    points: 15,
    status: "open",
    submissions: 10,
    total: 35,
    type: "quiz",
    description: "HTTP, API, Server",
    files: [],
  },
  {
    id: 3,
    classId: 3,
    title: "Project: Database Design",
    due: "5 เม.ย. 2569",
    points: 30,
    status: "open",
    submissions: 5,
    total: 35,
    type: "project",
    description: "ER Diagram + SQL",
    files: [
      { name: "db_project.pdf", size: "845 KB" },
      { name: "schema.sql", size: "210 KB" },
    ],
  },
  {
    id: 4,
    classId: 3,
    title: "SQL Queries",
    due: "10 มี.ค. 2569",
    points: 20,
    status: "closed",
    submissions: 35,
    total: 35,
    type: "homework",
    description: "SELECT, JOIN",
    files: [{ name: "sql_exercise.pdf", size: "980 KB" }],
  },
];

// 🔹 Students
export const STUDENTS: Student[] = [
  { id: 1, name: "กมลชนก สุขใจ", student_id: "663380456-7", avatar: "กส", grade: 88, attendance: 92 },
  { id: 2, name: "ณัฐวุฒิ แสงทอง", student_id: "663380457-5", avatar: "ณแ", grade: 75, attendance: 85 },
  { id: 3, name: "ปิยวรรณ มาลาทอง", student_id: "663380458-3", avatar: "ปม", grade: 92, attendance: 97 },
  { id: 4, name: "วรากร ชัยมงคล", student_id: "663380459-1", avatar: "วช", grade: 63, attendance: 78 },
  { id: 5, name: "สุภาพร รักดี", student_id: "663380460-5", avatar: "สร", grade: 81, attendance: 90 },
  { id: 6, name: "อภิสิทธิ์ ทรัพย์มาก", student_id: "663380461-3", avatar: "อท", grade: 55, attendance: 70 },
];

// ─── Helpers ─────────────────────────────────────────────────────────────

export function gradeLabel(g: number) {
  if (g >= 80) return "A";
  if (g >= 75) return "B+";
  if (g >= 70) return "B";
  if (g >= 65) return "C+";
  if (g >= 60) return "C";
  if (g >= 55) return "D+";
  return "D";
}

export function typeLabel(t: string) {
  const map: Record<string, string> = {
    homework: "งาน",
    quiz: "Quiz",
    project: "โปรเจกต์",
  };
  return map[t] ?? t;
}