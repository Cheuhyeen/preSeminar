// ── Types ──────────────────────────────────────────────────────────────────

export interface Student {
  id: string;
  student_id: string;
  name: string;
  avatar: string;
}

export interface ClassRoom {
  id: string;
  name: string;
  code: string;
  schedule: string;
  studentIds: string[];
}

// ── Mock Data ───────────────────────────────────────────────────────────────

export const STUDENTS: Student[] = [
  { id: "s1",  student_id: "65010001", name: "สมชาย ใจดี",        avatar: "ส" },
  { id: "s2",  student_id: "65010002", name: "สมหญิง รักเรียน",    avatar: "ห" },
  { id: "s3",  student_id: "65010003", name: "ประยุทธ์ มั่นคง",    avatar: "ป" },
  { id: "s4",  student_id: "65010004", name: "นภา สดใส",           avatar: "น" },
  { id: "s5",  student_id: "65010005", name: "วิชัย เก่งกาจ",      avatar: "ว" },
  { id: "s6",  student_id: "65010006", name: "กมลา สุขสันต์",      avatar: "ก" },
  { id: "s7",  student_id: "65010007", name: "อนุชา ยิ้มแย้ม",     avatar: "อ" },
  { id: "s8",  student_id: "65010008", name: "พรทิพย์ แจ่มใส",     avatar: "พ" },
  { id: "s9",  student_id: "65010009", name: "ธนวัฒน์ ขยัน",       avatar: "ธ" },
  { id: "s10", student_id: "65010010", name: "มนัสวี สว่างใจ",     avatar: "ม" },
];

export const CLASSES: ClassRoom[] = [
  {
    id: "c1",
    name: "การโปรแกรมเว็บ",
    code: "CS301",
    schedule: "จ. 09:00–12:00",
    studentIds: ["65010001", "65010002", "65010003", "65010004", "65010005"],
  },
  {
    id: "c2",
    name: "ฐานข้อมูล",
    code: "CS302",
    schedule: "อ. 13:00–16:00",
    studentIds: ["65010006", "65010007", "65010008", "65010009", "65010010"],
  },
  {
    id: "c3",
    name: "ปัญญาประดิษฐ์",
    code: "CS401",
    schedule: "พ. 09:00–12:00",
    studentIds: [
      "65010001", "65010003", "65010005",
      "65010007", "65010009",
    ],
  },
];
