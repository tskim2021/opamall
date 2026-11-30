import { membershipTiers } from "../drizzle/schema";
import { getDatabase } from "./routers/membershipRouter";
import { desc as desc7 } from "drizzle-orm";
import { coupons } from "../drizzle/schema";
import { opamallShipmentView } from "./db";
import { formatPhone } from "./db";
import { REVERSE_OD_STATUS_MAP } from "./db";
import { inArray } from "drizzle-orm";
import { products } from "../drizzle/schema";
import { getDb } from "./db";
import { opamallPool } from "./opamallDb";
import * as liveShop from "./native/opamall-live.js";
async function getOpamallDashboardStats() {
  return liveShop.dashboard(opamallPool);
}
async function getOpamallDailyRevenueChart() {
  return liveShop.revenueChart(opamallPool);
}
async function getOpamallTopProducts() {
  return (await liveShop.salesDashboard(opamallPool, "30d")).topProducts.slice(0, 5);
}
async function getOpamallRecentOrders() {
  const [rows] = await opamallPool.query(`SELECT od_id as id, mb_id as userId, od_name as customerName, od_email as customerEmail,
            od_receipt_price as totalAmount, od_status, od_time as createdAt,
            od_cart_count as itemCount
     FROM g5_shop_order
     ORDER BY od_time DESC
     LIMIT 5`);
  return rows.map(r => ({
    ...r,
    status: mapOdStatus(String(r.od_status))
  }));
}
async function getOpamallOrderStatusCounts(customerId) {
  const [rows] = await opamallPool.query(`SELECT od_status, COUNT(*) as cnt FROM g5_shop_order ${customerId ? "WHERE mb_id = (SELECT mb_id FROM g5_member WHERE mb_no = ? LIMIT 1)" : ""} GROUP BY od_status`, customerId ? [customerId] : []);
  const counts = {
    pending: 0,
    paid: 0,
    confirmed: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0
  };
  for (const r of rows) {
    const key = mapOdStatus(String(r.od_status));
    counts[key] = (counts[key] ?? 0) + Number(r.cnt);
  }
  return counts;
}
var OD_STATUS_MAP = {
  주문: "pending",
  입금: "paid",
  준비: "confirmed",
  배송: "shipped",
  완료: "delivered",
  취소: "cancelled"
};
function mapOdStatus(odStatus) {
  return OD_STATUS_MAP[odStatus] || "pending";
}
async function getOpamallBadgeCounts() {
  const [pending] = await opamallPool.query("SELECT COUNT(*) as cnt FROM g5_shop_order WHERE od_status = '\uC785\uAE08'");
  const [unanswered] = await opamallPool.query("SELECT COUNT(*) as cnt FROM g5_qa_content WHERE qa_type=0 AND qa_status=0");
  const [unansweredQa] = await opamallPool.query("SELECT COUNT(*) as cnt FROM g5_shop_item_qa WHERE iq_answer = ''");
  return {
    pendingOrders: Number(pending[0]?.cnt ?? 0),
    unansweredInquiries: Number(unanswered[0]?.cnt ?? 0),
    unansweredProductQuestions: Number(unansweredQa[0]?.cnt ?? 0)
  };
}
async function getOpamallCategories() {
  const [rows] = await opamallPool.query(`SELECT c.ca_id as id, c.ca_name as name, c.ca_name as nameJa, c.ca_id as slug,
            '' as icon, c.ca_order as sortOrder, NOW() as createdAt,
            (SELECT COUNT(*) FROM g5_shop_item i WHERE i.ca_id = c.ca_id) as productCount
     FROM g5_shop_category c
     WHERE LENGTH(c.ca_id) = 2 AND c.ca_use = 1
     ORDER BY c.ca_order, c.ca_id`);
  const namesKo = {
    "10": "미용·스킨케어·여드름",
    "20": "탈모·AGA 치료",
    "30": "남성 케어·발기부전 치료",
    "40": "건강 관리",
    "50": "다이어트",
    "60": "스마트 드러그",
    "70": "성병·감염증·항생제",
    "90": "저용량 피임약·사후피임약",
    "a0": "수면·정신건강 관리",
    "b0": "여성 케어",
    "c0": "기타 제네릭 의약품",
    "d0": "아나볼릭 스테로이드"
  };
  return rows.map(row => ({
    ...row,
    name: namesKo[String(row.id)] || row.name
  }));
}
async function getOpamallProductList(opts) {
  const {
    page,
    limit,
    search,
    categoryId,
    categoryCode,
    priceMin,
    priceMax
  } = opts;
  const offset = (page - 1) * limit;
  const where = [];
  const params = [];
  if (search && search.trim()) {
    where.push("(i.it_name LIKE ? OR i.it_id LIKE ?)");
    params.push(`%${search.trim()}%`, `%${search.trim()}%`);
  }
  if (categoryCode != null) {
    where.push("i.ca_id = ?");
    params.push(categoryCode);
  } else if (categoryId != null) {
    where.push("i.ca_id = ?");
    params.push(categoryId);
  }
  if (priceMin != null) {
    where.push("i.it_price >= ?");
    params.push(priceMin);
  }
  if (priceMax != null) {
    where.push("i.it_price <= ?");
    params.push(priceMax);
  }
  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const [rawRows] = await opamallPool.query(`SELECT i.it_id as id, i.it_name as name, i.it_name as nameJa, i.it_price as price,
            i.it_cust_price as customPrice, i.it_img1 as itImg1, i.ca_id as categoryId,
            i.it_soldout as soldOut, i.it_stock_qty as stock, i.it_use as isActive
     FROM g5_shop_item i
     ${whereSql}
     ORDER BY i.it_id DESC
     LIMIT ? OFFSET ?`, [...params, limit, offset]);
  const adminNames = new Map();
  if (rawRows.length) {
    const db = await getDb();
    if (db) {
      const names = await db.select({
        id: products.id,
        name: products.name
      }).from(products).where(inArray(products.id, rawRows.map(it => Number(it.id))));
      for (const item of names) adminNames.set(String(item.id), item.name);
    }
  }
  const rows = rawRows.map(it => {
    let thumbnailUrl = it.itImg1 ? `/data/item/${it.itImg1}` : null;
    const CA_ID_TO_CATEGORY_ID2 = {
      '10': 1,
      '20': 2,
      '30': 3,
      '40': 4,
      '50': 5,
      '60': 6,
      '70': 7,
      '90': 8,
      'a0': 9,
      'b0': 10,
      'd0': 12
    };
    return {
      ...it,
      name: adminNames.get(String(it.id)) || "",
      thumbnailUrl,
      imageUrl: thumbnailUrl,
      categoryId: CA_ID_TO_CATEGORY_ID2[String(it.categoryId).trim()] ?? 0
    };
  });
  const [countRows] = await opamallPool.query(`SELECT COUNT(*) as cnt FROM g5_shop_item i ${whereSql}`, params);
  return {
    products: rows,
    total: Number(countRows[0]?.cnt ?? 0),
    page,
    limit
  };
}
async function getOpamallOrders(opts) {
  const {
    page,
    limit,
    search,
    status,
    dateFrom,
    dateTo,
    paymentMethod,
    sortOrder,
    customerId
  } = opts;
  const offset = (page - 1) * limit;
  const where = [];
  const params = [];
  if (customerId) {
    where.push("mb_id = (SELECT mb_id FROM g5_member WHERE mb_no = ? LIMIT 1)");
    params.push(customerId);
  }
  if (status && status !== "all") {
    const statusArray = status.split(",").map(s => s.trim());
    const odStatusArray = statusArray.map(s => REVERSE_OD_STATUS_MAP[s]).filter(Boolean);
    if (odStatusArray.length) {
      where.push(`od_status IN (${odStatusArray.map(() => "?").join(",")})`);
      params.push(...odStatusArray);
    }
  }
  if (search && search.trim()) {
    where.push("(od_id LIKE ? OR od_name LIKE ? OR mb_id LIKE ?)");
    params.push(`%${search.trim()}%`, `%${search.trim()}%`, `%${search.trim()}%`);
  }
  if (dateFrom) {
    where.push("od_time >= ?");
    params.push(dateFrom);
  }
  if (dateTo) {
    where.push("od_time <= ?");
    params.push(dateTo + " 23:59:59");
  }
  if (paymentMethod && paymentMethod !== "all") {
    where.push("od_pg = ?");
    params.push(paymentMethod);
  }
  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const orderDir = sortOrder === "asc" ? "ASC" : "DESC";
  const [rows] = await opamallPool.query(`SELECT od_id as id, od_id as orderNumber, mb_id as userId,
            TRIM(CONCAT_WS(' ', TRIM(CONCAT_WS(' ', od_name, od_name2)),
              IF(od_name3 <> '' OR od_name4 <> '', CONCAT('(', TRIM(CONCAT_WS(' ', od_name3, od_name4)), ')'), '')
            )) as shippingName, TRIM(CONCAT_WS(' ', od_name, od_name2)) as shippingNameKanji,
            TRIM(CONCAT_WS(' ', od_name3, od_name4)) as shippingNameKana,
            COALESCE(NULLIF(od_hp,''), od_tel) as shippingPhone,
            CONCAT_WS(' ', od_addr1, od_addr2) as shippingAddress, CASE WHEN CONCAT(COALESCE(od_zip1, ''), COALESCE(od_zip2, '')) REGEXP '^[0-9]{7}$' THEN INSERT(CONCAT(COALESCE(od_zip1, ''), COALESCE(od_zip2, '')), 4, 0, '-') ELSE CONCAT(COALESCE(od_zip1, ''), COALESCE(od_zip2, '')) END as shippingPostalCode,
            od_receipt_price as totalAmount, od_send_cost as shippingFee,
            od_coupon as couponDiscount, od_receipt_point as pointsUsed,
            od_status, od_time as createdAt,
            od_delivery_company as deliveryCompany, od_invoice as trackingNumber,
            od_pg as paymentMethod, od_email as userEmail,
            CONCAT(od_cart_count, '\uAC1C \uC0C1\uD488') as itemsSummary
     FROM g5_shop_order
     ${whereSql}
     ORDER BY od_time ${orderDir}, od_id ${orderDir}
     LIMIT ? OFFSET ?`, [...params, limit, offset]);
  const odIds = rows.map(r => r.id);
  let itemsByOdId = new Map();
  if (odIds.length > 0) {
    const [itemRows] = await opamallPool.query(`SELECT c.ct_id as id, c.od_id, c.it_id as productId, c.it_name as productName, c.it_name as productNameJa,
              c.ct_qty as quantity, ROUND((c.ct_price + c.io_price) / c.ct_qty) as unitPrice, (c.ct_price + c.io_price) as subtotal,
              c.ct_option as tierName, i.it_img1 as itImg1
       FROM g5_shop_cart c LEFT JOIN g5_shop_item i ON i.it_id = c.it_id
       WHERE c.od_id IN (${odIds.map(() => "?").join(",")})`, odIds);
    const adminNames = new Map();
    if (itemRows.length) {
      const db = await getDb();
      if (db) {
        const productIds = [...new Set(itemRows.map(it => Number(it.productId)))];
        const names = await db.select({
          id: products.id,
          name: products.name
        }).from(products).where(inArray(products.id, productIds));
        for (const product of names) adminNames.set(String(product.id), product.name);
      }
    }
    for (const it of itemRows) {
      const imageUrl = it.itImg1 ? `/data/item/${it.itImg1}` : null;
      const entry = {
        ...it,
        productNameEn: adminNames.get(String(it.productId)) || "",
        imageUrl,
        productImageUrl: imageUrl
      };
      if (!itemsByOdId.has(it.od_id)) itemsByOdId.set(it.od_id, []);
      itemsByOdId.get(it.od_id).push(entry);
    }
  }
  const mapped = rows.map(r => ({
    ...r,
    status: mapOdStatus(String(r.od_status)),
    cartGroupId: String(r.id),
    shippingPhone: formatPhone(r.shippingPhone),
    itemsWithImages: itemsByOdId.get(r.id) || [],
    shipment: opamallShipmentView(r)
  }));
  const [countRows] = await opamallPool.query(`SELECT COUNT(*) as cnt FROM g5_shop_order ${whereSql}`, params);
  return {
    orders: mapped,
    total: Number(countRows[0]?.cnt ?? 0),
    page,
    limit
  };
}
async function getOpamallCoupons() {
  const [rows] = await opamallPool.query(`SELECT cp_no as id, cp_id as code, cp_subject as nameJa, '' as description,
            IF(cp_type = 1, 'percentage', 'fixed') as discountType,
            cp_price as discountValue, cp_minimum as minOrderAmount, cp_maximum as maxDiscountAmount,
            1 as maxUses, 1 as maxUsesPerUser, IF(od_id > 0, 1, 0) as currentUses,
            cp_start as startsAt, CONCAT(cp_end,'T23:59:59+09:00') as expiresAt,
            IF(cp_start <= DATE(UTC_TIMESTAMP()+INTERVAL 9 HOUR) AND cp_end >= DATE(UTC_TIMESTAMP()+INTERVAL 9 HOUR), 1, 0) as isActive,
            cp_datetime as createdAt, cp_datetime as updatedAt
     FROM g5_shop_coupon
     ORDER BY cp_datetime DESC
    `);
  const db = await getDb();
  if (!db) throw new Error("Coupon database is unavailable");
  const manual = await db.select().from(coupons).orderBy(desc7(coupons.createdAt));
  const welcomeNames = new Set(["新規メンバー加入記念クーポン", "신규 회원가입 축하 쿠폰"]);
  return [...rows.map(row => ({
    ...row,
    id: "legacy:" + row.id,
    source: "legacy",
    couponOrigin: welcomeNames.has(row.nameJa) ? "welcome" : "manual"
  })), ...manual.map(row => ({
    ...row,
    source: "modern",
    couponOrigin: "manual"
  }))].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
async function getOpamallAnnouncements() {
  const [rows] = await opamallPool.query(`SELECT wr_id as id, wr_subject as title, wr_subject as titleJa, wr_content as content,
            0 as isPinned, wr_datetime as createdAt, wr_last as updatedAt
     FROM g5_write_notice
     WHERE wr_is_comment = 0
     ORDER BY wr_datetime DESC`);
  return rows;
}
async function getOpamallUsers(opts) {
  const {
    page,
    limit,
    search,
    tierFilter
  } = opts;
  const offset = (page - 1) * limit;
  const where = ["(mb_leave_date = '' OR mb_leave_date IS NULL)"];
  const params = [];
  if (search && search.trim()) {
    where.push("(g5_member.mb_id LIKE ? OR mb_name LIKE ? OR mb_email LIKE ?)");
    params.push(`%${search.trim()}%`, `%${search.trim()}%`, `%${search.trim()}%`);
  }
  if (tierFilter && tierFilter !== "all") {
    if (tierFilter === "none") where.push("customerTier.tier_id IS NULL");else {
      where.push("customerTier.tier_id = ?");
      params.push(Number(tierFilter));
    }
  }
  const whereSql = `WHERE ${where.join(" AND ")}`;
  const tierJoin = `LEFT JOIN g5_opamall_member_tiers customerTier
    ON customerTier.mb_no=g5_member.mb_no AND customerTier.mb_id=g5_member.mb_id`;
  const d = await getDatabase();
  const tiers = await d.select({
    id: membershipTiers.id,
    color: membershipTiers.color
  }).from(membershipTiers);
  const tierColors = new Map(tiers.map(tier => [Number(tier.id), tier.color]));
  const [rawRows] = await opamallPool.query(`SELECT g5_member.mb_no as id, g5_member.mb_id as openId, mb_name as name, mb_email as email,
            COALESCE(NULLIF(mb_hp,''), mb_tel) as phone,
            mb_level as level, mb_point as points, mb_datetime as createdAt,
            customerTier.tier_id as membershipTierId, customerTier.tier_name as tierName,
            COALESCE(customerPurchases.orderCount,0) as orderCount,
            COALESCE(customerPurchases.totalSpent,0) as totalSpent,
            NULLIF(mb_today_login, '0000-00-00 00:00:00') as lastSignedIn,
            TRIM(CONCAT_WS(' ', mb_name3, mb_name4)) as nameKanaRaw
     FROM g5_member
     LEFT JOIN (
       SELECT mb_id AS customerMemberId,COUNT(*) AS orderCount,
         SUM(GREATEST(COALESCE(od_receipt_price,0)-COALESCE(od_refund_price,0),0)) AS totalSpent
       FROM g5_shop_order WHERE od_status IN ('입금','준비','배송','완료') AND mb_id<>''
       GROUP BY mb_id
     ) customerPurchases ON customerPurchases.customerMemberId=g5_member.mb_id
     ${tierJoin}
     ${whereSql}
     ORDER BY mb_datetime DESC
     LIMIT ? OFFSET ?`, [...params, limit, offset]);
  const rows = rawRows.map(r => {
    const parts = String(r.name || '').trim().split(/\s+/);
    const lastNameKanji = parts[0] || '';
    const firstNameKanji = parts.slice(1).join(' ') || '';
    const kanaParts = String(r.nameKanaRaw || '').trim().split(/\s+/);
    const lastNameKatakana = kanaParts[0] || '';
    const firstNameKatakana = kanaParts.slice(1).join(' ') || '';
    return {
      ...r,
      tierColor: tierColors.get(Number(r.membershipTierId)) || null,
      points: Number(r.points || 0),
      orderCount: Number(r.orderCount || 0),
      totalSpent: Number(r.totalSpent || 0),
      nameKanji: r.name,
      lastNameKanji,
      firstNameKanji,
      nameKana: r.nameKanaRaw || '',
      lastNameKatakana,
      firstNameKatakana,
      phone: formatPhone(r.phone),
      lastSignedIn: r.lastSignedIn
    };
  });
  const [countRows] = await opamallPool.query(`SELECT COUNT(*) as cnt FROM g5_member ${tierJoin} ${whereSql}`, params);
  return {
    users: rows,
    total: Number(countRows[0]?.cnt ?? 0),
    page,
    limit
  };
}

// server/routers.ts
export { mapOdStatus, getOpamallCategories, getOpamallProductList, getOpamallDashboardStats, getOpamallDailyRevenueChart, getOpamallTopProducts, getOpamallRecentOrders, getOpamallBadgeCounts, getOpamallOrderStatusCounts, getOpamallOrders, getOpamallUsers, getOpamallAnnouncements, getOpamallCoupons };
