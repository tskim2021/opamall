import { opamallPool } from "./opamallDb";
import * as liveShop from "./native/opamall-live.js";
import { getDb } from "./db";
import { pageViews, analyticsEvents, analyticsessions, dailyStats, countryStats, searchKeywords } from "../drizzle/schema";
import { eq, desc, and, gte, lte, sql, count } from "drizzle-orm";
import type { InsertPageView, InsertAnalyticsEvent, InsertAnalyticsSession } from "../drizzle/schema";

// ─── Page Views ──────────────────────────────────────────────────────────────
export async function trackPageView(data: InsertPageView) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(pageViews).values(data);
}
export async function getPageViewsByDateRange(startDate: Date, endDate: Date) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(pageViews).where(and(gte(pageViews.timestamp, startDate), lte(pageViews.timestamp, endDate))).orderBy(desc(pageViews.timestamp));
}

// ─── Analytics Events ────────────────────────────────────────────────────────
export async function trackEvent(data: InsertAnalyticsEvent) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(analyticsEvents).values(data);
}
export async function getSearchKeywordEvents(startDate: Date, endDate: Date) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(analyticsEvents).where(and(eq(analyticsEvents.eventType, "search"), gte(analyticsEvents.timestamp, startDate), lte(analyticsEvents.timestamp, endDate))).orderBy(desc(analyticsEvents.timestamp));
}

// ─── Sessions ────────────────────────────────────────────────────────────────
export async function createSession(data: InsertAnalyticsSession) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(analyticsessions).values(data);
}
export async function updateSession(sessionId: string, data: Partial<InsertAnalyticsSession>) {
  const db = await getDb();
  if (!db) return null;
  return db.update(analyticsessions).set(data).where(eq(analyticsessions.sessionId, sessionId));
}
export async function getSessionById(sessionId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(analyticsessions).where(eq(analyticsessions.sessionId, sessionId)).limit(1);
}

// ─── Daily Stats (집계) ───────────────────────────────────────────────────────
export async function getDailyStats(date: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(dailyStats).where(eq(dailyStats.date, date)).limit(1);
}
export async function getDailyStatsRange(startDate, endDate) {
  return liveShop.visitorDaily(opamallPool, startDate, endDate);
}
export async function getCountryStats(date) {
  return [];
}
// ─── Search Keywords (검색 키워드) ────────────────────────────────────────────
export async function trackSearchKeyword(keyword: string, date: string) {
  const db = await getDb();
  if (!db) return null;
  const existing = await db.select().from(searchKeywords).where(and(eq(searchKeywords.keyword, keyword), eq(searchKeywords.date, date))).limit(1);
  if (existing.length > 0) {
    return db.update(searchKeywords).set({
      count: sql`count + 1`
    }).where(and(eq(searchKeywords.keyword, keyword), eq(searchKeywords.date, date)));
  } else {
    return db.insert(searchKeywords).values({
      keyword,
      date,
      count: 1
    });
  }
}
export async function getSearchKeywordStats(startDate, endDate) {
  return liveShop.searchKeywords(opamallPool, startDate, endDate);
}
export async function getAnalyticsSummary(startDate, endDate) {
  return liveShop.visitorSummary(opamallPool, startDate, endDate);
}
