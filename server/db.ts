import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";

const connection = mysql.createPool({
  uri: process.env.DATABASE_URL!,
});

export const db = drizzle(connection, { schema, mode: "default" });

// ============================================================
// User helpers
// ============================================================

export async function getUserByOpenId(openId: string) {
  const [user] = await db.select().from(schema.users).where(eq(schema.users.openId, openId));
  return user;
}

export async function createUser(data: schema.InsertUser) {
  const [result] = await db.insert(schema.users).values(data);
  return result;
}

export async function updateUserLastSignIn(openId: string) {
  await db
    .update(schema.users)
    .set({ lastSignedIn: new Date() })
    .where(eq(schema.users.openId, openId));
}

export async function upsertUser(data: schema.InsertUser) {
  const existing = await getUserByOpenId(data.openId);
  if (existing) {
    await db
      .update(schema.users)
      .set({ ...data, lastSignedIn: new Date() })
      .where(eq(schema.users.openId, data.openId));
    return existing;
  } else {
    return createUser(data);
  }
}

// ============================================================
// Inquiry helpers
// ============================================================

/**
 * Create a new inquiry from contact form submission
 */
export async function createInquiry(data: schema.InsertInquiry) {
  const [result] = await db.insert(schema.inquiries).values(data);
  return result;
}

/**
 * Get all inquiries (admin view)
 * Returns inquiries ordered by creation date (newest first)
 */
export async function getAllInquiries() {
  return db.select().from(schema.inquiries).orderBy(desc(schema.inquiries.createdAt));
}

/**
 * Get inquiry by ID
 */
export async function getInquiryById(id: number) {
  const [inquiry] = await db.select().from(schema.inquiries).where(eq(schema.inquiries.id, id));
  return inquiry;
}

/**
 * Update inquiry status
 */
export async function updateInquiryStatus(id: number, status: "new" | "contacted" | "quoted" | "closed") {
  await db
    .update(schema.inquiries)
    .set({ status, updatedAt: new Date() })
    .where(eq(schema.inquiries.id, id));
}

/**
 * Mark inquiry as read
 */
export async function markInquiryAsRead(id: number) {
  await db
    .update(schema.inquiries)
    .set({ isRead: true, updatedAt: new Date() })
    .where(eq(schema.inquiries.id, id));
}

/**
 * Get unread inquiries count
 */
export async function getUnreadInquiriesCount() {
  const result = await db
    .select()
    .from(schema.inquiries)
    .where(eq(schema.inquiries.isRead, false));
  return result.length;
}
