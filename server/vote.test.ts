import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { upsertUser, getUserByOpenId } from "./db";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

async function createAuthContext(userId: number = 1): Promise<TrpcContext> {
  // Ensure user exists in database
  const openId = `test-user-${userId}`;
  await upsertUser({
    openId,
    email: `test${userId}@example.com`,
    name: `Test User ${userId}`,
    loginMethod: "manus",
    role: "user",
  });
  
  // Get the actual user from database
  const dbUser = await getUserByOpenId(openId);
  if (!dbUser) {
    throw new Error("Failed to create test user");
  }

  return {
    user: dbUser,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("vote", () => {
  it("should cast a vote successfully", async () => {
    // Create author
    const authorCtx = await createAuthContext(300);
    const authorCaller = appRouter.createCaller(authorCtx);
    
    await authorCaller.registration.create({
      trackType: "ai_agent",
      teamName: "团队",
      teamMembers: ["成员"],
      contactEmail: "test@example.com",
    });

    const reg = await authorCaller.registration.my();
    
    const submission = await authorCaller.submission.create({
      registrationId: reg!.id,
      trackType: "ai_agent",
      title: "测试作品",
      summary: "测试简介",
      description: "测试描述",
      status: "submitted",
    });

    // Create voter
    const voterCtx = await createAuthContext(301);
    const voterCaller = appRouter.createCaller(voterCtx);

    // Cast vote
    const result = await voterCaller.vote.cast({
      submissionId: submission.id,
    });

    expect(result.success).toBe(true);
  });

  it("should prevent duplicate vote on same submission", async () => {
    // Create author
    const authorCtx = await createAuthContext(302);
    const authorCaller = appRouter.createCaller(authorCtx);

    await authorCaller.registration.create({
      trackType: "ai_agent",
      teamName: "团队",
      teamMembers: ["成员"],
      contactEmail: "test@example.com",
    });

    const reg = await authorCaller.registration.my();
    
    const submission = await authorCaller.submission.create({
      registrationId: reg!.id,
      trackType: "ai_agent",
      title: "测试作品",
      summary: "测试简介",
      description: "测试描述",
      status: "submitted",
    });

    // Create voter
    const voterCtx = await createAuthContext(303);
    const voterCaller = appRouter.createCaller(voterCtx);

    // First vote
    await voterCaller.vote.cast({ submissionId: submission.id });

    // Second vote should fail
    await expect(
      voterCaller.vote.cast({ submissionId: submission.id })
    ).rejects.toThrow("您已经为该作品投过票了");
  });

  it("should check if user has voted", async () => {
    // Create author
    const authorCtx = await createAuthContext(304);
    const authorCaller = appRouter.createCaller(authorCtx);

    await authorCaller.registration.create({
      trackType: "ai_agent",
      teamName: "团队",
      teamMembers: ["成员"],
      contactEmail: "test@example.com",
    });

    const reg = await authorCaller.registration.my();
    
    const submission = await authorCaller.submission.create({
      registrationId: reg!.id,
      trackType: "ai_agent",
      title: "测试作品",
      summary: "测试简介",
      description: "测试描述",
      status: "submitted",
    });

    // Create voter
    const voterCtx = await createAuthContext(305);
    const voterCaller = appRouter.createCaller(voterCtx);

    // Check before vote
    const beforeVote = await voterCaller.vote.checkVoted({
      submissionId: submission.id,
    });
    expect(beforeVote).toBe(false);

    // Cast vote
    await voterCaller.vote.cast({ submissionId: submission.id });

    // Check after vote
    const afterVote = await voterCaller.vote.checkVoted({
      submissionId: submission.id,
    });
    expect(afterVote).toBe(true);
  });
});
