import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { storagePut } from "./storage";

const trackTypeEnum = z.enum(["ai_agent", "ai_creation", "ai_practice"]);

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Registration router
  registration: router({
    create: protectedProcedure
      .input(z.object({
        trackType: trackTypeEnum,
        teamName: z.string().optional(),
        teamMembers: z.array(z.string()).optional(),
        contactEmail: z.string().email(),
        contactPhone: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        // Check if user already registered
        const existing = await db.getRegistrationByUserId(ctx.user.id);
        if (existing) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "您已经报名过了",
          });
        }

        await db.createRegistration({
          userId: ctx.user.id,
          trackType: input.trackType,
          teamName: input.teamName,
          teamMembers: input.teamMembers ? JSON.stringify(input.teamMembers) : null,
          contactEmail: input.contactEmail,
          contactPhone: input.contactPhone,
        });

        return { success: true };
      }),

    my: protectedProcedure.query(async ({ ctx }) => {
      return await db.getRegistrationByUserId(ctx.user.id);
    }),

    list: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return await db.getAllRegistrations();
    }),
  }),

  // Submission router
  submission: router({
    create: protectedProcedure
      .input(z.object({
        registrationId: z.number(),
        trackType: trackTypeEnum,
        title: z.string().max(200),
        summary: z.string().max(500),
        description: z.string(),
        coverImageUrl: z.string().optional(),
        coverImageKey: z.string().optional(),
        attachments: z.array(z.object({
          url: z.string(),
          name: z.string(),
          type: z.string(),
        })).optional(),
        demoUrl: z.string().optional(),
        status: z.enum(["draft", "submitted"]).default("draft"),
      }))
      .mutation(async ({ ctx, input }) => {
        const { attachments, ...rest } = input;
        const id = await db.createSubmission({
          ...rest,
          userId: ctx.user.id,
          attachments: attachments ? JSON.stringify(attachments) : null,
        });

        return { success: true, id };
      }),

    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().max(200).optional(),
        summary: z.string().max(500).optional(),
        description: z.string().optional(),
        coverImageUrl: z.string().optional(),
        coverImageKey: z.string().optional(),
        attachments: z.array(z.object({
          url: z.string(),
          name: z.string(),
          type: z.string(),
        })).optional(),
        demoUrl: z.string().optional(),
        status: z.enum(["draft", "submitted", "approved", "rejected"]).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const submission = await db.getSubmissionById(input.id);
        if (!submission) {
          throw new TRPCError({ code: "NOT_FOUND", message: "作品不存在" });
        }

        if (submission.userId !== ctx.user.id && ctx.user.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN", message: "无权限修改此作品" });
        }

        const { id, attachments, ...updateData } = input;
        const finalUpdateData: any = { ...updateData };
        if (attachments) {
          finalUpdateData.attachments = JSON.stringify(attachments);
        }

        await db.updateSubmission(id, finalUpdateData);
        return { success: true };
      }),

    my: protectedProcedure.query(async ({ ctx }) => {
      const submissions = await db.getSubmissionsByUserId(ctx.user.id);
      return submissions.map(s => ({
        ...s,
        attachments: s.attachments ? JSON.parse(s.attachments) : [],
      }));
    }),

    list: publicProcedure
      .input(z.object({
        trackType: trackTypeEnum.optional(),
        status: z.enum(["draft", "submitted", "approved", "rejected"]).optional(),
      }))
      .query(async ({ input }) => {
        const submissions = await db.getAllSubmissions(input.trackType, input.status);
        return submissions.map(s => ({
          ...s,
          attachments: s.attachments ? JSON.parse(s.attachments) : [],
        }));
      }),

    detail: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const submission = await db.getSubmissionById(input.id);
        if (!submission) {
          throw new TRPCError({ code: "NOT_FOUND" });
        }
        return {
          ...submission,
          attachments: submission.attachments ? JSON.parse(submission.attachments) : [],
        };
      }),

    uploadImage: protectedProcedure
      .input(z.object({
        fileName: z.string(),
        fileData: z.string(), // base64
        contentType: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const buffer = Buffer.from(input.fileData, 'base64');
        const fileKey = `submissions/${ctx.user.id}/${Date.now()}-${input.fileName}`;
        const { url, key } = await storagePut(fileKey, buffer, input.contentType);
        return { url, key };
      }),
  }),

  // Vote router
  vote: router({
    cast: protectedProcedure
      .input(z.object({ submissionId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        // Check if already voted for this submission
        const hasVoted = await db.hasUserVotedForSubmission(ctx.user.id, input.submissionId);
        if (hasVoted) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "您已经为这个作品投过票了",
          });
        }

        // Check daily vote limit (10 votes per day)
        const todayVotes = await db.getUserVoteToday(ctx.user.id);
        if (todayVotes.length >= 10) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "今日投票次数已达上限（10票）",
          });
        }

        // Create vote and increment count
        await db.createVote({
          userId: ctx.user.id,
          submissionId: input.submissionId,
        });
        await db.incrementVoteCount(input.submissionId);

        return { success: true };
      }),

    myVotesToday: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserVoteToday(ctx.user.id);
    }),

    checkVoted: protectedProcedure
      .input(z.object({ submissionId: z.number() }))
      .query(async ({ ctx, input }) => {
        return await db.hasUserVotedForSubmission(ctx.user.id, input.submissionId);
      }),
  }),

  // Review router
  review: router({
    create: protectedProcedure
      .input(z.object({
        submissionId: z.number(),
        reviewType: z.enum(["expert", "ai"]),
        scores: z.record(z.string(), z.number()),
        totalScore: z.number(),
        comments: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN" });
        }

        await db.createReview({
          submissionId: input.submissionId,
          reviewerId: ctx.user.id,
          reviewType: input.reviewType,
          scores: JSON.stringify(input.scores),
          totalScore: input.totalScore,
          comments: input.comments,
        });

        return { success: true };
      }),

    listBySubmission: publicProcedure
      .input(z.object({ submissionId: z.number() }))
      .query(async ({ input }) => {
        const reviews = await db.getReviewsBySubmissionId(input.submissionId);
        return reviews.map(r => ({
          ...r,
          scores: JSON.parse(r.scores),
        }));
      }),

    listAll: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      const reviews = await db.getAllReviews();
      return reviews.map(r => ({
        ...r,
        scores: JSON.parse(r.scores),
      }));
    }),
  }),
});

export type AppRouter = typeof appRouter;
