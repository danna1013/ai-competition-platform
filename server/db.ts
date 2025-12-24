import { and, desc, eq, gte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertRegistration, InsertReview, InsertSubmission, InsertUser, InsertVote, registrations, reviews, submissions, users, votes } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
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

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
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
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Registration queries
export async function createRegistration(data: InsertRegistration) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(registrations).values(data);
  return result;
}

export async function getRegistrationByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(registrations).where(eq(registrations.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllRegistrations() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(registrations).orderBy(desc(registrations.createdAt));
}

// Submission queries
export async function createSubmission(data: InsertSubmission) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(submissions).values(data);
  return Number(result[0].insertId);
}

export async function updateSubmission(id: number, data: Partial<InsertSubmission>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(submissions).set(data).where(eq(submissions.id, id));
}

export async function getSubmissionById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(submissions).where(eq(submissions.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getSubmissionsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(submissions).where(eq(submissions.userId, userId)).orderBy(desc(submissions.createdAt));
}

export async function getAllSubmissions(trackType?: string, status?: string) {
  const db = await getDb();
  if (!db) return [];
  
  const conditions = [];
  if (trackType) conditions.push(eq(submissions.trackType, trackType as any));
  if (status) conditions.push(eq(submissions.status, status as any));
  
  const query = conditions.length > 0 
    ? db.select().from(submissions).where(and(...conditions))
    : db.select().from(submissions);
    
  return await query.orderBy(desc(submissions.voteCount), desc(submissions.createdAt));
}

export async function incrementVoteCount(submissionId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(submissions)
    .set({ voteCount: sql`${submissions.voteCount} + 1` })
    .where(eq(submissions.id, submissionId));
}

// Vote queries
export async function createVote(data: InsertVote) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(votes).values(data);
  return result;
}

export async function getUserVoteToday(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return await db.select()
    .from(votes)
    .where(and(
      eq(votes.userId, userId),
      gte(votes.votedAt, today)
    ));
}

export async function hasUserVotedForSubmission(userId: number, submissionId: number) {
  const db = await getDb();
  if (!db) return false;
  
  const result = await db.select()
    .from(votes)
    .where(and(
      eq(votes.userId, userId),
      eq(votes.submissionId, submissionId)
    ))
    .limit(1);
    
  return result.length > 0;
}

// Review queries
export async function createReview(data: InsertReview) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(reviews).values(data);
  return result;
}

export async function getReviewsBySubmissionId(submissionId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(reviews).where(eq(reviews.submissionId, submissionId));
}

export async function getAllReviews() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(reviews).orderBy(desc(reviews.createdAt));
}
