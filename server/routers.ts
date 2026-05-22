import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { publicProcedure, protectedProcedure, router, adminProcedure } from "./_core/trpc";
import { systemRouter } from "./_core/systemRouter";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import * as db from "./db";
import { storagePut } from "./storage";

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

  // ─── Universities & Departments ───────────────────────────────────────────
  universities: router({
    list: publicProcedure.query(async () => {
      return db.getAllUniversities();
    }),

    departments: publicProcedure
      .input(z.object({ universityName: z.string() }))
      .query(async ({ input }) => {
        return db.getDepartmentsByUniversity(input.universityName);
      }),
  }),

  // ─── Application Timeline ─────────────────────────────────────────────────
  applicationTimeline: router({
    list: publicProcedure
      .input(z.object({ universityName: z.string().optional() }).optional())
      .query(async ({ input }) => {
        return db.getApplicationTimeline(input?.universityName);
      }),
  }),

  // ─── Writing Service Orders ───────────────────────────────────────────────
  writingService: router({
    submit: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        wechat: z.string().min(1),
        phone: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
        serviceType: z.enum(["normal", "urgent"]),
        deadline: z.string(),
        essayContent: z.string().min(1),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        // 检查免费修改次数限制
        if (input.serviceType === "normal") {
          const count = await db.countWritingServiceOrders(input.wechat, input.university, input.faculty);
          if (count >= 2) {
            throw new TRPCError({ code: "BAD_REQUEST", message: "该大学+学部组合已达到免费修改次数上限（2次）" });
          }
        }

        const orderId = await db.insertWritingServiceOrder({
          userId: ctx.user?.id,
          name: input.name,
          wechat: input.wechat,
          phone: input.phone,
          university: input.university,
          faculty: input.faculty,
          serviceType: input.serviceType,
          deadline: input.deadline,
          essayContent: input.essayContent,
          notes: input.notes,
          status: "pending",
          deliveryStatus: input.serviceType === "urgent" ? "pending_payment" : "in_progress",
        });

        return { orderId, success: true };
      }),

    uploadPaymentScreenshot: protectedProcedure
      .input(z.object({
        orderId: z.number(),
        fileBuffer: z.instanceof(Buffer),
        fileName: z.string(),
      }))
      .mutation(async ({ input }) => {
        const order = await db.getWritingServiceOrder(input.orderId);
        if (!order) throw new TRPCError({ code: "NOT_FOUND", message: "订单不存在" });

        const fileKey = `writing-service/${input.orderId}/${input.fileName}`;
        const { url } = await storagePut(fileKey, input.fileBuffer, "image/jpeg");

        await db.updateWritingServiceOrder(input.orderId, {
          paymentScreenshotUrl: url,
          paymentStatus: "pending_review",
          deliveryStatus: "pending_review",
        });

        return { success: true, url };
      }),

    getMyOrders: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user?.email) return [];
      // 根据用户邮箱或微信号查询订单
      return db.getWritingServiceOrdersByUser(ctx.user.email);
    }),

    getById: publicProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input }) => {
        return db.getWritingServiceOrder(input.orderId);
      }),
  }),

  // ─── Interview Coaching Orders ────────────────────────────────────────────
  interviewCoaching: router({
    submit: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        wechat: z.string().min(1),
        phone: z.string().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
        interviewDate: z.string(),
        coachingDate: z.string(),
        serviceType: z.string(),
        scriptContent: z.string().optional(),
        notes: z.string().optional(),
        interviewMode: z.enum(["online", "offline"]),
        availableTimes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        // 检查免费预约次数限制
        const count = await db.countInterviewCoachingOrders(input.wechat, input.university, input.faculty);
        if (count >= 2) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "该大学+学部组合已达到免费预约次数上限（2次）" });
        }

        const orderId = await db.insertInterviewCoachingOrder({
          userId: ctx.user?.id,
          name: input.name,
          wechat: input.wechat,
          phone: input.phone,
          university: input.university,
          faculty: input.faculty,
          interviewDate: input.interviewDate,
          coachingDate: input.coachingDate,
          serviceType: input.serviceType,
          scriptContent: input.scriptContent,
          notes: input.notes,
          interviewMode: input.interviewMode,
          availableTimes: input.availableTimes,
          status: "pending",
        });

        return { orderId, success: true };
      }),

    getMyOrders: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user?.email) return [];
      return db.getInterviewCoachingOrdersByUser(ctx.user.email);
    }),

    getById: publicProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input }) => {
        return db.getInterviewCoachingOrder(input.orderId);
      }),
  }),

  // ─── Admin Dashboard ──────────────────────────────────────────────────────
  admin: router({
    writingOrders: adminProcedure
      .input(z.object({ status: z.string().optional() }).optional())
      .query(async ({ input }) => {
        return db.getAllWritingServiceOrders(input?.status);
      }),

    interviewOrders: adminProcedure
      .input(z.object({ status: z.string().optional() }).optional())
      .query(async ({ input }) => {
        return db.getAllInterviewCoachingOrders(input?.status);
      }),

    updateWritingOrderStatus: adminProcedure
      .input(z.object({
        orderId: z.number(),
        status: z.enum(["pending", "reviewing", "done"]),
        paymentStatus: z.enum(["unpaid", "pending_review", "approved", "rejected"]).optional(),
        deliveryStatus: z.enum(["pending_payment", "pending_review", "approved", "in_progress", "delivered"]).optional(),
        adminNotes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updateWritingServiceOrder(input.orderId, {
          status: input.status,
          paymentStatus: input.paymentStatus,
          deliveryStatus: input.deliveryStatus,
          adminNotes: input.adminNotes,
        });
        return { success: true };
      }),

    updateInterviewOrderStatus: adminProcedure
      .input(z.object({
        orderId: z.number(),
        status: z.enum(["pending", "reviewing", "done"]),
        larkMeetingUrl: z.string().optional(),
        adminNotes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updateInterviewCoachingOrder(input.orderId, {
          status: input.status,
          larkMeetingUrl: input.larkMeetingUrl,
          adminNotes: input.adminNotes,
        });
        return { success: true };
      }),
  }),

  // ─── Student Schools (for timeline reminders) ──────────────────────────────
  studentSchools: router({
    add: protectedProcedure
      .input(z.object({
        name: z.string(),
        university: z.string(),
        faculty: z.string(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user?.email) throw new TRPCError({ code: "UNAUTHORIZED" });
        const schoolId = await db.insertStudentSchool({
          wechat: ctx.user.email,
          name: input.name,
          university: input.university,
          faculty: input.faculty,
          notes: input.notes,
        });
        return { schoolId, success: true };
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user?.email) return [];
      return db.getStudentSchools(ctx.user.email);
    }),

    delete: protectedProcedure
      .input(z.object({ schoolId: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteStudentSchool(input.schoolId);
        return { success: true };
      }),
  }),

  // ─── Checklist Progress ────────────────────────────────────────────────────
  checklist: router({
    updateItem: protectedProcedure
      .input(z.object({
        university: z.string(),
        faculty: z.string(),
        itemKey: z.string(),
        checked: z.number().min(0).max(1),
      }))
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user?.email) throw new TRPCError({ code: "UNAUTHORIZED" });
        await db.upsertChecklistItem({
          wechat: ctx.user.email,
          university: input.university,
          faculty: input.faculty,
          itemKey: input.itemKey,
          checked: input.checked,
        });
        return { success: true };
      }),

    getProgress: protectedProcedure
      .input(z.object({
        university: z.string(),
        faculty: z.string(),
      }))
      .query(async ({ input, ctx }) => {
        if (!ctx.user?.email) return [];
        return db.getChecklistProgress(ctx.user.email, input.university, input.faculty);
      }),
  }),
});

export type AppRouter = typeof appRouter;
