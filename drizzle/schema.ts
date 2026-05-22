import { int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── 志望理由书修改申请表 ───────────────────────────────────────────────────────
export const writingSubmissions = mysqlTable("writingSubmissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  serviceType: varchar("serviceType", { length: 20 }).default("normal").notNull(),
  deadline: varchar("deadline", { length: 50 }).notNull(),
  essayContent: text("essayContent").notNull(),
  notes: text("notes"),
  isPaid: int("isPaid").default(0).notNull(),
  /** 加急修改缴费截图 S3 URL */
  paymentScreenshotUrl: text("paymentScreenshotUrl"),
  /** 加急修改付款状态: unpaid=未付款, pending_review=待审批, approved=已审批通过, rejected=已驳回 */
  paymentStatus: mysqlEnum("paymentStatus", ["unpaid", "pending_review", "approved", "rejected"]).default("unpaid").notNull(),
  /**
   * 交付状态（学员可见）:
   * pending_payment  = 待付款（加急未上传截图）
   * pending_review   = 审批中（加急已上传截图，等待管理员审批）
   * approved         = 审批完成（加急已通过，即将开始修改）
   * in_progress      = 修改中（普通/加急均在此状态）
   * delivered        = 已交付
   */
  deliveryStatus: mysqlEnum("deliveryStatus", ["pending_payment", "pending_review", "approved", "in_progress", "delivered"]).default("in_progress").notNull(),
  status: mysqlEnum("status", ["pending", "reviewing", "done"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type WritingSubmission = typeof writingSubmissions.$inferSelect;
export type InsertWritingSubmission = typeof writingSubmissions.$inferInsert;

// ─── 面试辅导预约表 ────────────────────────────────────────────────────────────
export const interviewBookings = mysqlTable("interviewBookings", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  interviewDate: varchar("interviewDate", { length: 50 }).notNull(),
  coachingDate: varchar("coachingDate", { length: 50 }).notNull(),
  serviceType: varchar("serviceType", { length: 50 }).notNull(),
  scriptContent: text("scriptContent"),
  notes: text("notes"),
  /** online = 线上（Lark会议），offline = 线下 */
  interviewMode: varchar("interviewMode", { length: 20 }).default("online").notNull(),
  /** 学员提交的5个可用时间段，JSON 字符串存储 */
  availableTimes: text("availableTimes"),
  /** 管理员填写的 Lark 会议链接（线上时使用） */
  larkMeetingUrl: text("larkMeetingUrl"),
  isPaid: int("isPaid").default(0).notNull(),
  status: mysqlEnum("status", ["pending", "reviewing", "done"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type InterviewBooking = typeof interviewBookings.$inferSelect;
export type InsertInterviewBooking = typeof interviewBookings.$inferInsert;

// ─── 学员出愿学校绑定表 ────────────────────────────────────────────────────────
export const studentSchools = mysqlTable("studentSchools", {
  id: int("id").autoincrement().primaryKey(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  notes: text("notes"),
  /** 1 = 已开启提醒, 0 = 未开启 */
  reminderEnabled: int("reminderEnabled").default(0).notNull(),
  /** Heartbeat 任务 UID，用于更新/删除定时任务 */
  reminderTaskUid: varchar("reminderTaskUid", { length: 65 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type StudentSchool = typeof studentSchools.$inferSelect;
export type InsertStudentSchool = typeof studentSchools.$inferInsert;

// ─── 出愿清单勾选状态表 ────────────────────────────────────────────────────────
export const checklistProgress = mysqlTable("checklistProgress", {
  id: int("id").autoincrement().primaryKey(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  itemKey: varchar("itemKey", { length: 100 }).notNull(),
  checked: int("checked").default(0).notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (t) => ({
  uniqItem: uniqueIndex("uq_checklist_item").on(t.wechat, t.university, t.faculty, t.itemKey),
}));

export type ChecklistProgress = typeof checklistProgress.$inferSelect;
export type InsertChecklistProgress = typeof checklistProgress.$inferInsert;

// ─── 管理员账号表 ──────────────────────────────────────────────────────────────
export const adminAccounts = mysqlTable("adminAccounts", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 64 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  displayName: varchar("displayName", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  lastLoginAt: timestamp("lastLoginAt"),
});

export type AdminAccount = typeof adminAccounts.$inferSelect;
