/**
 * Simple in-memory TTL cache for server-side data caching.
 * Used to cache frequently accessed, rarely changing data (banners, product lists, categories).
 *
 * PM2 cluster mode: cache invalidation is broadcast to all instances via IPC.
 */

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}
const store = new Map<string, CacheEntry<unknown>>();

// PM2 IPC: receive cache invalidation from other instances
if (process.env.NODE_APP_INSTANCE !== undefined) {
  process.on('message', (msg: any) => {
    if (msg && msg.type === 'CACHE_INVALIDATE' && typeof msg.keyOrPrefix === 'string') {
      // Apply locally without re-broadcasting
      _localCacheInvalidate(msg.keyOrPrefix);
    }
  });
}
function _localCacheInvalidate(keyOrPrefix: string): void {
  const keys = Array.from(store.keys());
  for (const key of keys) {
    if (key === keyOrPrefix || key.startsWith(keyOrPrefix + ':')) {
      store.delete(key);
    }
  }
}

/**
 * Get a cached value. Returns undefined if not found or expired.
 */
export function cacheGet<T>(key: string): T | undefined {
  const entry = store.get(key) as CacheEntry<T> | undefined;
  if (!entry) return undefined;
  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return undefined;
  }
  return entry.data;
}

/**
 * Set a cached value with TTL in milliseconds.
 */
export function cacheSet<T>(key: string, data: T, ttlMs: number): void {
  store.set(key, {
    data,
    expiresAt: Date.now() + ttlMs
  });
}

/**
 * Invalidate a specific cache key (or all keys matching a prefix).
 * In PM2 cluster mode, broadcasts to all other instances via IPC.
 */
export function cacheInvalidate(keyOrPrefix: string): void {
  // Invalidate locally
  _localCacheInvalidate(keyOrPrefix);

  // Broadcast to other PM2 cluster instances
  if (process.send) {
    try {
      process.send({
        type: 'CACHE_INVALIDATE',
        keyOrPrefix
      });
    } catch (_) {
      // Non-fatal: IPC may not be available
    }
  }
}

/**
 * Helper: get from cache or fetch and store.
 * Includes in-flight deduplication to prevent cache stampede:
 * if multiple requests miss the cache simultaneously, only one DB query is made.
 */
const inflight = new Map<string, Promise<unknown>>();
export async function withCache<T>(key: string, ttlMs: number, fetcher: () => Promise<T>): Promise<T> {
  const cached = cacheGet<T>(key);
  if (cached !== undefined) return cached;

  // Deduplicate concurrent fetches for the same key
  const existing = inflight.get(key) as Promise<T> | undefined;
  if (existing) return existing;
  const promise = fetcher().then(data => {
    cacheSet(key, data, ttlMs);
    inflight.delete(key);
    return data;
  }).catch(err => {
    inflight.delete(key);
    throw err;
  });
  inflight.set(key, promise as Promise<unknown>);
  return promise;
}

/** 30 minutes in milliseconds */
export const TTL_30MIN = 30 * 60 * 1000;
/** 5 minutes in milliseconds */
export const TTL_5MIN = 5 * 60 * 1000;
/** 10 minutes in milliseconds */
export const TTL_10MIN = 10 * 60 * 1000;
/** 1 minute in milliseconds - for product lists to ensure fast sync across PM2 cluster */
export const TTL_1MIN = 1 * 60 * 1000;

/**
 * Warm up the cache on server start - LIGHTWEIGHT version.
 * Runs tasks sequentially with delays to avoid overloading Cloud Run (512MB/1vCPU).
 * Only warms up the most critical data (banners + categories) immediately,
 * then warms up product lists gradually after server is stable.
 */
