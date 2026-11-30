import { getOpamallCoupons } from "./opamallAdminData";
import { getOpamallAnnouncements } from "./opamallAdminData";
import { adminProcedure } from "./_core/trpc";
import { getOpamallUsers } from "./opamallAdminData";
import { opamallSaveTracking } from "./db";
import { getOpamallOrders } from "./opamallAdminData";
import { getOpamallOrderStatusCounts } from "./opamallAdminData";
import { getOpamallBadgeCounts } from "./opamallAdminData";
import { getOpamallRecentOrders } from "./opamallAdminData";
import { getOpamallTopProducts } from "./opamallAdminData";
import { getOpamallDailyRevenueChart } from "./opamallAdminData";
import { getOpamallDashboardStats } from "./opamallAdminData";
import { getOpamallProductList } from "./opamallAdminData";
import { getOpamallCategories } from "./opamallAdminData";
import { opamallMemberToUser } from "./opamallDb";
import { verifyOpamallLogin } from "./opamallDb";
import { opamallPool } from "./opamallDb";
import * as liveShop from "./native/opamall-live.js";
import { COOKIE_NAME, ONE_YEAR_MS, ONE_DAY_MS } from "@shared/const";
import { withCache, cacheInvalidate, TTL_30MIN, TTL_10MIN, TTL_5MIN, TTL_1MIN } from "./cache";
import { getSessionCookieOptions } from "./_core/cookies";
import { updateAddressLastUsedByDetails } from "./updateAddressUsage";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { eq, desc, asc, sql, and, gte, lte, or, ne, isNull, like, gt, inArray } from "drizzle-orm";
import { users, registeredUsers, orders, orderItems, products, coupons, couponUsages, wishlists, pointTransactions, productPriceTiers, shipments as shipmentsTable, categories, membershipTiers, referralRewards, loginHistory, referralSettings, cartItems } from "../drizzle/schema";
import type { InsertOrder, InsertShipment, InsertShipmentEvent } from "../drizzle/schema";
import { getAllCategories, getAllCategoriesWithCount, getDb, getCategoryBySlug, createCategory, updateCategory, deleteCategory, getSiteSetting, upsertSiteSetting, getAllSiteSettings, getSeoSetting, upsertSeoSetting, getAllSeoSettings, getAllBanners, createBanner, updateBanner, deleteBanner, getAllProducts, getProductById, getProductsByCategory, getTimeSaleProducts, getMonthlySaleProducts, getPopularProducts, getNewProducts, getTodayBestSellingProducts, getHitProducts, getRecommendedProducts, getWeeklyBestProducts, searchProducts, trackProductView, getPersonalizedRecommendations, getSmartRelatedProducts, getRecentlyViewedProducts, getOrCreateProductSalesInfo, updateProductSalesInfo, getOrCreateProductSeoMetadata, updateProductSeoMetadata, getOrCreateProductShippingInfo, updateProductShippingInfo, getProductPromotionCodes, createPromotionCode, getStockHistory, getProductImageOrder, mergeProductThumbnails, mergeProductThumbnail, getManualRelatedProducts, updateRelatedProducts, getProductReviews, createReview, getLatestReviews, getAllReviews, getCartItems, getCartItemCount, addToCart, getPendingOrdersCount, getUnansweredInquiriesCount, getUnansweredProductQuestionsCount, getCustomerDetail, getCustomerNotes, createCustomerNote, updateCustomerNote, deleteCustomerNote, updateCartItemQuantity, removeFromCart, clearCart, removeCartItemsByIds, getActiveBanners, createEmailVerification, verifyEmailCode, isEmailVerified, getRegisteredUserByEmail, createRegisteredUser, updateRegisteredUserLastSignIn, upsertUser, getUserByOpenId, createPasswordResetToken, getPasswordResetToken, markPasswordResetTokenUsed, updateRegisteredUserPassword, createOrder, getOrdersByUserId, getOrderById, getOrderByOrderNumber, getOrderItems, getOrdersByCartGroupId, getItemsByCartGroupId, saveOrderItems, cancelOrder, getAllOrders, getDelayedShipmentOrders, getShipmentDelayedOrders, adminUpdateOrderStatus, adminGetOrderById, getAllRegisteredUsers, adminGetAllProducts, adminCreateProduct, updateProduct, deleteProduct, getDashboardStats, getDailyRevenueChart, getTopProductsBySales, getRecentOrders, getCustomerOrderStats, getAllAnnouncements, adminGetAllAnnouncements, getAnnouncementById, createAnnouncement, updateAnnouncement, deleteAnnouncement, getAnnouncementComments, createAnnouncementComment, deleteAnnouncementComment, updateAnnouncementComment, getAllInquiries, getInquiryById, createInquiry, updateInquiry, deleteInquiry, incrementInquiryViewCount, getInquiryComments, createInquiryComment, deleteInquiryComment, updateInquiryComment, updateInquiryCommentFull, getAllEvents, getEventById, createEvent, updateEvent, deleteEvent, incrementEventViewCount, adminGetAllEvents, addToWishlist, removeFromWishlist, getUserWishlist, isInWishlist, updateUserProfile, updateRegisteredUserProfile, getShipmentByOrderId, getShipmentByTrackingNumber, getShipmentEvents, createShipment, updateShipmentStatus, addShipmentEvent, adminSearchOrders, adminGetOrderDetail, adminGetCartGroups, adminGetCartGroupDetail, updateOrderItemTracking, getUserCartGroups, updateOrderAdminNotes, bulkUpdateOrderStatus, bulkConfirmBankTransfer, adminUpdateShipmentInfo, getOrderStatistics, updateShipmentTrackingNumber, getRegisteredUserById, adminExportOrders, getUserOrdersAdvanced, getUserReviewsByProductIds, getOrderStatusHistory, getUserAddresses, getDefaultAddress, createAddress, updateAddress, deleteAddress, setDefaultAddress, getChatbotSetting, getAllChatbotSettings, upsertChatbotSetting, createChatbotConversation, getChatbotConversation, getChatbotConversationBySession, updateChatbotConversation, getAllChatbotConversations, createChatbotMessage, getChatbotMessages, getAllChatbotFaqs, getChatbotFaqById, createChatbotFaq, updateChatbotFaq, deleteChatbotFaq, incrementFaqMatchCount, getAllBlockedKeywords, createBlockedKeyword, deleteBlockedKeyword, getChatbotStats, matchFaq, checkBlockedKeywords, createSettingAuditLog, getSettingAuditLogs, buildFullName, recalculateMembershipTier, createProductAuditLog, getProductAuditLogs, getProductAuditLogCount, getOrderCountsByUserIds } from "./db";
import { sdk } from "./_core/sdk";
import { generateVerificationCode, sendVerificationEmail, generateResetToken, sendPasswordResetEmail } from "./_core/email";
import { TRPCError } from "@trpc/server";
import { createCheckoutSession, getCheckoutSession } from "./stripe";
import { storagePut } from "./storage";
import { fetchJapanPostTracking, isValidJapanPostTrackingNumber } from "./_core/japanPostTracking";
import { syncTrackingCache, syncAllActiveTrackings, getTrackingCache } from "./_core/trackingCacheSync";
import { sendOrderStatusEmail } from "./_core/orderStatusEmail";
import { getCartBasedRecommendations } from "./db_cart_recommendations";
import { paymentRouter } from "./routers/paymentRouter";
import { membershipRouter } from "./routers/membershipRouter";
import { emailRouter } from "./routers/emailRouter";
import { bulkEmailRouter } from "./routers/bulkEmailRouter";
import { gmailRouter } from "./routers/gmailRouter";

/**
 * Extract registeredUsers.id from ctx.user.
 * ctx.user.openId is "email_{registeredUserId}" for email-login users.
 * Falls back to ctx.user.id for Manus OAuth users (where users.id == registeredUsers.id).
 */
function getRegisteredUserId(user: {
  id: number;
  openId: string;
}): number {
  if (user.openId && user.openId.startsWith('email_')) {
    const parsed = parseInt(user.openId.slice(6), 10);
    if (!isNaN(parsed)) return parsed;
  }
  return user.id;
}
export const appRouter = router({
  system: systemRouter,
  membership: membershipRouter,
  email: emailRouter,
  bulkEmail: bulkEmailRouter,
  gmail: gmailRouter,
  // Public Settings API
  settings: router({
    getReviewPoints: publicProcedure.query(async () => {
      const settings = await getAllSiteSettings();
      const base = parseInt(settings.find(s => s.key === "REVIEW_POINTS")?.value || "1500", 10);
      const image = parseInt(settings.find(s => s.key === "REVIEW_IMAGE_POINTS")?.value || "500", 10);
      const detail = parseInt(settings.find(s => s.key === "REVIEW_DETAIL_POINTS")?.value || "200", 10);
      return {
        base,
        image,
        detail,
        max: base + image + detail
      };
    }),
    getSignupPoints: publicProcedure.query(async () => {
      const settings = await getAllSiteSettings();
      const signupPoints = parseInt(settings.find(s => s.key === "SIGNUP_POINTS")?.value || "500", 10);
      return {
        signupPoints
      };
    })
  }),
  // Public SEO API
  seo: router({
    get: publicProcedure.input(z.object({
      page: z.string()
    })).query(async ({
      input
    }) => {
      return getSeoSetting(input.page);
    })
  }),
  // Public Search Console verification tags API
  searchConsole: router({
    getVerificationTags: publicProcedure.query(async () => {
      const keys = ["SEARCH_GOOGLE_VERIFICATION", "SEARCH_BING_VERIFICATION", "SEARCH_YAHOO_VERIFICATION", "SEARCH_NAVER_VERIFICATION", "SEARCH_BAIDU_VERIFICATION", "SEARCH_YANDEX_VERIFICATION", "SEARCH_GOOGLE_SITEMAP"];
      const settings = await getAllSiteSettings();
      const result = {};
      for (const key of keys) {
        const found = settings.find(s => s.key === key);
        if (found?.value) result[key] = found.value;
      }
      return result;
    }),
    // robots.txt 取得 (管理者専用)
    getRobotsTxt: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const content = await liveShop.robots();
      return {
        content,
        defaultContent: `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /mypage/
Disallow: /checkout/
Disallow: /cart

Sitemap: https://opamall.net/sitemap.xml`
      };
    }),
    // robots.txt 保存 (管理者専用)
    saveRobotsTxt: protectedProcedure.input(z.object({
      content: z.string().max(1e4)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      await liveShop.saveRobots(input.content);
      await upsertSiteSetting("ROBOTS_TXT_CONTENT", input.content, "robots.txt\u30AB\u30B9\u30BF\u30E0\u5185\u5BB9");
      return {
        success: true
      };
    }),
    // サイトマップ手動更新 (管理者専用)
    refreshSitemap: protectedProcedure.mutation(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        refreshSitemapCache: refreshSitemapCache2,
        getSitemapLastGeneratedAt: getSitemapLastGeneratedAt2
      } = await import("./sitemapScheduler");
      const xml = await liveShop.sitemap(opamallPool);
      await liveShop.publishSitemap(xml);
      return {
        success: true,
        generatedAt: await liveShop.sitemapStatus()
      };
    }),
    // サイトマップ最終更新日時取得 (管理者専用)
    getSitemapStatus: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        getSitemapLastGeneratedAt: getSitemapLastGeneratedAt2
      } = await import("./sitemapScheduler");
      return {
        lastGeneratedAt: await liveShop.sitemapStatus()
      };
    })
  }),
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({
      ctx
    }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, {
        ...cookieOptions,
        maxAge: -1
      });
      return {
        success: true
      };
    }),
    // opamall 관리자 로그인 (그누보드 g5_member 기반)
    opamallLogin: publicProcedure.input(z.object({
      mb_id: z.string().min(1),
      mb_password: z.string().min(1)
    })).mutation(async ({
      ctx,
      input
    }) => {
      const member = await verifyOpamallLogin(input.mb_id, input.mb_password);
      if (!member) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\uC544\uC774\uB514 \uB610\uB294 \uBE44\uBC00\uBC88\uD638\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"
        });
      }
      if (member.mb_level < 10) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uACC4\uC815\uB9CC \uC811\uADFC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4"
        });
      }
      const sessionToken = await sdk.createSessionToken(member.mb_id, {
        name: member.mb_name,
        expiresInMs: ONE_YEAR_MS
      });
      ctx.res.cookie(COOKIE_NAME, sessionToken, {
        httpOnly: true,
        path: "/",
        sameSite: "lax",
        secure: false,
        maxAge: ONE_YEAR_MS
      });
      return {
        user: opamallMemberToUser(member)
      };
    }),
    // Email/password login
    loginWithEmail: publicProcedure.input(z.object({
      email: z.string().email(),
      password: z.string().min(1),
      rememberMe: z.boolean().optional().default(false)
    })).mutation(async ({
      ctx,
      input
    }) => {
      const registeredUser = await getRegisteredUserByEmail(input.email);
      if (!registeredUser) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u307E\u305F\u306F\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const bcrypt = await import("bcryptjs");
      const isPasswordValid = await bcrypt.compare(input.password, registeredUser.password);
      if (!isPasswordValid) {
        const legacyHash = Buffer.from(input.password).toString("base64");
        if (registeredUser.password !== legacyHash) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u307E\u305F\u306F\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\u3002"
          });
        }
        const newHash = await bcrypt.hash(input.password, 10);
        await updateRegisteredUserPassword(registeredUser.email, newHash);
      }
      const openId = `email_${registeredUser.id}`;
      await upsertUser({
        openId,
        name: registeredUser.nameKanji,
        email: registeredUser.email,
        loginMethod: "email",
        lastSignedIn: /* @__PURE__ */new Date()
      });
      await updateRegisteredUserLastSignIn(registeredUser.email);
      const sessionDuration = input.rememberMe ? ONE_YEAR_MS : ONE_DAY_MS;
      const sessionToken = await sdk.createSessionToken(openId, {
        name: registeredUser.nameKanji,
        expiresInMs: sessionDuration
      });
      const cookieOptions = getSessionCookieOptions(ctx.req);
      if (input.rememberMe) {
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS
        });
      } else {
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions
        });
      }
      const user = await getUserByOpenId(openId);
      try {
        const database = await getDb();
        if (database) {
          const userAgent = ctx.req.headers["user-agent"] || "";
          const ipAddress = ctx.req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || ctx.req.ip || "";
          const device = /Mobile|Android|iPhone/i.test(userAgent) ? "Mobile" : "Desktop";
          const browserMatch = userAgent.match(/(Chrome|Firefox|Safari|Edge|Opera|MSIE|Trident)[\/\s]([\d.]+)/);
          const browser = browserMatch ? browserMatch[1] : "Unknown";
          await database.insert(loginHistory).values({
            userId: registeredUser.id,
            ipAddress,
            userAgent,
            device,
            browser,
            country: null
          });
        }
      } catch (loginHistoryErr) {
        console.error("[Login] Login history recording failed", loginHistoryErr);
      }
      return {
        success: true,
        message: "\u30ED\u30B0\u30A4\u30F3\u3057\u307E\u3057\u305F\u3002",
        user: user ? {
          id: user.id,
          name: user.name,
          email: user.email
        } : null
      };
    })
  }),
  // Category routes
  category: router({
    list: publicProcedure.query(async () => {
      return withCache("category:list", TTL_1MIN, () => getAllCategories());
    }),
    getBySlug: publicProcedure.input(z.object({
      slug: z.string(),
      withProducts: z.boolean().optional()
    })).query(async ({
      input
    }) => {
      const category = await withCache(`category:slug:${input.slug}`, TTL_1MIN, () => getCategoryBySlug(input.slug));
      if (!input.withProducts || !category) return category;
      const {
        getProductsByCategory: getProductsByCategory2,
        mergeProductThumbnails: mergeProductThumbnails2
      } = await import("./db");
      const products2 = await withCache(`category:${category.id}:products:newest:30:0`, TTL_30MIN, async () => mergeProductThumbnails2(await getProductsByCategory2(category.id, {
        sortBy: "newest",
        limit: 30,
        offset: 0
      })));
      return {
        ...category,
        initialProducts: products2
      };
    })
  }),
  // Product routes
  product: router({
    list: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      const limit = input?.limit ?? 12;
      return withCache(`product:list:${limit}`, TTL_1MIN, async () => {
        const productList = await getAllProducts();
        return mergeProductThumbnails(productList.slice(0, limit));
      });
    }),
    getById: publicProcedure.input(z.object({
      id: z.number()
    })).query(async ({
      input
    }) => {
      return withCache(`product:detail:${input.id}`, TTL_1MIN, async () => {
        const product = await getProductById(input.id);
        return mergeProductThumbnail(product);
      });
    }),
    getByCategory: publicProcedure.input(z.object({
      categoryId: z.number(),
      limit: z.number().optional(),
      offset: z.number().optional(),
      search: z.string().optional(),
      sortBy: z.enum(["newest", "oldest", "price_asc", "price_desc", "rating", "popular"]).optional(),
      minPrice: z.number().optional(),
      maxPrice: z.number().optional(),
      inStockOnly: z.boolean().optional(),
      discountOnly: z.boolean().optional()
    })).query(async ({
      input
    }) => {
      const hasFilter = !!(input.search || input.minPrice || input.maxPrice || input.inStockOnly || input.discountOnly);
      const sortBy = input.sortBy || "newest";
      const limit = input.limit ?? 30;
      const offset = input.offset ?? 0;
      if (!hasFilter) {
        const cacheKey = `category:${input.categoryId}:products:${sortBy}:${limit}:${offset}`;
        return withCache(cacheKey, TTL_30MIN, async () => {
          const list2 = await getProductsByCategory(input.categoryId, {
            sortBy,
            limit,
            offset
          });
          return mergeProductThumbnails(list2);
        });
      }
      const list = await getProductsByCategory(input.categoryId, {
        search: input.search,
        sortBy,
        minPrice: input.minPrice,
        maxPrice: input.maxPrice,
        inStockOnly: input.inStockOnly,
        discountOnly: input.discountOnly,
        limit,
        offset
      });
      return mergeProductThumbnails(list);
    }),
    timeSale: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      return withCache("product:timeSale", TTL_1MIN, async () => {
        const list = await getTimeSaleProducts();
        return mergeProductThumbnails(list);
      });
    }),
    monthlySale: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      return withCache("product:monthlySale", TTL_1MIN, async () => {
        const list = await getMonthlySaleProducts();
        return mergeProductThumbnails(list);
      });
    }),
    popular: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      return withCache("product:popular", TTL_1MIN, async () => {
        const list = await getPopularProducts();
        return mergeProductThumbnails(list);
      });
    }),
    newArrivals: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      const withThumbs = await withCache("product:newArrivals", TTL_1MIN, async () => {
        const list = await getNewProducts();
        return mergeProductThumbnails(list);
      });
      return input?.limit ? withThumbs.slice(0, input.limit) : withThumbs;
    }),
    todayBest: publicProcedure.input(z.object({
      limit: z.number().min(1).max(20).optional()
    }).optional()).query(async ({
      input
    }) => {
      const limit = input?.limit ?? 10;
      return withCache(`product:todayBest:${limit}`, TTL_1MIN, async () => {
        const list = await getTodayBestSellingProducts(limit);
        return mergeProductThumbnails(list);
      });
    }),
    hitProducts: publicProcedure.input(z.object({
      limit: z.number().min(1).max(20).optional()
    }).optional()).query(async ({
      input
    }) => {
      const limit = input?.limit ?? 10;
      return withCache(`product:hitProducts:${limit}`, TTL_1MIN, async () => {
        const list = await getHitProducts(limit);
        return mergeProductThumbnails(list);
      });
    }),
    recommendedProducts: publicProcedure.input(z.object({
      limit: z.number().min(1).max(30).optional()
    }).optional()).query(async ({
      input
    }) => {
      const limit = input?.limit ?? 12;
      return withCache(`product:recommended:${limit}`, TTL_1MIN, async () => {
        const list = await getRecommendedProducts(limit);
        return mergeProductThumbnails(list);
      });
    }),
    getWeeklyBest: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      const limit = input?.limit || 6;
      return withCache(`product:weeklyBest:${limit}`, TTL_1MIN, async () => {
        const list = await getWeeklyBestProducts(limit);
        return mergeProductThumbnails(list);
      });
    }),
    search: publicProcedure.input(z.object({
      query: z.string(),
      limit: z.number().optional(),
      offset: z.number().optional(),
      sortBy: z.enum(["newest", "oldest", "price_asc", "price_desc", "popular"]).optional(),
      categoryId: z.number().optional(),
      minPrice: z.number().optional(),
      maxPrice: z.number().optional(),
      inStockOnly: z.boolean().optional(),
      discountOnly: z.boolean().optional()
    })).query(async ({
      input
    }) => {
      const {
        query,
        limit = 48,
        offset = 0,
        sortBy = "newest",
        categoryId,
        minPrice,
        maxPrice,
        inStockOnly,
        discountOnly
      } = input;
      let list = await searchProducts(query);
      if (categoryId) {
        list = list.filter(p => p.categoryId === categoryId);
      }
      if (minPrice !== void 0) {
        list = list.filter(p => Number(p.price) >= minPrice);
      }
      if (maxPrice !== void 0) {
        list = list.filter(p => Number(p.price) <= maxPrice);
      }
      if (inStockOnly) {
        list = list.filter(p => (p.stock ?? 0) > 0);
      }
      if (discountOnly) {
        list = list.filter(p => p.originalPrice && Number(p.originalPrice) > Number(p.price));
      }
      if (sortBy === "price_asc") list.sort((a, b) => Number(a.price) - Number(b.price));else if (sortBy === "price_desc") list.sort((a, b) => Number(b.price) - Number(a.price));else if (sortBy === "oldest") list.sort((a, b) => new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime());else if (sortBy === "popular") list.sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0));else list.sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime());
      const total = list.length;
      const paged = list.slice(offset, offset + limit);
      return {
        items: await mergeProductThumbnails(paged),
        total
      };
    }),
    trackView: publicProcedure.input(z.object({
      productId: z.number(),
      categoryId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user) {
        await trackProductView(ctx.user.id, input.productId, input.categoryId);
      }
      return {
        success: true
      };
    }),
    getRecommendations: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        const list2 = await getPopularProducts();
        return mergeProductThumbnails(list2);
      }
      const list = await getPersonalizedRecommendations(ctx.user.id, input?.limit ?? 6);
      return mergeProductThumbnails(list);
    }),
    getSmartRelated: publicProcedure.input(z.object({
      productId: z.number(),
      categoryId: z.number(),
      limit: z.number().optional()
    })).query(async ({
      ctx,
      input
    }) => {
      const userId = ctx.user?.id ?? null;
      const list = await getSmartRelatedProducts(userId, input.productId, input.categoryId, input.limit ?? 6);
      return mergeProductThumbnails(list);
    }),
    getByTags: publicProcedure.input(z.object({
      productId: z.number(),
      limit: z.number().optional()
    })).query(async ({
      input
    }) => {
      const limit = input.limit ?? 4;
      return withCache(`product:byTags:${input.productId}:${limit}`, TTL_10MIN, async () => {
        const {
          getProductsByTags: getProductsByTags2
        } = await import("./db");
        const list = await getProductsByTags2(input.productId, limit);
        return mergeProductThumbnails(list);
      });
    }),
    getAlsoViewed: publicProcedure.input(z.object({
      productId: z.number(),
      limit: z.number().optional()
    })).query(async ({
      input
    }) => {
      const limit = input.limit ?? 6;
      return withCache(`product:alsoViewed:${input.productId}:${limit}`, TTL_10MIN, async () => {
        const {
          getAlsoViewedProducts: getAlsoViewedProducts2
        } = await import("./db");
        const list = await getAlsoViewedProducts2(input.productId, limit);
        return mergeProductThumbnails(list);
      });
    }),
    getRecentlyViewed: protectedProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      const list = await getRecentlyViewedProducts(ctx.user.id, input?.limit ?? 8);
      return mergeProductThumbnails(list);
    }),
    getActivePriceTiers: publicProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      input
    }) => {
      return withCache(`product:priceTiers:${input.productId}`, TTL_10MIN, async () => {
        const {
          getActiveProductPriceTiers: getActiveProductPriceTiers2
        } = await import("./db");
        return await getActiveProductPriceTiers2(input.productId);
      });
    }),
    getImageOrder: publicProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      input
    }) => {
      return withCache(`product:imageOrder:${input.productId}`, TTL_10MIN, async () => {
        try {
          return await getProductImageOrder(input.productId);
        } catch (error) {
          console.error("Failed to get product image order:", error);
          return [];
        }
      });
    })
  }),
  // Recommendation tracking routess
  recommendations: router({
    trackEvent: publicProcedure.input(z.object({
      productId: z.number(),
      recommendedProductId: z.number(),
      recommendationType: z.enum(["tag_based", "collaborative", "category_based", "after_review"]),
      eventType: z.enum(["impression", "click"]),
      userId: z.number().optional()
    })).mutation(async ({
      input
    }) => {
      const {
        trackRecommendationEvent: trackRecommendationEvent2
      } = await import("./db");
      await trackRecommendationEvent2(input.productId, input.recommendedProductId, input.recommendationType, input.eventType, input.userId);
      return {
        success: true
      };
    }),
    // Batch impression tracking: replaces N individual trackEvent calls with one request
    bulkTrackImpressions: publicProcedure.input(z.object({
      productId: z.number(),
      recommendedProductIds: z.array(z.number()).max(30),
      recommendationType: z.enum(["tag_based", "collaborative", "category_based", "after_review"]),
      userId: z.number().optional()
    })).mutation(async ({
      input
    }) => {
      const {
        trackRecommendationEvent: trackRecommendationEvent2
      } = await import("./db");
      Promise.allSettled(input.recommendedProductIds.filter(id => id !== input.productId).map(id => trackRecommendationEvent2(input.productId, id, input.recommendationType, "impression", input.userId))).catch(() => {});
      return {
        success: true
      };
    }),
    getStats: publicProcedure.input(z.object({
      startDate: z.date().optional(),
      endDate: z.date().optional()
    }).optional()).query(async ({
      input
    }) => {
      const {
        getRecommendationStats: getRecommendationStats2
      } = await import("./db");
      return getRecommendationStats2(input?.startDate, input?.endDate);
    }),
    getTopProducts: publicProcedure.input(z.object({
      recommendationType: z.enum(["tag_based", "collaborative", "category_based", "after_review"]),
      limit: z.number().optional()
    })).query(async ({
      input
    }) => {
      const {
        getTopRecommendedProducts: getTopRecommendedProducts2
      } = await import("./db");
      return getTopRecommendedProducts2(input.recommendationType, input.limit ?? 10);
    })
  }),
  // Review routess
  review: router({
    getByProduct: publicProcedure.input(z.object({
      productId: z.number(),
      limit: z.number().optional(),
      sort: z.enum(["newest", "highest", "lowest", "images"]).optional()
    })).query(async ({
      input
    }) => {
      const sort = input.sort ?? "newest";
      return withCache(`review:byProduct:${input.productId}:${sort}`, TTL_5MIN, () => getProductReviews(input.productId, sort));
    }),
    latest: publicProcedure.input(z.object({
      limit: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      const limit = input?.limit ?? 8;
      return withCache(`review:latest:${limit}`, TTL_10MIN, () => getLatestReviews(limit));
    }),
    all: publicProcedure.input(z.object({
      limit: z.number().optional(),
      offset: z.number().optional()
    }).optional()).query(async ({
      input
    }) => {
      return getAllReviews(input?.limit, input?.offset);
    }),
    getById: publicProcedure.input(z.object({
      id: z.number()
    })).query(async ({
      input
    }) => {
      const {
        getReviewById: getReviewById2
      } = await import("./db");
      return getReviewById2(input.id);
    }),
    create: protectedProcedure.input(z.object({
      productId: z.number(),
      orderId: z.number().optional().default(0),
      orderItemId: z.number().optional().default(0),
      rating: z.number().min(1).max(5),
      title: z.string().optional(),
      content: z.string().optional(),
      images: z.array(z.string()).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const {
        addPointsToUser: addPointsToUser2,
        getOrderById: getOrderById2,
        getOrderItems: getOrderItems2,
        getSetting: getSetting2,
        getDb: getDb2
      } = await import("./db");
      const {
        orderItems: orderItemsTable
      } = await import("../drizzle/schema");
      const {
        eq: eq22
      } = await import("drizzle-orm");
      const hasOrderContext = !!(input.orderId && input.orderId > 0);
      if (hasOrderContext) {
        const order = await getOrderById2(input.orderId);
        if (!order || order.userId !== ctx.user.id && ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u3053\u306E\u6CE8\u6587\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093"
          });
        }
        if (order.status !== "delivered") {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: "\u914D\u9054\u5B8C\u4E86\u5F8C\u306B\u30EC\u30D3\u30E5\u30FC\u3092\u6295\u7A3F\u3067\u304D\u307E\u3059"
          });
        }
        const orderItems2 = await getOrderItems2(input.orderId);
        const orderItem = orderItems2.find(item => item.id === input.orderItemId && item.productId === input.productId);
        if (!orderItem) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "\u3053\u306E\u5546\u54C1\u306F\u6CE8\u6587\u306B\u542B\u307E\u308C\u3066\u3044\u307E\u305B\u3093"
          });
        }
        if (orderItem.reviewId) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "\u3053\u306E\u5546\u54C1\u306E\u30EC\u30D3\u30E5\u30FC\u306F\u65E2\u306B\u6295\u7A3F\u6E08\u307F\u3067\u3059"
          });
        }
        const deliveryDate = order.updatedAt || order.createdAt;
        const daysSinceDelivery = Math.floor((Date.now() - deliveryDate.getTime()) / (1e3 * 60 * 60 * 24));
        if (daysSinceDelivery > 90) {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: "\u30EC\u30D3\u30E5\u30FC\u6295\u7A3F\u671F\u9650\uFF08\u914D\u9054\u5B8C\u4E86\u5F8C90\u65E5\uFF09\u3092\u904E\u304E\u3066\u3044\u307E\u3059"
          });
        }
      }
      const {
        getUserReviewForProduct: getUserReviewForProduct2
      } = await import("./db");
      const existingReview = await getUserReviewForProduct2(ctx.user.id, input.productId);
      if (existingReview) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "\u3053\u306E\u5546\u54C1\u306E\u30EC\u30D3\u30E5\u30FC\u306F\u65E2\u306B\u6295\u7A3F\u6E08\u307F\u3067\u3059"
        });
      }
      let imageUrls = [];
      if (input.images && input.images.length > 0) {
        const {
          storagePut: storagePut2
        } = await import("./storage");
        for (const img of input.images) {
          try {
            if (img.startsWith("data:")) {
              const matches = img.match(/^data:image\/(\w+);base64,(.+)$/);
              if (matches) {
                const ext = matches[1] === "jpeg" ? "jpg" : matches[1];
                const buffer = Buffer.from(matches[2], "base64");
                const fileKey = `reviews/${ctx.user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
                const {
                  url
                } = await storagePut2(fileKey, buffer, `image/${matches[1]}`);
                imageUrls.push(url);
              }
            } else {
              imageUrls.push(img);
            }
          } catch (uploadErr) {
            console.error("[Review] Image upload failed:", uploadErr);
          }
        }
      }
      const reviewId = await createReview({
        productId: input.productId,
        userId: ctx.user.id,
        orderId: hasOrderContext ? input.orderId : void 0,
        orderItemId: hasOrderContext ? input.orderItemId : void 0,
        userName: ctx.user.name || "\u533F\u540D",
        rating: input.rating,
        title: input.title,
        content: input.content,
        images: imageUrls.length > 0 ? imageUrls : void 0
      });
      const db = await getDb2();
      if (db && reviewId && hasOrderContext && input.orderItemId) {
        await db.update(orderItemsTable).set({
          reviewId
        }).where(eq22(orderItemsTable.id, input.orderItemId));
      }
      const {
        awardReviewPoints: awardReviewPoints2
      } = await import("./db");
      const pointsResult = await awardReviewPoints2({
        userId: ctx.user.id,
        reviewId: reviewId || 0,
        hasImages: !!(input.images && input.images.length > 0),
        contentLength: input.content?.length || 0
      });
      if (pointsResult.totalPoints > 0 && ctx.user.email) {
        try {
          const {
            sendReviewPointsEmail: sendReviewPointsEmail2
          } = await import("./_core/emailService");
          const productInfo = await getProductById(input.productId);
          const userInfo = await getRegisteredUserById(ctx.user.id);
          const totalPts = userInfo?.points ?? 0;
          sendReviewPointsEmail2({
            to: ctx.user.email,
            userName: ctx.user.name || ctx.user.email,
            productName: productInfo?.nameJa || productInfo?.name || "\u5546\u54C1",
            earnedPoints: pointsResult.totalPoints,
            totalPoints: totalPts
          }).catch(err => console.error("[Email] Review points email failed:", err));
        } catch (emailErr) {
          console.error("[Email] Failed to send review points email:", emailErr);
        }
        try {
          const {
            insertNotification: insertNotification2
          } = await import("./db");
          await insertNotification2({
            userId: ctx.user.id,
            type: "point",
            title: `\u30EC\u30D3\u30E5\u30FC\u6295\u7A3F\u3067\u30DD\u30A4\u30F3\u30C8\u3092\u7372\u5F97\u3057\u307E\u3057\u305F\uFF01`,
            message: `\u30EC\u30D3\u30E5\u30FC\u6295\u7A3F\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002${pointsResult.totalPoints}\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F\u3002`,
            link: "/mypage/points",
            templateName: "review_point",
            templateVars: {
              points: String(pointsResult.totalPoints)
            }
          });
        } catch (notifErr) {
          console.error("[Notification] Review points notification failed:", notifErr);
        }
      }
      return {
        success: true,
        pointsAwarded: pointsResult.totalPoints,
        pointsBreakdown: pointsResult.breakdown
      };
    }),
    getDeliveredProducts: protectedProcedure.query(async ({
      ctx
    }) => {
      const {
        getDeliveredProductsForReview: getDeliveredProductsForReview2
      } = await import("./db");
      return await getDeliveredProductsForReview2(ctx.user.id);
    }),
    getPendingReviewCount: protectedProcedure.query(async ({
      ctx
    }) => {
      const {
        getDeliveredProductsForReview: getDeliveredProductsForReview2
      } = await import("./db");
      const products2 = await getDeliveredProductsForReview2(ctx.user.id);
      return products2.filter(p => !p.hasReview).length;
    }),
    getUserReviews: protectedProcedure.query(async ({
      ctx
    }) => {
      const {
        getUserReviews: getUserReviews2
      } = await import("./db");
      return await getUserReviews2(ctx.user.id);
    }),
    update: protectedProcedure.input(z.object({
      reviewId: z.number(),
      rating: z.number().min(1).max(5).optional(),
      title: z.string().optional(),
      content: z.string().optional(),
      images: z.array(z.string()).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const {
        updateReview: updateReview2
      } = await import("./db");
      let imageUrls = void 0;
      if (input.images && input.images.length > 0) {
        const {
          storagePut: storagePut2
        } = await import("./storage");
        imageUrls = [];
        for (const img of input.images) {
          try {
            if (img.startsWith("data:")) {
              const matches = img.match(/^data:image\/(\w+);base64,(.+)$/);
              if (matches) {
                const ext = matches[1] === "jpeg" ? "jpg" : matches[1];
                const buffer = Buffer.from(matches[2], "base64");
                const fileKey = `reviews/${ctx.user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
                const {
                  url
                } = await storagePut2(fileKey, buffer, `image/${matches[1]}`);
                imageUrls.push(url);
              }
            } else {
              imageUrls.push(img);
            }
          } catch (uploadErr) {
            console.error("[Review] Image upload failed:", uploadErr);
          }
        }
      }
      await updateReview2(input.reviewId, ctx.user.id, {
        rating: input.rating,
        title: input.title,
        content: input.content,
        images: imageUrls
      });
      return {
        success: true
      };
    }),
    delete: protectedProcedure.input(z.object({
      reviewId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const {
        deleteReview: deleteReview2
      } = await import("./db");
      await deleteReview2(input.reviewId, ctx.user.id);
      return {
        success: true
      };
    }),
    setBest: protectedProcedure.input(z.object({
      reviewId: z.number(),
      isBest: z.boolean()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059");
      }
      const {
        setReviewBest: setReviewBest2
      } = await import("./db");
      await setReviewBest2(input.reviewId, input.isBest);
      return {
        success: true
      };
    }),
    // Admin: get all reviews with filters
    adminList: protectedProcedure.input(z.object({
      status: z.enum(["pending", "approved", "rejected"]).optional(),
      limit: z.number().optional(),
      offset: z.number().optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN",
        message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059"
      });
      const {
        adminGetAllReviews: adminGetAllReviews2
      } = await import("./db");
      return adminGetAllReviews2(input);
    }),
    // Admin: approve or reject a review
    adminUpdateStatus: protectedProcedure.input(z.object({
      reviewId: z.number(),
      status: z.enum(["approved", "rejected"])
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN",
        message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059"
      });
      const {
        adminUpdateReviewStatus: adminUpdateReviewStatus2
      } = await import("./db");
      await adminUpdateReviewStatus2(input.reviewId, input.status);
      try {
        const db = await getDb();
        if (db) {
          const {
            reviews: reviewsTable
          } = await import("../drizzle/schema");
          const reviewRows = await db.select().from(reviewsTable).where(eq(reviewsTable.id, input.reviewId)).limit(1);
          const review = reviewRows[0];
          if (review?.userId) {
            const userInfo = await getRegisteredUserById(review.userId);
            if (userInfo?.email) {
              const productInfo = await getProductById(review.productId);
              const {
                sendReviewStatusEmail: sendReviewStatusEmail2
              } = await import("./_core/emailService");
              const frontendUrl = process.env.VITE_FRONTEND_URL || "https://localhost:3000";
              sendReviewStatusEmail2({
                to: userInfo.email,
                userName: userInfo.nameKanji || userInfo.nameHiragana || userInfo.email,
                productName: productInfo?.nameJa || productInfo?.name || "\u5546\u54C1",
                status: input.status,
                reviewUrl: `${frontendUrl}/mypage/reviews`
              }).catch(err => console.error("[Email] Review status email failed:", err));
            }
          }
        }
      } catch (emailErr) {
        console.error("[Email] Failed to send review status email:", emailErr);
      }
      try {
        const db2 = await getDb();
        if (db2) {
          const {
            reviews: reviewsTable2
          } = await import("../drizzle/schema");
          const reviewRows2 = await db2.select().from(reviewsTable2).where(eq(reviewsTable2.id, input.reviewId)).limit(1);
          const review2 = reviewRows2[0];
          if (review2?.userId) {
            const {
              insertNotification: insertNotification2
            } = await import("./db");
            const isApproved = input.status === "approved";
            await insertNotification2({
              userId: review2.userId,
              type: "review",
              title: isApproved ? "\u30EC\u30D3\u30E5\u30FC\u304C\u627F\u8A8D\u3055\u308C\u307E\u3057\u305F" : "\u30EC\u30D3\u30E5\u30FC\u304C\u975E\u627F\u8A8D\u306B\u306A\u308A\u307E\u3057\u305F",
              message: isApproved ? "\u304A\u5BA2\u69D8\u306E\u30EC\u30D3\u30E5\u30FC\u304C\u627F\u8A8D\u3055\u308C\u3001\u5546\u54C1\u30DA\u30FC\u30B8\u306B\u63B2\u8F09\u3055\u308C\u307E\u3057\u305F\u3002" : "\u304A\u5BA2\u69D8\u306E\u30EC\u30D3\u30E5\u30FC\u306F\u5BE9\u67FB\u306E\u7D50\u679C\u3001\u63B2\u8F09\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
              link: "/mypage/reviews",
              templateName: isApproved ? "review_approved" : "review_rejected"
            });
          }
        }
      } catch (notifErr) {
        console.error("[Notification] Review status notification failed:", notifErr);
      }
      return {
        success: true
      };
    }),
    // Admin: delete any review
    adminUpdateCreatedAt: protectedProcedure.input(z.object({
      reviewId: z.number(),
      createdAt: z.date()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN",
        message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059"
      });
      const {
        adminUpdateReviewCreatedAt: adminUpdateReviewCreatedAt2
      } = await import("./db");
      await adminUpdateReviewCreatedAt2(input.reviewId, input.createdAt);
      return {
        success: true
      };
    }),
    adminDelete: protectedProcedure.input(z.object({
      reviewId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN",
        message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059"
      });
      const {
        adminDeleteReview: adminDeleteReview2
      } = await import("./db");
      await adminDeleteReview2(input.reviewId);
      return {
        success: true
      };
    }),
    // Admin: get review counts by status
    adminCounts: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN",
        message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059"
      });
      const {
        getReviewCountByStatus: getReviewCountByStatus2
      } = await import("./db");
      return getReviewCountByStatus2();
    })
  }),
  // Cart routes
  cart: router({
    list: protectedProcedure.query(async ({
      ctx
    }) => {
      const items = await getCartItems(ctx.user.id);
      const cartProducts = items.map(i => i.product).filter(p => p && p.id);
      const merged = await mergeProductThumbnails(cartProducts);
      const mergedMap = new Map(merged.map(p => [p.id, p]));
      return items.map(item => ({
        ...item,
        product: mergedMap.get(item.product?.id) || item.product
      }));
    }),
    buyNowPreview: protectedProcedure.input(z.object({
      productId: z.number(),
      quantity: z.number(),
      priceTierId: z.number().optional()
    })).query(async ({
      input
    }) => {
      const product = await getProductById(input.productId);
      if (!product) return null;
      let priceTier = null;
      if (input.priceTierId) {
        const db = await (await import("./db")).getDb();
        if (db) {
          const {
            productPriceTiers: productPriceTiers2
          } = await import("../drizzle/schema");
          const {
            eq: eq22
          } = await import("drizzle-orm");
          priceTier = await db.select().from(productPriceTiers2).where(eq22(productPriceTiers2.id, input.priceTierId)).limit(1).then(r => r[0] || null);
        }
      }
      const mergedProduct = await mergeProductThumbnail(product);
      return {
        cartItem: {
          id: -1,
          userId: -1,
          productId: input.productId,
          quantity: input.quantity,
          priceTierId: input.priceTierId || null,
          createdAt: /* @__PURE__ */new Date(),
          updatedAt: /* @__PURE__ */new Date()
        },
        product: mergedProduct,
        priceTier
      };
    }),
    count: protectedProcedure.query(async ({
      ctx
    }) => {
      return getCartItemCount(ctx.user.id);
    }),
    add: protectedProcedure.input(z.object({
      productId: z.number(),
      quantity: z.number().optional(),
      priceTierId: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      await addToCart(ctx.user.id, input.productId, input.quantity ?? 1, input.priceTierId);
      return {
        success: true
      };
    }),
    updateQuantity: protectedProcedure.input(z.object({
      id: z.number(),
      quantity: z.number()
    })).mutation(async ({
      input
    }) => {
      await updateCartItemQuantity(input.id, input.quantity);
      return {
        success: true
      };
    }),
    remove: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      input
    }) => {
      await removeFromCart(input.id);
      return {
        success: true
      };
    }),
    clear: protectedProcedure.mutation(async ({
      ctx
    }) => {
      await clearCart(ctx.user.id);
      return {
        success: true
      };
    }),
    recommendations: protectedProcedure.query(async ({
      ctx
    }) => {
      const recommendations = await getCartBasedRecommendations(ctx.user.id, 6);
      const merged = await mergeProductThumbnails(recommendations);
      return merged;
    })
  }),
  // Banner routes
  banner: router({
    list: publicProcedure.query(async () => {
      return withCache("banner:main", TTL_1MIN, () => getActiveBanners("main"));
    }),
    // タイプ別バナー取得 (sidebar_top, sidebar_bottom)
    listByType: publicProcedure.input(z.object({
      bannerType: z.enum(["main", "sidebar_top", "sidebar_bottom"])
    })).query(async ({
      input
    }) => {
      return withCache(`banner:${input.bannerType}`, TTL_30MIN, () => getActiveBanners(input.bannerType));
    })
  }),
  // Email verification routes
  emailAuth: router({
    // Placeholder for sendCode (no longer used)
    sendCode: publicProcedure.input(z.object({
      email: z.string().email()
    })).mutation(async ({
      input
    }) => {
      return {
        success: true,
        message: "\u8A8D\u8A3C\u30B3\u30FC\u30C9\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002"
      };
    }),
    // Placeholder for verifyCode (no longer used)
    verifyCode: publicProcedure.input(z.object({
      email: z.string().email(),
      code: z.string().length(6)
    })).mutation(async ({
      input
    }) => {
      return {
        success: true,
        message: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u304C\u78BA\u8A8D\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Complete registration (without email verification)
    register: publicProcedure.input(z.object({
      email: z.string().email(),
      password: z.string().min(6),
      nameKanji: z.string().min(1),
      nameHiragana: z.string().min(1),
      lastNameKanji: z.string().min(1),
      firstNameKanji: z.string().min(1),
      lastNameKatakana: z.string().min(1),
      firstNameKatakana: z.string().min(1),
      gender: z.enum(["male", "female", "no_answer"]).optional(),
      referralCode: z.string().optional(),
      // 紹介コード入力
      rememberMe: z.boolean().optional().default(false),
      // 로그인 상태 유지
      address: z.object({
        recipientNameKanji: z.string().min(1),
        recipientNameHiragana: z.string().min(1),
        postalCode: z.string().min(1),
        prefecture: z.string().min(1),
        city: z.string().min(1),
        address1: z.string().min(1),
        address2: z.string().optional(),
        phone: z.string().min(1),
        isDefault: z.boolean().optional()
      }).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const existingUser = await getRegisteredUserByEmail(input.email);
      if (existingUser) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "\u3053\u306E\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u306F\u65E2\u306B\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u3059\u3002"
        });
      }
      if (input.address?.phone) {
        const phoneCheckDb = await getDb();
        if (phoneCheckDb) {
          const existingPhone = await phoneCheckDb.select({
            id: registeredUsers.id
          }).from(registeredUsers).where(eq(registeredUsers.phone, input.address.phone)).limit(1);
          if (existingPhone.length > 0) {
            throw new TRPCError({
              code: "CONFLICT",
              message: "\u3053\u306E\u96FB\u8A71\u756A\u53F7\u306F\u65E2\u306B\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u3059\u3002"
            });
          }
        }
      }
      let referrerId = null;
      if (input.referralCode) {
        const refDb = await getDb();
        if (refDb) {
          const referrer = await refDb.select({
            id: registeredUsers.id
          }).from(registeredUsers).where(eq(registeredUsers.referralCode, input.referralCode)).limit(1);
          if (referrer[0]) {
            referrerId = referrer[0].id;
          }
        }
      }
      const newReferralCode = (() => {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let code = "";
        for (let i = 0; i < 8; i++) {
          code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
      })();
      const bcrypt = await import("bcryptjs");
      const hashedPassword = await bcrypt.hash(input.password, 10);
      const allSettingsForSignup = await getAllSiteSettings();
      const signupInitialPoints = parseInt(allSettingsForSignup.find(s => s.key === "SIGNUP_POINTS")?.value || "300", 10);
      const registeredUser = await createRegisteredUser({
        email: input.email,
        password: hashedPassword,
        nameKanji: input.nameKanji,
        nameHiragana: input.nameHiragana,
        lastNameKanji: input.lastNameKanji,
        firstNameKanji: input.firstNameKanji,
        lastNameKatakana: input.lastNameKatakana,
        firstNameKatakana: input.firstNameKatakana,
        gender: input.gender ?? "no_answer",
        isEmailVerified: true,
        referralCode: newReferralCode,
        referredBy: referrerId,
        points: signupInitialPoints
      });
      if (registeredUser) {
        const openId = `email_${registeredUser.id}`;
        const user = await upsertUser({
          openId,
          name: input.nameKanji,
          email: input.email,
          loginMethod: "email",
          lastSignedIn: /* @__PURE__ */new Date(),
          nameKanji: input.nameKanji,
          nameHiragana: input.nameHiragana
        });
        if (input.address && user) {
          await createAddress({
            userId: user.id,
            ...input.address,
            isDefault: input.address.isDefault ?? true
          });
        }
        const sessionDuration = input.rememberMe ? ONE_YEAR_MS : ONE_DAY_MS;
        const sessionToken = await sdk.createSessionToken(openId, {
          name: input.nameKanji,
          expiresInMs: sessionDuration
        });
        const cookieOptions = getSessionCookieOptions(ctx.req);
        if (input.rememberMe) {
          ctx.res.cookie(COOKIE_NAME, sessionToken, {
            ...cookieOptions,
            maxAge: ONE_YEAR_MS
          });
        } else {
          ctx.res.cookie(COOKIE_NAME, sessionToken, {
            ...cookieOptions
          });
        }
        try {
          const tierDb = await getDb();
          if (tierDb && registeredUser) {
            const bronzeTier = await tierDb.select({
              id: membershipTiers.id
            }).from(membershipTiers).where(eq(membershipTiers.sortOrder, 1)).limit(1);
            if (bronzeTier[0]) {
              await tierDb.update(registeredUsers).set({
                membershipTierId: bronzeTier[0].id
              }).where(eq(registeredUsers.id, registeredUser.id));
            }
          }
        } catch (tierErr) {
          console.error("[Register] Failed to assign membership tier:", tierErr);
        }
        if (referrerId && registeredUser) {
          try {
            let rwDb = await getDb();
            if (!rwDb) {
              for (let attempt = 1; attempt <= 3; attempt++) {
                await new Promise(r => setTimeout(r, 1e3 * attempt));
                rwDb = await getDb();
                if (rwDb) {
                  console.log(`[Referral] DB reconnected on attempt ${attempt}`);
                  break;
                }
              }
            }
            if (rwDb) {
              const settings = await rwDb.select().from(referralSettings).limit(1);
              const setting = settings[0];
              if (setting && setting.isActive) {
                await rwDb.insert(referralRewards).values({
                  referrerId,
                  refereeId: registeredUser.id,
                  rewardType: "signup",
                  referrerReward: setting.signupReferrerReward,
                  refereeReward: setting.signupRefereeReward,
                  status: "completed",
                  completedAt: /* @__PURE__ */new Date()
                });
                const referrerUserRes = await rwDb.select({
                  points: registeredUsers.points
                }).from(registeredUsers).where(eq(registeredUsers.id, referrerId)).limit(1);
                const referrerBal = Number(referrerUserRes[0]?.points || 0);
                const newReferrerBal = referrerBal + setting.signupReferrerReward;
                await rwDb.insert(pointTransactions).values({
                  userId: referrerId,
                  amount: setting.signupReferrerReward,
                  type: "earn",
                  balance: newReferrerBal,
                  description: "\u304A\u53CB\u9054\u7D39\u4ECB\u5831\u916C\uFF08\u4F1A\u54E1\u767B\u9332\uFF09"
                });
                await rwDb.update(registeredUsers).set({
                  points: newReferrerBal
                }).where(eq(registeredUsers.id, referrerId));
                const refereeBasePoints = registeredUser.points || signupInitialPoints || 300;
                const newRefereeBal = refereeBasePoints + setting.signupRefereeReward;
                await rwDb.insert(pointTransactions).values({
                  userId: registeredUser.id,
                  amount: setting.signupRefereeReward,
                  type: "earn",
                  balance: newRefereeBal,
                  description: "\u7D39\u4ECB\u30B3\u30FC\u30C9\u5165\u529B\u7279\u5178"
                });
                await rwDb.update(registeredUsers).set({
                  points: newRefereeBal
                }).where(eq(registeredUsers.id, registeredUser.id));
                let referrerInfo = [];
                try {
                  referrerInfo = await rwDb.select({
                    id: registeredUsers.id,
                    email: registeredUsers.email,
                    nameKanji: registeredUsers.nameKanji
                  }).from(registeredUsers).where(eq(registeredUsers.id, referrerId)).limit(1);
                  if (referrerInfo[0]?.email) {
                    const {
                      sendReferralSuccessEmail: sendReferralSuccessEmail2
                    } = await import("./_core/emailService");
                    sendReferralSuccessEmail2({
                      to: referrerInfo[0].email,
                      referrerName: referrerInfo[0].nameKanji || "",
                      refereeName: registeredUser.nameKanji || "",
                      rewardType: "signup",
                      rewardPoints: setting.signupReferrerReward
                    }).catch(err => console.error("[Referral] Email send failed:", err));
                  }
                } catch (emailErr) {
                  console.error("[Referral] Failed to send referral email:", emailErr);
                }
                try {
                  const {
                    insertNotification: insertNotification2
                  } = await import("./db");
                  await insertNotification2({
                    userId: referrerInfo[0].id,
                    type: "point",
                    title: "\u7D39\u4ECB\u30DC\u30FC\u30CA\u30B9\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F\uFF01",
                    message: `\u304A\u5BA2\u69D8\u306E\u7D39\u4ECB\u3067\u65B0\u898F\u4F1A\u54E1\u304C\u767B\u9332\u3055\u308C\u307E\u3057\u305F\u3002${setting.signupReferrerReward}\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F\u3002`,
                    link: "/mypage/points",
                    templateName: "point_adjusted",
                    templateVars: {
                      points: String(setting.signupReferrerReward),
                      reason: "\u7D39\u4ECB\u30DC\u30FC\u30CA\u30B9"
                    }
                  });
                } catch (notifErr) {
                  console.error("[Notification] Referral points notification failed:", notifErr);
                }
              }
            }
          } catch (e) {
            console.error("[Referral] Failed to process signup reward:", e);
          }
        }
      }
      try {
        const {
          sendWelcomeEmail: sendWelcomeEmail2
        } = await import("./_core/emailService");
        sendWelcomeEmail2({
          to: input.email,
          userName: input.nameKanji || input.nameHiragana || input.email
        }).catch(err => console.error("[Email] Welcome email failed:", err));
      } catch (emailErr) {
        console.error("[Email] Failed to send welcome email:", emailErr);
      }
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        const newUser = await getRegisteredUserByEmail(input.email);
        if (newUser) {
          await insertNotification2({
            userId: newUser.id,
            type: "system",
            title: "\u3088\u3046\u3053\u305D \u30B3\u30B3\u304F\u3059\u308A\u3078\uFF01",
            message: "\u4F1A\u54E1\u767B\u9332\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002\u304A\u8CB7\u3044\u7269\u3092\u304A\u697D\u3057\u307F\u304F\u3060\u3055\u3044\u3002\u521D\u56DE\u8CFC\u5165\u3067\u30DD\u30A4\u30F3\u30C8\u304C\u7372\u5F97\u3067\u304D\u307E\u3059\uFF01",
            link: "/",
            templateName: "welcome"
          });
        }
      } catch (notifErr) {
        console.error("[Notification] Welcome notification failed:", notifErr);
      }
      return {
        success: true,
        message: "\u4F1A\u54E1\u767B\u9332\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002",
        autoLogin: true
      };
      ;
    }),
    // Check if email is already registered
    checkEmail: publicProcedure.input(z.object({
      email: z.string().email()
    })).query(async ({
      input
    }) => {
      const existingUser = await getRegisteredUserByEmail(input.email);
      return {
        exists: !!existingUser
      };
    }),
    // Check if phone is already registered
    checkPhone: publicProcedure.input(z.object({
      phone: z.string().min(1)
    })).query(async ({
      input
    }) => {
      const db = await getDb();
      if (!db) return {
        exists: false
      };
      const normalized = input.phone.replace(/-/g, "");
      const [existing] = await db.select({
        id: registeredUsers.id
      }).from(registeredUsers).where(eq(registeredUsers.phone, normalized)).limit(1);
      return {
        exists: !!existing
      };
    })
  }),
  // Order routes
  order: router({
    // Create order from cart
    create: protectedProcedure.input(z.object({
      shippingName: z.string().min(1),
      shippingPostalCode: z.string().min(1),
      shippingAddress: z.string().min(1),
      shippingPhone: z.string().optional(),
      pointsUsed: z.number().min(0).default(0),
      cartItemIds: z.array(z.number()).optional()
      // 選択購入時のcartItem IDリスト
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const allCartItemsData = await getCartItems(ctx.user.id);
      if (allCartItemsData.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u30AB\u30FC\u30C8\u304C\u7A7A\u3067\u3059\u3002"
        });
      }
      const cartItemsData = input.cartItemIds && input.cartItemIds.length > 0 ? allCartItemsData.filter(item => input.cartItemIds.includes(item.cartItem.id)) : allCartItemsData;
      if (cartItemsData.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u9078\u629E\u3055\u308C\u305F\u5546\u54C1\u304C\u30AB\u30FC\u30C8\u306B\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const cartProducts = cartItemsData.map(i => i.product).filter(p => p && p.id);
      const mergedProducts = await mergeProductThumbnails(cartProducts);
      const mergedMap = new Map(mergedProducts.map(p => [p.id, p]));
      const enrichedCartData = cartItemsData.map(item => ({
        ...item,
        product: mergedMap.get(item.product?.id) || item.product
      }));
      let subtotal = 0;
      for (const item of enrichedCartData) {
        const product = await getProductById(item.cartItem.productId);
        if (product) {
          subtotal += Number(product.price) * item.cartItem.quantity;
        }
      }
      const shippingFee = subtotal >= 5e3 ? 0 : 500;
      let membershipDiscountAmount = 0;
      let membershipTierName = null;
      const db = await getDb();
      if (db) {
        const userTierInfo = await db.select({
          membershipTierId: registeredUsers.membershipTierId
        }).from(registeredUsers).where(eq(registeredUsers.id, ctx.user.id)).limit(1);
        if (userTierInfo[0]?.membershipTierId) {
          const tier = await db.select().from(membershipTiers).where(eq(membershipTiers.id, userTierInfo[0].membershipTierId)).limit(1);
          if (tier[0] && Number(tier[0].discountRate) > 0) {
            membershipDiscountAmount = Math.floor(subtotal * Number(tier[0].discountRate) / 100);
            membershipTierName = tier[0].name;
          }
        }
      }
      const totalAmount = subtotal + shippingFee - membershipDiscountAmount;
      const generateOrderNumber = () => {
        const now = /* @__PURE__ */new Date();
        const dateStr = now.getFullYear().toString() + (now.getMonth() + 1).toString().padStart(2, "0") + now.getDate().toString().padStart(2, "0");
        const randomNum = Math.floor(Math.random() * 1e6).toString().padStart(6, "0");
        return dateStr + randomNum;
      };
      const generateCartGroupId = () => {
        const randomNum = Math.floor(Math.random() * 1e7).toString().padStart(7, "0");
        return `#${randomNum}`;
      };
      const cartGroupId = generateCartGroupId();
      const createdOrders = [];
      let parentOrderId;
      for (const item of enrichedCartData) {
        const itemSubtotal = Number(item.product.price) * item.cartItem.quantity;
        const itemShipping = createdOrders.length === 0 ? shippingFee : 0;
        const itemMembershipDiscount = subtotal > 0 ? Math.floor(membershipDiscountAmount * itemSubtotal / subtotal) : 0;
        const itemTotal = itemSubtotal + itemShipping - itemMembershipDiscount;
        let tierName = null;
        if (item.cartItem.priceTierId && db) {
          const tiers = await db.select().from(productPriceTiers).where(eq(productPriceTiers.id, item.cartItem.priceTierId)).limit(1);
          if (tiers[0]) tierName = `${tiers[0].quantity}\u500B\u30BB\u30C3\u30C8`;
        }
        const orderData = {
          userId: ctx.user.id,
          orderNumber: generateOrderNumber(),
          status: "pending",
          shippingName: input.shippingName,
          shippingPostalCode: input.shippingPostalCode,
          shippingAddress: input.shippingAddress,
          shippingPhone: input.shippingPhone,
          totalAmount: itemTotal.toString(),
          shippingFee: itemShipping.toString(),
          membershipDiscount: itemMembershipDiscount.toString(),
          membershipTierName,
          parentOrderId,
          cartGroupId
        };
        const order = await createOrder(orderData);
        if (!order) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "\u6CE8\u6587\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
          });
        }
        if (parentOrderId === void 0) parentOrderId = order.id;
        await saveOrderItems(order.id, [{
          productId: item.cartItem.productId,
          productName: item.product.name,
          productNameJa: item.product.nameJa,
          productImageUrl: item.product.imageUrl,
          priceTierId: item.cartItem.priceTierId || null,
          tierName,
          quantity: item.cartItem.quantity,
          unitPrice: item.product.price,
          subtotal: itemSubtotal.toString(),
          discountAmount: itemMembershipDiscount.toString()
        }]);
        createdOrders.push({
          orderId: order.id,
          orderNumber: order.orderNumber,
          cartGroupId
        });
      }
      if (input.cartItemIds && input.cartItemIds.length > 0) {
        await removeCartItemsByIds(ctx.user.id, input.cartItemIds);
      } else {
        await clearCart(ctx.user.id);
      }
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        for (const o of createdOrders) {
          await insertNotification2({
            userId: ctx.user.id,
            type: "order",
            title: `\u3054\u6CE8\u6587\u3092\u627F\u308A\u307E\u3057\u305F\uFF08${o.orderNumber}\uFF09`,
            message: `\u3054\u6CE8\u6587\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u6CE8\u6587\u756A\u53F7\uFF1A${o.orderNumber}\u3002\u3054\u6CE8\u6587\u5185\u5BB9\u306F\u30DE\u30A4\u30DA\u30FC\u30B8\u3088\u308A\u3054\u78BA\u8A8D\u3044\u305F\u3060\u3051\u307E\u3059\u3002`,
            link: `/mypage/orders/${o.orderId}`,
            templateName: "order_created",
            templateVars: {
              orderNumber: o.orderNumber
            }
          });
        }
      } catch (notifErr) {
        console.error("[Notification] Order create notification failed:", notifErr);
      }
      return {
        success: true,
        orderNumber: createdOrders[0]?.orderNumber,
        orderId: createdOrders[0]?.orderId,
        orders: createdOrders
      };
    }),
    // Get user's orders (with filter, search, sort, pagination)
    list: protectedProcedure.input(z.object({
      status: z.string().optional(),
      search: z.string().optional(),
      sort: z.enum(["newest", "oldest", "amount_high", "amount_low"]).optional(),
      page: z.number().min(1).optional(),
      limit: z.number().min(1).max(50).optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getUserOrdersAdvanced(ctx.user.id, {
        status: input?.status,
        search: input?.search,
        sort: input?.sort,
        page: input?.page,
        limit: input?.limit
      });
    }),
    // 사용자용 장바구니 단위 주문 목록 조회
    getMyCartGroups: protectedProcedure.input(z.object({
      page: z.number().min(1).optional(),
      limit: z.number().min(1).max(50).optional(),
      status: z.string().optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\uB85C\uADF8\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      return getUserCartGroups(ctx.user.id, {
        page: input?.page,
        limit: input?.limit,
        status: input?.status
      });
    }),
    // Get order by ID
    getById: protectedProcedure.input(z.object({
      orderId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (order && order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (!order) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      return order;
    }),
    // Get order by order number
    getByOrderNumber: protectedProcedure.input(z.object({
      orderNumber: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderByOrderNumber(input.orderNumber);
      if (order && order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (!order) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      return order;
    }),
    // Get order items
    getItems: protectedProcedure.input(z.object({
      orderId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (order && order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (!order) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      return getOrderItems(input.orderId);
    }),
    // Get all items for a cart group (multiple orders with same cartGroupId)
    getItemsByCartGroup: protectedProcedure.input(z.object({
      cartGroupId: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const groupOrders = await getOrdersByCartGroupId(input.cartGroupId);
      const userOrder = groupOrders.find(o => o.userId === ctx.user.id);
      if (!userOrder && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AB\u30FC\u30C8\u30B0\u30EB\u30FC\u30D7\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      return getItemsByCartGroupId(input.cartGroupId);
    }),
    // Get all orders for a cart group
    getByCartGroup: protectedProcedure.input(z.object({
      cartGroupId: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const groupOrders = await getOrdersByCartGroupId(input.cartGroupId);
      const userOrder = groupOrders.find(o => o.userId === ctx.user.id);
      if (!userOrder && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AB\u30FC\u30C8\u30B0\u30EB\u30FC\u30D7\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      return groupOrders;
    }),
    // Cancel order
    cancel: protectedProcedure.input(z.object({
      orderId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (!order) throw new TRPCError({
        code: "NOT_FOUND"
      });
      if (order.userId !== ctx.user.id) throw new TRPCError({
        code: "FORBIDDEN"
      });
      if (order.status !== "pending" || Number(order.pointsUsed || 0) > 0) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "お支払い後のキャンセル・返金は管理者にお問い合わせください。"
        });
      }
      await cancelOrder(input.orderId);
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        await insertNotification2({
          userId: ctx.user.id,
          type: "order",
          title: "\u3054\u6CE8\u6587\u304C\u30AD\u30E3\u30F3\u30BB\u30EB\u3055\u308C\u307E\u3057\u305F",
          message: "\u3054\u6CE8\u6587\u306E\u30AD\u30E3\u30F3\u30BB\u30EB\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002\u8FD4\u91D1\u304C\u3042\u308B\u5834\u5408\u306F\u6570\u65E5\u4EE5\u5185\u306B\u51E6\u7406\u3055\u308C\u307E\u3059\u3002",
          link: "/mypage/orders",
          templateName: "order_cancelled"
        });
      } catch (notifErr) {
        console.error("[Notification] Order cancel notification failed:", notifErr);
      }
      return {
        success: true,
        message: "\u6CE8\u6587\u304C\u30AD\u30E3\u30F3\u30BB\u30EB\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Complete order (user confirms receipt) - triggers point award
    complete: protectedProcedure.input(z.object({
      orderId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (!order) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (order.userId !== ctx.user.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (order.status !== "delivered") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u914D\u9001\u5B8C\u4E86\u306E\u6CE8\u6587\u306E\u307F\u5B8C\u4E86\u3067\u304D\u307E\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      await db.update(orders).set({
        status: "completed",
        completedAt: /* @__PURE__ */new Date()
      }).where(eq(orders.id, input.orderId));
      if (!order.pointsAdded && order.pointsEarned > 0) {
        const {
          addPointsToUser: addPointsToUser2
        } = await import("./db");
        await addPointsToUser2(order.userId, order.pointsEarned, `\u6CE8\u6587\u5B8C\u4E86\u30DD\u30A4\u30F3\u30C8\u7A4D\u7ACB (\u6CE8\u6587\u756A\u53F7: ${order.orderNumber})`, input.orderId);
        await db.update(orders).set({
          pointsAdded: 1
        }).where(eq(orders.id, input.orderId));
      }
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        await insertNotification2({
          userId: ctx.user.id,
          type: "order",
          title: "\u6CE8\u6587\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F",
          message: `\u6CE8\u6587\u756A\u53F7 ${order.orderNumber} \u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002${order.pointsEarned > 0 ? `${order.pointsEarned}P\u304C\u7A4D\u7ACB\u3055\u308C\u307E\u3057\u305F\u3002` : ""}`,
          link: "/mypage/orders",
          templateName: "order_completed"
        });
      } catch (e) {}
      return {
        success: true,
        pointsEarned: order.pointsEarned
      };
    }),
    // Get shipment tracking information
    getShipment: protectedProcedure.input(z.object({
      orderId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (order && order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (!order) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const shipment = await getShipmentByOrderId(input.orderId);
      if (!shipment) {
        return null;
      }
      const events2 = await getShipmentEvents(shipment.id);
      return {
        ...shipment,
        events: events2
      };
    }),
    // Update order status (for auto-update when shipping is delivered)
    updateStatus: protectedProcedure.input(z.object({
      orderId: z.number(),
      status: z.enum(["pending", "paid", "confirmed", "shipped", "delivered", "cancelled"])
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (order && order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (!order) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      await adminUpdateOrderStatus(input.orderId, input.status);
      return {
        success: true,
        message: "\u6CE8\u6587\u72B6\u614B\u304C\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Create bank transfer order (未入金 status)
    createBankTransferOrder: protectedProcedure.input(z.object({
      items: z.array(z.object({
        productId: z.number(),
        name: z.string(),
        nameJa: z.string(),
        price: z.number(),
        quantity: z.number(),
        imageUrl: z.string().optional()
      })),
      shippingAddress: z.object({
        recipientName: z.string(),
        postalCode: z.string(),
        prefecture: z.string(),
        city: z.string(),
        address1: z.string(),
        address2: z.string().optional(),
        phone: z.string()
      }),
      email: z.string().email(),
      pointsUsed: z.number().default(0),
      couponDiscount: z.number().default(0)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const shippingFee = subtotal >= 5e3 ? 0 : 500;
      const generateBTOrderNumber = () => {
        const now = /* @__PURE__ */new Date();
        const dateStr = now.getFullYear().toString() + (now.getMonth() + 1).toString().padStart(2, "0") + now.getDate().toString().padStart(2, "0");
        const randomNum = Math.floor(Math.random() * 1e6).toString().padStart(6, "0");
        return dateStr + randomNum;
      };
      const btCartGroupId = `#${Math.floor(Math.random() * 1e7).toString().padStart(7, "0")}`;
      const fullAddress = `${input.shippingAddress.prefecture}${input.shippingAddress.city}${input.shippingAddress.address1}${input.shippingAddress.address2 || ""}`;
      const btCreatedOrders = [];
      let btParentOrderId;
      let remainingCouponDiscount = input.couponDiscount;
      let remainingPoints = input.pointsUsed;
      for (let idx = 0; idx < input.items.length; idx++) {
        const item = input.items[idx];
        const itemSubtotal = item.price * item.quantity;
        const itemShipping = btCreatedOrders.length === 0 ? shippingFee : 0;
        const itemCouponDiscount = idx === input.items.length - 1 ? remainingCouponDiscount : subtotal > 0 ? Math.floor(input.couponDiscount * itemSubtotal / subtotal) : 0;
        remainingCouponDiscount -= itemCouponDiscount;
        const itemPoints = idx === input.items.length - 1 ? remainingPoints : subtotal > 0 ? Math.floor(input.pointsUsed * itemSubtotal / subtotal) : 0;
        remainingPoints -= itemPoints;
        const itemTotal = itemSubtotal + itemShipping - itemCouponDiscount - itemPoints;
        const orderData = {
          userId: ctx.user.id,
          orderNumber: generateBTOrderNumber(),
          status: "pending",
          shippingName: input.shippingAddress.recipientName,
          shippingPostalCode: input.shippingAddress.postalCode,
          shippingAddress: fullAddress,
          shippingPhone: input.shippingAddress.phone,
          totalAmount: itemTotal.toString(),
          shippingFee: itemShipping.toString(),
          paymentMethod: "bank_transfer",
          paymentStatus: "pending",
          couponDiscount: itemCouponDiscount.toString(),
          pointsUsed: itemPoints,
          parentOrderId: btParentOrderId,
          cartGroupId: btCartGroupId
        };
        const order = await createOrder(orderData);
        if (!order) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "\u6CE8\u6587\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
          });
        }
        if (btParentOrderId === void 0) btParentOrderId = order.id;
        await saveOrderItems(order.id, [{
          productId: item.productId,
          productName: item.name,
          productNameJa: item.nameJa,
          productImageUrl: item.imageUrl || null,
          priceTierId: null,
          tierName: null,
          quantity: item.quantity,
          unitPrice: item.price.toString(),
          subtotal: itemSubtotal.toString(),
          discountAmount: itemCouponDiscount.toString()
        }]);
        btCreatedOrders.push({
          orderId: order.id,
          orderNumber: order.orderNumber,
          cartGroupId: btCartGroupId
        });
      }
      await updateAddressLastUsedByDetails(ctx.user.id, {
        postalCode: input.shippingAddress.postalCode,
        prefecture: input.shippingAddress.prefecture,
        city: input.shippingAddress.city,
        address1: input.shippingAddress.address1
      });
      try {
        const registeredUser = await getRegisteredUserById(ctx.user.id);
        const customerEmail = registeredUser?.email || input.email;
        const customerName = registeredUser?.nameKanji || "\u304A\u5BA2\u69D8";
        if (customerEmail && btCreatedOrders.length > 0) {
          const {
            sendOrderConfirmationEmail: sendOrderConfirmationEmail2
          } = await import("./services/emailService");
          const firstOrder = btCreatedOrders[0];
          const allGroupItems = [];
          for (const o of btCreatedOrders) {
            const items = await getOrderItems(o.orderId);
            allGroupItems.push(...items);
          }
          const orderDate = new Intl.DateTimeFormat("ja-JP", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
          }).format(/* @__PURE__ */new Date());
          const itemsTotal = input.items.reduce((s, it) => s + it.price * it.quantity, 0);
          const discount = (input.couponDiscount || 0) + (input.pointsUsed || 0);
          sendOrderConfirmationEmail2(ctx.user.id, firstOrder.orderId, customerEmail, customerName, {
            orderNumber: firstOrder.orderNumber,
            customerName,
            customerEmail,
            orderDate,
            items: allGroupItems.map(it => ({
              productName: it.productNameJa || it.productName,
              quantity: it.quantity,
              unitPrice: parseFloat(it.unitPrice.toString()),
              subtotal: parseFloat(it.subtotal.toString())
            })),
            subtotal: itemsTotal,
            shippingFee,
            discount,
            total: itemsTotal + shippingFee - discount,
            shippingAddress: `${input.shippingAddress.recipientName}
\u3012${input.shippingAddress.postalCode}
${input.shippingAddress.prefecture}${input.shippingAddress.city}${input.shippingAddress.address1}${input.shippingAddress.address2 || ""}`,
            estimatedDeliveryDate: "3\u301C7\u55B6\u696D\u65E5\u4EE5\u5185"
          }).catch(err => console.error("[Email] BT order confirmation failed:", err));
        }
      } catch (emailErr) {
        console.error("[Email] Bank transfer order confirmation email error:", emailErr);
      }
      return {
        success: true,
        orderId: btCreatedOrders[0]?.orderId,
        orderNumber: btCreatedOrders[0]?.orderNumber,
        orders: btCreatedOrders
      };
    }),
    // Get review status for order items (which products have been reviewed)
    getItemReviewStatus: protectedProcedure.input(z.object({
      orderId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (!order || order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const items = await getOrderItems(input.orderId);
      const productIds = items.map(item => item.productId);
      const userReviews = await getUserReviewsByProductIds(ctx.user.id, productIds);
      return userReviews;
    }),
    // Get order status change history timestamps
    getStatusHistory: protectedProcedure.input(z.object({
      orderId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (!order || order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      return getOrderStatusHistory(input.orderId);
    }),
    // Get order by Stripe session ID
    getBySessionId: publicProcedure.input(z.object({
      sessionId: z.string()
    })).query(async ({
      input
    }) => {
      try {
        const {
          getCheckoutSessionBySessionId: getCheckoutSessionBySessionId2,
          getOrderById: getOrderById2
        } = await import("./db");
        const checkoutSession = await getCheckoutSessionBySessionId2(input.sessionId);
        if (!checkoutSession) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "\u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
          });
        }
        if (checkoutSession.status === "completed") {
          const {
            getDb: getDb2
          } = await import("./db");
          const {
            orders: orders3
          } = await import("../drizzle/schema");
          const {
            eq: eq22
          } = await import("drizzle-orm");
          const db = await getDb2();
          if (!db) {
            throw new TRPCError({
              code: "INTERNAL_SERVER_ERROR",
              message: "\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u63A5\u7D9A\u30A8\u30E9\u30FC"
            });
          }
          let ordersByCartGroup = [];
          if (checkoutSession.cartGroupId) {
            ordersByCartGroup = await db.select().from(orders3).where(eq22(orders3.cartGroupId, checkoutSession.cartGroupId)).limit(1);
          }
          if (ordersByCartGroup.length > 0) {
            return {
              status: "completed",
              order: ordersByCartGroup[0],
              checkoutSession
            };
          }
          const {
            desc: desc8
          } = await import("drizzle-orm");
          const recentOrders = await db.select().from(orders3).where(eq22(orders3.userId, checkoutSession.userId)).orderBy(desc8(orders3.createdAt)).limit(1);
          if (recentOrders.length > 0) {
            return {
              status: "completed",
              order: recentOrders[0],
              checkoutSession
            };
          }
        }
        return {
          status: checkoutSession.status,
          checkoutSession
        };
      } catch (error) {
        console.error("Error getting order by session ID:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\u6CE8\u6587\u60C5\u5831\u306E\u53D6\u5F97\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
        });
      }
    }),
    // Reorder - add items from a previous order to cart
    reorder: protectedProcedure.input(z.object({
      orderId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const order = await getOrderById(input.orderId);
      if (!order || order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u3053\u306E\u30AA\u30FC\u30C0\u30FC\u306B\u30A2\u30AF\u30BB\u30B9\u3059\u308B\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const items = await getOrderItems(input.orderId);
      if (!items || items.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u5546\u54C1\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      let added = 0;
      const skipped = [];
      for (const item of items) {
        const product = await getProductById(item.productId);
        if (!product || product.stock <= 0) {
          skipped.push(item.productName || item.productNameJa);
          continue;
        }
        const qty = Math.min(item.quantity, product.stock);
        await addToCart(ctx.user.id, item.productId, qty);
        added++;
      }
      return {
        success: true,
        added,
        skipped
      };
    })
  }),
  // Stripe checkout routes
  checkout: router({
    // Create checkout session
    createSession: protectedProcedure.input(z.object({
      items: z.array(z.object({
        productId: z.number(),
        name: z.string(),
        nameJa: z.string(),
        price: z.number(),
        quantity: z.number(),
        imageUrl: z.string().optional()
      })),
      shippingAddress: z.object({
        postalCode: z.string(),
        prefecture: z.string(),
        city: z.string(),
        address1: z.string(),
        address2: z.string().optional(),
        phone: z.string(),
        recipientName: z.string()
      }),
      pointsUsed: z.number().default(0),
      couponDiscount: z.number().default(0),
      membershipDiscount: z.number().default(0),
      cartItemIds: z.array(z.number()).optional()
      // 選択購入時のcartItem IDリスト
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const protocol = ctx.req.protocol || "https";
      const host = ctx.req.get("host") || "localhost:3000";
      const origin = `${protocol}://${host}`;
      try {
        const stripeCartGroupId = `#${Math.floor(Math.random() * 1e7).toString().padStart(7, "0")}`;
        const result = await createCheckoutSession({
          items: input.items,
          shippingAddress: input.shippingAddress,
          userId: ctx.user.id,
          userEmail: ctx.user.email || "",
          userName: ctx.user.name || "",
          origin,
          cartItemIds: input.cartItemIds,
          cartGroupId: stripeCartGroupId,
          pointsUsed: input.pointsUsed,
          couponDiscount: input.couponDiscount,
          membershipDiscount: input.membershipDiscount
        });
        await updateAddressLastUsedByDetails(ctx.user.id, {
          postalCode: input.shippingAddress.postalCode,
          prefecture: input.shippingAddress.prefecture,
          city: input.shippingAddress.city,
          address1: input.shippingAddress.address1
        });
        return {
          success: true,
          url: result.url,
          sessionId: result.sessionId
        };
      } catch (error) {
        console.error("Stripe checkout error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\u6C7A\u6E08\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
        });
      }
    }),
    // Get checkout session status
    getSession: publicProcedure.input(z.object({
      sessionId: z.string()
    })).query(async ({
      input
    }) => {
      try {
        const session = await getCheckoutSession(input.sessionId);
        return {
          status: session.payment_status,
          customerEmail: session.customer_email,
          amountTotal: session.amount_total
        };
      } catch (error) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
    }),
    // Create PayPal order
    createPayPalOrder: protectedProcedure.input(z.object({
      items: z.array(z.object({
        productId: z.number(),
        name: z.string(),
        nameJa: z.string(),
        price: z.number(),
        quantity: z.number(),
        imageUrl: z.string().optional()
      })),
      shippingAddress: z.object({
        postalCode: z.string(),
        prefecture: z.string(),
        city: z.string(),
        address1: z.string(),
        address2: z.string().optional(),
        phone: z.string(),
        recipientName: z.string()
      }),
      pointsUsed: z.number().default(0),
      couponDiscount: z.number().default(0),
      cartItemIds: z.array(z.number()).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        createPayPalOrder: _createPayPalOrder
      } = await import("./paypal");
      const subtotal = input.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const shippingFee = subtotal >= 5e3 ? 0 : 500;
      const cartGroupId = `#${Math.floor(Math.random() * 1e7).toString().padStart(7, "0")}`;
      const protocol = ctx.req.protocol || "https";
      const host = ctx.req.get("host") || "localhost:3000";
      const origin = `${protocol}://${host}`;
      try {
        const result = await _createPayPalOrder({
          items: input.items.map(i => ({
            name: i.nameJa || i.name,
            price: i.price,
            quantity: i.quantity
          })),
          shippingFee,
          cartGroupId,
          userId: ctx.user.id,
          origin
        });
        const {
          createCheckoutSessionRecord: createCheckoutSessionRecord2
        } = await import("./db");
        const fullAddress = `${input.shippingAddress.prefecture}${input.shippingAddress.city}${input.shippingAddress.address1}${input.shippingAddress.address2 || ""}`;
        const expiresAt = new Date(Date.now() + 60 * 60 * 1e3);
        await createCheckoutSessionRecord2({
          sessionId: `paypal_${result.orderId}`,
          userId: ctx.user.id,
          userEmail: ctx.user.email || "",
          shippingName: input.shippingAddress.recipientName,
          shippingPostalCode: input.shippingAddress.postalCode,
          shippingPrefecture: input.shippingAddress.prefecture,
          shippingCity: input.shippingAddress.city,
          shippingAddress1: input.shippingAddress.address1,
          shippingAddress2: input.shippingAddress.address2,
          shippingPhone: input.shippingAddress.phone,
          itemsJson: JSON.stringify(input.items),
          cartItemIds: input.cartItemIds && input.cartItemIds.length > 0 ? JSON.stringify(input.cartItemIds) : null,
          cartGroupId,
          subtotal: subtotal.toString(),
          shippingFee: shippingFee.toString(),
          totalAmount: (subtotal + shippingFee).toString(),
          status: "pending",
          expiresAt
        });
        await updateAddressLastUsedByDetails(ctx.user.id, {
          postalCode: input.shippingAddress.postalCode,
          prefecture: input.shippingAddress.prefecture,
          city: input.shippingAddress.city,
          address1: input.shippingAddress.address1
        });
        return {
          success: true,
          approvalUrl: result.approvalUrl,
          paypalOrderId: result.orderId,
          cartGroupId
        };
      } catch (error) {
        console.error("PayPal order creation error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "PayPal\u6CE8\u6587\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
        });
      }
    }),
    // Capture PayPal order after buyer approval
    capturePayPalOrder: protectedProcedure.input(z.object({
      paypalOrderId: z.string(),
      cartGroupId: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        capturePayPalOrder: _capturePayPalOrder
      } = await import("./paypal");
      const {
        getCheckoutSessionBySessionId: getCheckoutSessionBySessionId2,
        updateCheckoutSessionStatus: updateCheckoutSessionStatus2
      } = await import("./db");
      try {
        const captureResult = await _capturePayPalOrder(input.paypalOrderId);
        if (captureResult.status !== "COMPLETED") {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "PayPal\u6C7A\u6E08\u304C\u5B8C\u4E86\u3057\u3066\u3044\u307E\u305B\u3093\u3002"
          });
        }
        const checkoutSession = await getCheckoutSessionBySessionId2(`paypal_${input.paypalOrderId}`);
        if (!checkoutSession) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "\u6CE8\u6587\u60C5\u5831\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
          });
        }
        const {
          handlePayPalOrderCompletion: handlePayPalOrderCompletion2
        } = await import("./paypalOrderHandler");
        const orders3 = await handlePayPalOrderCompletion2(checkoutSession, ctx.user.id);
        await updateCheckoutSessionStatus2(`paypal_${input.paypalOrderId}`, "completed");
        return {
          success: true,
          orders: orders3,
          cartGroupId: input.cartGroupId
        };
      } catch (error) {
        console.error("PayPal capture error:", error);
        if (error instanceof TRPCError) throw error;
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "PayPal\u6C7A\u6E08\u306E\u51E6\u7406\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
        });
      }
    })
  }),
  // Password reset routes
  passwordReset: router({
    // Request password reset (send email)
    requestReset: publicProcedure.input(z.object({
      email: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const user = await getRegisteredUserByEmail(input.email);
      if (!user) {
        return {
          success: true,
          message: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u304C\u767B\u9332\u3055\u308C\u3066\u3044\u308B\u5834\u5408\u3001\u30D1\u30B9\u30EF\u30FC\u30C9\u518D\u8A2D\u5B9A\u306E\u30E1\u30FC\u30EB\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002"
        };
      }
      const token = generateResetToken();
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1e3);
      await createPasswordResetToken(input.email, token, expiresAt);
      const protocol = ctx.req.protocol || "https";
      const host = ctx.req.get("host") || "localhost:3000";
      const baseUrl = `${protocol}://${host}`;
      const sent = await sendPasswordResetEmail(input.email, token, baseUrl);
      if (!sent) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\u30E1\u30FC\u30EB\u306E\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u3057\u3070\u3089\u304F\u7D4C\u3063\u3066\u304B\u3089\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002"
        });
      }
      return {
        success: true,
        message: "\u30D1\u30B9\u30EF\u30FC\u30C9\u518D\u8A2D\u5B9A\u306E\u30E1\u30FC\u30EB\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002"
      };
    }),
    // Verify reset token
    verifyToken: publicProcedure.input(z.object({
      token: z.string()
    })).query(async ({
      input
    }) => {
      const resetToken = await getPasswordResetToken(input.token);
      if (!resetToken) {
        return {
          valid: false,
          email: null
        };
      }
      return {
        valid: true,
        email: resetToken.email
      };
    }),
    // Reset password with token
    resetPassword: publicProcedure.input(z.object({
      token: z.string(),
      newPassword: z.string().min(6)
    })).mutation(async ({
      input
    }) => {
      const resetToken = await getPasswordResetToken(input.token);
      if (!resetToken) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u7121\u52B9\u307E\u305F\u306F\u671F\u9650\u5207\u308C\u306E\u30EA\u30F3\u30AF\u3067\u3059\u3002\u3082\u3046\u4E00\u5EA6\u30D1\u30B9\u30EF\u30FC\u30C9\u518D\u8A2D\u5B9A\u3092\u30EA\u30AF\u30A8\u30B9\u30C8\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
        });
      }
      const bcrypt = await import("bcryptjs");
      const hashedPassword = await bcrypt.hash(input.newPassword, 10);
      await updateRegisteredUserPassword(resetToken.email, hashedPassword);
      await markPasswordResetTokenUsed(input.token);
      try {
        const user = await getRegisteredUserByEmail(resetToken.email);
        if (user) {
          const {
            sendPasswordChangedEmail: sendPasswordChangedEmail2
          } = await import("./_core/emailService");
          sendPasswordChangedEmail2({
            to: resetToken.email,
            userName: user.nameKanji || user.nameHiragana || resetToken.email
          }).catch(err => console.error("[Email] Password changed email failed:", err));
        }
      } catch (emailErr) {
        console.error("[Email] Failed to send password changed email:", emailErr);
      }
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        const userByEmail = await getRegisteredUserByEmail(resetToken.email);
        if (userByEmail) {
          await insertNotification2({
            userId: userByEmail.id,
            type: "system",
            title: "\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u5909\u66F4\u3055\u308C\u307E\u3057\u305F",
            message: "\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u6B63\u5E38\u306B\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002\u8EAB\u306B\u899A\u3048\u304C\u306A\u3044\u5834\u5408\u306F\u3059\u3050\u306B\u304A\u554F\u3044\u5408\u308F\u305B\u304F\u3060\u3055\u3044\u3002",
            link: "/mypage",
            templateName: "password_changed"
          });
        }
      } catch (notifErr) {
        console.error("[Notification] Password changed notification failed:", notifErr);
      }
      return {
        success: true,
        message: "\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u6B63\u5E38\u306B\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    })
  }),
  // Admin routess
  admin: router({
    // Check if user is admin
    isAdmin: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user) return false;
      return ctx.user.role === "admin";
    }),
    // Categories query (direct access) - productCount含む
    categories: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallCategories();
    }),
    // Products sub-router
    products: router({
      list: protectedProcedure.input(z.object({
        page: z.number().optional(),
        limit: z.number().optional(),
        search: z.string().optional(),
        categoryId: z.number().nullable().optional(),
        categoryCode: z.string().regex(/^[0-9a-f]{2}$/).optional(),
        priceMin: z.number().optional(),
        priceMax: z.number().optional(),
        isTimeSale: z.boolean().optional(),
        isMonthlySale: z.boolean().optional(),
        isLowStock: z.boolean().optional(),
        isHit: z.boolean().optional(),
        isRecommended: z.boolean().optional(),
        isNew: z.boolean().optional(),
        isDiscount: z.boolean().optional(),
        isPopular: z.boolean().optional()
      })).query(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const page = input.page ?? 1;
        const limit = input.limit ?? 20;
        return getOpamallProductList({
          page,
          limit,
          search: input.search,
          categoryId: input.categoryId != null ? String(input.categoryId) : null,
          categoryCode: input.categoryCode,
          priceMin: input.priceMin,
          priceMax: input.priceMax
        });
      }),
      getById: protectedProcedure.input(z.object({
        id: z.number()
      })).query(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        return getProductById(input.id);
      })
    }),
    // Get product badge stats (全商品基準固定統計 - フィルター無関係)
    productStats: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const [totalRow] = await opamallPool.query("SELECT COUNT(*) as cnt FROM g5_shop_item");
      const [soldOutRow] = await opamallPool.query("SELECT COUNT(*) as cnt FROM g5_shop_item WHERE it_soldout = 1");
      return {
        total: Number(totalRow[0]?.cnt ?? 0),
        hit: 0,
        recommended: 0,
        newProducts: 0,
        popular: 0,
        discount: 0,
        lowStock: Number(soldOutRow[0]?.cnt ?? 0)
      };
    }),
    // Get dashboard stats
    stats: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallDashboardStats();
    }),
    // Get daily revenue chart (last 7 days)
    dailyRevenueChart: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallDailyRevenueChart();
    }),
    monthlyRevenueChart: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user?.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return liveShop.monthlyRevenue(opamallPool);
    }),
    // Get top 5 products by sales
    topProducts: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallTopProducts();
    }),
    // Get recent 5 orders
    recentOrders: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallRecentOrders();
    }),
    // Get category-wise statistics
    categoryStats: protectedProcedure.input(z.object({
      period: z.enum(["today", "7days", "30days", "all"]).default("all")
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        getCategoryStats: getCategoryStats2
      } = await import("./db-category-stats");
      return getCategoryStats2(input.period);
    }),
    // Get last tracking sync time
    lastTrackingSyncTime: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const setting = await getSiteSetting("LAST_TRACKING_SYNC_AT");
      return {
        lastSyncAt: setting?.value || null
      };
    }),
    // 장바구니 목록 조회 (관리자용)
    cartList: protectedProcedure.input(z.object({
      page: z.number().default(1),
      limit: z.number().default(30),
      search: z.string().optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const page = input?.page ?? 1;
      const limit = input?.limit ?? 30;
      const search = input?.search ?? "";
      const offset = (page - 1) * limit;
      try {
        const db = await getDb();
        if (!db) return {
          items: [],
          total: 0,
          page,
          limit
        };
        const whereClause = search ? or(like(users.email, `%${search}%`), like(users.name, `%${search}%`), like(users.phone, `%${search}%`)) : void 0;
        const baseSelect = db.select({
          userId: cartItems.userId,
          email: users.email,
          name: users.name,
          phone: users.phone,
          openId: users.openId,
          itemCount: sql`COUNT(${cartItems.id})`,
          totalQuantity: sql`SUM(${cartItems.quantity})`,
          lastUpdated: sql`MAX(${cartItems.updatedAt})`
        }).from(cartItems).leftJoin(users, eq(cartItems.userId, users.id)).groupBy(cartItems.userId, users.email, users.name, users.phone, users.openId);
        const rows = whereClause ? await baseSelect.where(whereClause).orderBy(desc(sql`MAX(${cartItems.updatedAt})`)).limit(limit).offset(offset) : await baseSelect.orderBy(desc(sql`MAX(${cartItems.updatedAt})`)).limit(limit).offset(offset);
        const countSelect = db.select({
          cnt: sql`COUNT(DISTINCT ${cartItems.userId})`
        }).from(cartItems).leftJoin(users, eq(cartItems.userId, users.id));
        const [{
          cnt
        }] = whereClause ? await countSelect.where(whereClause) : await countSelect;
        return {
          items: rows,
          total: Number(cnt),
          page,
          limit
        };
      } catch (e) {
        console.error("[Admin] cartList error:", e);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\uC7A5\uBC14\uAD6C\uB2C8 \uBAA9\uB85D \uC870\uD68C \uC2E4\uD328"
        });
      }
    }),
    // 특정 회원의 장바구니 상세 조회
    cartDetail: protectedProcedure.input(z.object({
      userId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      try {
        const db = await getDb();
        if (!db) return {
          items: [],
          user: null
        };
        const [userInfo] = await db.select({
          email: users.email,
          name: users.name,
          phone: users.phone,
          openId: users.openId
        }).from(users).where(eq(users.id, input.userId)).limit(1);
        const items = await db.select({
          id: cartItems.id,
          quantity: cartItems.quantity,
          createdAt: cartItems.createdAt,
          updatedAt: cartItems.updatedAt,
          productId: cartItems.productId,
          priceTierId: cartItems.priceTierId,
          productName: products.nameJa,
          productNameKo: products.name,
          productImage: products.imageUrl,
          productPrice: products.price
        }).from(cartItems).leftJoin(products, eq(cartItems.productId, products.id)).where(eq(cartItems.userId, input.userId)).orderBy(desc(cartItems.updatedAt));
        return {
          items,
          user: userInfo || null
        };
      } catch (e) {
        console.error("[Admin] cartDetail error:", e);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\uC7A5\uBC14\uAD6C\uB2C8 \uC0C1\uC138 \uC870\uD68C \uC2E4\uD328"
        });
      }
    }),
    // Get delayed shipment orders
    delayedOrders: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const deliveryDelayDaysSetting = await getSiteSetting("DELIVERY_DELAY_DAYS");
      const deliveryDelayDays = parseInt(deliveryDelayDaysSetting?.value || "14", 10);
      return getDelayedShipmentOrders(deliveryDelayDays);
    }),
    // Get shipment-delayed orders (confirmed status for N+ days)
    shipmentDelayedOrders: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const shipmentDelayDaysSetting = await getSiteSetting("SHIPMENT_DELAY_DAYS");
      const shipmentDelayDays = parseInt(shipmentDelayDaysSetting?.value || "3", 10);
      return getShipmentDelayedOrders(shipmentDelayDays);
    }),
    // Send delayed shipment notification emails to selected customers
    sendDelayedShipmentEmails: protectedProcedure.input(z.object({
      orderIds: z.array(z.union([z.string().regex(/^\d+$/), z.number().int().safe()])).min(1).max(100)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        sendDelayedShipmentNotificationEmail: sendDelayedShipmentNotificationEmail2
      } = await import("./_core/emailService");
      const delayedOrders = await getDelayedShipmentOrders();
      const targetOrders = delayedOrders.filter(o => input.orderIds.includes(o.id));
      if (targetOrders.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u6709\u52B9\u306A\u914D\u9001\u9045\u5EF6\u6CE8\u6587\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const CARRIER_NAMES = {
        "yamato": "\u30E4\u30DE\u30C8\u904B\u8F38 (\u30AF\u30ED\u30CD\u30B3\u30E4\u30DE\u30C8)",
        "sagawa": "\u4F50\u5DDD\u6025\u4FBF",
        "japanpost": "\u65E5\u672C\u90F5\u4FBF",
        "emspost": "EMS (\u56FD\u969B\u901F\u9054\u90F5\u4FBF)",
        "seino": "\u897F\u6FC3\u904B\u8F38",
        "fukuyama": "\u798F\u5C71\u901A\u904B",
        "nittsu": "\u65E5\u901A (\u65E5\u672C\u901A\u904B)"
      };
      const CARRIER_TRACKING_URLS = {
        "yamato": "https://toi.kuronekoyamato.co.jp/cgi-bin/tneko?number=",
        "sagawa": "https://k2k.sagawa-exp.co.jp/p/web/okurijosearch.do?okurijoNo=",
        "japanpost": "https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=",
        "emspost": "https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=",
        "seino": "https://track.seino.co.jp/cgi-bin/gnpquery.pgm?GNPNO1=",
        "fukuyama": "https://corp.fukuyama-transporting.co.jp/tracking/?number=",
        "nittsu": "https://www.nittsu.co.jp/pelican/tracking/?number="
      };
      let successCount = 0;
      let failCount = 0;
      const errors = [];
      for (const order of targetOrders) {
        const userEmail = order.userEmail || "";
        if (!userEmail) {
          failCount++;
          errors.push(`${order.orderNumber}: \uC774\uBA54\uC77C \uC8FC\uC18C \uC5C6\uC74C`);
          continue;
        }
        const carrierCode = order.carrierCode || "";
        const trackingNumber = order.trackingNumber || "";
        const trackingBaseUrl = CARRIER_TRACKING_URLS[carrierCode];
        const trackingUrl = trackingBaseUrl && trackingNumber ? `${trackingBaseUrl}${trackingNumber}` : void 0;
        const result = await sendDelayedShipmentNotificationEmail2({
          to: userEmail,
          userName: order.userName || userEmail.split("@")[0] || "\u9867\u5BA2",
          orderNumber: order.orderNumber,
          daysDelayed: order.daysDelayed,
          trackingNumber: trackingNumber || void 0,
          carrierName: CARRIER_NAMES[carrierCode] || carrierCode || void 0,
          trackingUrl,
          shippedAt: order.shippedAt
        });
        if (result.success) {
          successCount++;
        } else {
          failCount++;
          errors.push(`${order.orderNumber}: ${result.error}`);
        }
      }
      console.log(`[Admin] Sent delayed shipment emails: ${successCount} success, ${failCount} failed`);
      return {
        successCount,
        failCount,
        errors
      };
    }),
    // 税関照会 - 顧客へのメール一括送信
    sendCustomsInquiryEmails: protectedProcedure.input(z.object({
      orderIds: z.array(z.union([z.string().regex(/^\d+$/), z.number().int().safe()])).min(1).max(100),
      customMessage: z.string().max(1e3).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        sendCustomsInquiryEmail: sendCustomsInquiryEmail2
      } = await import("./_core/emailService");
      const delayedOrders = await getDelayedShipmentOrders();
      const targetOrders = delayedOrders.filter(o => input.orderIds.includes(o.id));
      if (targetOrders.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u5BFE\u8C61\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const CARRIER_NAMES = {
        "yamato": "\u30E4\u30DE\u30C8\u904B\u8F38 (\u30AF\u30ED\u30CD\u30B3\u30E4\u30DE\u30C8)",
        "sagawa": "\u4F50\u5DDD\u6025\u4FBF",
        "japanpost": "\u65E5\u672C\u90F5\u4FBF",
        "emspost": "EMS (\u56FD\u969B\u901F\u9054\u90F5\u4FBF)",
        "seino": "\u897F\u6FC3\u904B\u8F38",
        "fukuyama": "\u798F\u5C71\u901A\u904B",
        "nittsu": "\u65E5\u901A (\u65E5\u672C\u901A\u904B)"
      };
      const CARRIER_TRACKING_URLS = {
        "yamato": "https://toi.kuronekoyamato.co.jp/cgi-bin/tneko?number=",
        "sagawa": "https://k2k.sagawa-exp.co.jp/p/web/okurijosearch.do?okurijoNo=",
        "japanpost": "https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=",
        "emspost": "https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=",
        "seino": "https://track.seino.co.jp/cgi-bin/gnpquery.pgm?GNPNO1=",
        "fukuyama": "https://corp.fukuyama-transporting.co.jp/tracking/?number=",
        "nittsu": "https://www.nittsu.co.jp/pelican/tracking/?number="
      };
      let successCount = 0;
      let failCount = 0;
      const errors = [];
      for (const order of targetOrders) {
        const userEmail = order.userEmail || "";
        if (!userEmail) {
          failCount++;
          errors.push(`${order.orderNumber}: \uC774\uBA54\uC77C \uC8FC\uC18C \uC5C6\uC74C`);
          continue;
        }
        const carrierCode = order.carrierCode || "";
        const trackingNumber = order.trackingNumber || "";
        const trackingBaseUrl = CARRIER_TRACKING_URLS[carrierCode];
        const trackingUrl = trackingBaseUrl && trackingNumber ? `${trackingBaseUrl}${trackingNumber}` : void 0;
        const result = await sendCustomsInquiryEmail2({
          to: userEmail,
          userName: order.userName || userEmail.split("@")[0] || "\u9867\u5BA2",
          orderNumber: order.orderNumber,
          trackingNumber: trackingNumber || void 0,
          carrierName: CARRIER_NAMES[carrierCode] || carrierCode || void 0,
          trackingUrl,
          customMessage: input.customMessage
        });
        if (result.success) {
          successCount++;
        } else {
          failCount++;
          errors.push(`${order.orderNumber}: ${result.error}`);
        }
      }
      console.log(`[Admin] Sent customs inquiry emails: ${successCount} success, ${failCount} failed`);
      return {
        successCount,
        failCount,
        errors
      };
    }),
    // 発送遅延通知 - 特定注文に理由入力後、顧客通知+メール送信
    notifyShipmentDelay: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      delayReason: z.string().min(1).max(500)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const order = await getOrderById(input.orderId);
      if (!order) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
      });
      const userRows = await db.select().from(users).where(eq(users.id, order.userId)).limit(1);
      const userEmail = userRows[0]?.email;
      const userName = userRows[0]?.name || userRows[0]?.email?.split("@")[0] || "\u30E6\u30FC\u30B6\u30FC";
      let emailResult = {
        success: false,
        error: "No email"
      };
      if (userEmail) {
        const {
          sendShipmentDelayNotificationEmail: sendShipmentDelayNotificationEmail2
        } = await import("./_core/emailService");
        emailResult = await sendShipmentDelayNotificationEmail2({
          to: userEmail,
          userName,
          orderNumber: order.orderNumber,
          delayReason: input.delayReason
        });
      }
      try {
        const {
          notifyOwner: notifyOwner2
        } = await import("./_core/notification");
        await notifyOwner2({
          title: `[\u767A\u9001\u9045\u5EF6\u6848\u5185\u9001\u4FE1] ${order.orderNumber}`,
          content: `\u304A\u5BA2\u69D8 ${userName}(${userEmail || "N/A"})\u306B\u767A\u9001\u9045\u5EF6\u306E\u3054\u6848\u5185\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002
\u7406\u7531: ${input.delayReason}`
        });
      } catch (e) {
        console.warn("[notifyShipmentDelay] Owner notification failed:", e);
      }
      console.log(`[Admin] Shipment delay notification sent for order ${order.orderNumber}, email: ${emailResult.success}`);
      return {
        success: true,
        emailSent: emailResult.success
      };
    }),
    // Get badge counts for sidebar
    badgeCounts: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallBadgeCounts();
    }),
    // Order Tab Counts (single query replacing 5 separate status queries)
    orderTabCounts: protectedProcedure.input(z.object({
      customerId: z.string().regex(/^[1-9]\d{0,9}$/).optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallOrderStatusCounts(input?.customerId);
    }),
    // Cancellation Statistics API
    cancellationStats: protectedProcedure.input(z.object({
      period: z.enum(["7days", "30days", "90days", "all"]).default("30days")
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        getCancellationStats: getCancellationStats2
      } = await import("./db-cancellation-stats");
      return getCancellationStats2(input.period);
    }),
    // Site Settings API
    siteSettings: router({
      getAll: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        return getAllSiteSettings();
      }),
      get: protectedProcedure.input(z.object({
        key: z.string()
      })).query(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        return getSiteSetting(input.key);
      }),
      update: protectedProcedure.input(z.object({
        key: z.string(),
        value: z.string().nullable()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        await upsertSiteSetting(input.key, input.value);
        return {
          success: true
        };
      }),
      uploadBrandImage: protectedProcedure.input(z.object({
        file: z.string(),
        // base64 data URL
        fileName: z.string(),
        contentType: z.string(),
        type: z.enum(["headerLogoPC", "headerLogoMobile", "footerLogoPC", "footerLogoMobile", "favicon", "ogDefaultImage"])
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          storagePut: storagePut2
        } = await import("./storage");
        const base64Data = input.file.replace(/^data:[^;]+;base64,/, "");
        const buffer = Buffer.from(base64Data, "base64");
        const ext = input.fileName.split(".").pop() || "png";
        const fileKey = `brand/${input.type}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const result = await storagePut2(fileKey, buffer, input.contentType);
        await upsertSiteSetting(input.type, result.url);
        return {
          success: true,
          url: result.url
        };
      }),
      getBrandSettings: publicProcedure.query(async () => {
        const keys = ["headerLogoPC", "headerLogoMobile", "footerLogoPC", "footerLogoMobile", "favicon", "ogDefaultImage", "ogDefaultTitle", "ogDefaultDescription"];
        const settings = await getAllSiteSettings();
        const result = {};
        for (const key of keys) {
          result[key] = settings.find(s => s.key === key)?.value ?? null;
        }
        return result;
      })
    }),
    // SEO Settings API
    seoSettings: router({
      getAll: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        return getAllSeoSettings();
      }),
      get: protectedProcedure.input(z.object({
        page: z.string()
      })).query(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        return getSeoSetting(input.page);
      }),
      update: protectedProcedure.input(z.object({
        page: z.string(),
        title: z.string().nullable().optional(),
        description: z.string().nullable().optional(),
        keywords: z.string().nullable().optional(),
        ogImage: z.string().nullable().optional()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        await upsertSeoSetting(input);
        return {
          success: true
        };
      }),
      aiGenerate: protectedProcedure.input(z.object({
        page: z.enum(["home", "products", "category", "search", "notice", "inquiry"])
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          invokeLLM: invokeLLM2
        } = await import("./_core/llm");
        const pageLabels = {
          home: "\u30DB\u30FC\u30E0\u30DA\u30FC\u30B8 (\u30E1\u30A4\u30F3)",
          products: "\u5546\u54C1\u4E00\u89A7\u30DA\u30FC\u30B8",
          category: "\u30AB\u30C6\u30B4\u30EA\u30DA\u30FC\u30B8",
          search: "\u691C\u7D22\u7D50\u679C\u30DA\u30FC\u30B8",
          notice: "\u304A\u77E5\u3089\u305B\u30DA\u30FC\u30B8",
          inquiry: "\u304A\u554F\u3044\u5408\u308F\u305B\u30DA\u30FC\u30B8"
        };
        const pageLabel = pageLabels[input.page] || input.page;
        const pageLabelsJa = {
          home: "\u30C8\u30C3\u30D7\u30DA\u30FC\u30B8\uFF08\u30E1\u30A4\u30F3\uFF09",
          products: "\u5546\u54C1\u4E00\u89A7\u30DA\u30FC\u30B8",
          category: "\u30AB\u30C6\u30B4\u30EA\u30FC\u30DA\u30FC\u30B8",
          search: "\u691C\u7D22\u7D50\u679C\u30DA\u30FC\u30B8",
          notice: "\u304A\u77E5\u3089\u305B\u30DA\u30FC\u30B8",
          inquiry: "\u304A\u554F\u3044\u5408\u308F\u305B\u30DA\u30FC\u30B8"
        };
        const pageLabelJa = pageLabelsJa[input.page] || pageLabel;
        const prompt = `\u3042\u306A\u305F\u306F\u65E5\u672C\u306E\u533B\u85AC\u54C1\u30FB\u5065\u5EB7\u5546\u54C1\u306E\u500B\u4EBA\u8F38\u5165\u30B7\u30E7\u30C3\u30D4\u30F3\u30B0\u30E2\u30FC\u30EB\u300Cococ\u304F\u3059\u308A\uFF08cocokusuri\uFF09\u300D\u306ESEO\u5C02\u9580\u5BB6\u3067\u3059\u3002
\u30B7\u30E7\u30C3\u30D4\u30F3\u30B0\u30E2\u30FC\u30EB\u306E\u7279\u5FB4:
- \u65E5\u672C\u306E\u533B\u85AC\u54C1\u3001\u5065\u5EB7\u98DF\u54C1\u3001\u5316\u7CA7\u54C1\u306E\u500B\u4EBA\u8F38\u5165\u4EE3\u884C
- \u6B63\u898F\u54C1\u4FDD\u8A3C\u3001\u5168\u54C1\u9001\u6599\u7121\u6599
- \u97D3\u56FD\u8A9E\u30B5\u30FC\u30D3\u30B9\u3001\u65E5\u672C\u76F4\u9001
- \u30C9\u30E1\u30A4\u30F3: cocokusuri.com

[${pageLabelJa}]\u306ESEO\u30E1\u30BF\u30C7\u30FC\u30BF\u3092\u751F\u6210\u3057\u3066\u304F\u3060\u3055\u3044\u3002

\u8981\u4EF6:
1. title: 30\u301C60\u6587\u5B57\uFF08\u65E5\u672C\u8A9E\u30E1\u30A4\u30F3\u3001\u91CD\u8981\u30AD\u30FC\u30EF\u30FC\u30C9\u3092\u524D\u306B\u914D\u7F6E\u3001\u30D6\u30E9\u30F3\u30C9\u540D\u300Cococ\u304F\u3059\u308A\u300D\u3092\u542B\u3081\u308B\u3001| \u6B63\u898F\u54C1\u4FDD\u8A3C\u30FB\u9001\u6599\u7121\u6599 \u3092\u672B\u5C3E\u306B\u4ED8\u3051\u308B\uFF09
2. description: 70\u301C160\u6587\u5B57\uFF08\u5177\u4F53\u7684\u306A\u30E1\u30EA\u30C3\u30C8\u3092\u542B\u3080\u3001\u30AF\u30EA\u30C3\u30AF\u3092\u4FC3\u3059\u3001\u6B63\u898F\u54C1\u4FDD\u8A3C\u30FB\u5168\u54C1\u9001\u6599\u7121\u6599\u306B\u8A00\u53CA\uFF09
3. keywords: \u691C\u7D22\u30DC\u30EA\u30E5\u30FC\u30E0\u306E\u9AD8\u3044\u30AD\u30FC\u30EF\u30FC\u30C910\u500B\u4EE5\u5185\u3001\u30AB\u30F3\u30DE\u533A\u5207\u308A\uFF08\u65E5\u672C\u8A9E\u30E1\u30A4\u30F3\uFF09

\u5FC5\u305AJSON\u5F62\u5F0F\u306E\u307F\u3067\u5FDC\u7B54\u3057\u3066\u304F\u3060\u3055\u3044:
{"title": "...", "description": "...", "keywords": "..."}`;
        const response = await invokeLLM2({
          messages: [{
            role: "system",
            content: "SEO\u5C02\u9580\u5BB6\u3068\u3057\u3066JSON\u5F62\u5F0F\u306E\u307F\u3067\u5FDC\u7B54\u3057\u307E\u3059\u3002"
          }, {
            role: "user",
            content: prompt
          }],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "seo_metadata",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  title: {
                    type: "string"
                  },
                  description: {
                    type: "string"
                  },
                  keywords: {
                    type: "string"
                  }
                },
                required: ["title", "description", "keywords"],
                additionalProperties: false
              }
            }
          }
        });
        const rawContent = response.choices[0]?.message?.content;
        const content = typeof rawContent === "string" ? rawContent : null;
        if (!content) throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "AI\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
        const parsed = JSON.parse(content);
        return parsed;
      }),
      uploadOgImage: protectedProcedure.input(z.object({
        file: z.string(),
        // base64 data URL
        fileName: z.string(),
        contentType: z.string()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          storagePut: storagePut2
        } = await import("./storage");
        const base64Data = input.file.replace(/^data:[^;]+;base64,/, "");
        const buffer = Buffer.from(base64Data, "base64");
        const ext = input.fileName.split(".").pop() || "jpg";
        const fileKey = `seo/og-images/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const result = await storagePut2(fileKey, buffer, input.contentType);
        return {
          success: true,
          url: result.url
        };
      })
    }),
    // Get all orders (with search/filter/pagination)
    orders: protectedProcedure.input(z.object({
      page: z.number().default(1),
      limit: z.number().default(20),
      status: z.string().optional(),
      search: z.string().optional(),
      customerId: z.string().regex(/^[1-9]\d{0,9}$/).optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      amountMin: z.number().optional(),
      amountMax: z.number().optional(),
      carrier: z.string().optional(),
      sortBy: z.string().optional(),
      sortOrder: z.enum(["asc", "desc"]).optional(),
      paymentMethod: z.string().optional(),
      bankTransferPending: z.boolean().optional()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallOrders({
        page: input.page,
        limit: input.limit,
        search: input.search,
        status: input.status,
        dateFrom: input.dateFrom,
        dateTo: input.dateTo,
        paymentMethod: input.paymentMethod,
        sortOrder: input.sortOrder,
        customerId: input.customerId
      });
    }),
    // Get order detail (admin - enriched)
    orderById: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()])
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const detail = await adminGetOrderDetail(input.orderId);
      if (!detail) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      return detail;
    }),
    // 장바구니 단위 주문 목록 조회 (관리자)
    getCartGroups: protectedProcedure.input(z.object({
      page: z.number().default(1),
      limit: z.number().default(20),
      status: z.string().optional(),
      search: z.string().optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      paymentMethod: z.string().optional(),
      sortOrder: z.enum(["asc", "desc"]).default("desc")
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      return adminGetCartGroups(input);
    }),
    // 장바구니 그룹 상세 조회 (관리자)
    getCartGroupDetail: protectedProcedure.input(z.object({
      cartGroupId: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      const detail = await adminGetCartGroupDetail(input.cartGroupId);
      if (!detail) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\uC8FC\uBB38\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."
      });
      const {
        getSetting: getSetting2
      } = await import("./db");
      const purchasePointsPercent = parseFloat((await getSetting2("PURCHASE_POINTS_PERCENT")) || "1");
      return {
        ...detail,
        purchasePointsPercent
      };
    }),
    // 송장번호로 배송 이벤트 조회 (관리자 - 모달용)
    getShipmentWithEvents: protectedProcedure.input(z.object({
      trackingNumber: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      const shipment = await getShipmentByTrackingNumber(input.trackingNumber);
      if (!shipment) return {
        shipment: null,
        events: []
      };
      const events2 = await getShipmentEvents(shipment.id);
      return {
        shipment,
        events: events2
      };
    }),
    // 배송추적 캐시 조회 (DB 캐시 우선, 없으면 null)
    getTrackingCached: protectedProcedure.input(z.object({
      trackingNumber: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      const cached = await getTrackingCache(input.trackingNumber);
      return {
        cached
      };
    }),
    // 단일 송장번호 실시간 동기화 (수동 새로고침)
    refreshTrackingCache: protectedProcedure.input(z.object({
      trackingNumber: z.string(),
      carrier: z.string().nullish(),
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]).nullish()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      const result = await syncTrackingCache(input.trackingNumber, input.carrier || "Japan Post");
      const cached = await getTrackingCache(input.trackingNumber);
      return {
        ...result,
        cached
      };
    }),
    // 전체 배송중 송장번호 일괄 동기화 (야간 스케줄러 수동 실행)
    syncAllTrackings: protectedProcedure.mutation(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      const result = await syncAllActiveTrackings();
      return result;
    }),
    // 장바구니 그룹 레벨 송장번호 일괄 업데이트 (관리자)
    updateCartGroupTracking: protectedProcedure.input(z.object({
      cartGroupId: z.string(),
      trackingNumber: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      {
        const __op = await opamallSaveTracking(input.cartGroupId, input.trackingNumber, "Japan Post");
        if (__op.found) return {
          success: true
        };
      }
      const cartGroupOrders = await db.select().from(orders).where(eq(orders.cartGroupId, input.cartGroupId));
      if (cartGroupOrders.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\uC8FC\uBB38\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."
        });
      }
      for (const order of cartGroupOrders) {
        const orderItemsData = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
        for (const item of orderItemsData) {
          const existingShipments = await db.select().from(shipmentsTable).where(and(eq(shipmentsTable.orderId, order.id), eq(shipmentsTable.orderItemId, item.id))).limit(1);
          if (existingShipments.length > 0) {
            await db.update(shipmentsTable).set({
              trackingNumber: input.trackingNumber,
              carrier: null,
              updatedAt: /* @__PURE__ */new Date()
            }).where(eq(shipmentsTable.id, existingShipments[0].id));
          } else {
            await createShipment({
              orderId: order.id,
              orderItemId: item.id,
              trackingNumber: input.trackingNumber,
              carrier: null,
              status: "pending",
              createdAt: /* @__PURE__ */new Date(),
              updatedAt: /* @__PURE__ */new Date()
            });
          }
        }
        if (["pending", "paid", "confirmed"].includes(order.status)) {
          await adminUpdateOrderStatus(order.id, "shipped");
          try {
            const db2 = await getDb();
            if (db2) {
              const userRows = await db2.select().from(users).where(eq(users.id, order.userId)).limit(1);
              if (userRows[0]?.email) {
                sendOrderStatusEmail({
                  customerEmail: userRows[0].email,
                  customerName: userRows[0].nameKanji || userRows[0].name || userRows[0].email.split("@")[0],
                  orderNumber: order.orderNumber,
                  status: "shipped",
                  trackingNumber: input.trackingNumber,
                  carrier: null,
                  reviewLink: void 0
                }).catch(err => console.error("[updateCartGroupTracking] Email failed:", err));
              }
            }
          } catch (emailErr) {
            console.error("[updateCartGroupTracking] Email error:", emailErr);
          }
        }
      }
      return {
        success: true
      };
    }),
    // 선택된 장바구니들의 송장번호 일괄 저장
    bulkSaveCartGroupTracking: protectedProcedure.input(z.object({
      entries: z.array(z.object({
        cartGroupId: z.string(),
        trackingNumber: z.string()
      }))
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      let success = 0;
      let failed = 0;
      for (const entry of input.entries) {
        try {
          const __op = await opamallSaveTracking(entry.cartGroupId, entry.trackingNumber, "Japan Post");
          if (__op.found) {
            success++;
            continue;
          }
          const cartGroupOrders = await db.select().from(orders).where(eq(orders.cartGroupId, entry.cartGroupId));
          if (cartGroupOrders.length === 0) {
            failed++;
            continue;
          }
          for (const order of cartGroupOrders) {
            const orderItemsData = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
            for (const item of orderItemsData) {
              await db.update(orderItems).set({
                itemTrackingNumber: entry.trackingNumber,
                itemShippedAt: /* @__PURE__ */new Date()
              }).where(eq(orderItems.id, item.id));
              const existingShipments = await db.select().from(shipmentsTable).where(and(eq(shipmentsTable.orderId, order.id), eq(shipmentsTable.orderItemId, item.id))).limit(1);
              if (existingShipments.length > 0) {
                await db.update(shipmentsTable).set({
                  trackingNumber: entry.trackingNumber,
                  carrier: null,
                  updatedAt: /* @__PURE__ */new Date()
                }).where(eq(shipmentsTable.id, existingShipments[0].id));
              } else {
                await createShipment({
                  orderId: order.id,
                  orderItemId: item.id,
                  trackingNumber: entry.trackingNumber,
                  carrier: null,
                  status: "pending",
                  createdAt: /* @__PURE__ */new Date(),
                  updatedAt: /* @__PURE__ */new Date()
                });
              }
            }
            if (["pending", "paid", "confirmed"].includes(order.status)) {
              await adminUpdateOrderStatus(order.id, "shipped");
              try {
                const db2 = await getDb();
                if (db2) {
                  const userRows = await db2.select().from(users).where(eq(users.id, order.userId)).limit(1);
                  if (userRows[0]?.email) {
                    sendOrderStatusEmail({
                      customerEmail: userRows[0].email,
                      customerName: userRows[0].nameKanji || userRows[0].name || userRows[0].email.split("@")[0],
                      orderNumber: order.orderNumber,
                      status: "shipped",
                      trackingNumber: entry.trackingNumber,
                      carrier: null,
                      reviewLink: void 0
                    }).catch(err => console.error("[bulkSaveCartGroupTracking] Email failed:", err));
                  }
                }
              } catch (emailErr) {
                console.error("[bulkSaveCartGroupTracking] Email error:", emailErr);
              }
            }
          }
          success++;
        } catch (err) {
          console.error("[bulkSaveCartGroupTracking] Error:", err);
          failed++;
        }
      }
      return {
        success,
        failed
      };
    }),
    // ステータス別注文件数取得
    orderStatusCounts: protectedProcedure.input(z.object({
      customerId: z.string().regex(/^[1-9]\d{0,9}$/).optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const counts = await getOpamallOrderStatusCounts(input?.customerId);
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      return {
        ...counts,
        all: total
      };
    }),
    // Update order status
    updateOrderStatus: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      status: z.enum(["pending", "paid", "confirmed", "shipped", "delivered", "cancelled"]),
      trackingNumber: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await adminUpdateOrderStatus(input.orderId, input.status);
      const shipment = await getShipmentByOrderId(input.orderId);
      if (shipment) {
        const eventTypeMap = {
          pending: "order_placed",
          confirmed: "payment_confirmed",
          shipped: "departed",
          delivered: "delivered",
          cancelled: "failed"
        };
        await addShipmentEvent({
          shipmentId: shipment.id,
          eventType: eventTypeMap[input.status] || "in_transit",
          location: null,
          description: `\u30B9\u30C6\u30FC\u30BF\u30B9\u5909\u66F4: ${input.status}`
        });
      }
      try {
        const order = await getOrderById(input.orderId);
        if (order) {
          const user = await getRegisteredUserById(order.userId);
          if (user) {
            const shipmentInfo = await getShipmentByOrderId(input.orderId);
            const origin = ctx.req.headers.origin || ctx.req.headers.referer || "";
            const items = await getOrderItems(input.orderId);
            const orderItemsWithDetails = items.map(item => ({
              productName: item.productName,
              quantity: item.quantity,
              price: parseFloat(item.subtotal),
              tierName: item.tierName,
              imageUrl: item.productImageUrl
            }));
            const emailStatus = input.status === "paid" ? "bank_transfer_confirmed" : input.status;
            sendOrderStatusEmail({
              customerEmail: user.email,
              customerName: user.nameKanji,
              orderNumber: order.orderNumber,
              status: emailStatus,
              trackingNumber: shipmentInfo?.trackingNumber || order.trackingNumber,
              carrier: shipmentInfo?.carrier,
              estimatedDelivery: shipmentInfo?.estimatedDeliveryDate ? new Date(shipmentInfo.estimatedDeliveryDate).toLocaleDateString("ja-JP") : void 0,
              reviewLink: input.status === "delivered" ? `${origin}/mypage` : void 0,
              orderItems: orderItemsWithDetails,
              totalAmount: parseFloat(order.totalAmount)
            }).catch(err => console.error("[OrderEmail] Background send failed:", err));
            if (input.status === "delivered") {
              const {
                sendDeliveryCompletionEmail: sendDeliveryCompletionEmail2
              } = await import("./_core/emailService");
              const {
                getSetting: getSetting2,
                addPointsToUser: awardPoints
              } = await import("./db");
              const reviewPoints = parseInt((await getSetting2("REVIEW_POINTS")) || "1500");
              let deliveryEarnedPoints = 0;
              let deliveryNewBalance = void 0;
              try {
                const currentPointsEarned = order.pointsEarned || 0;
                if (currentPointsEarned === 0) {
                  const rewardRateStr = await getSetting2("PURCHASE_POINTS_PERCENT");
                  const rewardRate = parseFloat(rewardRateStr || "1");
                  if (rewardRate > 0) {
                    const totalAmt = parseFloat(order.totalAmount);
                    const couponDisc = parseFloat(order.couponDiscount || "0");
                    const pointsUsedAmt = order.pointsUsed || 0;
                    const actualPaid = Math.max(0, totalAmt - couponDisc - pointsUsedAmt);
                    const earnedPoints = Math.floor(actualPaid * (rewardRate / 100));
                    if (earnedPoints > 0) {
                      await awardPoints(order.userId, earnedPoints, `\u8CFC\u5165\u30DD\u30A4\u30F3\u30C8\u9084\u5143 ${rewardRate}% - \u6CE8\u6587\u756A\u53F7: ${order.orderNumber}`, order.id);
                      const db = await getDb();
                      if (db) {
                        await db.update(orders).set({
                          pointsEarned: earnedPoints
                        }).where(eq(orders.id, order.id));
                        const {
                          getUserPoints: getUserPoints3
                        } = await import("./db");
                        const balanceResult = await getUserPoints3(order.userId);
                        deliveryNewBalance = typeof balanceResult === "number" ? balanceResult : void 0;
                      }
                      deliveryEarnedPoints = earnedPoints;
                      console.log(`[PointReward] User ${order.userId} earned ${earnedPoints}pts for order ${order.orderNumber} (rate: ${rewardRate}%)`);
                    }
                  }
                }
              } catch (pointErr) {
                console.error("[PointReward] Failed to award delivery points:", pointErr);
              }
              const dbModule = await import("./db");
              await Promise.all(items.map(item => dbModule.db.update(dbModule.orderItems).set({
                reviewEligible: 1
              }).where(dbModule.eq(dbModule.orderItems.id, item.id))));
              if (user.email) sendDeliveryCompletionEmail2({
                to: user.email,
                userName: buildFullName(user) || user.email || "\u304A\u5BA2\u69D8",
                orderNumber: order.orderNumber,
                orderId: order.id,
                orderItems: items.map(item => ({
                  productId: item.productId,
                  productNameJa: item.productName,
                  productImageUrl: item.productImageUrl,
                  orderItemId: item.id
                })),
                reviewPoints,
                earnedPoints: deliveryEarnedPoints > 0 ? deliveryEarnedPoints : void 0,
                newPointBalance: deliveryNewBalance
              }).catch(err => console.error("[DeliveryEmail] Background send failed:", err));
            }
          }
        }
      } catch (emailErr) {
        console.error("[OrderEmail] Failed to send status email:", emailErr);
      }
      if (input.status === "delivered") {
        try {
          const {
            insertNotification: insertNotification2
          } = await import("./db");
          const deliveredOrder = await getOrderById(input.orderId);
          if (deliveredOrder?.userId) {
            await insertNotification2({
              userId: deliveredOrder.userId,
              type: "order",
              title: "\u5546\u54C1\u304C\u5C4A\u304D\u307E\u3057\u305F\uFF01",
              message: "\u3054\u6CE8\u6587\u306E\u5546\u54C1\u304C\u5C4A\u304D\u307E\u3057\u305F\u3002\u305C\u3072\u30EC\u30D3\u30E5\u30FC\u3092\u304A\u66F8\u304D\u304F\u3060\u3055\u3044\u3002\u30DD\u30A4\u30F3\u30C8\u3082\u7372\u5F97\u3067\u304D\u307E\u3059\uFF01",
              link: `/mypage/orders/${input.orderId}`,
              templateName: "order_delivered"
            });
          }
        } catch (notifErr) {
          console.error("[Notification] Delivery notification failed:", notifErr);
        }
      }
      if (input.status === "delivered") {
        try {
          const order = await getOrderById(input.orderId);
          if (order) {
            const tierResult = await recalculateMembershipTier(order.userId);
            const {
              previousTierId,
              newTierId,
              newTierData,
              upgraded
            } = tierResult;
            if (upgraded && newTierId && newTierData) {
              try {
                const tierDb = await getDb();
                const allTiers = tierDb ? await tierDb.select().from(membershipTiers).orderBy(desc(membershipTiers.minAmount)) : [];
                const previousTier = previousTierId ? allTiers.find(t2 => t2.id === previousTierId) : null;
                const currentUser = tierDb ? await tierDb.select({
                  email: registeredUsers.email,
                  nameKanji: registeredUsers.nameKanji
                }).from(registeredUsers).where(eq(registeredUsers.id, order.userId)).limit(1) : [];
                if (currentUser[0]?.email) {
                  const {
                    sendTierUpgradeEmail: sendTierUpgradeEmail2
                  } = await import("./_core/emailService");
                  sendTierUpgradeEmail2({
                    to: currentUser[0].email,
                    userName: buildFullName(currentUser[0]),
                    previousTierName: previousTier?.name || "\u4E00\u822C",
                    newTierName: newTierData.name,
                    newDiscountRate: parseFloat(newTierData.discountRate),
                    newPointRate: parseFloat(newTierData.pointRate)
                  }).catch(err => console.error("[TierUpgrade] Email send failed:", err));
                }
                try {
                  const {
                    insertNotification: insertNotification2
                  } = await import("./db");
                  await insertNotification2({
                    userId: order.userId,
                    type: "tier",
                    title: `\u4F1A\u54E1\u30E9\u30F3\u30AF\u304C\u300C${newTierData.name}\u300D\u306B\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u3055\u308C\u307E\u3057\u305F\uFF01`,
                    message: `\u304A\u3081\u3067\u3068\u3046\u3054\u3056\u3044\u307E\u3059\uFF01\u4F1A\u54E1\u30E9\u30F3\u30AF\u304C\u300C${previousTier?.name || "\u4E00\u822C"}\u300D\u304B\u3089\u300C${newTierData.name}\u300D\u306B\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u3055\u308C\u307E\u3057\u305F\u3002\u5272\u5F15\u7387 ${parseFloat(newTierData.discountRate)}%\u3001\u30DD\u30A4\u30F3\u30C8\u9084\u5143\u7387 ${parseFloat(newTierData.pointRate)}% \u304C\u9069\u7528\u3055\u308C\u307E\u3059\u3002`,
                    link: "/mypage/membership",
                    templateName: "tier_upgraded",
                    templateVars: {
                      tierName: newTierData.name,
                      previousTier: previousTier?.name || "\u4E00\u822C",
                      discountRate: String(parseFloat(newTierData.discountRate)),
                      pointRate: String(parseFloat(newTierData.pointRate))
                    }
                  });
                } catch (notifErr) {
                  console.error("[Notification] Tier upgrade notification failed:", notifErr);
                }
              } catch (emailErr) {
                console.error("[TierUpgrade] Failed to send upgrade email:", emailErr);
              }
            }
            try {
              const tierDb = await getDb();
              if (tierDb) {
                const deliveredOrdersCount = await tierDb.select({
                  id: orders.id
                }).from(orders).where(and(eq(orders.userId, order.userId), eq(orders.status, "delivered")));
                const userDeliveredCount = deliveredOrdersCount.length;
                if (userDeliveredCount === 1) {
                  try {
                    const firstPurchaseUser = await tierDb.select({
                      email: registeredUsers.email,
                      nameKanji: registeredUsers.nameKanji
                    }).from(registeredUsers).where(eq(registeredUsers.id, order.userId)).limit(1);
                    if (firstPurchaseUser[0]?.email) {
                      const {
                        sendFirstPurchaseCouponEmail: sendFirstPurchaseCouponEmail2
                      } = await import("./_core/emailService");
                      const expiresAt = /* @__PURE__ */new Date();
                      expiresAt.setDate(expiresAt.getDate() + 30);
                      const firstPurchaseCouponCode = `FIRST${order.userId}${Date.now().toString(36).toUpperCase().slice(-4)}`;
                      sendFirstPurchaseCouponEmail2({
                        to: firstPurchaseUser[0].email,
                        userName: firstPurchaseUser[0].nameKanji || firstPurchaseUser[0].email,
                        couponCode: firstPurchaseCouponCode,
                        discountText: "10% OFF",
                        expiresAt
                      }).catch(err => console.error("[Email] First purchase coupon email failed:", err));
                    }
                  } catch (emailErr) {
                    console.error("[Email] Failed to send first purchase coupon email:", emailErr);
                  }
                  const regUser = await tierDb.select({
                    referredBy: registeredUsers.referredBy
                  }).from(registeredUsers).where(eq(registeredUsers.id, order.userId)).limit(1);
                  if (regUser[0]?.referredBy) {
                    const existingReward = await tierDb.select({
                      id: referralRewards.id
                    }).from(referralRewards).where(and(eq(referralRewards.refereeId, order.userId), eq(referralRewards.rewardType, "first_purchase"))).limit(1);
                    if (!existingReward[0]) {
                      const settings = await tierDb.select().from(referralSettings).limit(1);
                      const setting = settings[0];
                      if (setting && setting.isActive) {
                        await tierDb.insert(referralRewards).values({
                          referrerId: regUser[0].referredBy,
                          refereeId: order.userId,
                          rewardType: "first_purchase",
                          referrerReward: setting.purchaseReferrerReward,
                          refereeReward: setting.purchaseRefereeReward,
                          status: "completed",
                          completedAt: /* @__PURE__ */new Date()
                        });
                        const refBalRes = await tierDb.select({
                          bal: sql`COALESCE(SUM(${pointTransactions.amount}), 0)`
                        }).from(pointTransactions).where(eq(pointTransactions.userId, regUser[0].referredBy));
                        const refBal = Number(refBalRes[0]?.bal || 0);
                        await tierDb.insert(pointTransactions).values({
                          userId: regUser[0].referredBy,
                          amount: setting.purchaseReferrerReward,
                          type: "earn",
                          balance: refBal + setting.purchaseReferrerReward,
                          description: "\u304A\u53CB\u9054\u7D39\u4ECB\u5831\u916C\uFF08\u521D\u56DE\u8CFC\u5165\uFF09"
                        });
                        const reeBalRes = await tierDb.select({
                          bal: sql`COALESCE(SUM(${pointTransactions.amount}), 0)`
                        }).from(pointTransactions).where(eq(pointTransactions.userId, order.userId));
                        const reeBal = Number(reeBalRes[0]?.bal || 0);
                        await tierDb.insert(pointTransactions).values({
                          userId: order.userId,
                          amount: setting.purchaseRefereeReward,
                          type: "earn",
                          balance: reeBal + setting.purchaseRefereeReward,
                          description: "\u7D39\u4ECB\u7279\u5178\uFF08\u521D\u56DE\u8CFC\u5165\u30DC\u30FC\u30CA\u30B9\uFF09"
                        });
                      }
                    }
                  }
                }
              }
            } catch (referralErr) {
              console.error("[Referral] First purchase reward failed:", referralErr);
            }
          }
        } catch (tierErr) {
          console.error("[MembershipTier] Failed to recalculate tier:", tierErr);
        }
      }
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        const orderForNotif = await getOrderById(input.orderId);
        if (orderForNotif) {
          const statusLabels = {
            pending: "\u6CE8\u6587\u53D7\u4ED8",
            paid: "\u5165\u91D1\u78BA\u8A8D",
            confirmed: "\u6CE8\u6587\u78BA\u8A8D",
            shipped: "\u767A\u9001\u6E08\u307F",
            delivered: "\u914D\u9054\u5B8C\u4E86",
            cancelled: "\u30AD\u30E3\u30F3\u30BB\u30EB"
          };
          const statusLabel = statusLabels[input.status] || input.status;
          await insertNotification2({
            userId: orderForNotif.userId,
            type: "order",
            title: `\u6CE8\u6587\u30B9\u30C6\u30FC\u30BF\u30B9\u66F4\u65B0: ${statusLabel}`,
            message: `\u6CE8\u6587\u756A\u53F7 ${orderForNotif.orderNumber} \u306E\u30B9\u30C6\u30FC\u30BF\u30B9\u304C\u300C${statusLabel}\u300D\u306B\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002`,
            link: `/mypage/orders/${input.orderId}`,
            templateName: "order_status_update",
            templateVars: {
              orderNumber: orderForNotif.orderNumber,
              status: statusLabel
            }
          });
        }
      } catch (notifErr) {
        console.error("[Notification] Order status notification failed:", notifErr);
      }
      return {
        success: true,
        message: "\u6CE8\u6587\u30B9\u30C6\u30FC\u30BF\u30B9\u304C\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Update tracking numberr
    updateTrackingNumber: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      trackingNumber: z.string(),
      carrier: z.string().default("Japan Post")
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const dbModule = await import("./db");
      const __op = await opamallSaveTracking(input.orderId, input.trackingNumber, input.carrier);
      if (!__op.found) await dbModule.updateShipmentTrackingNumber(input.orderId, input.trackingNumber, input.carrier);
      return {
        success: true,
        message: "\u8FFD\u8DE1\u756A\u53F7\u304C\u4FDD\u5B58\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Update admin notes
    updateAdminNotes: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      notes: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const success = await updateOrderAdminNotes(input.orderId, input.notes);
      if (!success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      return {
        success: true
      };
    }),
    // Bulk update order status
    bulkUpdateStatus: protectedProcedure.input(z.object({
      orderIds: z.array(z.union([z.number(), z.string()])),
      status: z.enum(["pending", "paid", "confirmed", "shipped", "delivered", "cancelled"])
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const result = await bulkUpdateOrderStatus(input.orderIds, input.status);
      const origin = ctx.req.headers.origin || ctx.req.headers.referer || "";
      for (const orderId of input.orderIds) {
        try {
          const order = await getOrderById(orderId);
          if (order) {
            const user = await getRegisteredUserById(order.userId);
            if (user) {
              const shipmentInfo = await getShipmentByOrderId(orderId);
              const bulkEmailStatus = input.status === "paid" ? "bank_transfer_confirmed" : input.status;
              sendOrderStatusEmail({
                customerEmail: user.email,
                customerName: user.nameKanji,
                orderNumber: order.orderNumber,
                status: bulkEmailStatus,
                trackingNumber: shipmentInfo?.trackingNumber || order.trackingNumber,
                carrier: shipmentInfo?.carrier,
                reviewLink: input.status === "delivered" ? `${origin}/mypage` : void 0
              }).catch(err => console.error("[OrderEmail] Bulk email failed:", err));
            }
            if (input.status === "delivered") {
              try {
                const tierResult = await recalculateMembershipTier(order.userId);
                if (tierResult.upgraded && tierResult.newTierData) {
                  const tierDb = await getDb();
                  const allTiers = tierDb ? await tierDb.select().from(membershipTiers).orderBy(desc(membershipTiers.minAmount)) : [];
                  const previousTier = tierResult.previousTierId ? allTiers.find(t2 => t2.id === tierResult.previousTierId) : null;
                  const currentUser = tierDb ? await tierDb.select({
                    email: registeredUsers.email,
                    nameKanji: registeredUsers.nameKanji
                  }).from(registeredUsers).where(eq(registeredUsers.id, order.userId)).limit(1) : [];
                  if (currentUser[0]?.email) {
                    const {
                      sendTierUpgradeEmail: sendTierUpgradeEmail2
                    } = await import("./_core/emailService");
                    sendTierUpgradeEmail2({
                      to: currentUser[0].email,
                      userName: buildFullName(currentUser[0]),
                      previousTierName: previousTier?.name || "\u4E00\u822C",
                      newTierName: tierResult.newTierData.name,
                      newDiscountRate: parseFloat(tierResult.newTierData.discountRate),
                      newPointRate: parseFloat(tierResult.newTierData.pointRate)
                    }).catch(err => console.error("[TierUpgrade] Bulk email failed:", err));
                  }
                  try {
                    const {
                      insertNotification: insertNotification2
                    } = await import("./db");
                    await insertNotification2({
                      userId: order.userId,
                      type: "tier",
                      title: `\u4F1A\u54E1\u30E9\u30F3\u30AF\u304C\u300C${tierResult.newTierData.name}\u300D\u306B\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u3055\u308C\u307E\u3057\u305F\uFF01`,
                      message: `\u304A\u3081\u3067\u3068\u3046\u3054\u3056\u3044\u307E\u3059\uFF01\u4F1A\u54E1\u30E9\u30F3\u30AF\u304C\u300C${previousTier?.name || "\u4E00\u822C"}\u300D\u304B\u3089\u300C${tierResult.newTierData.name}\u300D\u306B\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u3055\u308C\u307E\u3057\u305F\u3002`,
                      link: "/mypage/membership",
                      templateName: "tier_upgraded",
                      templateVars: {
                        tierName: tierResult.newTierData.name,
                        previousTier: previousTier?.name || "\u4E00\u822C"
                      }
                    });
                  } catch (notifErr) {
                    console.error("[Notification] Bulk tier notification failed:", notifErr);
                  }
                }
              } catch (tierErr) {
                console.error("[MembershipTier] Bulk recalculate failed for order", orderId, ":", tierErr);
              }
            }
          }
        } catch (emailErr) {
          console.error("[OrderEmail] Bulk email error:", emailErr);
        }
      }
      return result;
    }),
    // Update shipment info
    updateShipmentInfo: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      carrier: z.string().optional(),
      trackingNumber: z.string().optional(),
      estimatedDelivery: z.string().nullable().optional(),
      currentLocation: z.string().nullable().optional(),
      notes: z.string().nullable().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const success = await adminUpdateShipmentInfo(input.orderId, input);
      if (!success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      return {
        success: true
      };
    }),
    // Update tracking number per order item (inline edit)
    updateItemTracking: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]).optional(),
      orderItemId: z.number(),
      trackingNumber: z.string().nullish(),
      carrier: z.string().nullish()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      if (input.orderId) {
        const __op = await opamallSaveTracking(input.orderId, input.trackingNumber ?? "", input.carrier);
        if (__op.found) return {
          success: true
        };
      }
      const safeCarrier = input.carrier ?? "Japan Post";
      const safeTrackingNumber = input.trackingNumber ?? "";
      let existing = [];
      if (input.orderItemId > 0 && input.orderId) {
        existing = await db.select().from(shipmentsTable).where(and(eq(shipmentsTable.orderId, input.orderId), eq(shipmentsTable.orderItemId, input.orderItemId))).limit(1);
      } else if (input.orderItemId > 0) {
        existing = await db.select().from(shipmentsTable).where(eq(shipmentsTable.orderItemId, input.orderItemId)).limit(1);
      }
      if (existing.length === 0 && input.orderId) {
        existing = await db.select().from(shipmentsTable).where(eq(shipmentsTable.orderId, input.orderId)).orderBy(asc(shipmentsTable.id)).limit(1);
      }
      if (existing.length > 0) {
        await db.update(shipmentsTable).set({
          trackingNumber: safeTrackingNumber,
          carrier: safeCarrier,
          updatedAt: /* @__PURE__ */new Date()
        }).where(eq(shipmentsTable.id, existing[0].id));
      } else if (input.orderId) {
        await createShipment({
          orderId: input.orderId,
          orderItemId: input.orderItemId > 0 ? input.orderItemId : void 0,
          trackingNumber: safeTrackingNumber,
          carrier: safeCarrier,
          status: "pending",
          createdAt: /* @__PURE__ */new Date(),
          updatedAt: /* @__PURE__ */new Date()
        });
      }
      const order = input.orderId ? await getOrderById(input.orderId) : null;
      if (order && ["pending", "paid", "confirmed"].includes(order.status)) {
        await adminUpdateOrderStatus(input.orderId, "shipped");
        try {
          const db2 = await getDb();
          if (db2) {
            const userRows = await db2.select().from(users).where(eq(users.id, order.userId)).limit(1);
            if (userRows[0]?.email) {
              const origin = ctx.req.headers.origin || "https://localhost:3000";
              sendOrderStatusEmail({
                customerEmail: userRows[0].email,
                customerName: userRows[0].nameKanji || userRows[0].name || userRows[0].email.split("@")[0],
                orderNumber: order.orderNumber,
                status: "shipped",
                trackingNumber: safeTrackingNumber,
                carrier: safeCarrier,
                reviewLink: void 0
              }).catch(err => console.error("[updateItemTracking] Email failed:", err));
            }
          }
        } catch (emailErr) {
          console.error("[updateItemTracking] Email error:", emailErr);
        }
      }
      return {
        success: true
      };
    }),
    // Add shipment event (admin)
    addShipmentEvent: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      status: z.string(),
      location: z.string().nullable().optional(),
      description: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const shipment = await getShipmentByOrderId(input.orderId);
      if (!shipment) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u914D\u9001\u60C5\u5831\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      await addShipmentEvent({
        shipmentId: shipment.id,
        eventType: input.status,
        location: input.location || null,
        description: input.description
      });
      return {
        success: true
      };
    }),
    // Bulk update tracking numbers (CSV upload)
    bulkUpdateTracking: protectedProcedure.input(z.object({
      entries: z.array(z.object({
        orderNumber: z.string(),
        trackingNumber: z.string(),
        carrier: z.string().default("Japan Post")
      }))
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const results = [];
      for (const entry of input.entries) {
        try {
          const __op = await opamallSaveTracking(entry.orderNumber, entry.trackingNumber, entry.carrier);
          if (__op.found) {
            results.push({
              orderNumber: entry.orderNumber,
              success: true,
              message: "\u66F4\u65B0\u5B8C\u4E86"
            });
            continue;
          }
          const allOrders = await adminSearchOrders({
            search: entry.orderNumber,
            page: 1,
            limit: 5
          });
          const order = allOrders.orders.find(o => o.orderNumber === entry.orderNumber);
          if (!order) {
            results.push({
              orderNumber: entry.orderNumber,
              success: false,
              message: "\u6CE8\u6587\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093"
            });
            continue;
          }
          await updateShipmentTrackingNumber(order.id, entry.trackingNumber, entry.carrier);
          if (["pending", "paid", "confirmed"].includes(order.status)) {
            await adminUpdateOrderStatus(order.id, "shipped");
          }
          results.push({
            orderNumber: entry.orderNumber,
            success: true,
            message: "\u66F4\u65B0\u5B8C\u4E86"
          });
        } catch (error) {
          results.push({
            orderNumber: entry.orderNumber,
            success: false,
            message: error.message || "\u30A8\u30E9\u30FC"
          });
        }
      }
      const successCount = results.filter(r => r.success).length;
      const failedCount = results.filter(r => !r.success).length;
      return {
        results,
        success: successCount,
        failed: failedCount
      };
    }),
    // 一括銀行振込入金確認
    shippingFees: protectedProcedure.input(z.object({
      orderIds: z.array(z.string().regex(/^\d+$/)).min(1).max(500)
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return liveShop.shippingFees(opamallPool, input.orderIds);
    }),
    bulkUpdateShippingMethod: protectedProcedure.input(z.object({
      orderIds: z.array(z.string().regex(/^\d+$/)).min(1).max(500),
      carrier: z.string().trim().min(1).max(100)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return liveShop.updateShippingMethod(opamallPool, input.orderIds, input.carrier);
    }),
    bulkConfirmBankTransfer: protectedProcedure.input(z.object({
      orderIds: z.array(z.union([z.string().regex(/^\d+$/), z.number().int().safe()])).min(1)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await bulkConfirmBankTransfer(input.orderIds);
    }),
    // Export orders (CSV/Excel data)
    exportOrders: protectedProcedure.input(z.object({
      status: z.string().optional(),
      search: z.string().optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      amountMin: z.number().optional(),
      amountMax: z.number().optional(),
      format: z.enum(["csv", "excel"]).default("csv")
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const data = await adminExportOrders(input);
      return {
        data,
        count: data.length
      };
    }),
    // Order statistics
    orderStatistics: protectedProcedure.input(z.object({
      period: z.enum(["daily", "weekly", "monthly"]).default("daily")
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOrderStatistics(input.period);
    }),
    // Get all users
    users: protectedProcedure.input(z.object({
      page: z.number().default(1),
      limit: z.number().default(50),
      search: z.string().optional(),
      searchType: z.enum(["all", "id", "name", "email", "phone"]).default("all"),
      lastNameKatakana: z.string().optional(),
      firstNameKatakana: z.string().optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      tierFilter: z.string().regex(/^(all|none|[0-9]+)$/).optional()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallUsers({
        page: input.page,
        limit: input.limit,
        search: input.search,
        tierFilter: input.tierFilter
      });
    }),
    updateUser: protectedProcedure.input(z.object({
      id: z.number(),
      nameKanji: z.string().optional(),
      nameHiragana: z.string().optional(),
      lastNameKanji: z.string().optional(),
      firstNameKanji: z.string().optional(),
      lastNameKatakana: z.string().optional(),
      firstNameKatakana: z.string().optional(),
      nickname: z.string().optional(),
      phone: z.string().optional(),
      email: z.string().optional(),
      role: z.enum(["user", "admin"]).optional(),
      points: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        id,
        ...data
      } = input;
      const updateData = {
        updatedAt: /* @__PURE__ */new Date()
      };
      if (data.nameKanji !== void 0) updateData.nameKanji = data.nameKanji;
      if (data.nameHiragana !== void 0) updateData.nameHiragana = data.nameHiragana;
      if (data.lastNameKanji !== void 0) updateData.lastNameKanji = data.lastNameKanji;
      if (data.firstNameKanji !== void 0) updateData.firstNameKanji = data.firstNameKanji;
      if (data.lastNameKatakana !== void 0) updateData.lastNameKatakana = data.lastNameKatakana;
      if (data.firstNameKatakana !== void 0) updateData.firstNameKatakana = data.firstNameKatakana;
      if (data.nickname !== void 0) updateData.nickname = data.nickname;
      if (data.phone !== void 0) updateData.phone = data.phone;
      if (data.role !== void 0) updateData.role = data.role;
      if (data.points !== void 0) updateData.points = data.points;
      const beforeResult = await db.select().from(registeredUsers).where(eq(registeredUsers.id, id)).limit(1);
      const before = beforeResult[0];
      await db.update(registeredUsers).set(updateData).where(eq(registeredUsers.id, id));
      const result = await db.select().from(registeredUsers).where(eq(registeredUsers.id, id)).limit(1);
      if (before) {
        const fieldLabels = {
          lastNameKanji: "\u59D3\uFF08\u6F22\u5B57\uFF09",
          firstNameKanji: "\u540D\uFF08\u6F22\u5B57\uFF09",
          lastNameKatakana: "\u30BB\u30A4\uFF08\u30AB\u30BF\u30AB\u30CA\uFF09",
          firstNameKatakana: "\u30E1\u30A4\uFF08\u30AB\u30BF\u30AB\u30CA\uFF09",
          nickname: "\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0",
          email: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9",
          phone: "\u96FB\u8A71\u756A\u53F7",
          role: "\u6A29\u9650",
          points: "\u30DD\u30A4\u30F3\u30C8"
        };
        const changes = [];
        for (const [key, label] of Object.entries(fieldLabels)) {
          if (data[key] !== void 0) {
            const oldVal = before[key] ?? "";
            const newVal = data[key];
            if (String(oldVal) !== String(newVal)) {
              changes.push(`${label}: "${oldVal}" \u2192 "${newVal}"`);
            }
          }
        }
        if (changes.length > 0) {
          const adminName = ctx.user.name || ctx.user.email || "\u7BA1\u7406\u8005";
          const noteText = `[\u4F1A\u54E1\u60C5\u5831\u4FEE\u6B63] ${adminName} (${(/* @__PURE__ */new Date()).toLocaleString("ja-JP")})
${changes.join("\n")}`;
          await createCustomerNote(id, ctx.user.id, noteText).catch(() => null);
        }
      }
      return result[0];
    }),
    updateCustomerProfile: protectedProcedure.input(z.object({
      id: z.number().int().positive(),
      nameKatakana: z.string().trim().min(1).max(255),
      phone: z.string().trim().max(255).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "관리자 권한이 필요합니다."
        });
      }
      const customer = await liveShop.updateNativeCustomerProfile(opamallPool, input);
      if (!customer) throw new TRPCError({
        code: "NOT_FOUND",
        message: "회원을 찾을 수 없습니다."
      });
      return {
        success: true,
        customer
      };
    }),
    // Get customer detail (orders, inquiries, reviews)
    // Get customer addresses (admin)
    getCustomerAddresses: protectedProcedure.input(z.object({
      userId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      let actionsUserId = input.userId;
      if (db) {
        const openId = `email_${input.userId}`;
        const [userRow] = await db.select({
          id: users.id
        }).from(users).where(eq(users.openId, openId)).limit(1);
        if (userRow) actionsUserId = userRow.id;
      }
      return getUserAddresses(actionsUserId);
    }),
    customerDetail: protectedProcedure.input(z.object({
      userId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getCustomerDetail(input.userId);
    }),
    // Get customer order statistics
    customerStats: protectedProcedure.input(z.object({
      userId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getCustomerOrderStats(input.userId);
    }),
    // Customer notes CRUD
    getCustomerNotes: protectedProcedure.input(z.object({
      customerId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getCustomerNotes(input.customerId);
    }),
    createCustomerNote: protectedProcedure.input(z.object({
      customerId: z.number(),
      note: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return createCustomerNote(input.customerId, ctx.user.id, input.note);
    }),
    updateCustomerNote: protectedProcedure.input(z.object({
      id: z.number(),
      note: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return updateCustomerNote(input.id, input.note);
    }),
    deleteCustomerNote: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return deleteCustomerNote(input.id);
    }),
    // Quick actions: Issue coupon to customer
    issueCouponToCustomer: protectedProcedure.input(z.object({
      customerId: z.number(),
      code: z.string(),
      discountType: z.enum(["percentage", "fixed"]),
      discountValue: z.number(),
      expiresAt: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database connection failed"
      });
      await db.insert(coupons).values({
        code: input.code,
        nameJa: `\u304A\u5BA2\u69D8\u5C02\u7528\u30AF\u30FC\u30DD\u30F3`,
        discountType: input.discountType,
        discountValue: input.discountValue.toString(),
        minOrderAmount: "0.00",
        maxDiscountAmount: null,
        maxUses: 1,
        maxUsesPerUser: 1,
        currentUses: 0,
        expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
        isActive: true,
        createdAt: /* @__PURE__ */new Date(),
        updatedAt: /* @__PURE__ */new Date()
      });
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        const discountText = input.discountType === "percentage" ? `${input.discountValue}% OFF` : `${input.discountValue}\u5186\u5F15\u304D`;
        await insertNotification2({
          userId: input.customerId,
          type: "coupon",
          title: "\u30AF\u30FC\u30DD\u30F3\u304C\u767A\u884C\u3055\u308C\u307E\u3057\u305F\uFF01",
          message: `${discountText}\u30AF\u30FC\u30DD\u30F3\uFF08\u30B3\u30FC\u30C9\uFF1A${input.code}\uFF09\u304C\u767A\u884C\u3055\u308C\u307E\u3057\u305F\u3002${input.expiresAt ? `\u6709\u52B9\u671F\u9650\uFF1A${new Date(input.expiresAt).toLocaleDateString("ja-JP")}` : ""}`,
          link: "/mypage/coupons",
          templateName: "coupon_issued",
          templateVars: {
            code: input.code,
            discount: discountText
          }
        });
      } catch (notifErr) {
        console.error("[Notification] Coupon issued notification failed:", notifErr);
      }
      return {
        success: true,
        message: "\u30AF\u30FC\u30DD\u30F3\u304C\u767A\u884C\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Quick actions: Award points to customer
    awardPointsToCustomer: protectedProcedure.input(z.object({
      customerId: z.number(),
      points: z.number(),
      description: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database connection failed"
      });
      const [currentUser] = await db.select({
        points: registeredUsers.points
      }).from(registeredUsers).where(eq(registeredUsers.id, input.customerId)).limit(1);
      if (!currentUser) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u30E6\u30FC\u30B6\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
      });
      const newBalance = (currentUser.points || 0) + input.points;
      await db.update(registeredUsers).set({
        points: newBalance
      }).where(eq(registeredUsers.id, input.customerId));
      await db.insert(pointTransactions).values({
        userId: input.customerId,
        amount: input.points,
        balance: newBalance,
        type: "admin_add",
        description: input.description,
        createdAt: /* @__PURE__ */new Date()
      });
      try {
        const [customerInfo] = await db.select({
          email: registeredUsers.email,
          nameKanji: registeredUsers.nameKanji
        }).from(registeredUsers).where(eq(registeredUsers.id, input.customerId)).limit(1);
        if (customerInfo?.email) {
          const {
            sendPointsEarnedEmail: sendPointsEarnedEmail2
          } = await import("./_core/emailService");
          sendPointsEarnedEmail2({
            to: customerInfo.email,
            userName: customerInfo.nameKanji || customerInfo.email,
            earnedPoints: input.points,
            totalPoints: newBalance,
            reason: input.description || "\u7BA1\u7406\u8005\u306B\u3088\u308B\u30DD\u30A4\u30F3\u30C8\u4ED8\u4E0E"
          }).catch(err => console.error("[Email] Points earned email failed:", err));
        }
      } catch (emailErr) {
        console.error("[Email] Failed to send points earned email:", emailErr);
      }
      try {
        const {
          insertNotification: insertNotification2
        } = await import("./db");
        await insertNotification2({
          userId: input.customerId,
          type: "point",
          title: `${input.points > 0 ? "\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F" : "\u30DD\u30A4\u30F3\u30C8\u304C\u8ABF\u6574\u3055\u308C\u307E\u3057\u305F"}`,
          message: `${Math.abs(input.points)}\u30DD\u30A4\u30F3\u30C8\u304C${input.points > 0 ? "\u4ED8\u4E0E" : "\u8ABF\u6574"}\u3055\u308C\u307E\u3057\u305F\u3002\u7406\u7531\uFF1A${input.description}`,
          link: "/mypage/points",
          templateName: "point_adjusted",
          templateVars: {
            points: String(Math.abs(input.points)),
            reason: input.description
          }
        });
      } catch (notifErr) {
        console.error("[Notification] Admin points notification failed:", notifErr);
      }
      return {
        success: true,
        message: "\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F\u3002"
      };
      ;
    }),
    // 管理者: お客様へ直接メール送信
    sendEmailToCustomer: protectedProcedure.input(z.object({
      customerId: z.number(),
      subject: z.string().min(1),
      content: z.string().min(1)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database connection failed"
      });
      const [customer] = await db.select({
        email: registeredUsers.email,
        nameKanji: registeredUsers.nameKanji
      }).from(registeredUsers).where(eq(registeredUsers.id, input.customerId)).limit(1);
      if (!customer?.email) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u304A\u5BA2\u69D8\u306E\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      const {
        sendCustomEmailToCustomer: sendCustomEmailToCustomer2
      } = await import("./_core/emailService");
      const result = await sendCustomEmailToCustomer2({
        to: customer.email,
        userName: buildFullName(customer),
        subject: input.subject,
        content: input.content
      });
      if (!result.success) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: result.error || "\u30E1\u30FC\u30EB\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
        });
      }
      return {
        success: true,
        message: "\u30E1\u30FC\u30EB\u304C\u9001\u4FE1\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // 관리자: 회원 탈퇴 처리 (소프트 삭제)
    withdrawUser: protectedProcedure.input(z.object({
      userId: z.number(),
      reason: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const [user] = await db.select({
        id: registeredUsers.id,
        email: registeredUsers.email,
        isWithdrawn: registeredUsers.isWithdrawn
      }).from(registeredUsers).where(eq(registeredUsers.id, input.userId)).limit(1);
      if (!user) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u4F1A\u54E1\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
      });
      if (user.isWithdrawn) throw new TRPCError({
        code: "BAD_REQUEST",
        message: "\u65E2\u306B\u9000\u4F1A\u6E08\u307F\u306E\u4F1A\u54E1\u3067\u3059\u3002"
      });
      await db.update(registeredUsers).set({
        isWithdrawn: true,
        withdrawnAt: /* @__PURE__ */new Date(),
        withdrawReason: input.reason || null
      }).where(eq(registeredUsers.id, input.userId));
      const adminName = ctx.user.name || ctx.user.email || "\u7BA1\u7406\u8005";
      const reasonNote = input.reason ? ` \uC0AC\uC720: ${input.reason}` : "";
      await createCustomerNote(input.userId, ctx.user.id, `[\u9000\u4F1A\u51E6\u7406] ${adminName} (${(/* @__PURE__ */new Date()).toLocaleString("ja-JP")}) \u306B\u3088\u308A\u9000\u4F1A\u51E6\u7406\u3055\u308C\u307E\u3057\u305F\u3002${reasonNote}`).catch(() => null);
      return {
        success: true,
        message: "\u9000\u4F1A\u51E6\u7406\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002"
      };
    }),
    // 관리자: 탈퇴 회원 복원
    restoreUser: protectedProcedure.input(z.object({
      userId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const [user] = await db.select({
        id: registeredUsers.id,
        isWithdrawn: registeredUsers.isWithdrawn
      }).from(registeredUsers).where(eq(registeredUsers.id, input.userId)).limit(1);
      if (!user) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u4F1A\u54E1\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
      });
      if (!user.isWithdrawn) throw new TRPCError({
        code: "BAD_REQUEST",
        message: "\u9000\u4F1A\u6E08\u307F\u3067\u306F\u306A\u3044\u4F1A\u54E1\u3067\u3059\u3002"
      });
      await db.update(registeredUsers).set({
        isWithdrawn: false,
        withdrawnAt: null,
        withdrawReason: null
      }).where(eq(registeredUsers.id, input.userId));
      const adminName = ctx.user.name || ctx.user.email || "\u7BA1\u7406\u8005";
      await createCustomerNote(input.userId, ctx.user.id, `[\u9000\u4F1A\u5FA9\u5143] ${adminName} (${(/* @__PURE__ */new Date()).toLocaleString("ja-JP")}) \u306B\u3088\u308A\u9000\u4F1A\u304C\u53D6\u308A\u6D88\u3055\u308C\u307E\u3057\u305F\u3002`).catch(() => null);
      return {
        success: true,
        message: "\u9000\u4F1A\u304C\u53D6\u308A\u6D88\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // 관리자: 탈퇴 회원 목록 조회
    withdrawnUsers: protectedProcedure.input(z.object({
      page: z.number().default(1),
      limit: z.number().default(50),
      search: z.string().optional()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) return {
        users: [],
        total: 0
      };
      const conditions = [eq(registeredUsers.isWithdrawn, true)];
      if (input.search && input.search.trim()) {
        const s = `%${input.search.trim()}%`;
        conditions.push(or(like(registeredUsers.email, s), like(registeredUsers.nameKanji, s), like(registeredUsers.phone, s)));
      }
      const where = and(...conditions);
      const offset = (input.page - 1) * input.limit;
      const [rows, countRows] = await Promise.all([db.select().from(registeredUsers).where(where).orderBy(desc(registeredUsers.withdrawnAt)).limit(input.limit).offset(offset), db.select({
        count: sql`count(*)`
      }).from(registeredUsers).where(where)]);
      return {
        users: rows,
        total: Number(countRows[0]?.count ?? 0)
      };
    }),
    // Bulk member management: points, tier change
    bulkMemberAction: protectedProcedure.input(z.object({
      userIds: z.array(z.number()),
      action: z.enum(["add_points", "deduct_points", "change_tier"]),
      value: z.number(),
      // points amount or tier id
      description: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      let successCount = 0;
      if (input.action === "add_points" || input.action === "deduct_points") {
        for (const userId of input.userIds) {
          const [currentUser] = await db.select({
            points: registeredUsers.points
          }).from(registeredUsers).where(eq(registeredUsers.id, userId)).limit(1);
          if (!currentUser) continue;
          const amount = input.action === "add_points" ? input.value : -input.value;
          const newBalance = (currentUser.points || 0) + amount;
          await db.update(registeredUsers).set({
            points: newBalance
          }).where(eq(registeredUsers.id, userId));
          await db.insert(pointTransactions).values({
            userId,
            amount,
            balance: newBalance,
            type: input.action === "add_points" ? "admin_add" : "admin_deduct",
            description: input.description || `\u4E00\u62EC${input.action === "add_points" ? "\u4ED8\u4E0E" : "\u6E1B\u7B97"}`
          });
          successCount++;
        }
      } else if (input.action === "change_tier") {
        await db.update(registeredUsers).set({
          membershipTierId: input.value,
          tierUpdatedAt: /* @__PURE__ */new Date()
        }).where(sql`${registeredUsers.id} IN (${sql.join(input.userIds.map(id => sql`${id}`), sql`,`)})`);
        successCount = input.userIds.length;
      }
      return {
        success: true,
        message: `${successCount}\u540D\u306E\u4F1A\u54E1\u306B\u51E6\u7406\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002`
      };
    }),
    // Export members as CSV
    exportMembersCSV: protectedProcedure.input(z.object({
      tierFilter: z.string().optional()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      let query = db.select({
        id: registeredUsers.id,
        email: registeredUsers.email,
        nameKanji: registeredUsers.nameKanji,
        nameHiragana: registeredUsers.nameHiragana,
        phone: registeredUsers.phone,
        gender: registeredUsers.gender,
        membershipTierId: registeredUsers.membershipTierId,
        totalPurchaseAmount: registeredUsers.totalPurchaseAmount,
        referralCode: registeredUsers.referralCode,
        createdAt: registeredUsers.createdAt
      }).from(registeredUsers);
      if (input.tierFilter && input.tierFilter !== "all") {
        if (input.tierFilter === "none") {
          query = query.where(isNull(registeredUsers.membershipTierId));
        } else {
          query = query.where(eq(registeredUsers.membershipTierId, parseInt(input.tierFilter)));
        }
      }
      const members = await query;
      const tiers = await db.select().from(membershipTiers);
      const tierMap = new Map(tiers.map(t2 => [t2.id, t2.name]));
      const header = "ID,\u30E1\u30FC\u30EB,\u6C0F\u540D(\u6F22\u5B57),\u6C0F\u540D(\u30D2\u30E9\u30AC\u30CA),\u96FB\u8A71\u756A\u53F7,\u6027\u5225,\u4F1A\u54E1\u30E9\u30F3\u30AF,\u7D2F\u8A08\u8CFC\u5165\u984D,\u7D39\u4ECB\u30B3\u30FC\u30C9,\u767B\u9332\u65E5";
      const rows = members.map(m => [m.id, m.email, m.nameKanji || "", m.nameHiragana || "", m.phone || "", m.gender || "", tierMap.get(m.membershipTierId ?? 0) || "\u4E00\u822C", m.totalPurchaseAmount, m.referralCode || "", m.createdAt ? new Date(m.createdAt).toISOString().split("T")[0] : ""].map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));
      return {
        csv: [header, ...rows].join("\n"),
        count: members.length
      };
    }),
    // Email notification settings
    getEmailSettings: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const emailSettingKeys = ["EMAIL_REGISTER_COMPLETE", "EMAIL_PASSWORD_CHANGED", "EMAIL_PROFILE_UPDATED", "EMAIL_TIER_UPGRADE", "EMAIL_DORMANT_ACCOUNT", "EMAIL_WITHDRAWAL_COMPLETE", "EMAIL_ORDER_CONFIRMED", "EMAIL_ORDER_SHIPPED", "EMAIL_ORDER_DELIVERED", "EMAIL_ORDER_CANCELLED", "EMAIL_REFUND_COMPLETE", "EMAIL_BANK_TRANSFER_REMINDER", "EMAIL_ADMIN_NEW_ORDER", "EMAIL_INQUIRY_REPLIED", "EMAIL_QA_ANSWERED", "EMAIL_REVIEW_APPROVED", "EMAIL_REVIEW_REJECTED", "EMAIL_REVIEW_POINTS", "EMAIL_COUPON_ISSUED", "EMAIL_COUPON_EXPIRING", "EMAIL_BIRTHDAY_COUPON", "EMAIL_FIRST_PURCHASE_COUPON", "EMAIL_POINTS_EARNED", "EMAIL_POINTS_EXPIRING", "EMAIL_EVENT_STARTED", "EMAIL_EVENT_ENDING_SOON", "EMAIL_EVENT_WINNER", "EMAIL_NEW_PRODUCT", "EMAIL_PRICE_DROP", "EMAIL_RESTOCK", "EMAIL_NEWSLETTER"];
      const results = await Promise.all(emailSettingKeys.map(async key => {
        const {
          getSetting: getSetting2
        } = await import("./db");
        const value = await getSetting2(key);
        return {
          key,
          value: value ?? "true"
        };
      }));
      return results;
    }),
    updateEmailSetting: protectedProcedure.input(z.object({
      key: z.string(),
      value: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        upsertSiteSetting: upsertSiteSetting2
      } = await import("./db");
      await upsertSiteSetting2(input.key, input.value);
      return {
        success: true
      };
    }),
    // Create categoryry
    createCategory: protectedProcedure.input(z.object({
      name: z.string(),
      nameJa: z.string(),
      slug: z.string(),
      description: z.string().optional(),
      descriptionJa: z.string().optional(),
      imageUrl: z.string().optional(),
      sortOrder: z.number().default(0)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await createCategory(input);
      return {
        success: true,
        message: "\u30AB\u30C6\u30B4\u30EA\u304C\u4F5C\u6210\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Update category
    updateCategory: protectedProcedure.input(z.object({
      id: z.number(),
      name: z.string().optional(),
      nameJa: z.string().optional(),
      slug: z.string().optional(),
      description: z.string().optional(),
      descriptionJa: z.string().optional(),
      imageUrl: z.string().optional(),
      sortOrder: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        id,
        ...data
      } = input;
      await updateCategory(id, data);
      return {
        success: true,
        message: "\u30AB\u30C6\u30B4\u30EA\u304C\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Update category sort orders (bulk)
    updateCategorySortOrders: protectedProcedure.input(z.object({
      orders: z.array(z.object({
        id: z.number(),
        sortOrder: z.number()
      }))
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "DB unavailable"
      });
      await Promise.all(input.orders.map(({
        id,
        sortOrder
      }) => db.update(categories).set({
        sortOrder
      }).where(eq(categories.id, id))));
      return {
        success: true,
        count: input.orders.length
      };
    }),
    // Delete category
    deleteCategory: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await deleteCategory(input.id);
      return {
        success: true,
        message: "\u30AB\u30C6\u30B4\u30EA\u304C\u524A\u9664\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Get all banners (admin)
    banners: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getAllBanners();
    }),
    // Create banner
    createBanner: protectedProcedure.input(z.object({
      title: z.string(),
      titleJa: z.string(),
      imageUrl: z.string(),
      linkUrl: z.string().optional().nullable(),
      isActive: z.boolean().default(true),
      sortOrder: z.number().default(0),
      bannerType: z.enum(["main", "sidebar_top", "sidebar_bottom"]).default("main"),
      startDate: z.string().optional().nullable(),
      endDate: z.string().optional().nullable()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        startDate,
        endDate,
        ...rest
      } = input;
      await createBanner({
        ...rest,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null
      });
      cacheInvalidate("banner");
      return {
        success: true,
        message: "\u30D0\u30CA\u30FC\u304C\u4F5C\u6210\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Update banner
    updateBanner: protectedProcedure.input(z.object({
      id: z.number(),
      title: z.string().optional(),
      titleJa: z.string().optional(),
      imageUrl: z.string().optional(),
      linkUrl: z.string().optional().nullable(),
      isActive: z.boolean().optional(),
      sortOrder: z.number().optional(),
      bannerType: z.enum(["main", "sidebar_top", "sidebar_bottom"]).optional(),
      startDate: z.string().optional().nullable(),
      endDate: z.string().optional().nullable()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        id,
        startDate,
        endDate,
        ...rest
      } = input;
      await updateBanner(id, {
        ...rest,
        startDate: startDate !== void 0 ? startDate ? new Date(startDate) : null : void 0,
        endDate: endDate !== void 0 ? endDate ? new Date(endDate) : null : void 0
      });
      cacheInvalidate("banner");
      return {
        success: true,
        message: "\u30D0\u30CA\u30FC\u304C\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Delete banner
    deleteBanner: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await deleteBanner(input.id);
      cacheInvalidate("banner");
      return {
        success: true,
        message: "\u30D0\u30CA\u30FC\u304C\u524A\u9664\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Upload banner image (base64 → S3)
    uploadBannerImage: protectedProcedure.input(z.object({
      file: z.string(),
      // base64 data URL
      fileName: z.string(),
      contentType: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      try {
        const result = await liveShop.uploadImage(input.file, "banners");
        return {
          success: true,
          url: result.url
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `\u30D0\u30CA\u30FC\u753B\u50CF\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u5931\u6557: ${error.message}`
        });
      }
    }),
    // Create product
    createProduct: protectedProcedure.input(z.object({
      name: z.string(),
      nameJa: z.string(),
      categoryId: z.number(),
      price: z.number(),
      // 円 (JPY) - integer only
      originalPrice: z.number().optional(),
      // 円 (JPY) - integer only
      description: z.string().optional(),
      descriptionJa: z.string().optional(),
      imageUrl: z.string().optional(),
      imageUrls: z.string().optional(),
      // JSON array of image URLs
      isTimeSale: z.boolean().default(false),
      isMonthlySale: z.boolean().default(false),
      inStock: z.boolean().default(true),
      isVisible: z.boolean().optional(),
      stock: z.number().optional(),
      // Product details
      activeIngredient: z.string().optional(),
      activeIngredientJa: z.string().optional(),
      volume: z.string().optional(),
      brand: z.string().optional(),
      brandJa: z.string().optional(),
      shippingFrom: z.string().optional(),
      deliveryDays: z.string().optional(),
      usageMethod: z.string().optional(),
      usageMethodJa: z.string().optional(),
      sideEffects: z.string().optional(),
      sideEffectsJa: z.string().optional(),
      precautions: z.string().optional(),
      precautionsJa: z.string().optional(),
      contraindications: z.string().optional(),
      contraindicationsJa: z.string().optional(),
      setPricing: z.string().optional(),
      // JSON array of set pricing
      pointsPercent: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const product = await adminCreateProduct({
        ...input,
        rating: "0",
        reviewCount: 0
      });
      if (!product) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\u5546\u54C1\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
        });
      }
      cacheInvalidate("product");
      cacheInvalidate("category");
      return {
        success: true,
        product
      };
    }),
    // Update product
    updateProduct: protectedProcedure.input(z.object({
      id: z.number(),
      name: z.string().optional(),
      nameJa: z.string().optional(),
      categoryId: z.number().optional(),
      categoryIds: z.array(z.number()).max(3).optional(),
      // 最大3カテゴリ
      price: z.number().optional(),
      // 円 (JPY) - integer only
      originalPrice: z.number().optional(),
      // 円 (JPY) - integer only
      description: z.string().optional(),
      descriptionJa: z.string().optional(),
      imageUrl: z.string().optional(),
      imageUrls: z.string().optional(),
      // JSON array of image URLs
      isTimeSale: z.boolean().optional(),
      isMonthlySale: z.boolean().optional(),
      // Product details
      activeIngredient: z.string().optional(),
      activeIngredientJa: z.string().optional(),
      volume: z.string().optional(),
      brand: z.string().optional(),
      brandJa: z.string().optional(),
      shippingFrom: z.string().optional(),
      deliveryDays: z.string().optional(),
      usageMethod: z.string().optional(),
      usageMethodJa: z.string().optional(),
      sideEffects: z.string().optional(),
      sideEffectsJa: z.string().optional(),
      precautions: z.string().optional(),
      precautionsJa: z.string().optional(),
      contraindications: z.string().optional(),
      contraindicationsJa: z.string().optional(),
      setPricing: z.string().optional(),
      // JSON array of set pricing
      pointsPercent: z.number().optional(),
      stock: z.number().optional(),
      trackInventory: z.boolean().optional(),
      searchTags: z.string().optional(),
      productContent: z.string().optional(),
      isActive: z.boolean().optional(),
      isHit: z.boolean().optional(),
      isRecommended: z.boolean().optional(),
      isNew: z.boolean().optional(),
      isPopular: z.boolean().optional(),
      isDiscount: z.boolean().optional(),
      couponExcluded: z.boolean().optional(),
      isVisible: z.boolean().optional(),
      sortOrder: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        id: productId,
        categoryIds,
        ...data
      } = input;
      const updateData = {
        ...data
      };
      if (categoryIds !== void 0) {
        updateData.categoryIds = JSON.stringify(categoryIds);
      }
      const oldProduct = await getProductById(productId);
      await updateProduct(productId, updateData);
      cacheInvalidate("product");
      try {
        const changedFields = Object.keys(data).filter(k => {
          const oldVal = oldProduct?.[k];
          const newVal = data[k];
          return oldVal !== newVal;
        });
        const oldValues = {};
        const newValues = {};
        for (const field of changedFields) {
          oldValues[field] = oldProduct?.[field];
          newValues[field] = data[field];
        }
        const adminName = ctx.user.name || ctx.user.email || String(ctx.user.id);
        await createProductAuditLog({
          productId,
          productName: oldProduct?.name || oldProduct?.nameJa || String(productId),
          adminId: ctx.user.id,
          adminName,
          action: "update",
          changedFields,
          oldValues,
          newValues
        });
      } catch (auditErr) {
        console.warn("[Audit] Failed to save product audit log:", auditErr);
      }
      return {
        success: true,
        message: "\u5546\u54C1\u304C\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Delete product
    deleteProduct: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await deleteProduct(input.id);
      cacheInvalidate("product");
      return {
        success: true,
        message: "\u5546\u54C1\u304C\u524A\u9664\u3055\u308C\u307E\u3057\u305F\u3002"
      };
    }),
    // Get product sales info
    getSalesInfo: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await getOrCreateProductSalesInfo(input.productId);
    }),
    // Update product sales info
    updateSalesInfo: protectedProcedure.input(z.object({
      productId: z.number(),
      cost: z.string().optional().nullable(),
      marginPercent: z.string().optional().nullable(),
      timeSaleStartAt: z.date().optional().nullable(),
      timeSaleEndAt: z.date().optional().nullable(),
      timeSaleDiscountPercent: z.number().optional(),
      monthlySaleDiscountPercent: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        productId,
        ...data
      } = input;
      const result = await updateProductSalesInfo(productId, data);
      cacheInvalidate("product");
      return {
        success: !!result,
        data: result
      };
    }),
    // Get sales info
    getProductSalesInfo: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await getOrCreateProductSalesInfo(input.productId);
    }),
    // Update SEO metadata
    updateSeoMetadata: protectedProcedure.input(z.object({
      productId: z.number(),
      metaTitle: z.string().optional().nullable(),
      metaDescription: z.string().optional().nullable(),
      keywords: z.string().optional().nullable(),
      urlSlug: z.string().optional().nullable(),
      ogTitle: z.string().optional().nullable(),
      ogDescription: z.string().optional().nullable(),
      ogImageUrl: z.string().optional().nullable()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        productId,
        metaTitle,
        ogImageUrl,
        ...rest
      } = input;
      const dbData = {
        ...rest,
        ogImage: ogImageUrl
      };
      const result = await updateProductSeoMetadata(productId, dbData);
      cacheInvalidate("product");
      return {
        success: !!result,
        data: result
      };
    }),
    // Get SEO metadata
    getProductSeoMetadata: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await getOrCreateProductSeoMetadata(input.productId);
    }),
    // Update products.seoTitle / seoDescription / seoImage directly
    updateProductSeoFields: protectedProcedure.input(z.object({
      productId: z.number(),
      seoTitle: z.string().optional().nullable(),
      seoDescription: z.string().optional().nullable(),
      seoImage: z.string().optional().nullable()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        productId,
        ...fields
      } = input;
      const updateData = {};
      if (fields.seoTitle !== void 0) updateData.seoTitle = fields.seoTitle;
      if (fields.seoDescription !== void 0) updateData.seoDescription = fields.seoDescription;
      if (fields.seoImage !== void 0) updateData.seoImage = fields.seoImage;
      if (Object.keys(updateData).length === 0) return {
        success: true
      };
      await db.update(products).set(updateData).where(eq(products.id, productId));
      cacheInvalidate("product");
      return {
        success: true
      };
    }),
    // Get products.seoTitle / seoDescription / seoImage
    getProductSeoFields: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) return null;
      const rows = await db.select({
        seoTitle: products.seoTitle,
        seoDescription: products.seoDescription,
        seoImage: products.seoImage
      }).from(products).where(eq(products.id, input.productId)).limit(1);
      return rows[0] || null;
    }),
    // Update shipping info
    updateShippingInfo: protectedProcedure.input(z.object({
      productId: z.number(),
      weight: z.string().optional().nullable(),
      width: z.string().optional().nullable(),
      height: z.string().optional().nullable(),
      depth: z.string().optional().nullable(),
      shippingFee: z.string().optional().nullable(),
      freeShippingThreshold: z.string().optional().nullable(),
      supplierName: z.string().optional().nullable(),
      supplierContact: z.string().optional().nullable()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        productId,
        shippingFee,
        freeShippingThreshold,
        supplierName,
        supplierContact,
        ...rest
      } = input;
      const dbData = {
        ...rest,
        shippingCost: shippingFee
      };
      const result = await updateProductShippingInfo(productId, dbData);
      cacheInvalidate("product");
      return {
        success: !!result,
        data: result
      };
    }),
    // Get shipping info
    getProductShippingInfo: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await getOrCreateProductShippingInfo(input.productId);
    }),
    // Add promotion code
    addPromotionCode: protectedProcedure.input(z.object({
      productId: z.number(),
      code: z.string(),
      discountPercent: z.number().min(0).max(100),
      maxUses: z.number().optional(),
      expiresAt: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const expiresAt = input.expiresAt ? new Date(input.expiresAt) : void 0;
      const result = await createPromotionCode(input.productId, input.code, input.discountPercent, input.maxUses, expiresAt);
      return {
        success: !!result,
        data: result
      };
    }),
    // Get promotion codes
    getProductPromotionCodes: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await getProductPromotionCodes(input.productId);
    }),
    // Adjust stock with history
    adjustStock: protectedProcedure.input(z.object({
      productId: z.number(),
      newStock: z.number().min(0),
      reason: z.string(),
      notes: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        addStockHistory: addStockHistory2
      } = await import("./db");
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const [product] = await db.select().from(products).where(eq(products.id, input.productId));
      if (!product) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u5546\u54C1\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
      });
      const previousStock = product.stock || 0;
      await db.update(products).set({
        stock: input.newStock
      }).where(eq(products.id, input.productId));
      await addStockHistory2(input.productId, previousStock, input.newStock, input.reason, void 0, input.notes);
      cacheInvalidate("product");
      return {
        success: true,
        previousStock,
        newStock: input.newStock
      };
    }),
    // Get stock history
    getStockHistory: protectedProcedure.input(z.object({
      productId: z.number(),
      limit: z.number().optional()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await getStockHistory(input.productId, input.limit || 50);
    }),
    // Update related products
    updateRelatedProductsList: protectedProcedure.input(z.object({
      productId: z.number(),
      relatedProductIds: z.array(z.object({
        id: z.number(),
        sortOrder: z.number()
      }))
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await updateRelatedProducts(input.productId, input.relatedProductIds);
      return {
        success: true
      };
    }),
    // Get manual related products for admin
    getManualRelatedProducts: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await getManualRelatedProducts(input.productId);
    }),
    // AI suggest related products based on product name/description
    aiSuggestRelatedProducts: protectedProcedure.input(z.object({
      productId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        getProductById: getProductById3,
        adminGetAllProducts: adminGetAllProducts3,
        updateRelatedProducts: updateRP
      } = await import("./db");
      const {
        invokeLLM: invokeLLM2
      } = await import("./_core/llm");
      const product = await getProductById3(input.productId);
      if (!product) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u5546\u54C1\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
      });
      const allProducts = await adminGetAllProducts3();
      const candidates = allProducts.filter(p => p.id !== input.productId).slice(0, 100);
      const candidateList = candidates.map(p => `ID:${p.id} | ${p.nameJa || ""} | ${p.name || ""} | \u30AB\u30C6\u30B4\u30EA:${p.categoryId}`).join("\n");
      const prompt = `\u4EE5\u4E0B\u306E\u5546\u54C1\u306B\u95A2\u9023\u3059\u308B\u5546\u54C1\u30926\u3064\u63A8\u85A6\u3057\u3066\u304F\u3060\u3055\u3044\u3002

\u57FA\u6E96\u5546\u54C1:
- \u540D\u524D(\u65E5\u672C\u8A9E): ${product.nameJa || ""}
- \u540D\u524D(\u82F1\u8A9E): ${product.name || ""}
- \u8AAC\u660E: ${(product.description || "").substring(0, 200)}
- \u30AB\u30C6\u30B4\u30EAID: ${product.categoryId}

\u5019\u88DC\u5546\u54C1\u30EA\u30B9\u30C8:
${candidateList}

\u4E0A\u8A18\u5019\u88DC\u5546\u54C1\u306E\u4E2D\u304B\u3089\u6700\u3082\u95A2\u9023\u5EA6\u306E\u9AD8\u30446\u3064\u306EID\u306E\u307FJSON\u914D\u5217\u3067\u8FD4\u3057\u3066\u304F\u3060\u3055\u3044\u3002
\u4F8B: [123, 456, 789, 101, 202, 303]`;
      const response = await invokeLLM2({
        messages: [{
          role: "system",
          content: "\u3042\u306A\u305F\u306F\u65E5\u672C\u306E\u533B\u85AC\u54C1\u30FB\u5065\u5EB7\u98DF\u54C1\u306E\u5C02\u9580\u5BB6\u3067\u3059\u3002\u6210\u5206\u30FB\u52B9\u80FD\u30FB\u4F7F\u7528\u76EE\u7684\u304C\u985E\u4F3C\u3059\u308B\u95A2\u9023\u5546\u54C1\u3092\u63A8\u85A6\u3057\u307E\u3059\u3002"
        }, {
          role: "user",
          content: prompt
        }],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "related_product_ids",
            strict: true,
            schema: {
              type: "object",
              properties: {
                ids: {
                  type: "array",
                  items: {
                    type: "number"
                  },
                  description: "\u95A2\u9023\u5546\u54C1ID\u914D\u5217"
                }
              },
              required: ["ids"],
              additionalProperties: false
            }
          }
        }
      });
      const rawContent = response?.choices?.[0]?.message?.content;
      const content = typeof rawContent === "string" ? rawContent : JSON.stringify(rawContent || {});
      let suggestedIds = [];
      try {
        const parsed = JSON.parse(content || "{}");
        suggestedIds = (parsed.ids || []).filter(id => candidates.some(p => p.id === id)).slice(0, 6);
      } catch {
        suggestedIds = [];
      }
      if (suggestedIds.length > 0) {
        await updateRP(input.productId, suggestedIds.map((id, i) => ({
          id,
          sortOrder: i
        })));
      }
      return {
        suggestedIds,
        count: suggestedIds.length
      };
    }),
    // Add single related product
    addRelatedProduct: protectedProcedure.input(z.object({
      productId: z.number(),
      relatedProductId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const existing = await getManualRelatedProducts(input.productId);
      const alreadyExists = existing.some(p => p.id === input.relatedProductId);
      if (alreadyExists) return {
        success: true,
        message: "\u3059\u3067\u306B\u767B\u9332\u6E08\u307F\u306E\u95A2\u9023\u5546\u54C1\u3067\u3059\u3002"
      };
      const newList = [...existing.map((p, i) => ({
        id: p.id,
        sortOrder: i
      })), {
        id: input.relatedProductId,
        sortOrder: existing.length
      }];
      await updateRelatedProducts(input.productId, newList);
      return {
        success: true
      };
    }),
    // Remove single related product
    removeRelatedProduct: protectedProcedure.input(z.object({
      productId: z.number(),
      relatedProductId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const existing = await getManualRelatedProducts(input.productId);
      const newList = existing.filter(p => p.id !== input.relatedProductId).map((p, i) => ({
        id: p.id,
        sortOrder: i
      }));
      await updateRelatedProducts(input.productId, newList);
      return {
        success: true
      };
    }),
    // Get price tiers for a product (まとめ買い)
    getPriceTiers: adminProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      input
    }) => {
      const {
        getProductPriceTiers: getProductPriceTiers2
      } = await import("./db");
      return await getProductPriceTiers2(input.productId);
    }),
    // Upsert price tiers (bulk save)
    upsertPriceTiers: adminProcedure.input(z.object({
      productId: z.number(),
      tiers: z.array(z.object({
        id: z.number().optional(),
        quantity: z.number().min(1),
        unitPrice: z.string(),
        totalPrice: z.string(),
        discountPercent: z.number().min(0).max(100),
        stock: z.number().min(0).default(0),
        isPopular: z.boolean(),
        isActive: z.boolean(),
        sortOrder: z.number()
      }))
    })).mutation(async ({
      input
    }) => {
      const {
        upsertPriceTiers: upsertPriceTiers2
      } = await import("./db");
      const result = await upsertPriceTiers2(input.productId, input.tiers);
      return {
        success: result.length > 0 || input.tiers.length === 0,
        data: result
      };
    }),
    // Delete a single price tier
    deletePriceTier: adminProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      input
    }) => {
      const {
        deletePriceTier: deletePriceTier2
      } = await import("./db");
      const success = await deletePriceTier2(input.id);
      return {
        success
      };
    }),
    // Update user role
    updateUserRole: protectedProcedure.input(z.object({
      userId: z.number(),
      role: z.enum(["user", "admin"])
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3002"
        });
      }
      await db.update(registeredUsers).set({
        role: input.role
      }).where(eq(registeredUsers.id, input.userId));
      return {
        success: true
      };
    }),
    uploadEventImage: protectedProcedure.input(z.object({
      file: z.instanceof(Buffer),
      fileName: z.string(),
      contentType: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      try {
        const {
          storagePut: storagePut2
        } = await import("./storage");
        const fileKey = `events/${Date.now()}-${input.fileName}`;
        const result = await storagePut2(fileKey, input.file, input.contentType);
        return {
          success: true,
          url: result.url,
          key: result.key
        };
      } catch (error) {
        console.error("Image upload error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Image upload failed: ${error.message}`
        });
      }
    }),
    uploadProductImages: protectedProcedure.input(z.object({
      productId: z.number(),
      images: z.array(z.object({
        file: z.instanceof(Buffer),
        fileName: z.string(),
        contentType: z.string()
      }))
    })).mutation(async ({
      input,
      ctx
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      try {
        const {
          storagePut: storagePut2
        } = await import("./storage");
        const {
          updateProductImages: updateProductImages2
        } = await import("./db");
        const uploadedUrls = [];
        for (const image of input.images) {
          const fileKey = `products/${input.productId}/${Date.now()}-${image.fileName}`;
          const result = await storagePut2(fileKey, image.file, image.contentType);
          uploadedUrls.push(result.url);
        }
        await updateProductImages2(input.productId, uploadedUrls);
        cacheInvalidate("product");
        return {
          success: true,
          urls: uploadedUrls
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Image upload failed: ${error.message}`
        });
      }
    }),
    getProductImages: publicProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      input
    }) => {
      try {
        const {
          getProductImages: getProductImages2
        } = await import("./db");
        return await getProductImages2(input.productId);
      } catch (error) {
        console.error("Failed to get product images:", error);
        return [];
      }
    }),
    getRelatedProducts: publicProcedure.input(z.object({
      productId: z.number(),
      limit: z.number().optional()
    })).query(async ({
      input
    }) => {
      try {
        const {
          getRelatedProducts: getRelatedProducts2
        } = await import("./db");
        return await getRelatedProducts2(input.productId, input.limit || 4);
      } catch (error) {
        console.error("Failed to get related products:", error);
        return [];
      }
    }),
    // Product image upload (base64)
    uploadProductImage: protectedProcedure.input(z.object({
      productId: z.number(),
      fileName: z.string().min(1),
      fileData: z.string(),
      // base64 encoded
      contentType: z.string().default("image/jpeg")
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      try {
        const buffer = Buffer.from(input.fileData, "base64");
        const randomSuffix = Math.random().toString(36).substring(2, 8);
        const baseKey = `products/${input.productId}/${Date.now()}-${randomSuffix}`;
        let optimizedData = null;
        try {
          const {
            optimizeImage: optimizeImage2,
            getWebPFileKey: getWebPFileKey2
          } = await import("./imageOptimizer");
          optimizedData = await optimizeImage2(buffer);
          const [originalResult, mediumResult, thumbResult] = await Promise.all([storagePut(`${baseKey}.webp`, optimizedData.original.buffer, "image/webp"), storagePut(`${baseKey}-md.webp`, optimizedData.medium.buffer, "image/webp"), storagePut(`${baseKey}-thumb.webp`, optimizedData.thumbnail.buffer, "image/webp")]);
          const existingImages = await getProductImageOrder(input.productId);
          const maxSortOrder = existingImages.length > 0 ? Math.max(...existingImages.map(img => img.sortOrder)) : -1;
          const isFirstImage = existingImages.length === 0;
          const {
            productImageOrder: productImageOrder2
          } = await import("../drizzle/schema");
          const {
            getDb: getDb2
          } = await import("./db");
          const dbInstance = await getDb2();
          if (dbInstance) {
            await dbInstance.insert(productImageOrder2).values({
              productId: input.productId,
              imageUrl: originalResult.url,
              imageUrlMedium: mediumResult.url,
              imageUrlThumb: thumbResult.url,
              blurDataUrl: optimizedData.blurDataUrl,
              sortOrder: maxSortOrder + 1,
              isThumbnail: isFirstImage,
              width: optimizedData.metadata.originalWidth,
              height: optimizedData.metadata.originalHeight,
              fileSize: optimizedData.metadata.originalSize,
              optimized: true
            });
          }
          return {
            url: originalResult.url,
            key: originalResult.key,
            urlMedium: mediumResult.url,
            urlThumb: thumbResult.url,
            blurDataUrl: optimizedData.blurDataUrl,
            optimized: true,
            success: true
          };
        } catch (optimizeError) {
          console.warn("Image optimization failed, uploading original:", optimizeError);
          const fileKey = `${baseKey}-${input.fileName}`;
          const {
            url,
            key
          } = await storagePut(fileKey, buffer, input.contentType);
          const existingImages = await getProductImageOrder(input.productId);
          const maxSortOrder = existingImages.length > 0 ? Math.max(...existingImages.map(img => img.sortOrder)) : -1;
          const isFirstImage = existingImages.length === 0;
          const {
            productImageOrder: productImageOrder2
          } = await import("../drizzle/schema");
          const {
            getDb: getDb2
          } = await import("./db");
          const dbInstance = await getDb2();
          if (dbInstance) {
            await dbInstance.insert(productImageOrder2).values({
              productId: input.productId,
              imageUrl: url,
              sortOrder: maxSortOrder + 1,
              isThumbnail: isFirstImage,
              optimized: false
            });
          }
          return {
            url,
            key,
            optimized: false,
            success: true
          };
        }
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: error instanceof Error ? error.message : "Upload failed"
        });
      }
    }),
    // Get product image order
    getProductImageOrder: publicProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      input
    }) => {
      try {
        return await getProductImageOrder(input.productId);
      } catch (error) {
        console.error("Failed to get product image order:", error);
        return [];
      }
    }),
    // Update product image order
    updateProductImageOrder: protectedProcedure.input(z.object({
      productId: z.number(),
      images: z.array(z.object({
        imageUrl: z.string(),
        sortOrder: z.number(),
        isThumbnail: z.boolean()
      }))
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      try {
        const {
          updateImageOrder: updateImageOrder2
        } = await import("./db");
        const result = await updateImageOrder2(input.productId, input.images);
        const thumbnailImage = input.images.find(img => img.isThumbnail);
        if (thumbnailImage) {
          const db = await getDb();
          if (db) {
            await db.update(products).set({
              imageUrl: thumbnailImage.imageUrl
            }).where(eq(products.id, input.productId));
            const currentRows = await db.select({
              seoImage: products.seoImage
            }).from(products).where(eq(products.id, input.productId)).limit(1);
            const currentSeoImage = currentRows[0]?.seoImage || "";
            if (!currentSeoImage || currentSeoImage.trim() === "") {
              await db.update(products).set({
                seoImage: thumbnailImage.imageUrl
              }).where(eq(products.id, input.productId));
            }
          }
        }
        cacheInvalidate("product");
        return {
          success: true,
          data: result
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Failed to update image order: ${error.message}`
        });
      }
    }),
    // Delete product image
    deleteProductImage: protectedProcedure.input(z.object({
      productId: z.number(),
      imageUrl: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      try {
        const {
          deleteProductImage: deleteProductImage2
        } = await import("./db");
        await deleteProductImage2(input.productId, input.imageUrl);
        cacheInvalidate("product");
        return {
          success: true
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Failed to delete image: ${error.message}`
        });
      }
    }),
    // Optimize existing images (batch)
    optimizeExistingImages: protectedProcedure.input(z.object({
      productId: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      try {
        const {
          productImageOrder: productImageOrder2
        } = await import("../drizzle/schema");
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        let query = db.select().from(productImageOrder2).where(or(eq(productImageOrder2.optimized, false), isNull(productImageOrder2.optimized)));
        if (input.productId) {
          query = db.select().from(productImageOrder2).where(and(eq(productImageOrder2.productId, input.productId), or(eq(productImageOrder2.optimized, false), isNull(productImageOrder2.optimized))));
        }
        const unoptimizedImages = await query;
        if (unoptimizedImages.length === 0) {
          return {
            success: true,
            optimized: 0,
            total: 0,
            message: "No images to optimize"
          };
        }
        const {
          optimizeImage: optimizeImage2
        } = await import("./imageOptimizer");
        let optimizedCount = 0;
        const errors = [];
        for (const img of unoptimizedImages) {
          try {
            const response = await fetch(img.imageUrl);
            if (!response.ok) {
              errors.push(`Failed to fetch image ${img.id}: ${response.status}`);
              continue;
            }
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            const optimizedData = await optimizeImage2(buffer);
            const randomSuffix = Math.random().toString(36).substring(2, 8);
            const baseKey = `products/${img.productId}/opt-${Date.now()}-${randomSuffix}`;
            const [originalResult, mediumResult, thumbResult] = await Promise.all([storagePut(`${baseKey}.webp`, optimizedData.original.buffer, "image/webp"), storagePut(`${baseKey}-md.webp`, optimizedData.medium.buffer, "image/webp"), storagePut(`${baseKey}-thumb.webp`, optimizedData.thumbnail.buffer, "image/webp")]);
            await db.update(productImageOrder2).set({
              imageUrl: originalResult.url,
              imageUrlMedium: mediumResult.url,
              imageUrlThumb: thumbResult.url,
              blurDataUrl: optimizedData.blurDataUrl,
              width: optimizedData.metadata.originalWidth,
              height: optimizedData.metadata.originalHeight,
              fileSize: optimizedData.metadata.originalSize,
              optimized: true
            }).where(eq(productImageOrder2.id, img.id));
            optimizedCount++;
          } catch (imgError) {
            errors.push(`Image ${img.id}: ${imgError.message}`);
          }
        }
        return {
          success: true,
          optimized: optimizedCount,
          total: unoptimizedImages.length,
          errors: errors.length > 0 ? errors : void 0
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: error instanceof Error ? error.message : "Optimization failed"
        });
      }
    }),
    // Send retry payment email
    sendRetryPaymentEmail: protectedProcedure.input(z.object({
      checkoutSessionId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        getCheckoutSessionById: getCheckoutSessionById2
      } = await import("./db");
      const {
        createRetryPaymentLink: createRetryPaymentLink2
      } = await import("./stripe");
      const {
        sendRetryPaymentEmail: sendRetryPaymentEmail2
      } = await import("./_core/emailService");
      const checkoutSession = await getCheckoutSessionById2(input.checkoutSessionId);
      if (!checkoutSession) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u6C7A\u6E08\u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (checkoutSession.status !== "failed") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u5931\u6557\u3057\u305F\u6C7A\u6E08\u306E\u307F\u518D\u8A66\u884C\u30E1\u30FC\u30EB\u3092\u9001\u4FE1\u3067\u304D\u307E\u3059\u3002"
        });
      }
      const origin = process.env.VITE_APP_URL || "https://3000-i9vfm549vzsxm7lk7zain-9771d71b.sg1.manus.computer";
      const {
        url
      } = await createRetryPaymentLink2({
        checkoutSession,
        origin
      });
      const result = await sendRetryPaymentEmail2({
        to: checkoutSession.userEmail,
        customerName: checkoutSession.shippingName,
        orderAmount: `${Number(checkoutSession.totalAmount).toLocaleString()}\u5186`,
        retryPaymentUrl: url,
        failureReason: checkoutSession.failureReason || void 0
      });
      if (!result.success) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: result.error || "\u30E1\u30FC\u30EB\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
        });
      }
      return {
        success: true,
        message: "\u518D\u6C7A\u6E08\u30E1\u30FC\u30EB\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002"
      };
    }),
    // AI検索タグ自動生成
    generateSearchTags: protectedProcedure.input(z.object({
      name: z.string(),
      nameJa: z.string().optional(),
      description: z.string().optional(),
      descriptionJa: z.string().optional(),
      currentTags: z.string().optional(),
      count: z.number().default(10)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        invokeLLM: invokeLLM2
      } = await import("./_core/llm");
      const cleanHtml = html => html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
      const prompt = `\u3042\u306A\u305F\u306F\u65E5\u672C\u306E\u533B\u85AC\u54C1\u30FB\u5065\u5EB7\u98DF\u54C1\u30B7\u30E7\u30C3\u30D4\u30F3\u30B0\u30E2\u30FC\u30EB\u306E\u5546\u54C1\u691C\u7D22\u6700\u9069\u5316\u306E\u5C02\u9580\u5BB6\u3067\u3059\u3002
\u4EE5\u4E0B\u306E\u5546\u54C1\u60C5\u5831\u3092\u5143\u306B\u3001\u691C\u7D22\u30BF\u30B0\u3092\u751F\u6210\u3057\u3066\u304F\u3060\u3055\u3044\u3002

\u5546\u54C1\u540D(\u97D3\u56FD\u8A9E): ${input.name}
\u5546\u54C1\u540D(\u65E5\u672C\u8A9E): ${input.nameJa || ""}
\u5546\u54C1\u8AAC\u660E: ${input.description ? cleanHtml(input.description) : ""}
\u8AAC\u660E(\u65E5\u672C\u8A9E): ${input.descriptionJa ? cleanHtml(input.descriptionJa) : ""}
\u65E2\u5B58\u30BF\u30B0: ${input.currentTags || "\u306A\u3057"}

\u8981\u4EF6:
- \u5FC5\u305A\u65E5\u672C\u8A9E\u306E\u307F\u306E\u30BF\u30B0\u3092\u751F\u6210\u3059\u308B\uFF08\u97D3\u56FD\u8A9E\u30BF\u30B0\u306F\u4E0D\u8981\uFF09
- \u5404\u30BF\u30B0\u306F#\u3067\u59CB\u307E\u308B\u30CF\u30C3\u30B7\u30E5\u30BF\u30B0\u5F62\u5F0F\uFF08\u4F8B: #ED\u6CBB\u7642\u3001#\u30D0\u30A4\u30A2\u30B0\u30E9\u3001#\u7537\u6027\u5065\u5EB7\uFF09
- \u75C7\u72B6\u3001\u6210\u5206\u3001\u52B9\u80FD\u3001\u30D6\u30E9\u30F3\u30C9\u3001\u30AB\u30C6\u30B4\u30EA\u306A\u3069\u591A\u89D2\u7684\u306A\u89B3\u70B9\u304B\u3089\u751F\u6210
- \u30E6\u30FC\u30B6\u30FC\u304C\u5B9F\u969B\u306B\u691C\u7D22\u3059\u308B\u3053\u3068\u304C\u591A\u3044\u30AD\u30FC\u30EF\u30FC\u30C9\u3092\u4F18\u5148
- \u65E2\u5B58\u30BF\u30B0\u3068\u91CD\u8907\u3057\u306A\u3044\u65B0\u3057\u3044\u30BF\u30B0\u3092\u542B\u3081\u308B
- \u5185\u5BB9\u304C\u5C11\u306A\u3044\u5834\u5408\u306F\u7121\u7406\u306B\u6570\u3092\u5897\u3084\u3055\u306A\u304F\u3066\u3088\u3044\uFF08\u5185\u5BB9\u306B\u5408\u3063\u305F\u9069\u5207\u306A\u6570\u3067\u53EF\uFF09
- \u5FC5\u305AJSON\u914D\u5217\u5F62\u5F0F\u306E\u307F\u3067\u5FDC\u7B54: ["#\u30BF\u30B01", "#\u30BF\u30B02", ...]`;
      const result = await invokeLLM2({
        messages: [{
          role: "system",
          content: "\u3042\u306A\u305F\u306F\u65E5\u672C\u306E\u533B\u85AC\u54C1\u30B7\u30E7\u30C3\u30D4\u30F3\u30B0\u30E2\u30FC\u30EBSEO\u306E\u5C02\u9580\u5BB6\u3067\u3059\u3002\u65E5\u672C\u8A9E\u30BF\u30B0\u306E\u307FJSON\u914D\u5217\u5F62\u5F0F\u3067\u8FD4\u7B54\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
        }, {
          role: "user",
          content: prompt
        }],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "search_tags",
            strict: true,
            schema: {
              type: "object",
              properties: {
                tags: {
                  type: "array",
                  items: {
                    type: "string"
                  },
                  description: "\u751F\u6210\u3055\u308C\u305F\u691C\u7D22\u30BF\u30B0\u914D\u5217"
                }
              },
              required: ["tags"],
              additionalProperties: false
            }
          }
        }
      });
      const rawContent = result.choices?.[0]?.message?.content;
      if (!rawContent) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "AI\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
      });
      const content = typeof rawContent === "string" ? rawContent : JSON.stringify(rawContent);
      let tags = [];
      try {
        const parsed = JSON.parse(content);
        tags = Array.isArray(parsed) ? parsed : parsed.tags || [];
      } catch {
        tags = content.split(/[\n,]/).map(t2 => t2.trim()).filter(t2 => t2.startsWith("#"));
      }
      return {
        success: true,
        tags: tags.slice(0, input.count)
      };
    }),
    generateProductContent: protectedProcedure.input(z.object({
      name: z.string(),
      nameJa: z.string().optional(),
      description: z.string().optional(),
      descriptionJa: z.string().optional(),
      ingredients: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        invokeLLM: invokeLLM2
      } = await import("./_core/llm");
      const cleanHtml = html => html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
      const prompt = `\u3042\u306A\u305F\u306F\u65E5\u672C\u306E\u533B\u85AC\u54C1\u30FB\u5065\u5EB7\u98DF\u54C1\u30B7\u30E7\u30C3\u30D4\u30F3\u30B0\u30E2\u30FC\u30EB\u306E\u5546\u54C1\u8AAC\u660E\u6587\u8A18\u8005\u3067\u3059\u3002
\u4EE5\u4E0B\u306E\u5546\u54C1\u60C5\u5831\u3092\u5143\u306B\u3001\u8A73\u7D30\u306A\u5546\u54C1\u8AAC\u660E\u3092HTML\u5F62\u5F0F\u3067\u4F5C\u6210\u3057\u3066\u304F\u3060\u3055\u3044\u3002

\u5546\u54C1\u540D(\u97D3\u56FD\u8A9E): ${input.name}
\u5546\u54C1\u540D(\u65E5\u672C\u8A9E): ${input.nameJa || ""}
\u7C21\u5358\u306A\u8AAC\u660E: ${input.description ? cleanHtml(input.description) : ""}
\u8AAC\u660E(\u65E5\u672C\u8A9E): ${input.descriptionJa ? cleanHtml(input.descriptionJa) : ""}
\u6210\u5206\u30FB\u7279\u5FB4: ${input.ingredients || ""}

\u8981\u4EF6:
- \u5FC5\u305A\u65E5\u672C\u8A9E\u306E\u307F\u3067\u4F5C\u6210\u3059\u308B
- HTML\u30BF\u30B0\u306E\u307F\u4F7F\u7528\uFF08h2, h3, p, ul, li, strong, em\u306E\u307F\u8A31\u53EF\uFF09
- \u69CB\u6210: \u5546\u54C1\u6982\u8981 \u2192 \u3053\u306E\u3088\u3046\u306A\u65B9\u306B\u304A\u3059\u3059\u3081 \u2192 \u4E3B\u306A\u52B9\u679C\u30FB\u7279\u5FB4 \u2192 \u6210\u5206\u30FB\u898F\u683C(\u5224\u660E\u3057\u3066\u3044\u308B\u5834\u5408)
- \u5546\u54C1\u306E\u5B9F\u969B\u306E\u52B9\u679C\uFF08\u907F\u598A\u3001ED\u6CBB\u7642\u3001\u80B2\u6BDB\u7B49\uFF09\u3092\u5177\u4F53\u7684\u306B\u8A18\u8F09\u3059\u308B
- \u5185\u5BB9\u304C\u5C11\u306A\u3044\u5834\u5408\u306F\u7121\u7406\u306B\u5897\u3084\u3055\u306A\u304F\u3066\u3088\u3044
- JSON\u3067\u5C01\u3058\u305A\u3001\u7D14\u7C8B\u306AHTML\u6587\u5B57\u5217\u306E\u307F\u3067\u8FD4\u7B54\u3059\u308B`;
      const result = await invokeLLM2({
        messages: [{
          role: "system",
          content: "\u3042\u306A\u305F\u306F\u65E5\u672C\u306E\u533B\u85AC\u54C1EC\u30B5\u30A4\u30C8\u306E\u5546\u54C1\u8AAC\u660E\u30E9\u30A4\u30BF\u30FC\u3067\u3059\u3002HTML\u5F62\u5F0F\u306E\u5546\u54C1\u8AAC\u660E\u6587\u306E\u307F\u8FD4\u7B54\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u30DE\u30FC\u30AF\u30C0\u30A6\u30F3\u3084JSON\u306F\u4E0D\u8981\u3067\u3059\u3002"
        }, {
          role: "user",
          content: prompt
        }]
      });
      const rawContent = result.choices?.[0]?.message?.content;
      if (!rawContent) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "AI\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
      });
      const contentStr = typeof rawContent === "string" ? rawContent : JSON.stringify(rawContent);
      const cleanedContent = contentStr.replace(/^```html\n?/i, "").replace(/^```\n?/i, "").replace(/\n?```$/i, "").trim();
      return {
        success: true,
        html: cleanedContent
      };
    }),
    // Bulk update product isActive / isSoldOut
    bulkUpdateProductStatus: protectedProcedure.input(z.object({
      ids: z.array(z.number()).min(1),
      isActive: z.boolean().optional(),
      isSoldOut: z.boolean().optional(),
      isHit: z.boolean().optional(),
      isRecommended: z.boolean().optional(),
      isNew: z.boolean().optional(),
      isDiscount: z.boolean().optional(),
      isPopular: z.boolean().optional(),
      isVisible: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const updateData = {};
      if (input.isActive !== void 0) updateData.isActive = input.isActive;
      if (input.isSoldOut !== void 0) updateData.stock = input.isSoldOut ? 0 : 9999;
      if (input.isHit !== void 0) updateData.isHit = input.isHit;
      if (input.isRecommended !== void 0) updateData.isRecommended = input.isRecommended;
      if (input.isNew !== void 0) updateData.isNew = input.isNew;
      if (input.isDiscount !== void 0) updateData.isDiscount = input.isDiscount;
      if (input.isPopular !== void 0) updateData.isPopular = input.isPopular;
      if (input.isVisible !== void 0) updateData.isVisible = input.isVisible;
      if (Object.keys(updateData).length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u5909\u66F4\u3059\u308B\u5024\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      await Promise.all(input.ids.map(id => updateProduct(id, updateData)));
      return {
        success: true,
        count: input.ids.length
      };
    }),
    // 전체 상품 순위 조회 (순위 관리 페이지용)
    getAllProductRankings: protectedProcedure.input(z.object({
      search: z.string().optional(),
      categoryId: z.number().nullable().optional()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "DB unavailable"
      });
      const conditions = [];
      if (input.search && input.search.trim() !== "") {
        const searchTerm = `%${input.search.trim()}%`;
        conditions.push(or(sql`${products.nameJa} LIKE ${searchTerm}`, sql`${products.name} LIKE ${searchTerm}`));
      }
      if (input.categoryId != null) {
        conditions.push(eq(products.categoryId, input.categoryId));
      }
      const whereClause = conditions.length > 0 ? and(...conditions) : void 0;
      const productList = whereClause ? await db.select().from(products).where(whereClause).orderBy(asc(products.sortOrder)) : await db.select().from(products).orderBy(asc(products.sortOrder));
      const withImages = await mergeProductThumbnails(productList);
      return withImages.map(p => ({
        id: p.id,
        name: p.name,
        nameJa: p.nameJa,
        sortOrder: p.sortOrder,
        categoryId: p.categoryId,
        isActive: p.isVisible,
        price: p.price,
        thumbnailUrl: p.thumbnailUrl ?? null
      }));
    }),
    // 商品順序一括保存 (ドラッグ＆ドロップ結果)
    updateProductSortOrders: protectedProcedure.input(z.object({
      orders: z.array(z.object({
        id: z.number(),
        sortOrder: z.number()
      }))
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "DB unavailable"
      });
      await Promise.all(input.orders.map(({
        id,
        sortOrder
      }) => db.update(products).set({
        sortOrder
      }).where(eq(products.id, id))));
      const cacheKeys = ["product:popular", "product:newArrivals", "product:timeSale", "product:monthlySale", "product:hitProducts:10", "product:hitProducts:6", "product:recommended:12", "product:recommended:9", "product:recommended:6", "product:weeklyBest:6", "product:weeklyBest:10", "product:todayBest:10", "product:todayBest:6"];
      cacheKeys.forEach(key => cacheInvalidate(key));
      const updatedIds = input.orders.map(o => o.id);
      if (updatedIds.length > 0) {
        const productRows = await db.select({
          categoryId: products.categoryId
        }).from(products).where(inArray(products.id, updatedIds));
        const categoryIds = Array.from(new Set(productRows.map(r => r.categoryId).filter(Boolean)));
        const sortOptions = ["newest", "oldest", "price_asc", "price_desc", "rating", "popular"];
        const pageSizes = [30, 50, 100, 200];
        for (const catId of categoryIds) {
          for (const sort of sortOptions) {
            for (const size of pageSizes) {
              cacheInvalidate(`category:${catId}:products:${sort}:${size}:0`);
            }
          }
        }
      }
      return {
        success: true
      };
    }),
    // Inquiry managementtt
    inquiries: router({
      translateReply: protectedProcedure.input(z.object({
        content: z.string().trim().min(1).max(6000)
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (ctx.user?.role !== "admin") throw new TRPCError({
          code: "FORBIDDEN",
          message: "관리자 권한이 필요합니다."
        });
        try {
          const {
            invokeLLM: translateModel
          } = await import("./_core/llm");
          return await liveShop.translatePrivateReply(input.content, translateModel);
        } catch {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "일본어 번역에 실패했습니다. 원문은 유지됩니다. 잠시 후 다시 시도해주세요."
          });
        }
      }),
      // Get all inquiries with user info
      getAll: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const getAllInquiries2 = () => liveShop.privateInquiries(opamallPool),
          getInquiryComments2 = id => liveShop.privateReplies(opamallPool, id);
        const inquiries2 = await getAllInquiries2();
        const inquiriesWithComments = await Promise.all(inquiries2.map(async inquiry => {
          const comments = await getInquiryComments2(inquiry.id);
          return {
            ...inquiry,
            commentCount: comments.length
          };
        }));
        return inquiriesWithComments;
      }),
      // Get inquiry detail with comments
      getById: protectedProcedure.input(z.object({
        id: z.number()
      })).query(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const getInquiryById2 = async id => (await liveShop.privateInquiries(opamallPool, id))[0],
          getInquiryComments2 = id => liveShop.privateReplies(opamallPool, id);
        const inquiry = await getInquiryById2(input.id);
        if (!inquiry) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "\u304A\u554F\u3044\u5408\u308F\u305B\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
          });
        }
        const comments = await getInquiryComments2(input.id);
        return {
          inquiry,
          comments
        };
      }),
      // Reply to inquiry (create comment)
      reply: protectedProcedure.input(z.object({
        inquiryId: z.number(),
        content: z.string().min(1),
        imageUrl: z.string().optional(),
        imageUrls: z.array(z.string()).optional()
        // multiple images
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const createInquiryComment2 = data => liveShop.createPrivateReply(opamallPool, data),
          updateInquiry2 = (id, data) => liveShop.privateStatus(opamallPool, id, data);
        const comment = await createInquiryComment2({
          inquiryId: input.inquiryId,
          userId: ctx.user.id,
          content: input.content,
          imageUrl: input.imageUrl || (input.imageUrls && input.imageUrls.length > 0 ? input.imageUrls[0] : void 0),
          image_urls: input.imageUrls && input.imageUrls.length > 0 ? JSON.stringify(input.imageUrls) : void 0,
          isActive: true
        });
        await updateInquiry2(input.inquiryId, {
          status: "answered"
        });
        try {
          const inquiry = (await liveShop.privateInquiries(opamallPool, input.inquiryId))[0];
          if (inquiry && inquiry.userId) {
            const userEmail = inquiry.userEmail;
            if (userEmail) {
              const {
                sendInquiryReplyNotification: sendInquiryReplyNotification2
              } = await import("./_core/emailService");
              const origin = "https://opamall.net";
              const inquiryUrl = `${origin}/bbs/qaview.php?qa_id=${input.inquiryId}`;
              await sendInquiryReplyNotification2(userEmail, {
                id: inquiry.id,
                title: inquiry.title,
                replyContent: input.content,
                inquiryUrl
              });
              console.log(`[Inquiry] Reply notification sent to ${userEmail}`);
            }
          }
        } catch (emailError) {
          console.error("[Inquiry] Failed to send reply notification email:", emailError);
        }
        return {
          success: true,
          comment
        };
      }),
      // Update reply comment
      updateComment: protectedProcedure.input(z.object({
        commentId: z.number(),
        content: z.string().min(1),
        imageUrl: z.string().nullable().optional(),
        imageUrls: z.array(z.string()).nullable().optional()
        // multiple images
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const effectiveImageUrl = input.imageUrl !== void 0 ? input.imageUrl : input.imageUrls && input.imageUrls.length > 0 ? input.imageUrls[0] : void 0;
        const imageUrlsJson = input.imageUrls !== void 0 ? input.imageUrls && input.imageUrls.length > 0 ? JSON.stringify(input.imageUrls) : null : void 0;
        await liveShop.updatePrivateReply(opamallPool, input.commentId, input.content, effectiveImageUrl);
        return {
          success: true
        };
      }),
      // Delete reply comment
      deleteComment: protectedProcedure.input(z.object({
        commentId: z.number(),
        inquiryId: z.number()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        await liveShop.deletePrivateReply(opamallPool, input.commentId, input.inquiryId);
        return {
          success: true
        };
      }),
      // Update inquiry status
      updateStatus: protectedProcedure.input(z.object({
        id: z.number(),
        status: z.enum(["pending", "answered"])
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const updateInquiry2 = (id, data) => liveShop.privateStatus(opamallPool, id, data);
        await updateInquiry2(input.id, {
          status: input.status
        });
        return {
          success: true
        };
      }),
      // Upload reply image
      uploadReplyImage: protectedProcedure.input(z.object({
        fileName: z.string().min(1),
        fileData: z.string(),
        // base64 encoded
        contentType: z.string().default("image/jpeg")
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        try {
          const buffer = Buffer.from(input.fileData, "base64");
          const {
            url,
            key
          } = await liveShop.uploadImage(input.fileData, "inquiry-replies");
          return {
            url,
            key,
            success: true
          };
        } catch (error) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: error instanceof Error ? error.message : "Upload failed"
          });
        }
      })
    }),
    // AI自動回答設定管理
    aiSettings: router({
      // AI設定取得
      get: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          getAISettings: getAISettings2
        } = await import("./inquiry-ai");
        return await getAISettings2();
      }),
      // AI設定保存
      save: protectedProcedure.input(z.object({
        enabled: z.boolean(),
        confidenceThreshold: z.number().min(0).max(1),
        systemPrompt: z.string().min(1),
        cannotAnswerMessage: z.string().min(1)
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        await upsertSiteSetting("AI_INQUIRY_ENABLED", input.enabled ? "true" : "false");
        await upsertSiteSetting("AI_INQUIRY_CONFIDENCE_THRESHOLD", input.confidenceThreshold.toString());
        await upsertSiteSetting("AI_INQUIRY_SYSTEM_PROMPT", input.systemPrompt);
        await upsertSiteSetting("AI_INQUIRY_CANNOT_ANSWER_MESSAGE", input.cannotAnswerMessage);
        return {
          success: true
        };
      }),
      // AIレビュー必要コメント一覧取得
      getPendingReviews: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const db = await getDb();
        if (!db) return [];
        const {
          inquiryComments: ic,
          inquiries: inq
        } = await import("../drizzle/schema");
        const {
          eq: eq22,
          and: and15
        } = await import("drizzle-orm");
        const rows = await db.select({
          commentId: ic.id,
          inquiryId: ic.inquiryId,
          content: ic.content,
          createdAt: ic.createdAt,
          inquiryTitle: inq.titleJa,
          inquiryStatus: inq.status
        }).from(ic).leftJoin(inq, eq22(ic.inquiryId, inq.id)).where(and15(eq22(ic.isAiGenerated, true), eq22(ic.needsReview, true))).orderBy(ic.createdAt);
        return rows;
      }),
      // レビュー完了処理 (needsReview = false)
      markReviewed: protectedProcedure.input(z.object({
        commentId: z.number()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const db = await getDb();
        if (!db) throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR"
        });
        const {
          inquiryComments: ic
        } = await import("../drizzle/schema");
        const {
          eq: eq22
        } = await import("drizzle-orm");
        await db.update(ic).set({
          needsReview: false
        }).where(eq22(ic.id, input.commentId));
        return {
          success: true
        };
      }),
      // AI自動回答統計取得
      getStats: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const db = await getDb();
        if (!db) return {
          totalInquiries: 0,
          aiAnswered: 0,
          pendingReview: 0,
          reviewed: 0,
          faqSaved: 0
        };
        const {
          inquiryComments: ic,
          inquiries: inq,
          chatbotFaqs: chatbotFaqs2
        } = await import("../drizzle/schema");
        const {
          eq: eq22,
          and: and15,
          count: count4
        } = await import("drizzle-orm");
        const [totalInquiries] = await db.select({
          cnt: count4()
        }).from(inq);
        const [aiAnswered] = await db.select({
          cnt: count4()
        }).from(ic).where(eq22(ic.isAiGenerated, true));
        const [pendingReview] = await db.select({
          cnt: count4()
        }).from(ic).where(and15(eq22(ic.isAiGenerated, true), eq22(ic.needsReview, true)));
        const [reviewed] = await db.select({
          cnt: count4()
        }).from(ic).where(and15(eq22(ic.isAiGenerated, true), eq22(ic.needsReview, false)));
        const [faqSaved] = await db.select({
          cnt: count4()
        }).from(chatbotFaqs2);
        return {
          totalInquiries: totalInquiries?.cnt ?? 0,
          aiAnswered: aiAnswered?.cnt ?? 0,
          pendingReview: pendingReview?.cnt ?? 0,
          reviewed: reviewed?.cnt ?? 0,
          faqSaved: faqSaved?.cnt ?? 0
        };
      }),
      // AI回答テスト
      test: protectedProcedure.input(z.object({
        question: z.string().min(1)
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          generateAIInquiryReply: generateAIInquiryReply2
        } = await import("./inquiry-ai");
        const result = await generateAIInquiryReply2(input.question, "");
        return result;
      }),
      // 管理者回答をFAQとして保存
      saveAsFAQ: protectedProcedure.input(z.object({
        questionJa: z.string().min(1),
        answerJa: z.string().min(1),
        category: z.enum(["product", "order_shipping", "payment", "member_points", "other"]).default("other"),
        keywords: z.string().optional()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const id = await createChatbotFaq({
          questionJa: input.questionJa,
          answerJa: input.answerJa,
          category: input.category,
          keywords: input.keywords,
          isActive: 1,
          sortOrder: 0
        });
        return {
          success: true,
          id
        };
      })
    }),
    // Resend email system management
    resend: router({
      // Get all domains from Resend
      getDomains: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          getResendDomains: getResendDomains2
        } = await import("./_core/emailService");
        const result = await getResendDomains2();
        if (!result.success) {
          const isRestricted = result.error?.includes("restricted") || result.error?.includes("only send emails");
          if (isRestricted) {
            return {
              domains: [],
              restricted: true
            };
          }
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: result.error || "\u30C9\u30E1\u30A4\u30F3\u53D6\u5F97\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
          });
        }
        return {
          domains: result.domains || [],
          restricted: false
        };
      }),
      // Send test email
      sendTestEmail: protectedProcedure.input(z.object({
        to: z.string().email(),
        from: z.string().email(),
        fromName: z.string().optional()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          sendTestEmail: sendTestEmail2
        } = await import("./_core/emailService");
        const result = await sendTestEmail2({
          to: input.to,
          from: input.from,
          fromName: input.fromName
        });
        if (!result.success) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: result.error || "\u30C6\u30B9\u30C8\u30E1\u30FC\u30EB\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"
          });
        }
        return {
          success: true,
          message: "\u30C6\u30B9\u30C8\u30E1\u30FC\u30EB\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002"
        };
      })
    }),
    // 商品別部分キャンセル
    cancelItems: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      itemIds: z.array(z.number()).min(1),
      cancelReason: z.string().optional(),
      refundAmount: z.number().optional()
      // 返金金額 (円単位)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return liveShop.cancelUnpaidItems(opamallPool, input.orderId, input.itemIds);
    }),
    restoreItem: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      itemId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        restoreOrderItem: restoreOrderItem2
      } = await import("./db");
      const result = await restoreOrderItem2(input.orderId, input.itemId);
      if (!result.success) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "\u5FA9\u5143\u51E6\u7406\u4E2D\u306B\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002"
        });
      }
      return {
        success: true,
        newStatus: result.newStatus
      };
    }),
    // Payment Settings Management
    paymentSettings: router({
      // Get all payment settings
      getAll: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          getAllPaymentSettings: getAllPaymentSettings2
        } = await import("./db");
        return await getAllPaymentSettings2();
      }),
      // Get payment setting by provider
      getByProvider: protectedProcedure.input(z.object({
        provider: z.string()
      })).query(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          getPaymentSettingByProvider: getPaymentSettingByProvider2
        } = await import("./db");
        return await getPaymentSettingByProvider2(input.provider);
      }),
      // Update/create payment setting
      upsert: protectedProcedure.input(z.object({
        provider: z.string(),
        isActive: z.boolean(),
        displayName: z.string().optional(),
        publicKey: z.string().optional(),
        secretKey: z.string().optional(),
        webhookSecret: z.string().optional(),
        mode: z.enum(["test", "live"]),
        sortOrder: z.number().optional(),
        extraConfig: z.any().optional(),
        supportedCurrencies: z.array(z.string()).optional()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          upsertPaymentSetting: upsertPaymentSetting2
        } = await import("./db");
        await upsertPaymentSetting2({
          provider: input.provider,
          isActive: input.isActive ? 1 : 0,
          displayName: input.displayName,
          publicKey: input.publicKey,
          secretKey: input.secretKey,
          webhookSecret: input.webhookSecret,
          mode: input.mode,
          sortOrder: input.sortOrder ?? 0,
          extraConfig: input.extraConfig,
          supportedCurrencies: input.supportedCurrencies
        });
        return {
          success: true
        };
      }),
      // Toggle payment provider
      toggle: protectedProcedure.input(z.object({
        provider: z.string(),
        isActive: z.boolean()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
          });
        }
        const {
          togglePaymentProvider: togglePaymentProvider2
        } = await import("./db");
        await togglePaymentProvider2(input.provider, input.isActive);
        return {
          success: true
        };
      })
    })
  }),
  announcements: router({
    getAll: publicProcedure.query(async () => {
      return withCache("announcements:all", TTL_10MIN, () => getAllAnnouncements());
    }),
    getById: publicProcedure.input(z.object({
      id: z.number()
    })).query(async ({
      input
    }) => {
      const result = await getAnnouncementById(input.id);
      return result ?? null;
    }),
    incrementViewCount: publicProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      input
    }) => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Database not available"
        });
      }
      try {
        const {
          announcements: announcements2
        } = await import("../drizzle/schema");
        const {
          eq: eq22
        } = await import("drizzle-orm");
        const current = await db.select().from(announcements2).where(eq22(announcements2.id, input.id)).limit(1);
        if (current.length > 0) {
          await db.update(announcements2).set({
            viewCount: (current[0].viewCount || 0) + 1
          }).where(eq22(announcements2.id, input.id));
        }
      } catch (error) {
        console.error("Failed to increment view count:", error);
      }
      return {
        success: true
      };
    }),
    adminGetAll: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return getOpamallAnnouncements();
    }),
    adminCreate: protectedProcedure.input(z.object({
      titleJa: z.string().min(1),
      contentJa: z.string().min(1),
      isActive: z.boolean().default(true),
      isPinned: z.boolean().default(false),
      isExpanded: z.boolean().default(false),
      category: z.enum(["notice", "important", "sale", "maintenance", "event"]).default("notice"),
      expiresAt: z.string().optional(),
      sortOrder: z.number().default(0)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      return await createAnnouncement({
        title: input.titleJa,
        titleJa: input.titleJa,
        content: input.contentJa,
        contentJa: input.contentJa,
        isActive: input.isActive,
        isPinned: input.isPinned,
        isExpanded: input.isExpanded,
        category: input.category,
        expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
        sortOrder: input.sortOrder
      });
    }),
    adminUpdate: protectedProcedure.input(z.object({
      id: z.number(),
      titleJa: z.string().min(1).optional(),
      contentJa: z.string().min(1).optional(),
      isActive: z.boolean().optional(),
      isPinned: z.boolean().optional(),
      isExpanded: z.boolean().optional(),
      category: z.enum(["notice", "important", "sale", "maintenance", "event"]).optional(),
      expiresAt: z.string().nullable().optional(),
      sortOrder: z.number().optional(),
      createdAt: z.string().optional(),
      // 관리자가 작성일 직접 수정 가능
      viewCount: z.number().optional()
      // 관리자가 조회수 직접 수정 가능
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const updateData = {};
      if (input.titleJa) {
        updateData.title = input.titleJa;
        updateData.titleJa = input.titleJa;
      }
      if (input.contentJa) {
        updateData.content = input.contentJa;
        updateData.contentJa = input.contentJa;
      }
      if (input.isActive !== void 0) updateData.isActive = input.isActive;
      if (input.isPinned !== void 0) updateData.isPinned = input.isPinned;
      if (input.isExpanded !== void 0) updateData.isExpanded = input.isExpanded;
      if (input.category !== void 0) updateData.category = input.category;
      if (input.expiresAt !== void 0) updateData.expiresAt = input.expiresAt ? new Date(input.expiresAt) : null;
      if (input.sortOrder !== void 0) updateData.sortOrder = input.sortOrder;
      if (input.createdAt !== void 0) updateData.createdAt = new Date(input.createdAt);
      if (input.viewCount !== void 0) updateData.viewCount = input.viewCount;
      await updateAnnouncement(input.id, updateData);
      return {
        success: true
      };
    }),
    getComments: publicProcedure.input(z.object({
      announcementId: z.number()
    })).query(async ({
      input
    }) => {
      return await getAnnouncementComments(input.announcementId);
    }),
    addComment: protectedProcedure.input(z.object({
      announcementId: z.number(),
      content: z.string().min(1).max(1e3)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const comment = await createAnnouncementComment({
        announcementId: input.announcementId,
        userId: ctx.user.id,
        content: input.content,
        isActive: true
      });
      return comment;
    }),
    deleteComment: protectedProcedure.input(z.object({
      commentId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await deleteAnnouncementComment(input.commentId);
      return {
        success: true
      };
    }),
    updateComment: protectedProcedure.input(z.object({
      commentId: z.number(),
      content: z.string().min(1).max(1e3)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await updateAnnouncementComment(input.commentId, input.content);
      return {
        success: true
      };
    }),
    adminDelete: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await deleteAnnouncement(input.id);
      return {
        success: true
      };
    }),
    adminTogglePin: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const {
        toggleAnnouncementPin: toggleAnnouncementPin2
      } = await import("./db");
      await toggleAnnouncementPin2(input.id);
      return {
        success: true
      };
    })
  }),
  inquiries: router({
    getAll: publicProcedure.query(async () => {
      return await getAllInquiries();
    }),
    // Get current user's inquiries with comments
    getMyList: protectedProcedure.query(async ({
      ctx
    }) => {
      if (!ctx.user) throw new TRPCError({
        code: "UNAUTHORIZED"
      });
      const all = await getAllInquiries();
      const mine = all.filter(inq => inq.userId === ctx.user.id);
      const withComments = await Promise.all(mine.map(async inq => {
        const comments = await getInquiryComments(inq.id);
        return {
          ...inq,
          comments
        };
      }));
      return withComments;
    }),
    getById: publicProcedure.input(z.object({
      id: z.number()
    })).query(async ({
      input,
      ctx
    }) => {
      const inquiry = await getInquiryById(input.id);
      if (!inquiry) return void 0;
      if (inquiry.isPrivate && ctx.user?.id !== inquiry.userId && ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "This is a private inquiry."
        });
      }
      return inquiry;
    }),
    incrementViewCount: publicProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      input
    }) => {
      await incrementInquiryViewCount(input.id);
      return {
        success: true
      };
    }),
    getComments: publicProcedure.input(z.object({
      inquiryId: z.number()
    })).query(async ({
      input
    }) => {
      return await getInquiryComments(input.inquiryId);
    }),
    addComment: protectedProcedure.input(z.object({
      inquiryId: z.number(),
      content: z.string().min(1).max(1e3)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const comment = await createInquiryComment({
        inquiryId: input.inquiryId,
        userId: ctx.user.id,
        content: input.content,
        isActive: true
      });
      return comment;
    }),
    deleteComment: protectedProcedure.input(z.object({
      commentId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await deleteInquiryComment(input.commentId);
      return {
        success: true
      };
    }),
    updateComment: protectedProcedure.input(z.object({
      commentId: z.number(),
      content: z.string().min(1).max(1e3)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      await updateInquiryComment(input.commentId, input.content);
      return {
        success: true
      };
    }),
    adminGetAll: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u306E\u307F\u30A2\u30AF\u30BB\u30B9\u53EF\u80FD\u3067\u3059\u3002"
        });
      }
      return await getAllInquiries();
    }),
    // Upload inquiry image (base64 → S3)
    uploadImage: protectedProcedure.input(z.object({
      file: z.string(),
      // base64 data URL
      fileName: z.string(),
      contentType: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
      });
      try {
        const {
          storagePut: storagePut2
        } = await import("./storage");
        const base64Data = input.file.replace(/^data:[^;]+;base64,/, "");
        const buffer = Buffer.from(base64Data, "base64");
        const ext = input.fileName.split(".").pop() || "jpg";
        const fileKey = `inquiries/${ctx.user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const result = await storagePut2(fileKey, buffer, input.contentType);
        return {
          success: true,
          url: result.url
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `\u753B\u50CF\u306E\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u306B\u5931\u6557\u3057\u307E\u3057\u305F: ${error.message}`
        });
      }
    }),
    // Customer creates inquiry (with admin email notification)
    create: protectedProcedure.input(z.object({
      titleJa: z.string().min(1),
      contentJa: z.string().min(1),
      isPrivate: z.boolean().default(false),
      imageUrls: z.array(z.string()).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const newInquiry = await createInquiry({
        title: input.titleJa,
        titleJa: input.titleJa,
        content: input.contentJa,
        contentJa: input.contentJa,
        isActive: true,
        sortOrder: 0,
        isPrivate: input.isPrivate,
        userId: ctx.user.id,
        imageUrls: input.imageUrls && input.imageUrls.length > 0 ? JSON.stringify(input.imageUrls) : void 0
      });
      try {
        const {
          sendNewInquiryNotification: sendNewInquiryNotification2
        } = await import("./_core/emailService");
        const {
          getSiteSetting: getSiteSetting2
        } = await import("./db");
        const fromAddressSetting = await getSiteSetting2("EMAIL_FROM_ADDRESS");
        const fromNameSetting = await getSiteSetting2("EMAIL_FROM_NAME");
        const fromAddress = fromAddressSetting?.value || void 0;
        const fromName = fromNameSetting?.value || void 0;
        const adminEmail = process.env.OWNER_NAME?.includes("@") ? process.env.OWNER_NAME : "kim2025.platform@gmail.com";
        if (newInquiry) {
          await sendNewInquiryNotification2(adminEmail, {
            id: newInquiry.id,
            title: input.titleJa,
            content: input.contentJa,
            userName: ctx.user.name || "\u533F\u540D",
            userEmail: ctx.user.email || ""
          }, fromAddress || void 0, fromName || void 0);
        }
      } catch (emailError) {
        console.error("[Inquiry] Failed to send admin notification email:", emailError);
      }
      try {
        if (newInquiry && ctx.user.email) {
          const {
            sendInquiryReceiptConfirmation: sendInquiryReceiptConfirmation2,
            getSiteSetting: _getSS
          } = await import("./_core/emailService").then(async m => ({
            sendInquiryReceiptConfirmation: m.sendInquiryReceiptConfirmation,
            getSiteSetting: null
          }));
          const {
            getSiteSetting: getSiteSetting2
          } = await import("./db");
          const fromAddressSetting = await getSiteSetting2("EMAIL_FROM_ADDRESS");
          const fromNameSetting = await getSiteSetting2("EMAIL_FROM_NAME");
          const origin = ctx.req.headers.origin || "https://kusurimall-uqkfprxu.manus.space";
          await sendInquiryReceiptConfirmation2(ctx.user.email, {
            id: newInquiry.id,
            title: input.titleJa,
            content: input.contentJa,
            inquiryUrl: `${origin}/mypage/inquiries`
          }, fromAddressSetting?.value || void 0, fromNameSetting?.value || void 0);
          console.log(`[Inquiry] Receipt confirmation sent to ${ctx.user.email}`);
        }
      } catch (receiptError) {
        console.error("[Inquiry] Failed to send receipt confirmation email:", receiptError);
      }
      if (newInquiry) {
        const inquiryId = newInquiry.id;
        const inquiryUserId = ctx.user.id;
        const titleJa = input.titleJa;
        const contentJa = input.contentJa;
        (async () => {
          try {
            const {
              processInquiryWithAI: processInquiryWithAI2
            } = await import("./inquiry-ai");
            const {
              users: usersTable
            } = await import("../drizzle/schema");
            const {
              eq: eq22
            } = await import("drizzle-orm");
            const db = await import("./db").then(m => m.getDb());
            let adminUserId = 1;
            if (db) {
              const adminUsers = await db.select({
                id: usersTable.id
              }).from(usersTable).where(eq22(usersTable.role, "admin")).limit(1);
              if (adminUsers.length > 0) adminUserId = adminUsers[0].id;
            }
            console.log(`[Inquiry] Starting AI auto-reply for inquiry #${inquiryId}`);
            await processInquiryWithAI2(inquiryId, titleJa, contentJa, inquiryUserId, adminUserId);
          } catch (aiErr) {
            console.error("[Inquiry] AI auto-reply failed:", aiErr);
          }
        })();
      }
      return newInquiry;
    }),
    adminCreate: protectedProcedure.input(z.object({
      titleJa: z.string().min(1),
      contentJa: z.string().min(1),
      isActive: z.boolean().default(true),
      sortOrder: z.number().default(0),
      isPrivate: z.boolean().default(false)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u306E\u307F\u30A2\u30AF\u30BB\u30B9\u53EF\u80FD\u3067\u3059\u3002"
        });
      }
      return await createInquiry({
        title: input.titleJa,
        titleJa: input.titleJa,
        content: input.contentJa,
        contentJa: input.contentJa,
        isActive: input.isActive,
        sortOrder: input.sortOrder,
        isPrivate: input.isPrivate,
        userId: ctx.user.id
      });
    }),
    adminUpdate: protectedProcedure.input(z.object({
      id: z.number(),
      titleJa: z.string().min(1).optional(),
      contentJa: z.string().min(1).optional(),
      isActive: z.boolean().optional(),
      sortOrder: z.number().optional(),
      isPrivate: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u306E\u307F\u30A2\u30AF\u30BB\u30B9\u53EF\u80FD\u3067\u3059\u3002"
        });
      }
      const updateData = {};
      if (input.titleJa) updateData.titleJa = input.titleJa;
      if (input.contentJa) updateData.contentJa = input.contentJa;
      if (input.isActive !== void 0) updateData.isActive = input.isActive;
      if (input.sortOrder !== void 0) updateData.sortOrder = input.sortOrder;
      if (input.isPrivate !== void 0) updateData.isPrivate = input.isPrivate;
      await updateInquiry(input.id, updateData);
      return {
        success: true
      };
    }),
    adminDelete: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u306E\u307F\u30A2\u30AF\u30BB\u30B9\u53EF\u80FD\u3067\u3059\u3002"
        });
      }
      await deleteInquiry(input.id);
      return {
        success: true
      };
    }),
    adminAddReply: protectedProcedure.input(z.object({
      inquiryId: z.number(),
      content: z.string().min(1).max(2e3)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u306E\u307F\u30A2\u30AF\u30BB\u30B9\u53EF\u80FD\u3067\u3059\u3002"
        });
      }
      const comment = await createInquiryComment({
        inquiryId: input.inquiryId,
        userId: ctx.user.id,
        content: input.content,
        isActive: true
      });
      await updateInquiry(input.inquiryId, {
        status: "answered"
      });
      try {
        const {
          sendInquiryReplyNotification: sendInquiryReplyNotification2
        } = await import("./_core/emailService");
        const {
          getSiteSetting: getSiteSetting2
        } = await import("./db");
        const fromAddressSetting = await getSiteSetting2("EMAIL_FROM_ADDRESS");
        const fromNameSetting = await getSiteSetting2("EMAIL_FROM_NAME");
        const fromAddress = fromAddressSetting?.value || void 0;
        const fromName = fromNameSetting?.value || void 0;
        const inquiry = await getInquiryById(input.inquiryId);
        if (inquiry && inquiry.userId) {
          const {
            getRegisteredUserById: getRegisteredUserById2
          } = await import("./db");
          const customer = await getRegisteredUserById2(inquiry.userId);
          if (customer && customer.email) {
            const inquiryUrl = `${process.env.VITE_OAUTH_PORTAL_URL?.replace("/portal", "")}/bbs/inquiry/${inquiry.id}`;
            await sendInquiryReplyNotification2(customer.email, {
              id: inquiry.id,
              title: inquiry.titleJa || inquiry.title,
              replyContent: input.content,
              inquiryUrl
            }, fromAddress || void 0, fromName || void 0);
          }
        }
      } catch (emailError) {
        console.error("[Inquiry] Failed to send customer notification email:", emailError);
      }
      try {
        const inquiryForNotif = await getInquiryById(input.inquiryId);
        if (inquiryForNotif?.userId) {
          const {
            insertNotification: insertNotification2
          } = await import("./db");
          await insertNotification2({
            userId: inquiryForNotif.userId,
            type: "inquiry",
            title: "\u304A\u554F\u3044\u5408\u308F\u305B\u3078\u306E\u56DE\u7B54\u304C\u5C4A\u304D\u307E\u3057\u305F",
            message: `\u300C${inquiryForNotif.titleJa || inquiryForNotif.title}\u300D\u3078\u306E\u3054\u56DE\u7B54\u304C\u5C4A\u304D\u307E\u3057\u305F\u3002\u30DE\u30A4\u30DA\u30FC\u30B8\u3088\u308A\u3054\u78BA\u8A8D\u304F\u3060\u3055\u3044\u3002`,
            link: `/mypage/inquiries`,
            templateName: "qa_replied",
            templateVars: {
              title: inquiryForNotif.titleJa || inquiryForNotif.title
            }
          });
        }
      } catch (notifErr) {
        console.error("[Notification] Q&A reply notification failed:", notifErr);
      }
      return comment;
    }),
    userUpdate: protectedProcedure.input(z.object({
      id: z.number(),
      titleJa: z.string().min(1),
      contentJa: z.string().min(1),
      isPrivate: z.boolean().optional(),
      imageUrls: z.array(z.string()).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const inquiry = await getInquiryById(input.id);
      if (!inquiry) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u304A\u554F\u3044\u5408\u308F\u305B\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (inquiry.userId !== ctx.user.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7DE8\u96C6\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (inquiry.status !== "pending") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u56DE\u7B54\u6E08\u307F\u306E\u304A\u554F\u3044\u5408\u308F\u305B\u306F\u7DE8\u96C6\u3067\u304D\u307E\u305B\u3093\u3002"
        });
      }
      const imageUrlsJson = input.imageUrls && input.imageUrls.length > 0 ? JSON.stringify(input.imageUrls) : null;
      await updateInquiry(input.id, {
        titleJa: input.titleJa,
        title: input.titleJa,
        contentJa: input.contentJa,
        content: input.contentJa,
        isPrivate: input.isPrivate,
        imageUrls: imageUrlsJson ?? void 0
      });
      return {
        success: true
      };
    }),
    userDelete: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const inquiry = await getInquiryById(input.id);
      if (!inquiry) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u304A\u554F\u3044\u5408\u308F\u305B\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (inquiry.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u524A\u9664\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      await deleteInquiry(input.id);
      return {
        success: true
      };
    }),
    // ユーザーがAI回答後に追加管理者回答を要求するプロシージャ
    requestHumanReply: protectedProcedure.input(z.object({
      inquiryId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const inquiry = await getInquiryById(input.inquiryId);
      if (!inquiry) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "\u304A\u554F\u3044\u5408\u308F\u305B\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002"
        });
      }
      if (inquiry.userId !== ctx.user.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002"
        });
      }
      await createInquiryComment({
        inquiryId: input.inquiryId,
        userId: ctx.user.id,
        content: "\u3010\u8FFD\u52A0\u5BFE\u5FDC\u306E\u3054\u4F9D\u983C\u3011\nAI\u306E\u56DE\u7B54\u306B\u52A0\u3048\u3001\u62C5\u5F53\u8005\u306B\u3088\u308B\u8FFD\u52A0\u5BFE\u5FDC\u3092\u3054\u4F9D\u983C\u3044\u305F\u3057\u307E\u3059\u3002\n\u3054\u78BA\u8A8D\u306E\u307B\u3069\u3001\u3088\u308D\u3057\u304F\u304A\u9858\u3044\u3044\u305F\u3057\u307E\u3059\u3002",
        isActive: true,
        isAiGenerated: false,
        needsReview: false
      });
      await updateInquiry(input.inquiryId, {
        status: "pending"
      });
      try {
        const {
          notifyOwner: notifyOwner2
        } = await import("./_core/notification");
        await notifyOwner2({
          title: "\u8FFD\u52A0\u5BFE\u5FDC\u30EA\u30AF\u30A8\u30B9\u30C8",
          content: `\u304A\u554F\u3044\u5408\u308F\u305B #${input.inquiryId}\u300C${inquiry.titleJa}\u300D\u306B\u5BFE\u3057\u3066\u3001${ctx.user.name || "\u30E6\u30FC\u30B6\u30FC"}\u69D8\u304B\u3089\u8FFD\u52A0\u5BFE\u5FDC\u306E\u3054\u4F9D\u983C\u304C\u3042\u308A\u307E\u3057\u305F\u3002`
        });
      } catch (e) {
        console.error("[Inquiry] Failed to notify owner:", e);
      }
      try {
        const db = await getDb();
        if (db) {
          const [userRow] = await db.select({
            email: users.email,
            name: users.name
          }).from(users).where(eq(users.id, ctx.user.id)).limit(1);
          if (userRow?.email) {
            const {
              sendInquiryReplyNotification: sendInquiryReplyNotification2
            } = await import("./_core/emailService");
            await sendInquiryReplyNotification2(userRow.email, {
              id: input.inquiryId,
              title: inquiry.titleJa || inquiry.title || `\u304A\u554F\u3044\u5408\u308F\u305B #${input.inquiryId}`,
              replyContent: `\u62C5\u5F53\u8005\u3078\u306E\u8FFD\u52A0\u5BFE\u5FDC\u4F9D\u983C\u3092\u53D7\u3051\u4ED8\u3051\u307E\u3057\u305F\u3002
\u62C5\u5F53\u8005\u304C\u78BA\u8A8D\u6B21\u7B2C\u30011\uFF5E3\u55B6\u696D\u65E5\u4EE5\u5185\u306B\u3054\u56DE\u7B54\u3044\u305F\u3057\u307E\u3059\u3002
\u3057\u3070\u3089\u304F\u304A\u5F85\u3061\u304F\u3060\u3055\u3044\u3002`,
              inquiryUrl: `${ctx.req.headers.origin || ""}/mypage/inquiries`
            });
          }
        }
      } catch (e) {
        console.error("[Inquiry] Failed to send email notification:", e);
      }
      return {
        success: true
      };
    }),
    // AI回答満足度フィードバック
    submitFeedback: protectedProcedure.input(z.object({
      commentId: z.number(),
      rating: z.enum(["helpful", "not_helpful"])
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (!ctx.user) throw new TRPCError({
        code: "UNAUTHORIZED"
      });
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        inquiryComments: inquiryComments2
      } = await import("../drizzle/schema");
      const [comment] = await db.select({
        id: inquiryComments2.id,
        inquiryId: inquiryComments2.inquiryId
      }).from(inquiryComments2).where(eq(inquiryComments2.id, input.commentId)).limit(1);
      if (!comment) throw new TRPCError({
        code: "NOT_FOUND"
      });
      const inquiry = await getInquiryById(comment.inquiryId);
      if (!inquiry || inquiry.userId !== ctx.user.id) throw new TRPCError({
        code: "FORBIDDEN"
      });
      if (input.rating === "not_helpful") {
        await db.update(inquiryComments2).set({
          feedbackRating: input.rating,
          needsReview: true
        }).where(eq(inquiryComments2.id, input.commentId));
        console.log(`[AI Feedback] Comment ${input.commentId} marked as needsReview=true due to not_helpful feedback`);
      } else {
        await db.update(inquiryComments2).set({
          feedbackRating: input.rating
        }).where(eq(inquiryComments2.id, input.commentId));
      }
      return {
        success: true
      };
    }),
    // Get count of user's pending (unanswered) inquiries (for sidebar badge)
    getMyPendingCount: protectedProcedure.query(async ({
      ctx
    }) => {
      const db = await getDb();
      if (!db) return {
        count: 0
      };
      const {
        inquiries: inquiriesTable
      } = await import("../drizzle/schema");
      const pending = await db.select({
        id: inquiriesTable.id
      }).from(inquiriesTable).where(and(eq(inquiriesTable.userId, ctx.user.id), sql`${inquiriesTable.status} = 'pending'`));
      return {
        count: pending.length
      };
    })
  }),
  events: router({
    getAll: publicProcedure.query(async () => {
      return withCache("events:all", TTL_10MIN, () => getAllEvents());
    }),
    getById: publicProcedure.input(z.object({
      id: z.number()
    })).query(async ({
      input
    }) => {
      return await getEventById(input.id);
    }),
    incrementViewCount: publicProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      input
    }) => {
      await incrementEventViewCount(input.id);
      return {
        success: true
      };
    }),
    adminGetAll: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      return await adminGetAllEvents();
    }),
    adminCreate: protectedProcedure.input(z.object({
      titleJa: z.string().min(1),
      descriptionJa: z.string().min(1),
      imageUrl: z.string().url(),
      startDate: z.date(),
      endDate: z.date(),
      isActive: z.boolean().default(true),
      sortOrder: z.number().default(0)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      const newEvent = await createEvent({
        title: input.titleJa,
        titleJa: input.titleJa,
        description: input.descriptionJa,
        descriptionJa: input.descriptionJa,
        imageUrl: input.imageUrl,
        startDate: input.startDate,
        endDate: input.endDate,
        isActive: input.isActive,
        sortOrder: input.sortOrder
      });
      if (input.isActive) {
        try {
          const db = await getDb();
          if (db) {
            const {
              sendEventStartEmail: sendEventStartEmail2
            } = await import("./_core/emailService");
            const allUsers = await db.select({
              id: registeredUsers.id,
              email: registeredUsers.email,
              nameKanji: registeredUsers.nameKanji,
              nameHiragana: registeredUsers.nameHiragana
            }).from(registeredUsers).limit(500);
            for (const user of allUsers) {
              if (user.email) {
                sendEventStartEmail2({
                  to: user.email,
                  userName: user.nameKanji || user.nameHiragana || user.email,
                  eventTitle: input.titleJa,
                  eventDescription: input.descriptionJa,
                  eventImageUrl: input.imageUrl,
                  startDate: input.startDate,
                  endDate: input.endDate
                }).catch(err => console.error("[Email] Event start email failed:", err));
              }
            }
          }
        } catch (emailErr) {
          console.error("[Email] Failed to send event start emails:", emailErr);
        }
      }
      return newEvent;
    }),
    adminUpdate: protectedProcedure.input(z.object({
      id: z.number(),
      titleJa: z.string().min(1).optional(),
      descriptionJa: z.string().min(1).optional(),
      imageUrl: z.string().url().optional(),
      startDate: z.date().optional(),
      endDate: z.date().optional(),
      isActive: z.boolean().optional(),
      sortOrder: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      const updateData = {};
      if (input.titleJa) {
        updateData.title = input.titleJa;
        updateData.titleJa = input.titleJa;
      }
      if (input.descriptionJa) {
        updateData.description = input.descriptionJa;
        updateData.descriptionJa = input.descriptionJa;
      }
      if (input.imageUrl) updateData.imageUrl = input.imageUrl;
      if (input.startDate) updateData.startDate = input.startDate;
      if (input.endDate) updateData.endDate = input.endDate;
      if (input.isActive !== void 0) updateData.isActive = input.isActive;
      if (input.sortOrder !== void 0) updateData.sortOrder = input.sortOrder;
      await updateEvent(input.id, updateData);
      return {
        success: true
      };
    }),
    adminDelete: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      await deleteEvent(input.id);
      return {
        success: true
      };
    })
  }),
  storage: router({
    uploadImage: protectedProcedure.input(z.object({
      fileName: z.string().min(1),
      fileData: z.string(),
      // base64 encoded
      contentType: z.string().default("image/jpeg")
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required"
        });
      }
      try {
        const buffer = Buffer.from(input.fileData, "base64");
        const {
          url,
          key
        } = await storagePut(`events/${Date.now()}-${input.fileName}`, buffer, input.contentType);
        return {
          url,
          key,
          success: true
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: error instanceof Error ? error.message : "Upload failed"
        });
      }
    })
  }),
  wishlist: router({
    add: protectedProcedure.input(z.object({
      productId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const result = await addToWishlist(ctx.user.id, input.productId);
      return {
        success: !!result
      };
    }),
    remove: protectedProcedure.input(z.object({
      productId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const result = await removeFromWishlist(ctx.user.id, input.productId);
      return {
        success: result
      };
    }),
    getAll: protectedProcedure.query(async ({
      ctx
    }) => {
      return await getUserWishlist(ctx.user.id);
    }),
    isInWishlist: protectedProcedure.input(z.object({
      productId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      return await isInWishlist(ctx.user.id, input.productId);
    })
  }),
  user: router({
    getProfile: protectedProcedure.query(async ({
      ctx
    }) => {
      const base = ctx.user;
      if (base?.loginMethod === "email" && base.email) {
        const regUser = await getRegisteredUserByEmail(base.email);
        if (regUser) {
          return {
            ...base,
            lastNameKanji: regUser.lastNameKanji ?? "",
            firstNameKanji: regUser.firstNameKanji ?? "",
            lastNameKatakana: regUser.lastNameKatakana ?? "",
            firstNameKatakana: regUser.firstNameKatakana ?? "",
            gender: regUser.gender ?? "no_answer",
            phone: regUser.phone ?? ""
          };
        }
      }
      return {
        ...base,
        lastNameKanji: "",
        firstNameKanji: "",
        lastNameKatakana: "",
        firstNameKatakana: "",
        gender: "no_answer",
        phone: base?.phone ?? ""
      };
    }),
    deleteAccount: protectedProcedure.input(z.object({
      confirmText: z.literal("\u9000\u4F1A\u3059\u308B")
    })).mutation(async ({
      ctx
    }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      if (ctx.user.loginMethod === "email" && ctx.user.email) {
        await db.delete(registeredUsers).where(eq(registeredUsers.email, ctx.user.email));
      }
      await db.delete(users).where(eq(users.openId, ctx.user.openId));
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, {
        ...cookieOptions,
        maxAge: -1
      });
      return {
        success: true
      };
    }),
    changePassword: protectedProcedure.input(z.object({
      currentPassword: z.string().min(1),
      newPassword: z.string().min(6)
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.loginMethod !== "email") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "SNS\u30ED\u30B0\u30A4\u30F3\u30E6\u30FC\u30B6\u30FC\u306F\u30D1\u30B9\u30EF\u30FC\u30C9\u3092\u5909\u66F4\u3067\u304D\u307E\u305B\u3093"
        });
      }
      const email = ctx.user.email;
      if (!email) throw new TRPCError({
        code: "BAD_REQUEST",
        message: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093"
      });
      const regUser = await getRegisteredUserByEmail(email);
      if (!regUser) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u30E6\u30FC\u30B6\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093"
      });
      const bcrypt = await import("bcryptjs");
      const isValid = await bcrypt.compare(input.currentPassword, regUser.password);
      if (!isValid) throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "\u73FE\u5728\u306E\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093"
      });
      const hashedPassword = await bcrypt.hash(input.newPassword, 10);
      await updateRegisteredUserPassword(email, hashedPassword);
      try {
        const {
          sendPasswordChangedEmail: sendPasswordChangedEmail2
        } = await import("./_core/emailService");
        sendPasswordChangedEmail2({
          to: email,
          userName: ctx.user.name || email
        }).catch(err => console.error("[Email] Password changed email failed:", err));
      } catch (e) {
        console.error("[Email] Failed to send password changed email:", e);
      }
      return {
        success: true
      };
    }),
    updateProfile: protectedProcedure.input(z.object({
      name: z.string().optional(),
      nameKanji: z.string().optional(),
      nameHiragana: z.string().optional(),
      lastNameKanji: z.string().optional(),
      firstNameKanji: z.string().optional(),
      lastNameKatakana: z.string().optional(),
      firstNameKatakana: z.string().optional(),
      gender: z.enum(["male", "female", "no_answer"]).optional(),
      phone: z.string().optional(),
      address: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.loginMethod === "email") {
        const {
          email
        } = ctx.user;
        if (email) {
          await updateRegisteredUserProfile(email, {
            lastNameKanji: input.lastNameKanji,
            firstNameKanji: input.firstNameKanji,
            lastNameKatakana: input.lastNameKatakana,
            firstNameKatakana: input.firstNameKatakana,
            gender: input.gender,
            phone: input.phone
          });
        }
      }
      const updatedUser = await updateUserProfile(ctx.user.openId, input);
      if (ctx.user.email) {
        try {
          const {
            sendProfileUpdatedEmail: sendProfileUpdatedEmail2
          } = await import("./_core/emailService");
          const updatedFieldNames = [];
          if (input.nameKanji || input.lastNameKanji || input.firstNameKanji) updatedFieldNames.push("\u6C0F\u540D");
          if (input.nameHiragana || input.lastNameKatakana || input.firstNameKatakana) updatedFieldNames.push("\u30D5\u30EA\u30AC\u30CA");
          if (input.phone) updatedFieldNames.push("\u96FB\u8A71\u756A\u53F7");
          if (input.address) updatedFieldNames.push("\u4F4F\u6240");
          if (updatedFieldNames.length > 0) {
            sendProfileUpdatedEmail2({
              to: ctx.user.email,
              userName: ctx.user.name || ctx.user.email,
              updatedFields: updatedFieldNames
            }).catch(err => console.error("[Email] Profile updated email failed:", err));
          }
        } catch (emailErr) {
          console.error("[Email] Failed to send profile updated email:", emailErr);
        }
      }
      return {
        success: !!updatedUser,
        user: updatedUser
      };
    })
  }),
  japanPost: router({
    getTracking: publicProcedure.input(z.object({
      trackingNumber: z.string()
    })).query(async ({
      input
    }) => {
      if (!input.trackingNumber || input.trackingNumber.trim() === "") {
        return null;
      }
      if (!isValidJapanPostTrackingNumber(input.trackingNumber)) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Invalid Japan Post tracking number format"
        });
      }
      try {
        const tracking = await fetchJapanPostTracking(input.trackingNumber);
        return tracking;
      } catch (error) {
        console.error("[Japan Post] Tracking fetch error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch tracking information"
        });
      }
    }),
    syncShipment: protectedProcedure.input(z.object({
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()])
    })).mutation(async ({
      input
    }) => {
      const {
        syncShipmentStatus: syncShipmentStatus2
      } = await import("./_core/shipmentStatusSync");
      try {
        const result = await syncShipmentStatus2(input.orderId);
        return result;
      } catch (error) {
        console.error("[Japan Post] Sync shipment error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to sync shipment status"
        });
      }
    })
  }),
  // AI Chatbot router (Enhanced with FAQ matching, conversation tracking, blocked keywords)
  chatbot: router({
    // Enhanced chat with FAQ priority matching, conversation tracking, blocked keyword filtering
    chat: publicProcedure.input(z.object({
      messages: z.array(z.object({
        role: z.enum(["system", "user", "assistant"]),
        content: z.string()
      })),
      context: z.object({
        currentPage: z.string().optional(),
        productId: z.number().optional(),
        categorySlug: z.string().optional()
      }).optional(),
      sessionId: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const enabledSetting = await getChatbotSetting("CHATBOT_ENABLED");
      if (enabledSetting === "false") {
        return {
          response: "\u30C1\u30E3\u30C3\u30C8\u30DC\u30C3\u30C8\u306F\u73FE\u5728\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9\u4E2D\u3067\u3059\u3002\u304A\u554F\u3044\u5408\u308F\u305B\u306F /bbs/inquiry/create \u304B\u3089\u304A\u9858\u3044\u3044\u305F\u3057\u307E\u3059\u3002",
          sessionId: input.sessionId
        };
      }
      const lastUserMessage = input.messages.filter(m => m.role === "user").pop()?.content || "";
      const blockedKeyword = await checkBlockedKeywords(lastUserMessage);
      if (blockedKeyword) {
        return {
          response: "\u7533\u3057\u8A33\u3054\u3056\u3044\u307E\u305B\u3093\u304C\u3001\u305D\u306E\u5185\u5BB9\u306B\u306F\u304A\u7B54\u3048\u3067\u304D\u307E\u305B\u3093\u3002\u4ED6\u306B\u3054\u8CEA\u554F\u304C\u3054\u3056\u3044\u307E\u3057\u305F\u3089\u304A\u6C17\u8EFD\u306B\u3069\u3046\u305E\u3002",
          sessionId: input.sessionId,
          blocked: true
        };
      }
      let conversationId = null;
      const sessionId = input.sessionId || `anon_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      try {
        const existingConv = await getChatbotConversationBySession(sessionId);
        if (existingConv) {
          conversationId = existingConv.id;
        } else {
          conversationId = await createChatbotConversation({
            userId: ctx.user?.id ?? null,
            sessionId,
            pageContext: input.context?.currentPage,
            productId: input.context?.productId
          });
        }
      } catch (e) {
        console.warn("[Chatbot] Failed to manage conversation:", e);
      }
      if (conversationId) {
        try {
          await createChatbotMessage({
            conversationId,
            role: "user",
            content: lastUserMessage
          });
        } catch (e) {
          console.warn("[Chatbot] Failed to save user message:", e);
        }
      }
      const faqMatch = await matchFaq(lastUserMessage);
      if (faqMatch && faqMatch.score >= 0.6) {
        const faq = faqMatch.faq;
        const faqAnswer = faq.answerJa || faq.answerKo || "";
        await incrementFaqMatchCount(faq.id);
        if (conversationId) {
          try {
            await createChatbotMessage({
              conversationId,
              role: "assistant",
              content: faqAnswer,
              isFaqMatch: 1,
              faqId: faq.id
            });
          } catch (e) {
            console.warn("[Chatbot] Failed to save FAQ response:", e);
          }
        }
        return {
          response: faqAnswer,
          sessionId,
          faqMatched: true
        };
      }
      const {
        invokeLLM: invokeLLM2
      } = await import("./_core/llm");
      const customPrompt = await getChatbotSetting("SYSTEM_PROMPT");
      const maxTokensSetting = await getChatbotSetting("MAX_TOKENS");
      let contextInfo = "";
      if (input.context?.productId) {
        try {
          const product = await getProductById(input.context.productId);
          if (product) {
            contextInfo = `

\u73FE\u5728\u306E\u304A\u5BA2\u69D8\u304C\u95B2\u89A7\u4E2D\u306E\u5546\u54C1\u60C5\u5831:
- \u5546\u54C1\u540D: ${product.nameJa}
- \u4FA1\u683C: ${product.price}\u5186
- \u30AB\u30C6\u30B4\u30EA: ${product.categoryId}
- \u8AAC\u660E: ${product.descriptionJa || product.description || ""}
- \u6709\u52B9\u6210\u5206: ${product.activeIngredientJa || product.activeIngredient || ""}
- \u4F7F\u7528\u65B9\u6CD5: ${product.usageMethodJa || product.usageMethod || ""}
- \u526F\u4F5C\u7528: ${product.sideEffectsJa || product.sideEffects || ""}
- \u6CE8\u610F\u4E8B\u9805: ${product.precautionsJa || product.precautions || ""}`;
          }
        } catch (e) {
          console.warn("[Chatbot] Failed to load product context:", e);
        }
      }
      let popularProducts = [];
      try {
        popularProducts = await getPopularProducts();
      } catch (e) {
        console.warn("[Chatbot] Failed to load popular products:", e);
      }
      let allCategories = [];
      try {
        allCategories = await getAllCategories();
      } catch (e) {
        console.warn("[Chatbot] Failed to load categories:", e);
      }
      const categoriesList = allCategories.map(c => `- ${c.nameJa} (/category/${c.slug})`).join("\n");
      const popularList = popularProducts.map(p => `- ${p.nameJa} (${p.price}\u5186) - /product/${p.id}`).join("\n");
      const defaultPrompt = `\u3042\u306A\u305F\u306F\u30B3\u30B3\u304F\u3059\u308A\uFF08\u30B3\u30B3\u304F\u3059\u308A\uFF09\u306EAI\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30DD\u30FC\u30C8\u30A2\u30B7\u30B9\u30BF\u30F3\u30C8\u3067\u3059\u3002
\u65E5\u672C\u306E\u533B\u85AC\u54C1\u30FB\u5065\u5EB7\u5546\u54C1\u306E\u500B\u4EBA\u8F38\u5165\u4EE3\u884C\u30B5\u30A4\u30C8\u306E\u304A\u5BA2\u69D8\u3092\u30B5\u30DD\u30FC\u30C8\u3057\u307E\u3059\u3002

\u3010\u3042\u306A\u305F\u306E\u5F79\u5272\u3011
- \u5546\u54C1\u306B\u95A2\u3059\u308B\u8CEA\u554F\u3078\u306E\u56DE\u7B54\uFF08\u6210\u5206\u3001\u4F7F\u7528\u65B9\u6CD5\u3001\u526F\u4F5C\u7528\u3001\u6CE8\u610F\u4E8B\u9805\u306A\u3069\uFF09
- \u6CE8\u6587\u30FB\u914D\u9001\u306B\u95A2\u3059\u308B\u304A\u554F\u3044\u5408\u308F\u305B\u5BFE\u5FDC
- \u5546\u54C1\u306E\u63A8\u85A6\u30FB\u63D0\u6848
- \u30B5\u30A4\u30C8\u306E\u4F7F\u3044\u65B9\u6848\u5185
- \u4E00\u822C\u7684\u306A\u5065\u5EB7\u76F8\u8AC7\uFF08\u305F\u3060\u3057\u3001\u533B\u7642\u30A2\u30C9\u30D0\u30A4\u30B9\u306F\u63D0\u4F9B\u3057\u306A\u3044\uFF09

\u3010\u91CD\u8981\u306A\u30EB\u30FC\u30EB\u3011
- \u5E38\u306B\u65E5\u672C\u8A9E\u3067\u4E01\u5BE7\u306B\u56DE\u7B54\u3057\u3066\u304F\u3060\u3055\u3044
- \u533B\u7642\u8A3A\u65AD\u3084\u51E6\u65B9\u306F\u884C\u308F\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u5FC5\u305A\u300C\u533B\u5E2B\u306B\u3054\u76F8\u8AC7\u304F\u3060\u3055\u3044\u300D\u3068\u6848\u5185\u3057\u3066\u304F\u3060\u3055\u3044
- \u5546\u54C1\u3092\u63A8\u85A6\u3059\u308B\u969B\u306F\u3001\u304A\u5BA2\u69D8\u306E\u30CB\u30FC\u30BA\u306B\u5408\u3063\u305F\u5546\u54C1\u3092\u63D0\u6848\u3057\u3066\u304F\u3060\u3055\u3044
- \u56DE\u7B54\u306F\u7C21\u6F54\u3067\u5206\u304B\u308A\u3084\u3059\u304F\u3057\u3066\u304F\u3060\u3055\u3044\uFF08200\u6587\u5B57\u4EE5\u5185\u3092\u76EE\u5B89\uFF09
- \u5546\u54C1\u30EA\u30F3\u30AF\u3092\u63D0\u6848\u3059\u308B\u969B\u306F [\u5546\u54C1\u540D](/product/ID) \u306E\u5F62\u5F0F\u3067\u63D0\u4F9B\u3057\u3066\u304F\u3060\u3055\u3044`;
      const systemPrompt = `${customPrompt || defaultPrompt}

\u3010\u5229\u7528\u53EF\u80FD\u306A\u30AB\u30C6\u30B4\u30EA\u3011
${categoriesList}

\u3010\u4EBA\u6C17\u5546\u54C1\u3011
${popularList}

\u3010\u30B5\u30A4\u30C8\u60C5\u5831\u3011
- \u5168\u54C1\u9001\u6599\u7121\u6599
- 24\u6642\u9593\u30E1\u30FC\u30EB\u53D7\u4ED8
- \u914D\u9001\u65E5\u6570: \u901A\u5E3810-14\u65E5
- \u304A\u554F\u3044\u5408\u308F\u305B: /bbs/inquiry/create
- \u304A\u77E5\u3089\u305B: /bbs/notice
- \u30A4\u30D9\u30F3\u30C8: /bbs/event${contextInfo}`;
      const llmMessages = [{
        role: "system",
        content: systemPrompt
      }, ...input.messages.filter(m => m.role !== "system")];
      try {
        const result = await invokeLLM2({
          messages: llmMessages
        });
        const assistantContent = result.choices?.[0]?.message?.content;
        const responseText = typeof assistantContent === "string" ? assistantContent : Array.isArray(assistantContent) ? assistantContent.map(c => "text" in c ? c.text : "").join("") : "\u3059\u307F\u307E\u305B\u3093\u3001\u5FDC\u7B54\u3092\u751F\u6210\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002";
        if (conversationId) {
          try {
            await createChatbotMessage({
              conversationId,
              role: "assistant",
              content: responseText
            });
          } catch (e) {
            console.warn("[Chatbot] Failed to save assistant message:", e);
          }
        }
        return {
          response: responseText,
          sessionId
        };
      } catch (error) {
        console.error("[Chatbot] LLM invocation error:", error);
        return {
          response: "\u305F\u3060\u3044\u307E\u30B7\u30B9\u30C6\u30E0\u304C\u6DF7\u307F\u5408\u3063\u3066\u304A\u308A\u307E\u3059\u3002\u3057\u3070\u3089\u304F\u3057\u3066\u304B\u3089\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
          sessionId
        };
      }
    }),
    // Get suggested questions based on context (enhanced with FAQ)
    getSuggestions: publicProcedure.input(z.object({
      page: z.string().optional(),
      productId: z.number().optional()
    })).query(async ({
      input
    }) => {
      const faqs2 = await getAllChatbotFaqs(true);
      if (faqs2.length > 0) {
        const faqSuggestions = faqs2.slice(0, 3).map(f => f.questionJa || f.questionKo || "").filter(Boolean);
        if (faqSuggestions.length >= 2) return faqSuggestions;
      }
      const baseSuggestions = ["\u9001\u6599\u306F\u3044\u304F\u3089\u3067\u3059\u304B\uFF1F", "\u4EBA\u6C17\u5546\u54C1\u3092\u6559\u3048\u3066\u304F\u3060\u3055\u3044", "\u6CE8\u6587\u306E\u914D\u9001\u72B6\u6CC1\u3092\u78BA\u8A8D\u3057\u305F\u3044"];
      if (input.productId) {
        try {
          const product = await getProductById(input.productId);
          if (product) {
            return [`${product.nameJa}\u306E\u4F7F\u3044\u65B9\u3092\u6559\u3048\u3066\u304F\u3060\u3055\u3044`, `${product.nameJa}\u306E\u526F\u4F5C\u7528\u306F\u3042\u308A\u307E\u3059\u304B\uFF1F`, "\u4F3C\u305F\u5546\u54C1\u3092\u6559\u3048\u3066\u304F\u3060\u3055\u3044"];
          }
        } catch (e) {}
      }
      if (input.page === "cart") {
        return ["\u30AF\u30FC\u30DD\u30F3\u306E\u4F7F\u3044\u65B9\u3092\u6559\u3048\u3066\u304F\u3060\u3055\u3044", "\u9001\u6599\u306F\u3044\u304F\u3089\u3067\u3059\u304B\uFF1F", "\u652F\u6255\u3044\u65B9\u6CD5\u306B\u3064\u3044\u3066\u6559\u3048\u3066\u304F\u3060\u3055\u3044"];
      }
      if (input.page === "mypage") {
        return ["\u6CE8\u6587\u306E\u914D\u9001\u72B6\u6CC1\u3092\u78BA\u8A8D\u3057\u305F\u3044", "\u30DD\u30A4\u30F3\u30C8\u306E\u4F7F\u3044\u65B9\u3092\u6559\u3048\u3066\u304F\u3060\u3055\u3044", "\u8FD4\u54C1\u30FB\u4EA4\u63DB\u306B\u3064\u3044\u3066\u6559\u3048\u3066\u304F\u3060\u3055\u3044"];
      }
      return baseSuggestions;
    }),
    // Get active FAQs for frontend quick access
    getActiveFaqs: publicProcedure.query(async () => {
      return await getAllChatbotFaqs(true);
    }),
    // Get chatbot settings for frontend
    getSettings: publicProcedure.query(async () => {
      const settings = await getAllChatbotSettings();
      const result = {};
      for (const s of settings) {
        result[s.key] = s.value;
      }
      return result;
    }),
    // Search products for chatbot (returns product cards with image, price, stock)
    searchProducts: publicProcedure.input(z.object({
      query: z.string().min(1),
      limit: z.number().min(1).max(10).optional().default(5)
    })).query(async ({
      input
    }) => {
      const allProducts = await searchProducts(input.query);
      const limitedProducts = allProducts.slice(0, input.limit);
      return limitedProducts.map(p => ({
        id: p.id,
        name: p.nameJa || p.name,
        price: p.price,
        imageUrl: p.imageUrl,
        stock: p.stock,
        isInStock: p.stock > 0
      }));
    })
  }),
  // Admin Chatbot Management
  adminChatbot: router({
    // Dashboard statistics
    getStats: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return await getChatbotStats();
    }),
    // Conversation list
    getConversations: protectedProcedure.input(z.object({
      limit: z.number().min(1).max(100).optional(),
      offset: z.number().min(0).optional(),
      status: z.string().optional()
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return await getAllChatbotConversations(input);
    }),
    // Conversation messages
    getMessages: protectedProcedure.input(z.object({
      conversationId: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return await getChatbotMessages(input.conversationId);
    }),
    // End conversation
    endConversation: protectedProcedure.input(z.object({
      conversationId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      await updateChatbotConversation(input.conversationId, {
        status: "ended",
        endedAt: /* @__PURE__ */new Date()
      });
      return {
        success: true
      };
    }),
    // FAQ CRUD
    getFaqs: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return await getAllChatbotFaqs();
    }),
    getFaqById: protectedProcedure.input(z.object({
      id: z.number()
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return await getChatbotFaqById(input.id);
    }),
    createFaq: protectedProcedure.input(z.object({
      questionJa: z.string().optional(),
      questionKo: z.string().optional(),
      answerJa: z.string().optional(),
      answerKo: z.string().optional(),
      category: z.enum(["product", "order_shipping", "payment", "member_points", "other"]),
      keywords: z.string().optional(),
      sortOrder: z.number().optional(),
      isActive: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const id = await createChatbotFaq(input);
      return {
        id
      };
    }),
    updateFaq: protectedProcedure.input(z.object({
      id: z.number(),
      questionJa: z.string().optional().nullable(),
      questionKo: z.string().optional().nullable(),
      answerJa: z.string().optional().nullable(),
      answerKo: z.string().optional().nullable(),
      category: z.enum(["product", "order_shipping", "payment", "member_points", "other"]).optional(),
      keywords: z.string().optional().nullable(),
      sortOrder: z.number().optional(),
      isActive: z.number().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        id,
        ...data
      } = input;
      await updateChatbotFaq(id, data);
      return {
        success: true
      };
    }),
    deleteFaq: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      await deleteChatbotFaq(input.id);
      return {
        success: true
      };
    }),
    // Settings
    getSettings: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return await getAllChatbotSettings();
    }),
    updateSetting: protectedProcedure.input(z.object({
      key: z.string(),
      value: z.string(),
      description: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      await upsertChatbotSetting(input.key, input.value, input.description);
      return {
        success: true
      };
    }),
    // Blocked Keywords
    getBlockedKeywords: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return await getAllBlockedKeywords();
    }),
    addBlockedKeyword: protectedProcedure.input(z.object({
      keyword: z.string().min(1),
      reason: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const id = await createBlockedKeyword(input.keyword, input.reason);
      if (id === null) throw new TRPCError({
        code: "CONFLICT",
        message: "\u3053\u306E\u30AD\u30FC\u30EF\u30FC\u30C9\u306F\u65E2\u306B\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u3059"
      });
      return {
        id
      };
    }),
    removeBlockedKeyword: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      await deleteBlockedKeyword(input.id);
      return {
        success: true
      };
    })
  }),
  // AI Recommendation router
  recommendation: router({
    getForUser: protectedProcedure.input(z.object({
      limit: z.number().min(1).max(30).optional()
    })).query(async ({
      ctx,
      input
    }) => {
      return await getPersonalizedRecommendations(ctx.user.id, input.limit || 6);
    }),
    getForProduct: publicProcedure.input(z.object({
      productId: z.number(),
      categoryId: z.number(),
      limit: z.number().min(1).max(20).optional()
    })).query(async ({
      ctx,
      input
    }) => {
      const userId = ctx.user?.id || null;
      return await getSmartRelatedProducts(userId, input.productId, input.categoryId, input.limit || 6);
    }),
    getPopular: publicProcedure.input(z.object({
      limit: z.number().min(1).max(20).optional()
    })).query(async ({
      input
    }) => {
      const all = await getPopularProducts();
      return all.slice(0, input.limit || 6);
    }),
    // AI-powered "customers also bought" recommendations
    getAlsoBought: publicProcedure.input(z.object({
      productId: z.number(),
      limit: z.number().min(1).max(10).optional()
    })).query(async ({
      input
    }) => {
      const db = await getDb();
      if (!db) return [];
      try {
        const alsoBought = await db.select({
          productId: orderItems.productId,
          count: sql`COUNT(DISTINCT ${orderItems.orderId})`
        }).from(orderItems).where(sql`${orderItems.orderId} IN (
                SELECT ${orderItems.orderId} FROM ${orderItems} WHERE ${orderItems.productId} = ${input.productId}
              ) AND ${orderItems.productId} != ${input.productId}`).groupBy(orderItems.productId).orderBy(desc(sql`COUNT(DISTINCT ${orderItems.orderId})`)).limit(input.limit || 6);
        if (alsoBought.length === 0) return [];
        const productIds = alsoBought.map(a => a.productId);
        const result = await db.select().from(products).where(sql`${products.id} IN (${sql.raw(productIds.join(","))})`);
        return result;
      } catch (error) {
        console.error("[Recommendation] Also bought error:", error);
        return [];
      }
    })
  }),
  // Coupon system router
  coupon: router({
    // Validate and apply coupon code
    validate: publicProcedure.input(z.object({
      code: z.string().min(1),
      orderAmount: z.number().min(0),
      userId: z.number().optional()
    })).mutation(async ({
      input
    }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "DB unavailable"
      });
      const [coupon] = await db.select().from(coupons).where(eq(coupons.code, input.code.toUpperCase())).limit(1);
      if (!coupon) throw new TRPCError({
        code: "NOT_FOUND",
        message: "\u30AF\u30FC\u30DD\u30F3\u30B3\u30FC\u30C9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093"
      });
      if (!coupon.isActive) throw new TRPCError({
        code: "BAD_REQUEST",
        message: "\u3053\u306E\u30AF\u30FC\u30DD\u30F3\u306F\u7121\u52B9\u3067\u3059"
      });
      const now = /* @__PURE__ */new Date();
      const nowMs = now.getTime();
      if (coupon.startsAt && nowMs < new Date(coupon.startsAt).getTime()) throw new TRPCError({
        code: "BAD_REQUEST",
        message: "\u3053\u306E\u30AF\u30FC\u30DD\u30F3\u306F\u307E\u3060\u6709\u52B9\u671F\u9593\u524D\u3067\u3059"
      });
      if (coupon.expiresAt && nowMs > new Date(coupon.expiresAt).getTime()) throw new TRPCError({
        code: "BAD_REQUEST",
        message: "\u3053\u306E\u30AF\u30FC\u30DD\u30F3\u306F\u6709\u52B9\u671F\u9650\u5207\u308C\u3067\u3059"
      });
      if (coupon.maxUses && coupon.currentUses >= coupon.maxUses) throw new TRPCError({
        code: "BAD_REQUEST",
        message: "\u3053\u306E\u30AF\u30FC\u30DD\u30F3\u306F\u4F7F\u7528\u4E0A\u9650\u306B\u9054\u3057\u307E\u3057\u305F"
      });
      const minOrder = parseFloat(coupon.minOrderAmount || "0");
      if (input.orderAmount < minOrder) throw new TRPCError({
        code: "BAD_REQUEST",
        message: `${Math.round(minOrder).toLocaleString()}\u5186\u4EE5\u4E0A\u306E\u3054\u6CE8\u6587\u3067\u4F7F\u7528\u53EF\u80FD\u3067\u3059`
      });
      if (input.userId && coupon.maxUsesPerUser) {
        const userUsages = await db.select().from(couponUsages).where(and(eq(couponUsages.couponId, coupon.id), eq(couponUsages.userId, input.userId)));
        if (userUsages.length >= coupon.maxUsesPerUser) throw new TRPCError({
          code: "BAD_REQUEST",
          message: "\u3053\u306E\u30AF\u30FC\u30DD\u30F3\u306E\u4F7F\u7528\u56DE\u6570\u4E0A\u9650\u306B\u9054\u3057\u307E\u3057\u305F"
        });
      }
      let discountAmount = 0;
      if (coupon.discountType === "percentage") {
        discountAmount = input.orderAmount * (parseFloat(coupon.discountValue) / 100);
        if (coupon.maxDiscountAmount) {
          discountAmount = Math.min(discountAmount, parseFloat(coupon.maxDiscountAmount));
        }
      } else {
        discountAmount = parseFloat(coupon.discountValue);
      }
      discountAmount = Math.min(discountAmount, input.orderAmount);
      return {
        couponId: coupon.id,
        code: coupon.code,
        nameJa: coupon.nameJa,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discountAmount: Math.round(discountAmount)
      };
    }),
    // Record coupon usage after order
    recordUsage: protectedProcedure.input(z.object({
      couponId: z.number(),
      orderId: z.union([z.string().regex(/^\d+$/), z.number().int().safe()]),
      discountAmount: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const db = await getDb();
      if (!db) return {
        success: false
      };
      await db.insert(couponUsages).values({
        couponId: input.couponId,
        userId: ctx.user.id,
        orderId: input.orderId,
        discountAmount: input.discountAmount.toString()
      });
      await db.update(coupons).set({
        currentUses: sql`${coupons.currentUses} + 1`
      }).where(eq(coupons.id, input.couponId));
      return {
        success: true
      };
    }),
    // Admin: list all coupons
    adminList: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return getOpamallCoupons();
    }),
    // User: get my coupon usage history
    myUsageList: protectedProcedure.query(async ({
      ctx
    }) => {
      const db = await getDb();
      if (!db) return [];
      const usages = await db.select({
        usageId: couponUsages.id,
        couponId: couponUsages.couponId,
        orderId: couponUsages.orderId,
        discountAmount: couponUsages.discountAmount,
        usedAt: couponUsages.usedAt,
        code: coupons.code,
        nameJa: coupons.nameJa,
        description: coupons.description,
        discountType: coupons.discountType,
        discountValue: coupons.discountValue,
        minOrderAmount: coupons.minOrderAmount,
        expiresAt: coupons.expiresAt,
        isActive: coupons.isActive
      }).from(couponUsages).innerJoin(coupons, eq(couponUsages.couponId, coupons.id)).where(eq(couponUsages.userId, ctx.user.id)).orderBy(desc(couponUsages.usedAt));
      return usages;
    }),
    // User: get all active coupons (publicly visible)
    listActive: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      const now = /* @__PURE__ */new Date();
      return await db.select().from(coupons).where(and(eq(coupons.isActive, true), or(isNull(coupons.expiresAt), gt(coupons.expiresAt, now)))).orderBy(desc(coupons.createdAt));
    }),
    // Admin: create coupon
    adminCreate: protectedProcedure.input(z.object({
      code: z.string().min(1).max(50),
      nameJa: z.string().min(1),
      description: z.string().optional(),
      discountType: z.enum(["percentage", "fixed"]),
      discountValue: z.number().min(0),
      minOrderAmount: z.number().min(0).optional(),
      maxDiscountAmount: z.number().min(0).optional(),
      maxUses: z.number().min(1).optional(),
      maxUsesPerUser: z.number().min(1).optional(),
      startsAt: z.string().optional(),
      expiresAt: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      await db.insert(coupons).values({
        code: input.code.toUpperCase(),
        nameJa: input.nameJa,
        description: input.description || null,
        discountType: input.discountType,
        discountValue: input.discountValue.toString(),
        minOrderAmount: (input.minOrderAmount || 0).toString(),
        maxDiscountAmount: input.maxDiscountAmount ? input.maxDiscountAmount.toString() : null,
        maxUses: input.maxUses || null,
        maxUsesPerUser: input.maxUsesPerUser || 1,
        startsAt: input.startsAt ? new Date(input.startsAt) : null,
        expiresAt: input.expiresAt ? new Date(input.expiresAt) : null
      });
      return {
        success: true
      };
    }),
    // Admin: update coupon
    adminUpdate: protectedProcedure.input(z.object({
      id: z.number(),
      nameJa: z.string().min(1).optional(),
      description: z.string().optional(),
      discountType: z.enum(["percentage", "fixed"]).optional(),
      discountValue: z.number().min(0).optional(),
      minOrderAmount: z.number().min(0).optional(),
      maxDiscountAmount: z.number().min(0).optional().nullable(),
      maxUses: z.number().min(1).optional().nullable(),
      maxUsesPerUser: z.number().min(1).optional(),
      startsAt: z.string().optional().nullable(),
      expiresAt: z.string().optional().nullable(),
      isActive: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        id,
        ...updates
      } = input;
      const setData = {};
      if (updates.nameJa !== void 0) setData.nameJa = updates.nameJa;
      if (updates.description !== void 0) setData.description = updates.description;
      if (updates.discountType !== void 0) setData.discountType = updates.discountType;
      if (updates.discountValue !== void 0) setData.discountValue = updates.discountValue.toString();
      if (updates.minOrderAmount !== void 0) setData.minOrderAmount = updates.minOrderAmount.toString();
      if (updates.maxDiscountAmount !== void 0) setData.maxDiscountAmount = updates.maxDiscountAmount ? updates.maxDiscountAmount.toString() : null;
      if (updates.maxUses !== void 0) setData.maxUses = updates.maxUses;
      if (updates.maxUsesPerUser !== void 0) setData.maxUsesPerUser = updates.maxUsesPerUser;
      if (updates.startsAt !== void 0) setData.startsAt = updates.startsAt ? new Date(updates.startsAt) : null;
      if (updates.expiresAt !== void 0) setData.expiresAt = updates.expiresAt ? new Date(updates.expiresAt) : null;
      if (updates.isActive !== void 0) setData.isActive = updates.isActive;
      await db.update(coupons).set(setData).where(eq(coupons.id, id));
      return {
        success: true
      };
    }),
    // Admin: delete coupon
    adminDelete: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      await db.delete(couponUsages).where(eq(couponUsages.couponId, input.id));
      await db.delete(coupons).where(eq(coupons.id, input.id));
      return {
        success: true
      };
    }),
    // Get count of active coupons expiring within N days (for sidebar badge)
    getExpiringCount: protectedProcedure.input(z.object({
      days: z.number().min(1).max(30).default(7)
    })).query(async ({
      input
    }) => {
      const db = await getDb();
      if (!db) return {
        count: 0
      };
      const now = /* @__PURE__ */new Date();
      const future = new Date(now.getTime() + input.days * 24 * 60 * 60 * 1e3);
      const expiring = await db.select({
        id: coupons.id
      }).from(coupons).where(and(eq(coupons.isActive, true), sql`${coupons.expiresAt} IS NOT NULL`, sql`${coupons.expiresAt} > ${now.toISOString()}`, sql`${coupons.expiresAt} <= ${future.toISOString()}`));
      return {
        count: expiring.length
      };
    })
  }),
  // Point system router
  point: router({
    // Get current user's point balance
    getBalance: protectedProcedure.query(async ({
      ctx
    }) => {
      const {
        getUserPoints: getUserPoints3
      } = await import("./_core/pointService");
      const registeredUserId = getRegisteredUserId(ctx.user);
      const balance = await getUserPoints3(registeredUserId);
      return {
        balance
      };
    }),
    // Get point transaction history
    getHistory: protectedProcedure.input(z.object({
      limit: z.number().min(1).max(100).optional(),
      offset: z.number().min(0).optional()
    })).query(async ({
      ctx,
      input
    }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database connection failed"
      });
      const registeredUserId = getRegisteredUserId(ctx.user);
      const limit = input.limit || 20;
      const offset = input.offset || 0;
      const [rows, countResult] = await Promise.all([db.select().from(pointTransactions).where(eq(pointTransactions.userId, registeredUserId)).orderBy(desc(pointTransactions.createdAt)).limit(limit).offset(offset), db.select({
        count: sql`COUNT(*)`
      }).from(pointTransactions).where(eq(pointTransactions.userId, registeredUserId))]);
      return {
        rows,
        total: Number(countResult[0]?.count ?? 0)
      };
    }),
    // Calculate max spendable points for order
    calculateMaxSpendable: protectedProcedure.input(z.object({
      orderAmount: z.number().min(0)
    })).query(async ({
      ctx,
      input
    }) => {
      const {
        getUserPoints: getUserPoints3,
        calculateMaxSpendablePoints: calculateMaxSpendablePoints2
      } = await import("./_core/pointService");
      const registeredUserId = getRegisteredUserId(ctx.user);
      const balance = await getUserPoints3(registeredUserId);
      const maxSpendable = calculateMaxSpendablePoints2(balance, input.orderAmount);
      return {
        balance,
        maxSpendable
      };
    }),
    // Admin: Manually adjust user points
    adminAdjust: adminProcedure.input(z.object({
      userId: z.number().min(1),
      amount: z.number().min(1),
      description: z.string().min(1),
      isAdd: z.boolean()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const {
        adminAdjustPoints: adminAdjustPoints2
      } = await import("./_core/pointService");
      const result = await adminAdjustPoints2(input.userId, input.amount, input.description, input.isAdd);
      if (!result.success) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: result.message
        });
      }
      return result;
    }),
    // Admin: Get user's point history (server-side pagination + total)
    adminGetHistory: adminProcedure.input(z.object({
      userId: z.number().min(1),
      limit: z.number().min(1).max(500).optional(),
      offset: z.number().min(0).optional()
    })).query(async ({
      ctx,
      input
    }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database connection failed"
      });
      const limit = input.limit || 10;
      const offset = input.offset || 0;
      const [rows, countResult] = await Promise.all([db.select().from(pointTransactions).where(eq(pointTransactions.userId, input.userId)).orderBy(desc(pointTransactions.createdAt)).limit(limit).offset(offset), db.select({
        count: sql`COUNT(*)`
      }).from(pointTransactions).where(eq(pointTransactions.userId, input.userId))]);
      return {
        rows,
        total: Number(countResult[0]?.count ?? 0)
      };
    }),
    // Admin: Get ALL point transactions across all users
    adminGetAllTransactions: protectedProcedure.input(z.object({
      limit: z.number().min(1).max(200).optional(),
      offset: z.number().min(0).optional(),
      userId: z.number().optional(),
      type: z.enum(["earn", "spend", "admin_add", "admin_deduct", "all"]).optional(),
      search: z.string().optional(),
      // ID/会員名/メール/注文番号統合検索
      dateFrom: z.string().optional(),
      // YYYY-MM-DD
      dateTo: z.string().optional(),
      // YYYY-MM-DD
      balanceSort: z.enum(["asc", "desc"]).optional()
      // 残高ソート
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database connection failed"
      });
      const limit = input.limit || 50;
      const offset = input.offset || 0;
      const conditions = [];
      if (input.userId) conditions.push(eq(pointTransactions.userId, input.userId));
      if (input.type && input.type !== "all") conditions.push(eq(pointTransactions.type, input.type));
      if (input.search && input.search.trim()) {
        const s = input.search.trim();
        const numId = parseInt(s);
        const searchConds = [like(registeredUsers.nameKanji, `%${s}%`), like(registeredUsers.email, `%${s}%`)];
        if (!isNaN(numId)) {
          searchConds.push(eq(pointTransactions.userId, numId));
          searchConds.push(eq(pointTransactions.orderId, numId));
        }
        conditions.push(or(...searchConds));
      }
      if (input.dateFrom) {
        conditions.push(sql`DATE(${pointTransactions.createdAt}) >= ${input.dateFrom}`);
      }
      if (input.dateTo) {
        conditions.push(sql`DATE(${pointTransactions.createdAt}) <= ${input.dateTo}`);
      }
      const whereClause = conditions.length > 0 ? and(...conditions) : void 0;
      const orderClause = input.balanceSort ? input.balanceSort === "desc" ? desc(pointTransactions.balance) : asc(pointTransactions.balance) : desc(pointTransactions.createdAt);
      const rawRows = await db.select({
        id: pointTransactions.id,
        userId: pointTransactions.userId,
        userName: registeredUsers.nameKanji,
        userEmailFromJoin: registeredUsers.email,
        userEmailFromTx: pointTransactions.userEmail,
        orderId: pointTransactions.orderId,
        type: pointTransactions.type,
        amount: pointTransactions.amount,
        balance: pointTransactions.balance,
        description: pointTransactions.description,
        createdAt: pointTransactions.createdAt
      }).from(pointTransactions).leftJoin(registeredUsers, eq(pointTransactions.userId, registeredUsers.id)).where(whereClause).orderBy(orderClause).limit(limit).offset(offset);
      const rows = rawRows.map(r => ({
        ...r,
        userEmail: r.userEmailFromJoin || r.userEmailFromTx || null,
        userEmailFromJoin: void 0,
        userEmailFromTx: void 0
      }));
      const [countRow] = await db.select({
        total: sql`COUNT(*)`
      }).from(pointTransactions).leftJoin(registeredUsers, eq(pointTransactions.userId, registeredUsers.id)).where(whereClause);
      return {
        rows,
        total: Number(countRow?.total ?? 0)
      };
    }),
    // Admin: Search users for point adjustment
    adminSearchUsers: protectedProcedure.input(z.object({
      query: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (!ctx.user || ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002"
        });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database connection failed"
      });
      const q = `%${input.query}%`;
      const users2 = await db.select({
        id: registeredUsers.id,
        name: registeredUsers.nameKanji,
        email: registeredUsers.email,
        points: registeredUsers.points
      }).from(registeredUsers).where(or(like(registeredUsers.nameKanji, q), like(registeredUsers.email, q))).limit(10);
      return users2;
    })
  }),
  // Product Q&A routes
  productQuestion: router({
    // Admin: Get all questions with product info
    adminList: adminProcedure.input(z.object({
      limit: z.number().min(1).max(1e3).optional()
    })).query(async ({
      ctx,
      input
    }) => {
      const [rows] = await opamallPool.query(`SELECT q.iq_id as id, q.it_id as productId, i.it_name as productName,
                q.iq_question as question, NULLIF(q.iq_answer, '') as answer, NULL as answerImageUrl,
                NULL as answeredBy, CASE WHEN q.iq_answer != '' THEN q.iq_time ELSE NULL END as answeredAt,
                q.iq_time as createdAt, (q.iq_answer != '') as isAnswered
         FROM g5_shop_item_qa q LEFT JOIN g5_shop_item i ON i.it_id = q.it_id
         ORDER BY q.iq_id DESC
         LIMIT ?`, [input.limit || 100]);
      return rows.map(r => ({
        ...r,
        answer: liveShop.qaAnswerText(r.answer),
        answerImageUrl: liveShop.qaAnswerImage(r.answer),
        isAnswered: !!r.isAnswered
      }));
    }),
    // Get questions for a product
    list: publicProcedure.input(z.object({
      productId: z.number().min(1),
      limit: z.number().min(1).max(100).optional(),
      offset: z.number().min(0).optional()
    })).query(async ({
      input
    }) => {
      const limit = input.limit || 10;
      const offset = input.offset || 0;
      return withCache(`productQuestion:list:${input.productId}:${limit}:${offset}`, TTL_10MIN, async () => {
        const db = await getDb();
        if (!db) throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Database not available"
        });
        const {
          productQuestions: productQuestions2
        } = await import("../drizzle/schema");
        const questions = await db.select().from(productQuestions2).where(eq(productQuestions2.productId, input.productId)).orderBy(desc(productQuestions2.createdAt)).limit(limit).offset(offset);
        return questions;
      });
    }),
    // Create a question (customer)
    create: protectedProcedure.input(z.object({
      productId: z.number().min(1),
      questionText: z.string().min(1).max(1e3)
    })).mutation(async ({
      ctx,
      input
    }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database not available"
      });
      const {
        productQuestions: productQuestions2,
        products: products2
      } = await import("../drizzle/schema");
      const result = await db.insert(productQuestions2).values({
        productId: input.productId,
        userId: ctx.user.id,
        question: input.questionText,
        createdAt: /* @__PURE__ */new Date()
      });
      try {
        const {
          sendNewProductQuestionNotification: sendNewProductQuestionNotification2
        } = await import("./_core/emailService");
        const {
          getSiteSetting: getSiteSetting2
        } = await import("./db");
        const fromAddressSetting = await getSiteSetting2("EMAIL_FROM_ADDRESS");
        const fromNameSetting = await getSiteSetting2("EMAIL_FROM_NAME");
        const fromAddress = fromAddressSetting?.value || void 0;
        const fromName = fromNameSetting?.value || void 0;
        const adminEmailSetting = await getSiteSetting2("ADMIN_NOTIFICATION_EMAIL");
        const adminEmail = adminEmailSetting?.value || process.env.OWNER_NAME || "kim2025.platform@gmail.com";
        const productRow = await db.select({
          name: products2.name,
          nameJa: products2.nameJa
        }).from(products2).where(eq(products2.id, input.productId)).limit(1);
        const productName = productRow[0]?.nameJa || productRow[0]?.name || `\u5546\u54C1 #${input.productId}`;
        const newId = result[0]?.insertId ? Number(result[0].insertId) : 0;
        await sendNewProductQuestionNotification2(adminEmail, {
          id: newId,
          productName,
          question: input.questionText,
          userName: ctx.user.name || "\u533F\u540D",
          userEmail: ctx.user.email || ""
        }, fromAddress, fromName);
      } catch (emailError) {
        console.error("[ProductQuestion] Failed to send admin notification email:", emailError);
      }
      return {
        success: true
      };
    }),
    // Answer a question (admin)
    answer: adminProcedure.input(z.object({
      questionId: z.number().min(1),
      answerText: z.string().min(1).max(1e3),
      answerImageUrl: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const finalAnswer = liveShop.qaAnswer(input.answerText, input.answerImageUrl);
      await opamallPool.query("UPDATE g5_shop_item_qa SET iq_answer = ? WHERE iq_id = ?", [finalAnswer, input.questionId]);
      return {
        success: true
      };
    }),
    // Delete answer only (admin))
    deleteAnswer: adminProcedure.input(z.object({
      questionId: z.number().min(1)
    })).mutation(async ({
      input
    }) => {
      await opamallPool.query("UPDATE g5_shop_item_qa SET iq_answer = '' WHERE iq_id = ?", [input.questionId]);
      return {
        success: true
      };
    }),
    // Upload answer image (admin)
    uploadAnswerImage: adminProcedure.input(z.object({
      fileName: z.string(),
      fileData: z.string(),
      contentType: z.string()
    })).mutation(async ({
      input
    }) => {
      const {
        storagePut: storagePut2
      } = await import("./storage");
      const buffer = Buffer.from(input.fileData, "base64");
      const key = `qa-answers/${Date.now()}-${input.fileName}`;
      const {
        url
      } = await liveShop.uploadImage(input.fileData, "qa-answers");
      return {
        url
      };
    }),
    // Delete a question (admin)
    delete: adminProcedure.input(z.object({
      questionId: z.number().min(1)
    })).mutation(async ({
      ctx,
      input
    }) => {
      await opamallPool.query("DELETE FROM g5_shop_item_qa WHERE iq_id = ?", [input.questionId]);
      return {
        success: true
      };
    })
  }),
  // Analytics routes
  analytics: router({
    // 공개: 페이지뷰 추적
    trackPageView: publicProcedure.input(z.object({
      page: z.string(),
      referrer: z.string().optional(),
      sessionId: z.string(),
      userAgent: z.string().optional(),
      country: z.string().optional(),
      countryName: z.string().optional()
    })).mutation(async ({
      input
    }) => {
      try {
        const {
          trackPageView: trackPageView2
        } = await import("./analytics");
        await trackPageView2({
          page: input.page,
          referrer: input.referrer || null,
          sessionId: input.sessionId,
          userAgent: input.userAgent || null,
          country: input.country || null,
          countryName: input.countryName || null,
          timestamp: /* @__PURE__ */new Date()
        });
        return {
          success: true
        };
      } catch (e) {
        return {
          success: false
        };
      }
    }),
    // 공개: 검색 키워드 추적
    trackSearch: publicProcedure.input(z.object({
      keyword: z.string()
    })).mutation(async ({
      input
    }) => {
      try {
        const {
          trackSearchKeyword: trackSearchKeyword2
        } = await import("./analytics");
        const today = (/* @__PURE__ */new Date()).toISOString().split("T")[0];
        await trackSearchKeyword2(input.keyword.trim(), today);
        return {
          success: true
        };
      } catch (e) {
        return {
          success: false
        };
      }
    }),
    // 관리자 전용: 애널리틱스 요약
    getSummary: protectedProcedure.input(z.object({
      startDate: z.date(),
      endDate: z.date()
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN"
        });
      }
      const {
        getAnalyticsSummary: getAnalyticsSummary2
      } = await import("./analytics");
      return getAnalyticsSummary2(input.startDate, input.endDate);
    }),
    // 관리자 전용: 일일 통계
    getDailyStats: protectedProcedure.input(z.object({
      startDate: z.string(),
      endDate: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN"
        });
      }
      const {
        getDailyStatsRange: getDailyStatsRange2
      } = await import("./analytics");
      return getDailyStatsRange2(input.startDate, input.endDate);
    }),
    // 관리자 전용: 국가별 통계
    getCountryStats: protectedProcedure.input(z.object({
      date: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN"
        });
      }
      const {
        getCountryStats: getCountryStats2
      } = await import("./analytics");
      return getCountryStats2(input.date);
    }),
    // 관리자 전용: 검색 키워드 통계
    getSearchKeywords: protectedProcedure.input(z.object({
      startDate: z.string(),
      endDate: z.string(),
      limit: z.number().optional().default(20)
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN"
        });
      }
      const {
        getSearchKeywordStats: getSearchKeywordStats2
      } = await import("./analytics");
      const data = await getSearchKeywordStats2(input.startDate, input.endDate);
      return data.slice(0, input.limit);
    }),
    // Get dashboard analytics (기존 프로시저 유지)
    getDashboard: adminProcedure.input(z.object({
      dateRange: z.enum(["7d", "30d", "90d"])
    })).query(async ({
      input
    }) => liveShop.salesDashboard(opamallPool, input.dateRange)),
    exportCSV: adminProcedure.input(z.object({
      dateRange: z.enum(["7d", "30d", "90d"]),
      dataType: z.enum(["revenue", "topProducts", "orderStatus"])
    })).query(async ({
      input
    }) => liveShop.salesCSV(opamallPool, input.dateRange, input.dataType)),
    // 관리자 전용: 상품 수정 이력 조회
    getProductAuditLogs: protectedProcedure.input(z.object({
      productId: z.number().optional(),
      adminId: z.number().optional(),
      action: z.string().optional(),
      limit: z.number().optional().default(50),
      offset: z.number().optional().default(0)
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const logs = await getProductAuditLogs({
        productId: input.productId,
        adminId: input.adminId,
        action: input.action,
        limit: input.limit,
        offset: input.offset
      });
      const total = await getProductAuditLogCount({
        productId: input.productId,
        adminId: input.adminId,
        action: input.action
      });
      return {
        logs,
        total
      };
    })
  }),
  // Address management
  address: router({
    list: protectedProcedure.query(async ({
      ctx
    }) => {
      return await getUserAddresses(ctx.user.id);
    }),
    getDefault: protectedProcedure.query(async ({
      ctx
    }) => {
      return await getDefaultAddress(ctx.user.id);
    }),
    create: protectedProcedure.input(z.object({
      label: z.string().optional(),
      recipientNameKanji: z.string().min(1),
      recipientNameHiragana: z.string().min(1),
      postalCode: z.string().min(1),
      prefecture: z.string().min(1),
      city: z.string().min(1),
      address1: z.string().min(1),
      address2: z.string().optional(),
      phone: z.string().min(1),
      isDefault: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const newAddress = await createAddress({
        userId: ctx.user.id,
        ...input,
        isDefault: input.isDefault ?? false
      });
      if (!newAddress) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create address"
        });
      }
      return newAddress;
    }),
    update: protectedProcedure.input(z.object({
      id: z.number(),
      label: z.string().optional(),
      recipientNameKanji: z.string().min(1).optional(),
      recipientNameHiragana: z.string().min(1).optional(),
      postalCode: z.string().min(1).optional(),
      prefecture: z.string().min(1).optional(),
      city: z.string().min(1).optional(),
      address1: z.string().min(1).optional(),
      address2: z.string().optional(),
      phone: z.string().min(1).optional(),
      isDefault: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const {
        id,
        ...data
      } = input;
      const updated = await updateAddress(id, ctx.user.id, data);
      if (!updated) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Address not found"
        });
      }
      return updated;
    }),
    delete: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const success = await deleteAddress(input.id, ctx.user.id);
      if (!success) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Address not found"
        });
      }
      return {
        success
      };
    }),
    setDefault: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const success = await setDefaultAddress(input.id, ctx.user.id);
      if (!success) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Address not found"
        });
      }
      return {
        success
      };
    })
  }),
  // Legal Notice routes
  legalNotice: router({
    // Public: Get legal notice by key
    get: publicProcedure.input(z.object({
      key: z.string()
    })).query(async ({
      input
    }) => {
      const {
        getLegalNoticeByKey: getLegalNoticeByKey2
      } = await import("./db");
      return await getLegalNoticeByKey2(input.key);
    }),
    // Admin: Get all legal notices
    adminList: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u306E\u307F\u30A2\u30AF\u30BB\u30B9\u53EF\u80FD\u3067\u3059\u3002"
        });
      }
      const {
        getAllLegalNotices: getAllLegalNotices2
      } = await import("./db");
      return await getAllLegalNotices2();
    }),
    // Admin: Upsert legal notice
    adminUpsert: protectedProcedure.input(z.object({
      key: z.string(),
      titleJa: z.string().min(1),
      contentJa: z.string().min(1),
      isPublished: z.number().min(0).max(1).optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "\u7BA1\u7406\u8005\u306E\u307F\u30A2\u30AF\u30BB\u30B9\u53EF\u80FD\u3067\u3059\u3002"
        });
      }
      const {
        upsertLegalNotice: upsertLegalNotice2
      } = await import("./db");
      return await upsertLegalNotice2(input);
    })
  }),
  paymentSettings: paymentRouter,
  // ============================================================
  // ポイント有効期限通知API
  // ============================================================
  pointExpiry: router({
    // ログインユーザーの有効期限予定ポイント取得 (サイト内バナー通知用)
    getMyExpiringPoints: protectedProcedure.input(z.object({
      daysAhead: z.number().default(30)
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      const {
        getUserExpiringPoints: getUserExpiringPoints2
      } = await import("./db");
      return await getUserExpiringPoints2(ctx.user.id, input?.daysAhead ?? 30);
    }),
    // 管理者: 有効期限通知メール一括送信
    sendExpiryAlerts: protectedProcedure.mutation(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        getExpiringPointTransactions: getExpiringPointTransactions2,
        markPointExpiryNotified: markPointExpiryNotified2
      } = await import("./db");
      const {
        sendPointExpiryAlertEmail: sendPointExpiryAlertEmail2
      } = await import("./_core/emailService");
      const expiring = await getExpiringPointTransactions2(30);
      let sent = 0;
      let skipped = 0;
      for (const tx of expiring) {
        if (!tx.userEmail) {
          skipped++;
          continue;
        }
        try {
          await sendPointExpiryAlertEmail2({
            to: tx.userEmail,
            userName: tx.userName || "\u304A\u5BA2\u69D8",
            expiringPoints: tx.amount,
            expiryDate: tx.expiresAt
          });
          await markPointExpiryNotified2(tx.id);
          sent++;
        } catch {
          skipped++;
        }
      }
      return {
        sent,
        skipped,
        total: expiring.length
      };
    })
  }),
  // ============================================================
  // 管理者ポイント付与設定API
  // ============================================================
  pointSettings: router({
    // 全ポイント設定取得
    getAll: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const all = await getAllSiteSettings();
      const pointKeys = ["REVIEW_POINTS", "REVIEW_IMAGE_POINTS", "REVIEW_DETAIL_POINTS", "PURCHASE_POINTS_PERCENT", "SIGNUP_POINTS", "POINT_EXPIRY_MONTHS", "POINT_EXPIRY_ALERT_DAYS"];
      const defaults = {
        REVIEW_POINTS: "1500",
        REVIEW_IMAGE_POINTS: "500",
        REVIEW_DETAIL_POINTS: "200",
        PURCHASE_POINTS_PERCENT: "1",
        SIGNUP_POINTS: "300",
        POINT_EXPIRY_MONTHS: "12",
        POINT_EXPIRY_ALERT_DAYS: "30"
      };
      const result = {};
      for (const key of pointKeys) {
        const found = all.find(s => s.key === key);
        result[key] = found?.value ?? defaults[key] ?? "";
      }
      return result;
    }),
    // ポイント設定一括更新
    updateMany: protectedProcedure.input(z.array(z.object({
      key: z.string(),
      value: z.string(),
      changeNote: z.string().optional()
    }))).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const allSettings = await getAllSiteSettings();
      for (const item of input) {
        const previous = allSettings.find(s => s.key === item.key);
        await upsertSiteSetting(item.key, item.value);
        await createSettingAuditLog({
          settingKey: item.key,
          previousValue: previous?.value ?? null,
          newValue: item.value,
          changedBy: ctx.user.id,
          changedByName: ctx.user.nameKanji || ctx.user.name || void 0,
          changeNote: item.changeNote
        });
      }
      return {
        success: true,
        updated: input.length
      };
    }),
    // 設定変更履歴取得
    getAuditLogs: protectedProcedure.input(z.object({
      settingKey: z.string().optional(),
      limit: z.number().min(1).max(200).optional(),
      offset: z.number().min(0).optional()
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      return getSettingAuditLogs({
        settingKey: input?.settingKey,
        limit: input?.limit ?? 50,
        offset: input?.offset ?? 0
      });
    })
  }),
  // ─── Email Logs ─────────────────────────────────────────────────────────────
  emailLogs: router({
    // メールHTMLプレビュー生成 (管理者)
    getPreviewHtml: protectedProcedure.input(z.object({
      emailType: z.string()
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        generateEmailPreviewHtml: generateEmailPreviewHtml2
      } = await import("./_core/emailService");
      return {
        html: generateEmailPreviewHtml2(input.emailType)
      };
    }),
    // メール送信履歴取得 (管理者)
    getAll: protectedProcedure.input(z.object({
      emailType: z.string().optional(),
      status: z.enum(["sent", "failed", "skipped"]).optional(),
      limit: z.number().min(1).max(200).default(50),
      offset: z.number().min(0).default(0)
    }).optional()).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        getEmailLogs: getEmailLogs3
      } = await import("./db");
      return getEmailLogs3({
        emailType: input?.emailType,
        status: input?.status,
        limit: input?.limit ?? 50,
        offset: input?.offset ?? 0
      });
    }),
    // メール送信統計
    getStats: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        getEmailLogStats: getEmailLogStats2
      } = await import("./db");
      return getEmailLogStats2();
    }),
    // 日付別メール送信統計 (直近30日)
    getStatsByDate: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        getEmailLogStatsByDate: getEmailLogStatsByDate2
      } = await import("./db");
      return getEmailLogStatsByDate2();
    }),
    // メールタイプ別詳細統計
    getStatsByType: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        getEmailLogStatsByType: getEmailLogStatsByType2
      } = await import("./db");
      return getEmailLogStatsByType2();
    }),
    // ポイント有効期限通知テスト送信
    sendTestPointExpiry: protectedProcedure.input(z.object({
      to: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        sendPointExpiryAlertEmail: sendPointExpiryAlertEmail2
      } = await import("./_core/emailService");
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const testExpiryDate = /* @__PURE__ */new Date();
      testExpiryDate.setDate(testExpiryDate.getDate() + 30);
      const result = await sendPointExpiryAlertEmail2({
        to: input.to,
        userName: ctx.user.nameKanji || ctx.user.name || "\u30C6\u30B9\u30C8\u30E6\u30FC\u30B6\u30FC",
        expiringPoints: 3500,
        expiryDate: testExpiryDate
      });
      await createEmailLog2({
        emailType: "test_point_expiry",
        to: input.to,
        subject: "\u3010\u30C6\u30B9\u30C8\u3011\u30DD\u30A4\u30F3\u30C8\u5931\u52B9\u30A2\u30E9\u30FC\u30C8",
        status: result.success ? "sent" : "failed",
        errorMessage: result.error,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!result.success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: result.error || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    }),
    // 配送完了メールテスト送信
    sendTestDelivery: protectedProcedure.input(z.object({
      to: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        sendDeliveryCompletionEmail: sendDeliveryCompletionEmail2
      } = await import("./_core/emailService");
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const result = await sendDeliveryCompletionEmail2({
        to: input.to,
        userName: ctx.user.nameKanji || ctx.user.name || "\u30C6\u30B9\u30C8\u30E6\u30FC\u30B6\u30FC",
        orderNumber: "TEST-001",
        orderId: 0,
        orderItems: [{
          productId: 0,
          productNameJa: "\u30C6\u30B9\u30C8\u5546\u54C1",
          productImageUrl: null,
          orderItemId: 0
        }],
        reviewPoints: 1500
      });
      await createEmailLog2({
        emailType: "test_delivery",
        to: input.to,
        subject: "\u3010\u30C6\u30B9\u30C8\u3011\u914D\u9054\u5B8C\u4E86\u30E1\u30FC\u30EB",
        status: result.success ? "sent" : "failed",
        errorMessage: result.error,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!result.success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: result.error || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    }),
    // レビュー依頼メールテスト送信
    sendTestReviewReminder: protectedProcedure.input(z.object({
      to: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        sendReviewReminderEmail: sendReviewReminderEmail3
      } = await import("./_core/emailService");
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const result = await sendReviewReminderEmail3({
        to: input.to,
        userName: ctx.user.nameKanji || ctx.user.name || "\u30C6\u30B9\u30C8\u30E6\u30FC\u30B6\u30FC",
        orderNumber: "TEST-001",
        orderId: 0,
        orderDate: /* @__PURE__ */new Date(),
        orderItems: [{
          productId: 0,
          productNameJa: "\u30C6\u30B9\u30C8\u5546\u54C1",
          productImageUrl: null,
          orderItemId: 0
        }],
        reviewPoints: 1500,
        reminderType: "7days"
      });
      await createEmailLog2({
        emailType: "test_review_reminder",
        to: input.to,
        subject: "\u3010\u30C6\u30B9\u30C8\u3011\u30EC\u30D3\u30E5\u30FC\u30EA\u30DE\u30A4\u30F3\u30C0\u30FC",
        status: result.success ? "sent" : "failed",
        errorMessage: result.error,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!result.success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: result.error || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    }),
    // 注文キャンセルメールテスト送信
    sendTestOrderCancellation: protectedProcedure.input(z.object({
      to: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        sendOrderCancellationEmail: sendOrderCancellationEmail2
      } = await import("./_core/emailService");
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const result = await sendOrderCancellationEmail2({
        to: input.to,
        userName: ctx.user.nameKanji || ctx.user.name || "\u30C6\u30B9\u30C8\u30E6\u30FC\u30B6\u30FC",
        orderNumber: "TEST-CANCEL-001",
        orderId: 0,
        cancelledItems: [{
          productName: "Test Product A",
          productNameJa: "\u30C6\u30B9\u30C8\u5546\u54C1 A",
          quantity: 2,
          refundAmount: 3200
        }, {
          productName: "Test Product B",
          productNameJa: "\u30C6\u30B9\u30C8\u5546\u54C1 B",
          quantity: 1,
          refundAmount: 1800
        }],
        totalRefundAmount: 5e3,
        cancelReason: "\u30C6\u30B9\u30C8\u7528\u30AD\u30E3\u30F3\u30BB\u30EB",
        paymentMethod: "stripe",
        isFullCancellation: true
      });
      await createEmailLog2({
        emailType: "test_order_cancellation",
        to: input.to,
        subject: "\u3010\u30C6\u30B9\u30C8\u3011\u6CE8\u6587\u30AD\u30E3\u30F3\u30BB\u30EB\u78BA\u8A8D",
        status: result.success ? "sent" : "failed",
        errorMessage: result.error,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!result.success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: result.error || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    }),
    // 配送遅延メールテスト送信
    sendTestDelayedShipment: protectedProcedure.input(z.object({
      to: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        sendDelayedShipmentNotificationEmail: sendDelayedShipmentNotificationEmail2
      } = await import("./_core/emailService");
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const shippedDate = /* @__PURE__ */new Date();
      shippedDate.setDate(shippedDate.getDate() - 16);
      const result = await sendDelayedShipmentNotificationEmail2({
        to: input.to,
        userName: ctx.user.nameKanji || ctx.user.name || "\u30C6\u30B9\u30C8\u30E6\u30FC\u30B6\u30FC",
        orderNumber: "TEST-DELAY-001",
        daysDelayed: 16,
        trackingNumber: "JP123456789",
        carrierName: "\u65E5\u672C\u90F5\u4FBF",
        trackingUrl: "https://trackings.post.japanpost.jp/services/srv/search/",
        shippedAt: shippedDate
      });
      await createEmailLog2({
        emailType: "test_delayed_shipment",
        to: input.to,
        subject: "\u3010\u30C6\u30B9\u30C8\u3011\u914D\u9001\u9045\u5EF6\u306E\u304A\u77E5\u3089\u305B",
        status: result.success ? "sent" : "failed",
        errorMessage: result.error,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!result.success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: result.error || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    }),
    // お問い合わせ受付確認メールテスト送信
    sendTestInquiryReceipt: protectedProcedure.input(z.object({
      to: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        sendInquiryReceiptConfirmation: sendInquiryReceiptConfirmation2
      } = await import("./_core/emailService");
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const frontendUrl = process.env.VITE_FRONTEND_URL || "https://localhost:3000";
      let inquirySuccess = false;
      let inquiryError;
      try {
        const response = await sendInquiryReceiptConfirmation2(input.to, {
          id: 9999,
          title: "\u3010\u30C6\u30B9\u30C8\u3011\u5546\u54C1\u306E\u5728\u5EAB\u306B\u3064\u3044\u3066",
          content: "\u3053\u3061\u3089\u306F\u30C6\u30B9\u30C8\u7528\u306E\u304A\u554F\u3044\u5408\u308F\u305B\u5185\u5BB9\u3067\u3059\u3002\n\u5B9F\u969B\u306E\u304A\u554F\u3044\u5408\u308F\u305B\u3067\u306F\u3001\u304A\u5BA2\u69D8\u306E\u3054\u8CEA\u554F\u5185\u5BB9\u304C\u3053\u3053\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
          inquiryUrl: `${frontendUrl}/mypage/inquiries`
        });
        inquirySuccess = !response.error;
        inquiryError = response.error ? String(response.error) : void 0;
      } catch (e) {
        inquiryError = String(e);
      }
      await createEmailLog2({
        emailType: "test_inquiry_receipt",
        to: input.to,
        subject: "\u3010\u30C6\u30B9\u30C8\u3011\u304A\u554F\u3044\u5408\u308F\u305B\u53D7\u4ED8\u78BA\u8A8D",
        status: inquirySuccess ? "sent" : "failed",
        errorMessage: inquiryError,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!inquirySuccess) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: inquiryError || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    }),
    // 再決済誘導メールテスト送信
    sendTestRetryPayment: protectedProcedure.input(z.object({
      to: z.string().email()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        sendRetryPaymentEmail: sendRetryPaymentEmail2
      } = await import("./_core/emailService");
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const frontendUrl = process.env.VITE_FRONTEND_URL || "https://localhost:3000";
      const result = await sendRetryPaymentEmail2({
        to: input.to,
        customerName: ctx.user.nameKanji || ctx.user.name || "\u30C6\u30B9\u30C8\u30E6\u30FC\u30B6\u30FC",
        orderAmount: "\xA512,800",
        retryPaymentUrl: `${frontendUrl}/checkout`,
        failureReason: "\u30AB\u30FC\u30C9\u6B8B\u9AD8\u4E0D\u8DB3\uFF08\u30C6\u30B9\u30C8\uFF09"
      });
      await createEmailLog2({
        emailType: "test_retry_payment",
        to: input.to,
        subject: "\u3010\u30C6\u30B9\u30C8\u3011\u304A\u652F\u6255\u3044\u518D\u624B\u7D9A\u304D\u306E\u304A\u9858\u3044",
        status: result.success ? "sent" : "failed",
        errorMessage: result.error,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!result.success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: result.error || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    }),
    // 汎用テストメール送信 (emailType に応じて適切な関数を呼び出す)
    sendTestByType: protectedProcedure.input(z.object({
      to: z.string().email(),
      emailType: z.string()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const {
        createEmailLog: createEmailLog2
      } = await import("./db");
      const emailSvc = await import("./_core/emailService");
      const frontendUrl = process.env.VITE_FRONTEND_URL || "https://localhost:3000";
      const userName = ctx.user.nameKanji || ctx.user.name || "\u30C6\u30B9\u30C8\u30E6\u30FC\u30B6\u30FC";
      const orderNumber = "TEST-001";
      const reviewPoints = 1500;
      const testDate = /* @__PURE__ */new Date();
      let result;
      let subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30E1\u30FC\u30EB";
      switch (input.emailType) {
        case "test_email":
        case "registration_complete":
          result = await emailSvc.sendTestEmail({
            to: input.to,
            from: "noreply@cocokusuri.com",
            fromName: "Coco Kusuri"
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30C6\u30B9\u30C8\u30E1\u30FC\u30EB";
          break;
        case "order_confirmation":
        case "order_shipped":
        case "delivery_completion":
        case "test_delivery":
          result = await emailSvc.sendDeliveryCompletionEmail({
            to: input.to,
            userName,
            orderNumber,
            orderId: 0,
            orderItems: [{
              productId: 0,
              productNameJa: "\u30C6\u30B9\u30C8\u5546\u54C1",
              productImageUrl: null,
              orderItemId: 0
            }],
            reviewPoints
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u914D\u9054\u5B8C\u4E86\u30E1\u30FC\u30EB";
          break;
        case "review_reminder_7days":
        case "review_reminder_30days":
        case "test_review_reminder":
          result = await emailSvc.sendReviewReminderEmail({
            to: input.to,
            userName,
            orderNumber,
            orderId: 0,
            orderDate: testDate,
            orderItems: [{
              productId: 0,
              productNameJa: "\u30C6\u30B9\u30C8\u5546\u54C1",
              productImageUrl: null,
              orderItemId: 0
            }],
            reviewPoints,
            reminderType: input.emailType === "review_reminder_30days" ? "30days" : "7days"
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30EC\u30D3\u30E5\u30FC\u30EA\u30DE\u30A4\u30F3\u30C0\u30FC";
          break;
        case "order_cancellation":
          result = await emailSvc.sendOrderCancellationEmail({
            to: input.to,
            userName,
            orderNumber,
            orderId: 0,
            cancelledItems: [{
              productName: "Test Product",
              productNameJa: "\u30C6\u30B9\u30C8\u5546\u54C1",
              quantity: 1,
              refundAmount: 5e3
            }],
            totalRefundAmount: 5e3,
            cancelReason: "\u30C6\u30B9\u30C8\u30AD\u30E3\u30F3\u30BB\u30EB",
            paymentMethod: "stripe",
            isFullCancellation: true
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u6CE8\u6587\u30AD\u30E3\u30F3\u30BB\u30EB";
          break;
        case "delayed_shipment":
          result = await emailSvc.sendDelayedShipmentNotificationEmail({
            to: input.to,
            userName,
            orderNumber,
            daysDelayed: 3
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u914D\u9001\u9045\u5EF6";
          break;
        case "inquiry_receipt":
        case "test_inquiry_receipt":
          {
            try {
              await emailSvc.sendInquiryReceiptConfirmation(input.to, {
                id: 0,
                title: "\u30C6\u30B9\u30C8\u554F\u3044\u5408\u308F\u305B",
                content: "\u3053\u308C\u306F\u30C6\u30B9\u30C8\u554F\u3044\u5408\u308F\u305B\u3067\u3059\u3002",
                inquiryUrl: `${frontendUrl}/inquiries/0`
              });
              result = {
                success: true
              };
            } catch (e) {
              result = {
                success: false,
                error: String(e)
              };
            }
            subject = "\u3010\u30C6\u30B9\u30C8\u3011\u554F\u3044\u5408\u308F\u305B\u53D7\u4ED8";
            break;
          }
        case "retry_payment":
          result = await emailSvc.sendRetryPaymentEmail({
            to: input.to,
            customerName: userName,
            orderAmount: "\xA512,800",
            retryPaymentUrl: `${frontendUrl}/checkout`,
            failureReason: "\u30AB\u30FC\u30C9\u6B8B\u9AD8\u4E0D\u8DB3\uFF08\u30C6\u30B9\u30C8\uFF09"
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u518D\u6C7A\u6E08\u4F9D\u983C";
          break;
        case "point_earned":
        case "test_point_expiry":
        case "point_expiry_alert":
          {
            const expiryDate = new Date(Date.now() + 30 * 864e5);
            result = await emailSvc.sendPointExpiryAlertEmail({
              to: input.to,
              userName,
              expiringPoints: 3500,
              expiryDate
            });
            subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30DD\u30A4\u30F3\u30C8\u5931\u52B9\u30A2\u30E9\u30FC\u30C8";
            break;
          }
        case "coupon_issued":
          result = await emailSvc.sendCouponIssuedEmail({
            to: input.to,
            userName,
            couponCode: "TEST10",
            couponName: "\u30C6\u30B9\u30C8\u30AF\u30FC\u30DD\u30F3",
            discountType: "percentage",
            discountValue: 10,
            expiresAt: new Date(Date.now() + 30 * 864e5)
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30AF\u30FC\u30DD\u30F3\u767A\u884C";
          break;
        case "birthday_coupon":
          result = await emailSvc.sendBirthdayCouponEmail({
            to: input.to,
            userName,
            couponCode: "BDAY20",
            discountText: "20%\u5272\u5F15",
            expiresAt: new Date(Date.now() + 30 * 864e5)
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u8A95\u751F\u65E5\u30AF\u30FC\u30DD\u30F3";
          break;
        case "password_changed":
          result = await emailSvc.sendPasswordChangedEmail({
            to: input.to,
            userName
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30D1\u30B9\u30EF\u30FC\u30C9\u5909\u66F4";
          break;
        case "profile_updated":
          result = await emailSvc.sendProfileUpdatedEmail({
            to: input.to,
            userName,
            updatedFields: ["\u540D\u524D", "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9"]
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u66F4\u65B0";
          break;
        case "review_approved":
        case "review_rejected":
          result = await emailSvc.sendReviewStatusEmail({
            to: input.to,
            userName,
            productName: "\u30C6\u30B9\u30C8\u5546\u54C1",
            status: input.emailType === "review_approved" ? "approved" : "rejected",
            rejectReason: input.emailType === "review_rejected" ? "\u30C6\u30B9\u30C8\u7406\u7531" : void 0
          });
          subject = `\u3010\u30C6\u30B9\u30C8\u3011\u30EC\u30D3\u30E5\u30FC${input.emailType === "review_approved" ? "\u627F\u8A8D" : "\u5374\u4E0B"}`;
          break;
        case "restock_alert":
          result = await emailSvc.sendRestockAlertEmail({
            to: input.to,
            userName,
            productName: "\u30C6\u30B9\u30C8\u5546\u54C1",
            productUrl: `${frontendUrl}/products/1`,
            stock: 5
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u518D\u5165\u8377\u901A\u77E5";
          break;
        case "price_drop":
          result = await emailSvc.sendPriceDropEmail({
            to: input.to,
            userName,
            productName: "\u30C6\u30B9\u30C8\u5546\u54C1",
            originalPrice: 3e3,
            newPrice: 2200,
            discountRate: 27,
            productUrl: `${frontendUrl}/products/1`
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u4FA1\u683C\u4E0B\u843D\u901A\u77E5";
          break;
        case "event_started":
          result = await emailSvc.sendEventStartEmail({
            to: input.to,
            userName,
            eventTitle: "\u30C6\u30B9\u30C8\u30A4\u30D9\u30F3\u30C8",
            eventDescription: "\u3053\u308C\u306F\u30C6\u30B9\u30C8\u30A4\u30D9\u30F3\u30C8\u3067\u3059\u3002",
            startDate: /* @__PURE__ */new Date(),
            endDate: new Date(Date.now() + 7 * 864e5),
            eventUrl: `${frontendUrl}/events/1`
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30A4\u30D9\u30F3\u30C8\u958B\u59CB";
          break;
        case "event_ending_soon":
          result = await emailSvc.sendEventEndingSoonEmail({
            to: input.to,
            userName,
            eventTitle: "\u30C6\u30B9\u30C8\u30A4\u30D9\u30F3\u30C8",
            eventDescription: "\u30A4\u30D9\u30F3\u30C8\u7D42\u4E86\u307E\u3067\u3042\u3068\u308F\u305A\u304B\u3067\u3059\u3002",
            endDate: new Date(Date.now() + 24 * 36e5),
            eventUrl: `${frontendUrl}/events/1`
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u30A4\u30D9\u30F3\u30C8\u7D42\u4E86\u9593\u8FD1";
          break;
        case "announcement":
          result = await emailSvc.sendTestEmail({
            to: input.to,
            from: "noreply@cocokusuri.com",
            fromName: "Coco Kusuri"
          });
          subject = "\u3010\u30C6\u30B9\u30C8\u3011\u304A\u77E5\u3089\u305B";
          break;
        case "inquiry_reply":
        case "new_product_question":
        case "coupon_expiry_warning":
        case "first_purchase_coupon":
        default:
          result = await emailSvc.sendTestEmail({
            to: input.to,
            from: "noreply@cocokusuri.com",
            fromName: "Coco Kusuri"
          });
          subject = `\u3010\u30C6\u30B9\u30C8\u3011${input.emailType}`;
      }
      await createEmailLog2({
        emailType: input.emailType,
        to: input.to,
        subject,
        status: result.success ? "sent" : "failed",
        errorMessage: result.error,
        userId: ctx.user.id,
        metadata: JSON.stringify({
          isTest: true,
          sentBy: ctx.user.name
        })
      });
      if (!result.success) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: result.error || "\u9001\u4FE1\u5931\u6557"
      });
      return {
        success: true
      };
    })
  }),
  // お客様メール受信設定
  emailPreferences: router({
    // 自分の受信設定取得
    get: protectedProcedure.query(async ({
      ctx
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        emailPreferences: emailPreferences2
      } = await import("../drizzle/schema");
      const {
        eq: eq22
      } = await import("drizzle-orm");
      const [pref] = await database.select().from(emailPreferences2).where(eq22(emailPreferences2.userId, ctx.user.id)).limit(1);
      if (!pref) {
        return {
          orderConfirmation: true,
          orderShipped: true,
          orderDelivered: true,
          orderCancelled: true,
          refundProcessed: true,
          passwordChanged: true,
          marketingEmails: true,
          eventNotifications: true,
          couponNotifications: true,
          pointNotifications: true,
          reviewReminders: true,
          inquiryReplies: true,
          productQaReplies: true,
          newsletter: false
        };
      }
      return pref;
    }),
    // 受信設定更新
    update: protectedProcedure.input(z.object({
      orderConfirmation: z.boolean().optional(),
      orderShipped: z.boolean().optional(),
      orderDelivered: z.boolean().optional(),
      orderCancelled: z.boolean().optional(),
      refundProcessed: z.boolean().optional(),
      passwordChanged: z.boolean().optional(),
      marketingEmails: z.boolean().optional(),
      eventNotifications: z.boolean().optional(),
      couponNotifications: z.boolean().optional(),
      pointNotifications: z.boolean().optional(),
      reviewReminders: z.boolean().optional(),
      inquiryReplies: z.boolean().optional(),
      productQaReplies: z.boolean().optional(),
      newsletter: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        emailPreferences: emailPreferences2
      } = await import("../drizzle/schema");
      const {
        eq: eq22
      } = await import("drizzle-orm");
      const [existing] = await database.select().from(emailPreferences2).where(eq22(emailPreferences2.userId, ctx.user.id)).limit(1);
      if (existing) {
        await database.update(emailPreferences2).set(input).where(eq22(emailPreferences2.userId, ctx.user.id));
      } else {
        await database.insert(emailPreferences2).values({
          userId: ctx.user.id,
          ...input
        });
      }
      return {
        success: true
      };
    })
  }),
  // ─── User Notifications ────────────────────────────────────────────────────
  notification: router({
    // 通知一覧取得 (ページネーション, タイプフィルター)
    list: protectedProcedure.input(z.object({
      type: z.enum(["all", "order", "admin", "tier", "coupon", "point", "review", "inquiry", "system"]).optional().default("all"),
      unreadOnly: z.boolean().optional().default(false),
      limit: z.number().min(1).max(100).optional().default(20),
      offset: z.number().min(0).optional().default(0)
    })).query(async ({
      ctx,
      input
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        eq: eq22,
        and: and15,
        desc: desc8,
        sql: sql15
      } = await import("drizzle-orm");
      const conditions = [eq22(userNotifications2.userId, ctx.user.id)];
      if (input.type !== "all") conditions.push(eq22(userNotifications2.type, input.type));
      if (input.unreadOnly) conditions.push(eq22(userNotifications2.isRead, false));
      const [items, countResult] = await Promise.all([database.select().from(userNotifications2).where(and15(...conditions)).orderBy(desc8(userNotifications2.createdAt)).limit(input.limit).offset(input.offset), database.select({
        count: sql15`COUNT(*)`
      }).from(userNotifications2).where(and15(...conditions))]);
      const unreadCount = await database.select({
        count: sql15`COUNT(*)`
      }).from(userNotifications2).where(and15(eq22(userNotifications2.userId, ctx.user.id), eq22(userNotifications2.isRead, false)));
      return {
        items,
        total: Number(countResult[0]?.count ?? 0),
        unreadCount: Number(unreadCount[0]?.count ?? 0)
      };
    }),
    // 単一通知既読処理
    markRead: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        eq: eq22,
        and: and15
      } = await import("drizzle-orm");
      await database.update(userNotifications2).set({
        isRead: true
      }).where(and15(eq22(userNotifications2.id, input.id), eq22(userNotifications2.userId, ctx.user.id)));
      return {
        success: true
      };
    }),
    // 全体既読処理
    markAllRead: protectedProcedure.mutation(async ({
      ctx
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        eq: eq22,
        and: and15
      } = await import("drizzle-orm");
      await database.update(userNotifications2).set({
        isRead: true
      }).where(and15(eq22(userNotifications2.userId, ctx.user.id), eq22(userNotifications2.isRead, false)));
      return {
        success: true
      };
    }),
    // 通知削除
    delete: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        eq: eq22,
        and: and15
      } = await import("drizzle-orm");
      await database.delete(userNotifications2).where(and15(eq22(userNotifications2.id, input.id), eq22(userNotifications2.userId, ctx.user.id)));
      return {
        success: true
      };
    }),
    // 全体削除 (既読のみ)
    deleteAllRead: protectedProcedure.mutation(async ({
      ctx
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        eq: eq22,
        and: and15
      } = await import("drizzle-orm");
      await database.delete(userNotifications2).where(and15(eq22(userNotifications2.userId, ctx.user.id), eq22(userNotifications2.isRead, true)));
      return {
        success: true
      };
    }),
    // 未読通知数取得 (ヘッダーバッジ用)
    unreadCount: protectedProcedure.query(async ({
      ctx
    }) => {
      const database = await getDb();
      if (!database) return {
        count: 0
      };
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        eq: eq22,
        and: and15,
        sql: sql15
      } = await import("drizzle-orm");
      const result = await database.select({
        count: sql15`COUNT(*)`
      }).from(userNotifications2).where(and15(eq22(userNotifications2.userId, ctx.user.id), eq22(userNotifications2.isRead, false)));
      return {
        count: Number(result[0]?.count ?? 0)
      };
    }),
    // 管理者: 全通知一覧取得
    adminList: protectedProcedure.input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(20)
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) return {
        notifications: [],
        total: 0
      };
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        desc: desc8,
        sql: sql15
      } = await import("drizzle-orm");
      const offset = (input.page - 1) * input.limit;
      const [notifications, countResult] = await Promise.all([database.select().from(userNotifications2).orderBy(desc8(userNotifications2.createdAt)).limit(input.limit).offset(offset), database.select({
        count: sql15`COUNT(*)`
      }).from(userNotifications2)]);
      return {
        notifications,
        total: Number(countResult[0]?.count ?? 0)
      };
    }),
    // 管理者: 特定通知削除
    adminDelete: protectedProcedure.input(z.object({
      notificationId: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const {
        eq: eq22
      } = await import("drizzle-orm");
      await database.delete(userNotifications2).where(eq22(userNotifications2.id, input.notificationId));
      return {
        success: true
      };
    }),
    // 管理者: 特定ユーザーへ通知送信
    adminSend: protectedProcedure.input(z.object({
      userId: z.number(),
      type: z.enum(["order", "admin", "tier", "coupon", "point", "review", "inquiry", "system"]),
      title: z.string().min(1).max(200),
      message: z.string().min(1),
      link: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      await database.insert(userNotifications2).values({
        userId: input.userId,
        type: input.type,
        title: input.title,
        message: input.message,
        link: input.link
      });
      return {
        success: true
      };
    }),
    // 管理者: 全ユーザーへ通知送信
    adminBroadcast: protectedProcedure.input(z.object({
      type: z.enum(["order", "admin", "tier", "coupon", "point", "review", "inquiry", "system"]),
      title: z.string().min(1).max(200),
      message: z.string().min(1),
      link: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotifications: userNotifications2,
        users: users2
      } = await import("../drizzle/schema");
      const allUsers = await database.select({
        id: users2.id
      }).from(users2);
      if (allUsers.length === 0) return {
        success: true,
        count: 0
      };
      await database.insert(userNotifications2).values(allUsers.map(u => ({
        userId: u.id,
        type: input.type,
        title: input.title,
        message: input.message,
        link: input.link
      })));
      return {
        success: true,
        count: allUsers.length
      };
    }),
    // ── Phase 1: 管理者通知設定管理 ──────────────────────────────────────────
    // イベント別通知設定一覧取得
    getSettings: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) return [];
      const {
        notificationSettings: notificationSettings2
      } = await import("../drizzle/schema");
      return database.select().from(notificationSettings2).orderBy(notificationSettings2.eventType);
    }),
    // イベント通知設定保存 (upsert)
    upsertSetting: protectedProcedure.input(z.object({
      eventType: z.string(),
      label: z.string(),
      isEnabled: z.boolean(),
      defaultTitle: z.string().optional(),
      defaultMessage: z.string().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        notificationSettings: notificationSettings2
      } = await import("../drizzle/schema");
      const existing = await database.select().from(notificationSettings2).where(eq(notificationSettings2.eventType, input.eventType)).limit(1);
      if (existing.length > 0) {
        await database.update(notificationSettings2).set({
          label: input.label,
          isEnabled: input.isEnabled,
          defaultTitle: input.defaultTitle,
          defaultMessage: input.defaultMessage
        }).where(eq(notificationSettings2.eventType, input.eventType));
      } else {
        await database.insert(notificationSettings2).values(input);
      }
      return {
        success: true
      };
    }),
    // ── Phase 1: 通知テンプレート管理 ────────────────────────────────────────────────
    listTemplates: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) return [];
      const {
        notificationTemplates: notificationTemplates2
      } = await import("../drizzle/schema");
      return database.select().from(notificationTemplates2).orderBy(desc(notificationTemplates2.createdAt));
    }),
    createTemplate: protectedProcedure.input(z.object({
      name: z.string().min(1).max(200),
      type: z.enum(["order", "admin", "tier", "coupon", "point", "review", "inquiry", "system"]),
      title: z.string().min(1).max(200),
      message: z.string().min(1),
      link: z.string().optional(),
      isDefault: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        notificationTemplates: notificationTemplates2
      } = await import("../drizzle/schema");
      await database.insert(notificationTemplates2).values(input);
      return {
        success: true
      };
    }),
    updateTemplate: protectedProcedure.input(z.object({
      id: z.number(),
      name: z.string().min(1).max(200),
      type: z.enum(["order", "admin", "tier", "coupon", "point", "review", "inquiry", "system"]),
      title: z.string().min(1).max(200),
      message: z.string().min(1),
      link: z.string().optional(),
      isDefault: z.boolean().optional()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        notificationTemplates: notificationTemplates2
      } = await import("../drizzle/schema");
      const {
        id,
        ...data
      } = input;
      await database.update(notificationTemplates2).set(data).where(eq(notificationTemplates2.id, id));
      return {
        success: true
      };
    }),
    deleteTemplate: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        notificationTemplates: notificationTemplates2
      } = await import("../drizzle/schema");
      await database.delete(notificationTemplates2).where(eq(notificationTemplates2.id, input.id));
      return {
        success: true
      };
    }),
    // ── Phase 1: 予約送信管理 ──────────────────────────────────────────────────
    listSchedules: protectedProcedure.input(z.object({
      page: z.number().default(1),
      limit: z.number().default(20)
    })).query(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) return {
        schedules: [],
        total: 0
      };
      const {
        notificationSchedules: notificationSchedules2
      } = await import("../drizzle/schema");
      const offset = (input.page - 1) * input.limit;
      const [schedules, countResult] = await Promise.all([database.select().from(notificationSchedules2).orderBy(desc(notificationSchedules2.scheduledAt)).limit(input.limit).offset(offset), database.select({
        count: sql`COUNT(*)`
      }).from(notificationSchedules2)]);
      return {
        schedules,
        total: Number(countResult[0]?.count ?? 0)
      };
    }),
    createSchedule: protectedProcedure.input(z.object({
      title: z.string().min(1).max(200),
      message: z.string().min(1),
      link: z.string().optional(),
      type: z.enum(["order", "admin", "tier", "coupon", "point", "review", "inquiry", "system"]).default("admin"),
      targetType: z.enum(["all", "segment", "individual"]).default("all"),
      targetUserIds: z.string().optional(),
      targetSegment: z.string().optional(),
      scheduledAt: z.date()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        notificationSchedules: notificationSchedules2
      } = await import("../drizzle/schema");
      await database.insert(notificationSchedules2).values({
        ...input,
        createdBy: ctx.user.id
      });
      return {
        success: true
      };
    }),
    cancelSchedule: protectedProcedure.input(z.object({
      id: z.number()
    })).mutation(async ({
      ctx,
      input
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        notificationSchedules: notificationSchedules2
      } = await import("../drizzle/schema");
      await database.update(notificationSchedules2).set({
        status: "cancelled"
      }).where(and(eq(notificationSchedules2.id, input.id), eq(notificationSchedules2.status, "pending")));
      return {
        success: true
      };
    }),
    // ── Phase 1: 通知統計 ───────────────────────────────────────────────────────
    getStats: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) return null;
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const [total, unread, byType, recent7d] = await Promise.all([database.select({
        count: sql`COUNT(*)`
      }).from(userNotifications2), database.select({
        count: sql`COUNT(*)`
      }).from(userNotifications2).where(eq(userNotifications2.isRead, false)), database.select({
        type: userNotifications2.type,
        count: sql`COUNT(*)`
      }).from(userNotifications2).groupBy(userNotifications2.type), database.select({
        count: sql`COUNT(*)`
      }).from(userNotifications2).where(gte(userNotifications2.createdAt, new Date(Date.now() - 7 * 24 * 60 * 60 * 1e3)))]);
      return {
        total: Number(total[0]?.count ?? 0),
        unread: Number(unread[0]?.count ?? 0),
        recent7d: Number(recent7d[0]?.count ?? 0),
        byType: byType.map(r => ({
          type: r.type,
          count: Number(r.count)
        }))
      };
    }),
    getStatsByDay: protectedProcedure.query(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const database = await getDb();
      if (!database) return [];
      const {
        userNotifications: userNotifications2
      } = await import("../drizzle/schema");
      const rows = await database.select({
        day: sql`DATE(created_at)`,
        count: sql`COUNT(*)`,
        type: userNotifications2.type
      }).from(userNotifications2).where(gte(userNotifications2.createdAt, new Date(Date.now() - 14 * 24 * 60 * 60 * 1e3))).groupBy(sql`DATE(created_at)`, userNotifications2.type).orderBy(sql`DATE(created_at)`);
      const dayMap = {};
      for (const r of rows) {
        if (!dayMap[r.day]) dayMap[r.day] = {};
        dayMap[r.day][r.type] = Number(r.count);
      }
      return Object.entries(dayMap).map(([day, types]) => ({
        day,
        ...types
      }));
    }),
    // ── Phase 2: ユーザー通知受信設定 ──────────────────────────────────────────
    getPreferences: protectedProcedure.query(async ({
      ctx
    }) => {
      const database = await getDb();
      if (!database) return null;
      const {
        userNotificationPreferences: userNotificationPreferences2
      } = await import("../drizzle/schema");
      const prefs = await database.select().from(userNotificationPreferences2).where(eq(userNotificationPreferences2.userId, ctx.user.id)).limit(1);
      return prefs[0] ?? null;
    }),
    updatePreferences: protectedProcedure.input(z.object({
      orderEnabled: z.boolean(),
      tierEnabled: z.boolean(),
      couponEnabled: z.boolean(),
      pointEnabled: z.boolean(),
      reviewEnabled: z.boolean(),
      inquiryEnabled: z.boolean(),
      adminEnabled: z.boolean(),
      systemEnabled: z.boolean()
    })).mutation(async ({
      ctx,
      input
    }) => {
      const database = await getDb();
      if (!database) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        userNotificationPreferences: userNotificationPreferences2
      } = await import("../drizzle/schema");
      const existing = await database.select().from(userNotificationPreferences2).where(eq(userNotificationPreferences2.userId, ctx.user.id)).limit(1);
      if (existing.length > 0) {
        await database.update(userNotificationPreferences2).set(input).where(eq(userNotificationPreferences2.userId, ctx.user.id));
      } else {
        await database.insert(userNotificationPreferences2).values({
          userId: ctx.user.id,
          ...input
        });
      }
      return {
        success: true
      };
    }),
    // ── デフォルトテンプレート16種一括登録 ───────────────────────────────────────────────
    seedDefaultTemplates: protectedProcedure.mutation(async ({
      ctx
    }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({
        code: "FORBIDDEN"
      });
      const db = await getDb();
      if (!db) throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR"
      });
      const {
        notificationTemplates: notificationTemplates2
      } = await import("../drizzle/schema");
      const DEFAULT_TEMPLATES = [{
        name: "order_created",
        type: "order",
        title: "\u3054\u6CE8\u6587\u3092\u627F\u308A\u307E\u3057\u305F",
        message: "\u3054\u6CE8\u6587\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u6CE8\u6587\u756A\u53F7\uFF1A{{orderNumber}}",
        link: "/mypage/orders"
      }, {
        name: "order_cancelled",
        type: "order",
        title: "\u3054\u6CE8\u6587\u304C\u30AD\u30E3\u30F3\u30BB\u30EB\u3055\u308C\u307E\u3057\u305F",
        message: "\u6CE8\u6587\u756A\u53F7\uFF1A{{orderNumber}} \u304C\u30AD\u30E3\u30F3\u30BB\u30EB\u3055\u308C\u307E\u3057\u305F\u3002",
        link: "/mypage/orders"
      }, {
        name: "order_delivered",
        type: "order",
        title: "\u5546\u54C1\u304C\u5C4A\u304D\u307E\u3057\u305F\uFF01",
        message: "\u3054\u6CE8\u6587\u306E\u5546\u54C1\u304C\u5C4A\u304D\u307E\u3057\u305F\u3002\u30EC\u30D3\u30E5\u30FC\u3092\u304A\u66F8\u304D\u304F\u3060\u3055\u3044\u3002",
        link: "/mypage/reviews"
      }, {
        name: "order_status_update",
        type: "order",
        title: "\u6CE8\u6587\u72B6\u6CC1\u304C\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F",
        message: "\u6CE8\u6587\u756A\u53F7\uFF1A{{orderNumber}} \u306E\u72B6\u6CC1\u304C\u300C{{status}}\u300D\u306B\u5909\u308F\u308A\u307E\u3057\u305F\u3002",
        link: "/mypage/orders"
      }, {
        name: "order_refunded",
        type: "order",
        title: "\u8FD4\u91D1\u51E6\u7406\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F",
        message: "\u3054\u6CE8\u6587\u306E\u8FD4\u91D1\u51E6\u7406\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002",
        link: "/mypage/orders"
      }, {
        name: "review_point",
        type: "review",
        title: "\u30EC\u30D3\u30E5\u30FC\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F",
        message: "\u30EC\u30D3\u30E5\u30FC\u6295\u7A3F\u3067{{points}}\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F\u3002",
        link: "/mypage/points"
      }, {
        name: "review_approved",
        type: "review",
        title: "\u30EC\u30D3\u30E5\u30FC\u304C\u627F\u8A8D\u3055\u308C\u307E\u3057\u305F",
        message: "\u6295\u7A3F\u3055\u308C\u305F\u30EC\u30D3\u30E5\u30FC\u304C\u627F\u8A8D\u3055\u308C\u307E\u3057\u305F\u3002",
        link: "/mypage/reviews"
      }, {
        name: "review_rejected",
        type: "review",
        title: "\u30EC\u30D3\u30E5\u30FC\u304C\u5374\u4E0B\u3055\u308C\u307E\u3057\u305F",
        message: "\u6295\u7A3F\u3055\u308C\u305F\u30EC\u30D3\u30E5\u30FC\u304C\u5374\u4E0B\u3055\u308C\u307E\u3057\u305F\u3002",
        link: "/mypage/reviews"
      }, {
        name: "inquiry_replied",
        type: "inquiry",
        title: "\u304A\u554F\u3044\u5408\u308F\u305B\u306B\u56DE\u7B54\u304C\u5C4A\u304D\u307E\u3057\u305F",
        message: "\u300C{{title}}\u300D\u3078\u306E\u56DE\u7B54\u304C\u5C4A\u304D\u307E\u3057\u305F\u3002",
        link: "/mypage/inquiries"
      }, {
        name: "qa_replied",
        type: "inquiry",
        title: "\u5546\u54C1Q&A\u306B\u56DE\u7B54\u304C\u5C4A\u304D\u307E\u3057\u305F",
        message: "\u300C{{title}}\u300D\u3078\u306E\u56DE\u7B54\u304C\u5C4A\u304D\u307E\u3057\u305F\u3002",
        link: "/mypage/inquiries"
      }, {
        name: "tier_upgraded",
        type: "tier",
        title: "\u4F1A\u54E1\u30E9\u30F3\u30AF\u304C\u30A2\u30C3\u30D7\u3057\u307E\u3057\u305F\uFF01",
        message: "\u30E9\u30F3\u30AF\u304C\u300C{{tierName}}\u300D\u306B\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u3055\u308C\u307E\u3057\u305F\uFF01",
        link: "/mypage/tier"
      }, {
        name: "tier_downgraded",
        type: "tier",
        title: "\u4F1A\u54E1\u30E9\u30F3\u30AF\u304C\u5909\u66F4\u3055\u308C\u307E\u3057\u305F",
        message: "\u30E9\u30F3\u30AF\u304C\u300C{{tierName}}\u300D\u306B\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002",
        link: "/mypage/tier"
      }, {
        name: "coupon_issued",
        type: "coupon",
        title: "\u30AF\u30FC\u30DD\u30F3\u304C\u767A\u884C\u3055\u308C\u307E\u3057\u305F\uFF01",
        message: "\u30AF\u30FC\u30DD\u30F3\uFF08\u30B3\u30FC\u30C9\uFF1A{{code}}\u3001\u5272\u5F15\uFF1A{{discount}}\uFF09\u304C\u767A\u884C\u3055\u308C\u307E\u3057\u305F\u3002",
        link: "/mypage/coupons"
      }, {
        name: "point_adjusted",
        type: "point",
        title: "\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F",
        message: "{{points}}\u30DD\u30A4\u30F3\u30C8\u304C\u4ED8\u4E0E\u3055\u308C\u307E\u3057\u305F\u3002\u7406\u7531\uFF1A{{reason}}",
        link: "/mypage/points"
      }, {
        name: "welcome",
        type: "system",
        title: "\u3054\u767B\u9332\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\uFF01",
        message: "Kusuri Mall\u3078\u3088\u3046\u3053\u305D\uFF01\u7279\u5178\u30DD\u30A4\u30F3\u30C8\u3092\u30D7\u30EC\u30BC\u30F3\u30C8\u3057\u307E\u3059\u3002",
        link: "/"
      }, {
        name: "password_changed",
        type: "system",
        title: "\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u5909\u66F4\u3055\u308C\u307E\u3057\u305F",
        message: "\u30D1\u30B9\u30EF\u30FC\u30C9\u304C\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002\u3054\u81EA\u8EAB\u3067\u306A\u3044\u5834\u5408\u306F\u304A\u554F\u3044\u5408\u308F\u305B\u304F\u3060\u3055\u3044\u3002",
        link: "/mypage"
      }];
      let created = 0;
      let skipped = 0;
      for (const tpl of DEFAULT_TEMPLATES) {
        const existing = await db.select({
          id: notificationTemplates2.id
        }).from(notificationTemplates2).where(eq(notificationTemplates2.name, tpl.name)).limit(1);
        if (existing.length > 0) {
          skipped++;
          continue;
        }
        await db.insert(notificationTemplates2).values({
          name: tpl.name,
          type: tpl.type,
          title: tpl.title,
          message: tpl.message,
          link: tpl.link,
          isDefault: true
        });
        created++;
      }
      return {
        created,
        skipped
      };
    }),
    // Email Templates Management
    emailTemplates: router({
      list: protectedProcedure.query(async ({
        ctx
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
          });
        }
        const {
          getAllEmailTemplates: getAllEmailTemplates2
        } = await import("./db");
        return await getAllEmailTemplates2();
      }),
      getByKey: protectedProcedure.input(z.object({
        templateKey: z.string()
      })).query(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
          });
        }
        const {
          getEmailTemplateByKey: getEmailTemplateByKey2
        } = await import("./db");
        return await getEmailTemplateByKey2(input.templateKey);
      }),
      upsert: protectedProcedure.input(z.object({
        templateKey: z.string(),
        templateName: z.string(),
        subject: z.string(),
        bodyText: z.string(),
        isActive: z.boolean().optional(),
        description: z.string().optional()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
          });
        }
        const {
          upsertEmailTemplate: upsertEmailTemplate2
        } = await import("./db");
        const result = await upsertEmailTemplate2(input);
        if (!result) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "\uD15C\uD50C\uB9BF \uC800\uC7A5\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4."
          });
        }
        return result;
      }),
      delete: protectedProcedure.input(z.object({
        templateKey: z.string()
      })).mutation(async ({
        ctx,
        input
      }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."
          });
        }
        const {
          deleteEmailTemplate: deleteEmailTemplate2
        } = await import("./db");
        const success = await deleteEmailTemplate2(input.templateKey);
        if (!success) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "\uD15C\uD50C\uB9BF \uC0AD\uC81C\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4."
          });
        }
        return {
          success: true
        };
      })
    })
  })
});
export type AppRouter = typeof appRouter;
