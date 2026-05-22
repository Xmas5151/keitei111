import { COOKIE_NAME, ADMIN_COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { notifyOwner } from "./_core/notification";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { ENV } from "./_core/env";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  getAdminByUsername,
  updateAdminLastLogin,
  insertWritingSubmission,
  insertInterviewBooking,
  countWritingSubmissions,
  countInterviewBookings,
  listWritingSubmissions,
  listInterviewBookings,
  updateWritingSubmission,
  updateInterviewBooking,
  bindStudentSchool,
  listStudentSchools,
  removeStudentSchool,
  getStudentWritingProgress,
  getStudentInterviewProgress,
  getMyBookings,
  getMyWritingSubmissions,
  getChecklistProgress,
  toggleChecklistItem,
  listAllStudents,
  setSchoolReminder,
  getSchoolById,
} from "./db";
import { createHeartbeatJob, deleteHeartbeatJob } from "./_core/heartbeat";

/** 每个微信号+大学+学部组合的免费修改次数上限 */
const FREE_LIMIT = 2;
const INTERVIEW_DEADLINE_WORKDAYS_REQUIRED = 7;

function calcInterviewDaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  target.setHours(0, 0, 0, 0);
  return Math.floor((target.getTime() - today.getTime()) / 86400000);
}

function calcInterviewWorkdaysLeft(dateStr: string): number | null {
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  target.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (target <= today) return 0;

  let count = 0;
  const cur = new Date(today);
  cur.setDate(cur.getDate() + 1);
  while (cur <= target) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

function assertInterviewBookingWindow(interviewDate: string) {
  const daysLeft = calcInterviewDaysLeft(interviewDate);
  const workdaysLeft = calcInterviewWorkdaysLeft(interviewDate);
  if (daysLeft === null || workdaysLeft === null) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "面试日期格式不正确，请重新选择大学和学部。" });
  }
  if (daysLeft < 0 || workdaysLeft < INTERVIEW_DEADLINE_WORKDAYS_REQUIRED) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: `该大学/学部预约已截止或不足 ${INTERVIEW_DEADLINE_WORKDAYS_REQUIRED} 个工作日，无法提交。请切换其他未截止的大学/学部继续预约。`,
    });
  }
}

/** 管理员权限校验中间件（基于 Manus OAuth role） */
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "仅管理员可访问" });
  }
  return next({ ctx });
});

// ─── 管理员账号密码 JWT 工具 ───────────────────────────────────────────────────
function getAdminSecret() {
  return new TextEncoder().encode((ENV.cookieSecret || "admin-fallback-secret") + "-admin");
}

async function signAdminToken(adminId: number, username: string): Promise<string> {
  const expiresAt = Math.floor((Date.now() + ONE_YEAR_MS) / 1000);
  return new SignJWT({ adminId, username, type: "admin" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setExpirationTime(expiresAt)
    .sign(getAdminSecret());
}

async function verifyAdminToken(token: string | undefined): Promise<{ adminId: number; username: string } | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getAdminSecret(), { algorithms: ["HS256"] });
    if (payload.type !== "admin") return null;
    return { adminId: payload.adminId as number, username: payload.username as string };
  } catch {
    return null;
  }
}

/** 从请求中解析管理员身份 */
async function requireAdminSession(ctx: { req: import("express").Request; res: import("express").Response }) {
  const cookieHeader = ctx.req.headers.cookie ?? "";
  const cookies = Object.fromEntries(
    cookieHeader.split(";").map(c => {
      const [k, ...v] = c.trim().split("=");
      return [k, v.join("=")];
    })
  );
  const token = cookies[ADMIN_COOKIE_NAME];
  const admin = await verifyAdminToken(token);
  if (!admin) throw new TRPCError({ code: "UNAUTHORIZED", message: "管理员未登录，请先登录" });
  return admin;
}