export async function warmupCache() {
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  try {
    const db = await import("./db");
    const {
      getActiveBanners: getActiveBanners2,
      getAllCategories: getAllCategories3
    } = db;
    const {
      getAllAnnouncements: getAllAnnouncements2,
      getAllEvents: getAllEvents2
    } = db;
    await Promise.allSettled([withCache("banner:main", TTL_1MIN, () => getActiveBanners2("main")), withCache("category:list", TTL_1MIN, () => getAllCategories3()), withCache("announcements:all", TTL_10MIN, () => getAllAnnouncements2()), withCache("events:all", TTL_10MIN, () => getAllEvents2())]);
    console.log("[Cache] Phase 1 warmup complete (banners + categories + announcements + events)");
    (async () => {
      try {
        await sleep(5e3);
        const {
          getWeeklyBestProducts: getWeeklyBestProducts2,
          mergeProductThumbnails: mergeProductThumbnails2,
          getHitProducts: getHitProducts2,
          getNewProducts: getNewProducts2,
          getPopularProducts: getPopularProducts2,
          getMonthlySaleProducts: getMonthlySaleProducts2,
          getTimeSaleProducts: getTimeSaleProducts2,
          getTodayBestSellingProducts: getTodayBestSellingProducts2,
          getRecommendedProducts: getRecommendedProducts2
        } = db;
        const tasks = [["product:hitProducts:10", async () => mergeProductThumbnails2(await getHitProducts2(10))], ["product:weeklyBest:6", async () => mergeProductThumbnails2(await getWeeklyBestProducts2(6))], ["product:todayBest:10", async () => mergeProductThumbnails2(await getTodayBestSellingProducts2(10))], ["product:newArrivals", async () => mergeProductThumbnails2(await getNewProducts2())], ["product:popular", async () => mergeProductThumbnails2(await getPopularProducts2())], ["product:recommended:12", async () => mergeProductThumbnails2(await getRecommendedProducts2(12))], ["product:timeSale", async () => mergeProductThumbnails2(await getTimeSaleProducts2())], ["product:monthlySale", async () => mergeProductThumbnails2(await getMonthlySaleProducts2())]];
        for (const [key, fetcher] of tasks) {
          try {
            await withCache(key, TTL_5MIN, fetcher);
          } catch (_) {}
          await sleep(800);
        }
        console.log("[Cache] Phase 2 warmup complete (product lists)");
        try {
          await sleep(2e3);
          const {
            getAllCategories: getAllCategories4,
            getProductsByCategory: getProductsByCategory2,
            mergeProductThumbnails: mergeProductThumbnails3
          } = db;
          const allCats = await getAllCategories4();
          for (const cat of allCats.slice(0, 15)) {
            const key = `category:${cat.id}:products:newest:30:0`;
            await withCache(key, TTL_5MIN, async () => mergeProductThumbnails3(await getProductsByCategory2(cat.id, {
              sortBy: "newest",
              limit: 30,
              offset: 0
            })));
            await sleep(300);
          }
          console.log("[Cache] Phase 3 warmup complete (category products)");
        } catch (e) {
          console.warn("[Cache] Phase 3 warmup failed (non-fatal):", e);
        }
        try {
          await sleep(2e3);
          const {
            getProductById: getProductById3,
            getProductImageOrder: getProductImageOrder2,
            getActiveProductPriceTiers: getActiveProductPriceTiers2
          } = db;
          const popularList = await getPopularProducts2();
          const topProducts = popularList.slice(0, 50);
          for (const p of topProducts) {
            try {
              await Promise.allSettled([withCache(`product:detail:${p.id}`, TTL_5MIN, () => getProductById3(p.id)), withCache(`product:imageOrder:${p.id}`, TTL_10MIN, () => getProductImageOrder2(p.id).catch(() => [])), withCache(`product:priceTiers:${p.id}`, TTL_10MIN, () => getActiveProductPriceTiers2(p.id))]);
            } catch (_) {}
            await sleep(200);
          }
          console.log(`[Cache] Phase 4 warmup complete (${topProducts.length} product details)`);
        } catch (e) {
          console.warn("[Cache] Phase 4 warmup failed (non-fatal):", e);
        }
        try {
          await sleep(3e3);
          const {
            getAllProducts: getAllProducts3,
            getPopularProducts: getPopular
          } = db;
          const [popularResult, allResult] = await Promise.allSettled([getPopular(), getAllProducts3()]);
          const popularIds = popularResult.status === "fulfilled" ? popularResult.value.map(p => p.id) : [];
          const allIds = allResult.status === "fulfilled" ? allResult.value.slice(0, 200).map(p => p.id) : [];
          const seen = /* @__PURE__ */new Set();
          const productIds = [];
          for (const id of [...popularIds, ...allIds]) {
            if (!seen.has(id)) {
              seen.add(id);
              productIds.push(id);
            }
          }
          const staticPages = ["/ranking", "/sale", "/new-arrivals", "/recommended", "/reviews", "/"];
          const baseUrl = "http://127.0.0.1:3000";
          const fetchOpts = {
            headers: {
              "User-Agent": "CacheWarmup/1.0",
              "Accept": "text/html"
            }
          };
          for (const page of staticPages) {
            try {
              await fetch(`${baseUrl}${page}`, fetchOpts);
            } catch (_) {}
            await sleep(200);
          }
          let warmedCount = 0;
          const BATCH_SIZE = 5;
          for (let i = 0; i < productIds.length; i += BATCH_SIZE) {
            const batch = productIds.slice(i, i + BATCH_SIZE);
            await Promise.allSettled(batch.map(id => fetch(`${baseUrl}/product/${id}`, fetchOpts).catch(() => null)));
            warmedCount += batch.length;
            await sleep(500);
          }
          console.log(`[Cache] Phase 5 warmup complete (${warmedCount} product pages + ${staticPages.length} static pages pre-cached)`);
        } catch (e) {
          console.warn("[Cache] Phase 5 warmup failed (non-fatal):", e);
        }
      } catch (e) {
        console.warn("[Cache] Phase 2 warmup failed (non-fatal):", e);
      }
    })();
  } catch (err) {
    console.warn("[Cache] Warmup failed (non-fatal):", err);
  }
}
