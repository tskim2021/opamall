import { getOpamallCategories } from "./opamallAdminData";
import { opamallPool } from "./opamallDb";
import * as liveShop from "./native/opamall-live.js";
import { getDb } from './db';
import { sql, and, gte, eq } from 'drizzle-orm';
import { orders, orderItems, products, categories } from '../drizzle/schema';
export interface CategoryStats {
  categoryId: number;
  categoryName: string;
  categoryNameJa: string;
  totalSales: number;
  totalRevenue: number;
  orderCount: number;
  topProducts: Array<{
    productId: number;
    productName: string;
    productNameJa: string;
    sales: number;
    revenue: number;
  }>;
}

/**
 * Get category-wise sales statistics
 * @param period - Time period filter: 'today' | '7days' | '30days' | 'all'
 *
 * NOTE: order_items table uses `unitPrice` (not `price`).
 * Revenue = SUM(unitPrice * quantity).
 * Use backtick-escaped sql`` template literals for ORDER BY to avoid
 * Drizzle ORM interpolation issues with complex expressions.
 */
export async function getCategoryStats(period = "all") {
  return liveShop.categoryStats(opamallPool, period, await getOpamallCategories());
}
