import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, uniqueIndex, index } from "drizzle-orm/mysql-core";

/**
 * 核心用户表，支持 OAuth 认证与角色权限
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

/**
 * 院校库表（415 所大学）
 */
export const universities = mysqlTable("universities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull().unique(),
  type: mysqlEnum("type", ["国立", "公立", "私立"]).notNull(),
  region: mysqlEnum("region", ["北海道", "东北", "关东", "中部", "关西", "中国", "四国", "九州"]).notNull(),
  tier: mysqlEnum("tier", ["顶尖", "高等级", "中位校", "保底校"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  typeIdx: index("idx_university_type").on(t.type),
  regionIdx: index("idx_university_region").on(t.region),
  tierIdx: index("idx_university_tier").on(t.tier),
}));

export type University = typeof universities.$inferSelect;
export type InsertUniversity = typeof universities.$inferInsert;

/**
 * 学部表（1410 条学部数据）
 */
export const departments = mysqlTable("departments", {
  id: int("id").autoincrement().primaryKey(),
  universityId: int("universityId").notNull(),
  universityName: varchar("universityName", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  dept: varchar("dept", { length: 200 }).notNull(),
  batch: varchar("batch", { length: 100 }),
  examType: varchar("examType", { length: 100 }),
  ejuJapanese: varchar("ejuJapanese", { length: 50 }),
  ejuMath: varchar("ejuMath", { length: 50 }),
  ejuSocial: varchar("ejuSocial", { length: 50 }),
  ejuSessions: varchar("ejuSessions", { length: 100 }),
  englishReq: varchar("englishReq", { length: 100 }),
  motivationLetter: varchar("motivationLetter", { length: 100 }),
  scoreMin: int("scoreMin"),
  scoreMid: int("scoreMid"),
  jpMin: int("jpMin"),
  jpMid: int("jpMid"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  univIdx: index("idx_department_university").on(t.universityId),
  univNameIdx: index("idx_department_univName").on(t.universityName),
  facultyIdx: index("idx_department_faculty").on(t.faculty),
}));

export type Department = typeof departments.$inferSelect;
export type InsertDepartment = typeof departments.$inferInsert;

/**
 * 出愿时间表（2026 年度各院校关键日期）
 */
export const applicationTimeline = mysqlTable("applicationTimeline", {
  id: int("id").autoincrement().primaryKey(),
  universityId: int("universityId").notNull(),
  universityName: varchar("universityName", { length: 200 }).notNull(),
  type: mysqlEnum("type", ["国立", "公立", "私立"]).notNull(),
  region: mysqlEnum("region", ["北海道", "东北", "关东", "中部", "关西", "中国", "四国", "九州"]).notNull(),
  tier: mysqlEnum("tier", ["顶尖", "高等级", "中位校", "保底校"]).notNull(),
  applicationStartOnline: varchar("applicationStartOnline", { length: 20 }),
  applicationEndOnline: varchar("applicationEndOnline", { length: 20 }),
  applicationStartDoc: varchar("applicationStartDoc", { length: 20 }),
  applicationEndDoc: varchar("applicationEndDoc", { length: 20 }),
  faculty: varchar("faculty", { length: 200 }),
  dept: varchar("dept", { length: 200 }),
  examDate: varchar("examDate", { length: 20 }),
  interviewDate: varchar("interviewDate", { length: 20 }),
  resultDate: varchar("resultDate", { length: 20 }),
  recruitmentUrl: text("recruitmentUrl"),
  recruitmentYear: varchar("recruitmentYear", { length: 20 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  univIdx: index("idx_timeline_university").on(t.universityId),
  univNameIdx: index("idx_timeline_univName").on(t.universityName),
  deadlineIdx: index("idx_timeline_deadline").on(t.applicationEndOnline),
}));

export type ApplicationTimeline = typeof applicationTimeline.$inferSelect;
export type InsertApplicationTimeline = typeof applicationTimeline.$inferInsert;

/**
 * 志望理由书修改订单表
 * 支持普通修改（免费）和加急修改（¥5,000）
 */
export const writingServiceOrders = mysqlTable("writingServiceOrders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  name: varchar("name", { length: 100 }).notNull(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  serviceType: mysqlEnum("serviceType", ["normal", "urgent"]).default("normal").notNull(),
  deadline: varchar("deadline", { length: 20 }).notNull(),
  essayContent: text("essayContent").notNull(),
  notes: text("notes"),
  isPaid: int("isPaid").default(0).notNull(),
  paymentScreenshotUrl: text("paymentScreenshotUrl"),
  paymentStatus: mysqlEnum("paymentStatus", ["unpaid", "pending_review", "approved", "rejected"]).default("unpaid").notNull(),
  deliveryStatus: mysqlEnum("deliveryStatus", ["pending_payment", "pending_review", "approved", "in_progress", "delivered"]).default("in_progress").notNull(),
  status: mysqlEnum("status", ["pending", "reviewing", "done"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (t) => ({
  userIdx: index("idx_writing_user").on(t.userId),
  wechatIdx: index("idx_writing_wechat").on(t.wechat),
  univIdx: index("idx_writing_university").on(t.university),
  statusIdx: index("idx_writing_status").on(t.status),
}));

export type WritingServiceOrder = typeof writingServiceOrders.$inferSelect;
export type InsertWritingServiceOrder = typeof writingServiceOrders.$inferInsert;

/**
 * 面试辅导预约表
 * 支持面试稿梳理与模拟面试，每个微信号+大学+学部组合最多 2 次免费
 */
export const interviewCoachingOrders = mysqlTable("interviewCoachingOrders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  name: varchar("name", { length: 100 }).notNull(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  interviewDate: varchar("interviewDate", { length: 20 }).notNull(),
  coachingDate: varchar("coachingDate", { length: 20 }).notNull(),
  serviceType: varchar("serviceType", { length: 50 }).notNull(),
  scriptContent: text("scriptContent"),
  notes: text("notes"),
  interviewMode: mysqlEnum("interviewMode", ["online", "offline"]).default("online").notNull(),
  availableTimes: text("availableTimes"),
  larkMeetingUrl: text("larkMeetingUrl"),
  isPaid: int("isPaid").default(0).notNull(),
  status: mysqlEnum("status", ["pending", "reviewing", "done"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (t) => ({
  userIdx: index("idx_interview_user").on(t.userId),
  wechatIdx: index("idx_interview_wechat").on(t.wechat),
  univIdx: index("idx_interview_university").on(t.university),
  statusIdx: index("idx_interview_status").on(t.status),
}));

export type InterviewCoachingOrder = typeof interviewCoachingOrders.$inferSelect;
export type InsertInterviewCoachingOrder = typeof interviewCoachingOrders.$inferInsert;

/**
 * 学员出愿学校绑定表（用于时间轴提醒）
 */
export const studentSchools = mysqlTable("studentSchools", {
  id: int("id").autoincrement().primaryKey(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  notes: text("notes"),
  reminderEnabled: int("reminderEnabled").default(0).notNull(),
  reminderTaskUid: varchar("reminderTaskUid", { length: 65 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  wechatIdx: index("idx_student_wechat").on(t.wechat),
  univIdx: index("idx_student_university").on(t.university),
}));

export type StudentSchool = typeof studentSchools.$inferSelect;
export type InsertStudentSchool = typeof studentSchools.$inferInsert;

/**
 * 出愿清单勾选状态表
 */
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
