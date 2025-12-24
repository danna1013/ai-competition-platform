import { describe, expect, it, beforeAll } from "vitest";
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

describe("registration", () => {
  it("should create a registration successfully", async () => {
    const ctx = await createAuthContext(100);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.registration.create({
      trackType: "ai_agent",
      teamName: "测试团队",
      teamMembers: ["成员1", "成员2"],
      contactEmail: "team@example.com",
      contactPhone: "13800138000",
    });

    expect(result.success).toBe(true);
    expect(result.registration).toBeDefined();
    expect(result.registration?.trackType).toBe("ai_agent");
    expect(result.registration?.teamName).toBe("测试团队");
  });

  it("should prevent duplicate registration", async () => {
    const ctx = await createAuthContext(101);
    const caller = appRouter.createCaller(ctx);

    // First registration
    await caller.registration.create({
      trackType: "ai_creation",
      teamName: "团队A",
      teamMembers: ["成员1"],
      contactEmail: "a@example.com",
    });

    // Second registration should fail
    await expect(
      caller.registration.create({
        trackType: "ai_practice",
        teamName: "团队B",
        teamMembers: ["成员1"],
        contactEmail: "b@example.com",
      })
    ).rejects.toThrow("您已经报名过了");
  });

  it("should get my registration", async () => {
    const ctx = await createAuthContext(102);
    const caller = appRouter.createCaller(ctx);

    // Create registration
    await caller.registration.create({
      trackType: "ai_agent",
      teamName: "我的团队",
      teamMembers: ["我"],
      contactEmail: "me@example.com",
    });

    // Get registration
    const result = await caller.registration.my();

    expect(result).toBeDefined();
    expect(result?.trackType).toBe("ai_agent");
    expect(result?.teamName).toBe("我的团队");
  });
});
