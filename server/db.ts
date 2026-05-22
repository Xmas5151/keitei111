import { eq, and, desc, sql, like, or } from "drizzle-orm";
import fs from "node:fs";
import path from "node:path";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser, InsertWritingSubmission, InsertInterviewBooking, InsertStudentSchool,
  users, writingSubmissions, interviewBookings, studentSchools, checklistProgress,
  adminAccounts,
  WritingSubmission, InterviewBooking, StudentSchool, ChecklistProgress, AdminAccount,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

const LOCAL_TEST_DATA_DIR = path.resolve(process.cwd(), ".local-test-data");
const LOCAL_WRITING_SUBMISSIONS_FILE = path.join(LOCAL_TEST_DATA_DIR, "writing-submissions.json");

type LocalWritingSubmission = WritingSubmission;

function isLocalPersistenceEnabled() {
  return process.env.ENABLE_LOCAL_TEST_STORAGE === "1" || process.env.NODE_ENV !== "production" || process.env.MANUS_ENABLE_LOCAL_TEST_STORAGE === "1";
}

async function readLocalWritingSubmissions(): Promise<LocalWritingSubmission[]> {
  try {
    const raw = await fs.promises.readFile(LOCAL_WRITING_SUBMISSIONS_FILE, "utf8");
    const rows = JSON.parse(raw) as Array<Omit<LocalWritingSubmission, "createdAt"> & { createdAt: string }>;
    return rows.map(row => ({ ...row, createdAt: new Date(row.createdAt) }));
  } catch (error: any) {
    if (error?.code === "ENOENT") return [];
    console.warn("[Database] Failed to read local writing submissions:", error);
    return [];
  }
}

async function writeLocalWritingSubmissions(rows: LocalWritingSubmission[]): Promise<void> {
  await fs.promises.mkdir(LOCAL_TEST_DATA_DIR, { recursive: true });
  await fs.promises.writeFile(LOCAL_WRITING_SUBMISSIONS_FILE, JSON.stringify(rows, null, 2), "utf8");
}

function normalizeLocalWritingSubmission(id: number, data: InsertWritingSubmission): LocalWritingSubmission {
  return {
    id,
    name: data.name,
    wechat: data.wechat,
    phone: data.phone,
    university: data.university,
    faculty: data.faculty,
    serviceType: data.serviceType ?? "normal",
    deadline: data.deadline,
    essayContent: data.essayContent,
    notes: data.notes ?? null,
    isPaid: data.isPaid ?? 0,
    paymentScreenshotUrl: data.paymentScreenshotUrl ?? null,
    paymentStatus: data.paymentStatus ?? "unpaid",
    deliveryStatus: data.deliveryStatus ?? "in_progress",
    status: data.status ?? "pending",
    adminNotes: data.adminNotes ?? null,
    createdAt: new Date(),
  };
}


export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ─── User ─────────────────────────────────────────────────────────────────────
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot upsert user: database not available"); return; }
  try {
    const values: InsertUser = { openId: user.openId };
    const updateSet: Record<string, unknown> = {};
    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];
    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };
    textFields.forEach(assignNullable);
    if (user.lastSignedIn !== undefined) { values.lastSignedIn = user.lastSignedIn; updateSet.lastSignedIn = user.lastSignedIn; }
    if (user.role !== undefined) { values.role = user.role; updateSet.role = user.role; }
    else if (user.openId === ENV.ownerOpenId) { values.role = "admin"; updateSet.role = "admin"; }
    if (!values.lastSignedIn) values.lastSignedIn = new Date();
    if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot get user: database not available"); return undefined; }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ─── Writing Submissions ──────────────────────────────────────────────────────
