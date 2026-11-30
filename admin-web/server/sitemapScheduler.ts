import { opamallPool } from "./opamallDb";
import * as liveShop from "./native/opamall-live.js";
/**
 * 사이트맵 캐시 및 자동 갱신 스케줄러
 * - 서버 메모리에 사이트맵 XML을 캐시
 * - 매일 새벽 2시(JST)에 자동 갱신
 * - /sitemap.xml 엔드포인트에서 캐시된 XML 반환
 */

import { getAllProducts, getAllCategories, getAllAnnouncements, getAllEvents } from "./db";
const BASE_URL = "https://opamall.net";

// 인메모리 캐시
let cachedSitemapXml: string | null = null;
let lastGeneratedAt: Date | null = null;

/**
 * 사이트맵 XML 생성 함수
 */
export async function generateSitemapXml() {
  return liveShop.sitemap(opamallPool);
}
/**
 * 캐시 갱신 함수 (스케줄러 및 수동 갱신에서 호출)
 */
export async function refreshSitemapCache(): Promise<void> {
  try {
    console.log("[Sitemap] Generating sitemap cache...");
    const xml = await generateSitemapXml();
    cachedSitemapXml = xml;
    lastGeneratedAt = new Date();
    console.log(`[Sitemap] Cache refreshed at ${lastGeneratedAt.toISOString()} (${xml.length} bytes)`);
  } catch (e) {
    console.error("[Sitemap] Failed to refresh cache:", e);
  }
}

/**
 * 캐시된 사이트맵 XML 반환 (없으면 즉시 생성)
 */
export async function getCachedSitemapXml(): Promise<string> {
  if (!cachedSitemapXml) {
    await refreshSitemapCache();
  }
  return cachedSitemapXml!;
}

/**
 * 마지막 갱신 시각 반환
 */
export function getSitemapLastGeneratedAt(): Date | null {
  return lastGeneratedAt;
}

/**
 * 사이트맵 자동 갱신 스케줄러 시작 (매일 새벽 2시 JST = 17:00 UTC)
 */
export function startSitemapScheduler(): void {
  // 서버 시작 시 즉시 초기 캐시 생성
  refreshSitemapCache();

  // 6시간마다 자동 갱신 (상품 추가/수정 반영 빠르게)
  const INTERVAL_MS = 6 * 60 * 60 * 1000; // 6시간

  // 첫 번째 실행: 1분 후 (서버 완전 기동 후)
  const delay = 60 * 1000;
  console.log(`[Sitemap] Scheduler: first refresh in 1 minute, then every 6 hours`);
  setTimeout(function scheduleNext() {
    refreshSitemapCache();
    // 이후 6시간마다 반복
    setInterval(() => {
      refreshSitemapCache();
    }, INTERVAL_MS);
  }, delay);
}
export { BASE_URL };
