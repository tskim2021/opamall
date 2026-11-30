import { opamallPool } from "./opamallDb";
import * as liveShop from "./native/opamall-live.js";
import { eq, and, gte, sql, isNotNull } from "drizzle-orm";
import { getDb } from "./db";
import { orders, orderItems } from "../drizzle/schema";
export type CancellationPeriod = '7days' | '30days' | '90days' | 'all';
export interface CancellationStats {
  // 요약 카드
  totalCancelledOrders: number;
  totalCancelledItems: number;
  totalRefundAmount: number;
  cancellationRate: number; // 전체 주문 대비 취소율 (%)

  // 월별 취소 추이 (최근 6개월)
  monthlyTrend: Array<{
    month: string; // e.g. "2026-01"
    cancelledOrders: number;
    refundAmount: number;
  }>;

  // 취소 사유별 통계 (상위 10개)
  reasonStats: Array<{
    reason: string;
    count: number;
    refundAmount: number;
  }>;

  // 결제 수단별 취소 통계
  paymentMethodStats: Array<{
    paymentMethod: string;
    count: number;
    refundAmount: number;
  }>;
}
function getDateFilter(period: CancellationPeriod): Date | null {
  if (period === 'all') return null;
  const now = new Date();
  const days = period === '7days' ? 7 : period === '30days' ? 30 : 90;
  const d = new Date(now);
  d.setDate(d.getDate() - days);
  return d;
}
export async function getCancellationStats(period = "all") {
  return liveShop.cancellationStats(opamallPool, period);
}
