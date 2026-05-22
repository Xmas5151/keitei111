import { eq, and, or, desc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  users, universities, departments, applicationTimeline,
  writingServiceOrders, interviewCoachingOrders, studentSchools, checklistProgress,
  InsertUser, InsertUniversity, InsertDepartment, InsertApplicationTimeline,
  InsertWritingServiceOrder, InsertInterviewCoachingOrder, InsertStudentSchool, InsertChecklistProgress,
  User, University, Department, ApplicationTimeline,
  WritingServiceOrder, InterviewCoachingOrder, StudentSchool, ChecklistProgress,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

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

// ─── User Management ──────────────────────────────────────────────────────────
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }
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
    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }
    if (!values.lastSignedIn) values.lastSignedIn = new Date();
    if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string): Promise<User | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ─── Universities & Departments ───────────────────────────────────────────────
export async function getAllUniversities(): Promise<University[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(universities);
}

export async function getDepartmentsByUniversity(universityName: string): Promise<Department[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(departments).where(eq(departments.universityName, universityName));
}

export async function insertUniversities(data: InsertUniversity[]): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(universities).values(data).onDuplicateKeyUpdate({ set: { name: sql`VALUES(name)` } });
}

export async function insertDepartments(data: InsertDepartment[]): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  if (data.length === 0) return;
  // 分批插入，避免一次性插入过多数据
  const batchSize = 500;
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    await db.insert(departments).values(batch).onDuplicateKeyUpdate({ set: { dept: sql`VALUES(dept)` } });
  }
}

// ─── Application Timeline ─────────────────────────────────────────────────────
export async function getApplicationTimeline(universityName?: string): Promise<ApplicationTimeline[]> {
  const db = await getDb();
  if (!db) return [];
  if (universityName) {
    return db.select().from(applicationTimeline).where(eq(applicationTimeline.universityName, universityName));
  }
  return db.select().from(applicationTimeline);
}

export async function insertApplicationTimeline(data: InsertApplicationTimeline[]): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  if (data.length === 0) return;
  const batchSize = 500;
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    await db.insert(applicationTimeline).values(batch).onDuplicateKeyUpdate({ set: { universityName: sql`VALUES(universityName)` } });
  }
}

// ─── Writing Service Orders ───────────────────────────────────────────────────
export async function insertWritingServiceOrder(data: InsertWritingServiceOrder): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(writingServiceOrders).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function getWritingServiceOrder(id: number): Promise<WritingServiceOrder | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(writingServiceOrders).where(eq(writingServiceOrders.id, id)).limit(1);
  return result[0] ?? null;
}

export async function getWritingServiceOrdersByUser(wechat: string): Promise<WritingServiceOrder[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(writingServiceOrders).where(eq(writingServiceOrders.wechat, wechat)).orderBy(desc(writingServiceOrders.createdAt));
}

export async function countWritingServiceOrders(wechat: string, university: string, faculty: string): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`count(*)` })
    .from(writingServiceOrders)
    .where(and(
      eq(writingServiceOrders.wechat, wechat),
      eq(writingServiceOrders.university, university),
      eq(writingServiceOrders.faculty, faculty),
      eq(writingServiceOrders.serviceType, "normal"),
    ));
  return result[0]?.count ?? 0;
}

export async function updateWritingServiceOrder(id: number, data: Partial<InsertWritingServiceOrder>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(writingServiceOrders).set(data).where(eq(writingServiceOrders.id, id));
}

export async function getAllWritingServiceOrders(status?: string): Promise<WritingServiceOrder[]> {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(writingServiceOrders).where(eq(writingServiceOrders.status, status as any)).orderBy(desc(writingServiceOrders.createdAt));
  }
  return db.select().from(writingServiceOrders).orderBy(desc(writingServiceOrders.createdAt));
}

// ─── Interview Coaching Orders ────────────────────────────────────────────────
export async function insertInterviewCoachingOrder(data: InsertInterviewCoachingOrder): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(interviewCoachingOrders).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function getInterviewCoachingOrder(id: number): Promise<InterviewCoachingOrder | null> {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(interviewCoachingOrders).where(eq(interviewCoachingOrders.id, id)).limit(1);
  return result[0] ?? null;
}

export async function getInterviewCoachingOrdersByUser(wechat: string): Promise<InterviewCoachingOrder[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(interviewCoachingOrders).where(eq(interviewCoachingOrders.wechat, wechat)).orderBy(desc(interviewCoachingOrders.createdAt));
}

export async function countInterviewCoachingOrders(wechat: string, university: string, faculty: string): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`count(*)` })
    .from(interviewCoachingOrders)
    .where(and(
      eq(interviewCoachingOrders.wechat, wechat),
      eq(interviewCoachingOrders.university, university),
      eq(interviewCoachingOrders.faculty, faculty),
    ));
  return result[0]?.count ?? 0;
}

export async function updateInterviewCoachingOrder(id: number, data: Partial<InsertInterviewCoachingOrder>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(interviewCoachingOrders).set(data).where(eq(interviewCoachingOrders.id, id));
}

export async function getAllInterviewCoachingOrders(status?: string): Promise<InterviewCoachingOrder[]> {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(interviewCoachingOrders).where(eq(interviewCoachingOrders.status, status as any)).orderBy(desc(interviewCoachingOrders.createdAt));
  }
  return db.select().from(interviewCoachingOrders).orderBy(desc(interviewCoachingOrders.createdAt));
}

// ─── Student Schools ──────────────────────────────────────────────────────────
export async function insertStudentSchool(data: InsertStudentSchool): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(studentSchools).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function getStudentSchools(wechat: string): Promise<StudentSchool[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(studentSchools).where(eq(studentSchools.wechat, wechat));
}

export async function deleteStudentSchool(id: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(studentSchools).where(eq(studentSchools.id, id));
}

// ─── Checklist Progress ───────────────────────────────────────────────────────
export async function upsertChecklistItem(data: InsertChecklistProgress): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(checklistProgress).values(data).onDuplicateKeyUpdate({ set: { checked: data.checked } });
}

export async function getChecklistProgress(wechat: string, university: string, faculty: string): Promise<ChecklistProgress[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(checklistProgress).where(and(
    eq(checklistProgress.wechat, wechat),
    eq(checklistProgress.university, university),
    eq(checklistProgress.faculty, faculty),
  ));
}