export async function getWritingSubmissionById(id: number): Promise<WritingSubmission | null> {
  const db = await getDb();
  if (!db) {
    if (!isLocalPersistenceEnabled()) return null;
    const rows = await readLocalWritingSubmissions();
    return rows.find(row => row.id === id) ?? null;
  }
  const rows = await db.select().from(writingSubmissions).where(eq(writingSubmissions.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function insertWritingSubmission(data: InsertWritingSubmission): Promise<number> {
  const db = await getDb();
  if (!db) {
    if (!isLocalPersistenceEnabled()) throw new Error("Database not available");
    const rows = await readLocalWritingSubmissions();
    const nextId = rows.reduce((max, row) => Math.max(max, row.id), 0) + 1;
    rows.unshift(normalizeLocalWritingSubmission(nextId, data));
    await writeLocalWritingSubmissions(rows);
    console.warn("[Database] DATABASE_URL is not configured; saved writing submission to local test storage.");
    return nextId;
  }
  const result = await db.insert(writingSubmissions).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function countWritingSubmissions(wechat: string, university: string, faculty: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    if (!isLocalPersistenceEnabled()) return 0;
    const rows = await readLocalWritingSubmissions();
    return rows.filter(row => row.wechat === wechat && row.university === university && row.faculty === faculty).length;
  }
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(writingSubmissions)
    .where(and(
      eq(writingSubmissions.wechat, wechat),
      eq(writingSubmissions.university, university),
      eq(writingSubmissions.faculty, faculty)
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function listWritingSubmissions(filters: {
  page: number; pageSize: number;
  university?: string; faculty?: string;
  status?: "pending" | "reviewing" | "done";
  keyword?: string;
}): Promise<{ rows: WritingSubmission[]; total: number }> {
  const db = await getDb();
  if (!db) {
    if (!isLocalPersistenceEnabled()) return { rows: [], total: 0 };
    const allRows = await readLocalWritingSubmissions();
    const keyword = filters.keyword?.toLowerCase();
    const filtered = allRows.filter(row => {
      if (filters.university && row.university !== filters.university) return false;
      if (filters.faculty && row.faculty !== filters.faculty) return false;
      if (filters.status && row.status !== filters.status) return false;
      if (keyword && ![row.name, row.wechat, row.university].some(value => value.toLowerCase().includes(keyword))) return false;
      return true;
    });
    const start = (filters.page - 1) * filters.pageSize;
    return { rows: filtered.slice(start, start + filters.pageSize), total: filtered.length };
  }
  const conditions = [];
  if (filters.university) conditions.push(eq(writingSubmissions.university, filters.university));
  if (filters.faculty) conditions.push(eq(writingSubmissions.faculty, filters.faculty));
  if (filters.status) conditions.push(eq(writingSubmissions.status, filters.status));
  if (filters.keyword) {
    const kw = `%${filters.keyword}%`;
    conditions.push(or(
      like(writingSubmissions.name, kw),
      like(writingSubmissions.wechat, kw),
      like(writingSubmissions.university, kw),
    )!);
  }
  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const [rows, countRows] = await Promise.all([
    db.select().from(writingSubmissions)
      .where(where)
      .orderBy(desc(writingSubmissions.createdAt))
      .limit(filters.pageSize)
      .offset((filters.page - 1) * filters.pageSize),
    db.select({ count: sql<number>`count(*)` }).from(writingSubmissions).where(where),
  ]);
  return { rows, total: Number(countRows[0]?.count ?? 0) };
}

export async function updateWritingSubmission(
  id: number,
  data: { status?: "pending" | "reviewing" | "done"; adminNotes?: string; isPaid?: number; paymentScreenshotUrl?: string | null; paymentStatus?: "unpaid" | "pending_review" | "approved" | "rejected"; deliveryStatus?: "pending_payment" | "pending_review" | "approved" | "in_progress" | "delivered" }
): Promise<void> {
  const db = await getDb();
  if (!db) {
    if (!isLocalPersistenceEnabled()) throw new Error("Database not available");
    const rows = await readLocalWritingSubmissions();
    const index = rows.findIndex(row => row.id === id);
    if (index >= 0) {
      rows[index] = { ...rows[index], ...data };
      await writeLocalWritingSubmissions(rows);
    }
    return;
  }
  await db.update(writingSubmissions).set(data).where(eq(writingSubmissions.id, id));
}

// ─── Interview Bookings ───────────────────────────────────────────────────────
export async function insertInterviewBooking(data: InsertInterviewBooking): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(interviewBookings).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function countInterviewBookings(wechat: string, university: string, faculty: string): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(interviewBookings)
    .where(and(
      eq(interviewBookings.wechat, wechat),
      eq(interviewBookings.university, university),
      eq(interviewBookings.faculty, faculty)
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function listInterviewBookings(filters: {
  page: number; pageSize: number;
  university?: string; faculty?: string;
  status?: "pending" | "reviewing" | "done";
  serviceType?: string; keyword?: string;
}): Promise<{ rows: InterviewBooking[]; total: number }> {
  const db = await getDb();
  if (!db) return { rows: [], total: 0 };
  const conditions = [];
  if (filters.university) conditions.push(eq(interviewBookings.university, filters.university));
  if (filters.faculty) conditions.push(eq(interviewBookings.faculty, filters.faculty));
  if (filters.status) conditions.push(eq(interviewBookings.status, filters.status));
  if (filters.serviceType) conditions.push(eq(interviewBookings.serviceType, filters.serviceType));
  if (filters.keyword) {
    const kw = `%${filters.keyword}%`;
    conditions.push(or(
      like(interviewBookings.name, kw),
      like(interviewBookings.wechat, kw),
      like(interviewBookings.university, kw),
    )!);
  }
  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const [rows, countRows] = await Promise.all([
    db.select().from(interviewBookings)
      .where(where)
      .orderBy(desc(interviewBookings.createdAt))
      .limit(filters.pageSize)
      .offset((filters.page - 1) * filters.pageSize),
    db.select({ count: sql<number>`count(*)` }).from(interviewBookings).where(where),
  ]);
  return { rows, total: Number(countRows[0]?.count ?? 0) };
}

export async function updateInterviewBooking(
  id: number,
  data: {
    status?: "pending" | "reviewing" | "done";
    adminNotes?: string;
    isPaid?: number;
    larkMeetingUrl?: string | null;
  }
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(interviewBookings).set(data).where(eq(interviewBookings.id, id));
}

// ─── Student queries ──────────────────────────────────────────────────────────
export async function bindStudentSchool(data: InsertStudentSchool): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(studentSchools).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function listStudentSchools(wechat: string): Promise<StudentSchool[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(studentSchools)
    .where(eq(studentSchools.wechat, wechat))
    .orderBy(desc(studentSchools.createdAt));
}

export async function removeStudentSchool(id: number, wechat: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(studentSchools).where(
    and(eq(studentSchools.id, id), eq(studentSchools.wechat, wechat))
  );
}

export async function getStudentWritingProgress(wechat: string, university: string, faculty: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(writingSubmissions)
    .where(and(
      eq(writingSubmissions.wechat, wechat),
      eq(writingSubmissions.university, university),
      eq(writingSubmissions.faculty, faculty)
    ))
    .orderBy(desc(writingSubmissions.createdAt));
}

export async function getMyWritingSubmissions(wechat: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(writingSubmissions)
    .where(eq(writingSubmissions.wechat, wechat))
    .orderBy(desc(writingSubmissions.createdAt));
}

export async function getMyBookings(wechat: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(interviewBookings)
    .where(eq(interviewBookings.wechat, wechat))
    .orderBy(desc(interviewBookings.createdAt));
}

export async function getStudentInterviewProgress(wechat: string, university: string, faculty: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(interviewBookings)
    .where(and(
      eq(interviewBookings.wechat, wechat),
      eq(interviewBookings.university, university),
      eq(interviewBookings.faculty, faculty)
    ))
    .orderBy(desc(interviewBookings.createdAt));
}

export async function getChecklistProgress(wechat: string, university: string, faculty: string): Promise<ChecklistProgress[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(checklistProgress)
    .where(and(
      eq(checklistProgress.wechat, wechat),
      eq(checklistProgress.university, university),
      eq(checklistProgress.faculty, faculty)
    ));
}

export async function toggleChecklistItem(
  wechat: string, university: string, faculty: string, itemKey: string, checked: boolean
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(checklistProgress)
    .values({ wechat, university, faculty, itemKey, checked: checked ? 1 : 0 })
    .onDuplicateKeyUpdate({ set: { checked: checked ? 1 : 0 } });
}

// ─── Admin accounts ───────────────────────────────────────────────────────────
export async function getAdminByUsername(username: string): Promise<AdminAccount | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(adminAccounts).where(eq(adminAccounts.username, username)).limit(1);
  return rows[0] ?? null;
}

export async function updateAdminLastLogin(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(adminAccounts).set({ lastLoginAt: new Date() }).where(eq(adminAccounts.id, id));
}

export async function listAllStudents(keyword?: string): Promise<{ wechat: string; name: string; schoolCount: number }[]> {
  const db = await getDb();
  if (!db) return [];
  const rows = await db.select({
    wechat: studentSchools.wechat,
    name: studentSchools.name,
    schoolCount: sql<number>`count(*)`,
  })
    .from(studentSchools)
    .groupBy(studentSchools.wechat, studentSchools.name)
    .orderBy(desc(sql`max(${studentSchools.createdAt})`));
  if (!keyword) return rows.map(r => ({ wechat: r.wechat, name: r.name, schoolCount: Number(r.schoolCount) }));
  const kw = keyword.toLowerCase();
  return rows
    .filter(r => r.wechat.toLowerCase().includes(kw) || r.name.toLowerCase().includes(kw))
    .map(r => ({ wechat: r.wechat, name: r.name, schoolCount: Number(r.schoolCount) }));
}

// ─── Reminder ─────────────────────────────────────────────────────────────────
export async function setSchoolReminder(
  id: number, wechat: string, enabled: boolean, taskUid: string | null
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(studentSchools)
    .set({ reminderEnabled: enabled ? 1 : 0, reminderTaskUid: taskUid })
    .where(and(eq(studentSchools.id, id), eq(studentSchools.wechat, wechat)));
}

export async function getSchoolById(id: number): Promise<StudentSchool | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(studentSchools).where(eq(studentSchools.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function listSchoolsWithReminder(): Promise<StudentSchool[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(studentSchools)
    .where(eq(studentSchools.reminderEnabled, 1));
}