const statusEnum = z.enum(["pending", "reviewing", "done"]);

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ─── 志望理由书修改申请 ─────────────────────────────────────────────────────
  writing: router({
    getCount: publicProcedure
      .input(z.object({
        wechat: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input }) => {
        const used = await countWritingSubmissions(input.wechat, input.university, input.faculty);
        return { used, limit: FREE_LIMIT, remaining: Math.max(0, FREE_LIMIT - used), isFull: used >= FREE_LIMIT };
      }),
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1, "姓名不能为空"),
        wechat: z.string().min(1, "微信号不能为空"),
        phone: z.string().min(1, "手机号不能为空"),
        university: z.string().min(1, "志望大学不能为空"),
        faculty: z.string().min(1, "志望专业不能为空"),
        deadline: z.string().min(1, "截止日期不能为空"),
        essayContent: z.string().min(10, "志望理由书内容不能少于10个字"),
        notes: z.string().optional(),
        serviceType: z.enum(["normal", "urgent"]).default("normal"),
        paymentScreenshotUrl: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const used = await countWritingSubmissions(input.wechat, input.university, input.faculty);
        if (used >= FREE_LIMIT) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: `该学部（${input.university} · ${input.faculty}）的免费修改次数（${FREE_LIMIT}次）已用完，如需继续请联系客服付费提交。`,
          });
        }
        try {
          const isUrgent = input.serviceType === "urgent";
          const paymentStatus = isUrgent ? (input.paymentScreenshotUrl ? "pending_review" : "unpaid") : "unpaid";
          const deliveryStatus = isUrgent
            ? (input.paymentScreenshotUrl ? "pending_review" : "pending_payment")
            : "in_progress";
          const id = await insertWritingSubmission({
            name: input.name, wechat: input.wechat, phone: input.phone,
            university: input.university, faculty: input.faculty,
            serviceType: input.serviceType,
            deadline: input.deadline, essayContent: input.essayContent,
            notes: input.notes ?? null, isPaid: 0,
            paymentScreenshotUrl: input.paymentScreenshotUrl ?? null,
            paymentStatus, deliveryStatus,
          });
          const serviceLabel = isUrgent ? "加急修改（¥5,000）" : "普通修改（免费）";
          const paymentNote = isUrgent
            ? (input.paymentScreenshotUrl ? `\n缴费截图：已上传，待审批` : `\n缴费截图：未上传`)
            : "";
          await notifyOwner({
            title: `新志望理由书修改申请（${serviceLabel} · 第${used + 1}次）`,
            content: `申请人：${input.name}\n微信：${input.wechat}\n手机：${input.phone}\n志望大学：${input.university}\n志望专业：${input.faculty}\n截止日期：${input.deadline}\n服务类型：${serviceLabel}${paymentNote}\n本次为该学部第 ${used + 1}/${FREE_LIMIT} 次免费修改\n备注：${input.notes ?? "无"}\n\n--- 志望理由书内容 ---\n${input.essayContent.slice(0, 500)}${input.essayContent.length > 500 ? "…（已截断）" : ""}`,
          });
          return { success: true, id, usedAfter: used + 1, remaining: FREE_LIMIT - used - 1, paymentStatus, serviceType: input.serviceType };
        } catch (err) {
          if (err instanceof TRPCError) throw err;
          console.error("[writing.submit] error:", err);
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "提交失败，请稍后重试" });
        }
      }),
    uploadPaymentScreenshot: publicProcedure
      .input(z.object({
        filename: z.string().min(1),
        contentType: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        const ext = input.filename.split(".").pop() ?? "jpg";
        const key = `payment-screenshots/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        return { key, uploadUrl: `/api/upload-payment?key=${encodeURIComponent(key)}&contentType=${encodeURIComponent(input.contentType)}` };
      }),
  }),

  // ─── 面试辅导预约 ────────────────────────────────────────────────────────────
  interview: router({
    getCount: publicProcedure
      .input(z.object({
        wechat: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input }) => {
        const used = await countInterviewBookings(input.wechat, input.university, input.faculty);
        return { used, limit: FREE_LIMIT, remaining: Math.max(0, FREE_LIMIT - used), isFull: used >= FREE_LIMIT };
      }),
    book: publicProcedure
      .input(z.object({
        name: z.string().min(1, "姓名不能为空"),
        wechat: z.string().min(1, "微信号不能为空"),
        phone: z.string().min(1, "手机号不能为空"),
        university: z.string().min(1, "志望大学不能为空"),
        faculty: z.string().min(1, "志望专业不能为空"),
        interviewDate: z.string().min(1, "面试日期不能为空"),
        serviceType: z.string().min(1, "服务类型不能为空"),
        interviewMode: z.enum(["online", "offline"]).default("online"),
        availableTimes: z.array(z.string()).min(4, "请填写至少4个可用时间段"),
        scriptContent: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const used = await countInterviewBookings(input.wechat, input.university, input.faculty);
        if (used >= FREE_LIMIT) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: `该学部（${input.university} · ${input.faculty}）的免费面试辅导次数（${FREE_LIMIT}次）已用完，如需继续请联系客服付费预约。`,
          });
        }
        assertInterviewBookingWindow(input.interviewDate);
        const modeLabel = input.interviewMode === "online" ? "线上（Lark会议）" : "线下";
        const timesStr = input.availableTimes.map((t, i) => `  ${i + 1}. ${t}`).join("\n");
        try {
          const id = await insertInterviewBooking({
            name: input.name, wechat: input.wechat, phone: input.phone,
            university: input.university, faculty: input.faculty,
            interviewDate: input.interviewDate,
            coachingDate: input.availableTimes[0] ?? "",
            serviceType: input.serviceType,
            interviewMode: input.interviewMode,
            availableTimes: JSON.stringify(input.availableTimes),
            scriptContent: input.scriptContent ?? null,
            notes: input.notes ?? null, isPaid: 0,
          });
          await notifyOwner({
            title: `新面试辅导预约（第${used + 1}次）`,
            content: `申请人：${input.name}\n微信：${input.wechat}\n手机：${input.phone}\n志望大学：${input.university}\n志望专业：${input.faculty}\n面试日期：${input.interviewDate}\n辅导方式：${modeLabel}\n服务类型：${input.serviceType}\n本次为该学部第 ${used + 1}/${FREE_LIMIT} 次免费辅导\n\n可用时间段：\n${timesStr}\n\n备注：${input.notes ?? "无"}`,
          });
          return { success: true, id, usedAfter: used + 1, remaining: FREE_LIMIT - used - 1 };
        } catch (err) {
          if (err instanceof TRPCError) throw err;
          console.error("[interview.book] error:", err);
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "预约失败，请稍后重试" });
        }
      }),
  }),

  // ─── 学员进度 ────────────────────────────────────────────────────────────────
  student: router({
    bindSchool: publicProcedure
      .input(z.object({
        wechat: z.string().min(1),
        name: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const id = await bindStudentSchool({
          wechat: input.wechat,
          name: input.name,
          university: input.university,
          faculty: input.faculty,
          notes: input.notes ?? null,
        });
        return { success: true, id };
      }),
    listSchools: publicProcedure
      .input(z.object({ wechat: z.string().min(1) }))
      .query(async ({ input }) => {
        return await listStudentSchools(input.wechat);
      }),
    removeSchool: publicProcedure
      .input(z.object({ id: z.number().int().min(1), wechat: z.string().min(1) }))
      .mutation(async ({ input }) => {
        await removeStudentSchool(input.id, input.wechat);
        return { success: true };
      }),
    myBookings: publicProcedure
      .input(z.object({ wechat: z.string().min(1) }))
      .query(async ({ input }) => {
        const interviewRows = await getMyBookings(input.wechat);
        const writingRows = await getMyWritingSubmissions(input.wechat);
        return {
          interviews: interviewRows.map(r => ({
            ...r,
            availableTimes: r.availableTimes ? (() => { try { return JSON.parse(r.availableTimes!); } catch { return []; } })() : [],
          })),
          writings: writingRows,
        };
      }),
    writingProgress: publicProcedure
      .input(z.object({
        wechat: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input }) => {
        return await getStudentWritingProgress(input.wechat, input.university, input.faculty);
      }),
    interviewProgress: publicProcedure
      .input(z.object({
        wechat: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input }) => {
        return await getStudentInterviewProgress(input.wechat, input.university, input.faculty);
      }),
    checklistProgress: publicProcedure
      .input(z.object({
        wechat: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input }) => {
        const rows = await getChecklistProgress(input.wechat, input.university, input.faculty);
        const checkedItems = rows.filter(r => r.checked === 1).map(r => r.itemKey);
        return { checkedItems };
      }),
    toggleChecklist: publicProcedure
      .input(z.object({
        wechat: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
        itemKey: z.string().min(1),
        checked: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        await toggleChecklistItem(input.wechat, input.university, input.faculty, input.itemKey, input.checked);
        return { success: true };
      }),
    toggleReminder: publicProcedure
      .input(z.object({
        id: z.number().int().min(1),
        wechat: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
        enabled: z.boolean(),
        origin: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const school = await getSchoolById(input.id);
        if (!school || school.wechat !== input.wechat) {
          throw new TRPCError({ code: "NOT_FOUND", message: "学校记录不存在" });
        }
        if (input.enabled) {
          const result = await createHeartbeatJob({
            name: `reminder-${input.id}`,
            cron: "0 0 1 * * *",
            path: "/api/scheduled/school-reminder",
            payload: {
              type: "school_reminder",
              schoolId: input.id,
              wechat: input.wechat,
              university: input.university,
              faculty: input.faculty,
            },
          }, "");
          await setSchoolReminder(input.id, input.wechat, true, result.taskUid);
        } else {
          if (school.reminderTaskUid) {
            await deleteHeartbeatJob(school.reminderTaskUid, "");
          }
          await setSchoolReminder(input.id, input.wechat, false, null);
        }
        return { success: true, enabled: input.enabled };
      }),
  }),

  // ─── 管理员账号密码登录 ──────────────────────────────────────────────────────
  adminAuth: router({
    login: publicProcedure
      .input(z.object({
        username: z.string().min(1),
        password: z.string().min(1),
      }))
      .mutation(async ({ input, ctx }) => {
        const account = await getAdminByUsername(input.username);
        if (!account) throw new TRPCError({ code: "UNAUTHORIZED", message: "用户名或密码错误" });
        const valid = await bcrypt.compare(input.password, account.passwordHash);
        if (!valid) throw new TRPCError({ code: "UNAUTHORIZED", message: "用户名或密码错误" });
        await updateAdminLastLogin(account.id);
        const token = await signAdminToken(account.id, account.username);
        const cookieOpts = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(ADMIN_COOKIE_NAME, token, { ...cookieOpts, maxAge: ONE_YEAR_MS });
        return { success: true, displayName: account.displayName ?? account.username };
      }),
    me: publicProcedure.query(async ({ ctx }) => {
      const cookieHeader = ctx.req.headers.cookie ?? "";
      const cookies = Object.fromEntries(
        cookieHeader.split(";").map(c => { const [k, ...v] = c.trim().split("="); return [k, v.join("=")]; })
      );
      const token = cookies[ADMIN_COOKIE_NAME];
      const admin = await verifyAdminToken(token);
      if (!admin) return null;
      const account = await getAdminByUsername(admin.username);
      if (!account) return null;
      return { adminId: account.id, username: account.username, displayName: account.displayName };
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOpts = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(ADMIN_COOKIE_NAME, { ...cookieOpts, maxAge: -1 });
      return { success: true };
    }),
    listStudents: publicProcedure
      .input(z.object({ keyword: z.string().optional() }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await listAllStudents(input.keyword);
      }),
    getStudentSchools: publicProcedure
      .input(z.object({ wechat: z.string().min(1) }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await listStudentSchools(input.wechat);
      }),
    getStudentWritingProgress: publicProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await getStudentWritingProgress(input.wechat, input.university, input.faculty);
      }),
    getStudentInterviewProgress: publicProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await getStudentInterviewProgress(input.wechat, input.university, input.faculty);
      }),
  }),

  // ─── 管理员后台（基于 Manus OAuth role） ─────────────────────────────────────
  admin: router({
    listWritingSubmissions: adminProcedure
      .input(z.object({
        page: z.number().int().min(1).default(1),
        pageSize: z.number().int().min(1).max(100).default(20),
        university: z.string().optional(),
        faculty: z.string().optional(),
        status: statusEnum.optional(),
        keyword: z.string().optional(),
      }))
      .query(async ({ input }) => {
        return await listWritingSubmissions(input);
      }),
    listInterviewBookings: adminProcedure
      .input(z.object({
        page: z.number().int().min(1).default(1),
        pageSize: z.number().int().min(1).max(100).default(20),
        university: z.string().optional(),
        faculty: z.string().optional(),
        status: statusEnum.optional(),
        serviceType: z.string().optional(),
        keyword: z.string().optional(),
      }))
      .query(async ({ input }) => {
        return await listInterviewBookings(input);
      }),
    updateWritingSubmission: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        status: statusEnum.optional(),
        adminNotes: z.string().optional(),
        isPaid: z.number().int().min(0).max(1).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateWritingSubmission(id, data);
        return { success: true };
      }),
    approvePayment: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        action: z.enum(["approve", "reject"]),
        adminNotes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { getWritingSubmissionById } = await import("./db");
        const submission = await getWritingSubmissionById(input.id);
        if (!submission) throw new TRPCError({ code: "NOT_FOUND", message: "申请不存在" });
        const newPaymentStatus = input.action === "approve" ? "approved" : "rejected";
        const newStatus = input.action === "approve" ? "reviewing" : submission.status;
        await updateWritingSubmission(input.id, {
          paymentStatus: newPaymentStatus,
          status: newStatus,
          isPaid: input.action === "approve" ? 1 : 0,
          adminNotes: input.adminNotes ?? submission.adminNotes ?? undefined,
        });
        if (input.action === "approve") {
          await notifyOwner({
            title: `加急修改已受付 — ${submission.name}（${submission.university} · ${submission.faculty}）`,
            content: `学员 ${submission.name}（微信：${submission.wechat}）的加急志望理由书修改缴费已审批通过。\n\n请在 3 个工作日内完成修改并通过微信反馈给学员。\n\n志望大学：${submission.university}\n志望专业：${submission.faculty}\n出愿截止：${submission.deadline}`,
          });
        }
        return { success: true, paymentStatus: newPaymentStatus };
      }),
    updateDeliveryStatus: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        deliveryStatus: z.enum(["pending_payment", "pending_review", "approved", "in_progress", "delivered"]),
      }))
      .mutation(async ({ input }) => {
        const { getWritingSubmissionById } = await import("./db");
        const submission = await getWritingSubmissionById(input.id);
        if (!submission) throw new TRPCError({ code: "NOT_FOUND", message: "申请不存在" });
        await updateWritingSubmission(input.id, { deliveryStatus: input.deliveryStatus });
        if (input.deliveryStatus === "delivered") {
          const { notifyOwner } = await import("./_core/notification");
          await notifyOwner({
            title: `志望理由书已交付 — ${submission.name}（${submission.university} · ${submission.faculty}）`,
            content: `您的志望理由书修改已完成并交付。\n\n志望大学：${submission.university}\n志望专业：${submission.faculty}\n\n请查收微信消息或登录平台查看详情。`,
          });
        }
        return { success: true, deliveryStatus: input.deliveryStatus };
      }),
    updateInterviewBooking: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        status: statusEnum.optional(),
        adminNotes: z.string().optional(),
        isPaid: z.number().int().min(0).max(1).optional(),
        larkMeetingUrl: z.string().url().optional().or(z.literal("")).transform(v => v === "" ? null : v),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateInterviewBooking(id, data);
        return { success: true };
      }),
    listStudents: adminProcedure
      .input(z.object({ keyword: z.string().optional() }))
      .query(async ({ input }) => {
        return await listAllStudents(input.keyword);
      }),
    getStudentSchools: adminProcedure
      .input(z.object({ wechat: z.string().min(1) }))
      .query(async ({ input }) => {
        return await listStudentSchools(input.wechat);
      }),
    getStudentWritingProgress: adminProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input }) => {
        return await getStudentWritingProgress(input.wechat, input.university, input.faculty);
      }),
    getStudentInterviewProgress: adminProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input }) => {
        return await getStudentInterviewProgress(input.wechat, input.university, input.faculty);
      }),
  }),
});

export type AppRouter = typeof appRouter;
