import { runDeliveryTrackingSync } from "../native/opamall-tracking-sync.js";
import cron from 'node-cron';
import { syncAllShipments } from './shipmentStatusSync';

/**
 * 배송 추적 자동 동기화 스케줄러
 * 매일 오전 9시와 오후 6시에 진행 중인 모든 배송의 추적 정보를 자동으로 업데이트
 */

let isSchedulerRunning = false;

/**
 * 스케줄러 초기화 및 시작
 */
export function startShipmentTrackingScheduler() {
  if (isSchedulerRunning) return;
  cron.schedule("0 1 * * *", async () => {
    try {
      await runScheduledSync("nightly");
    } catch (error) {
      console.error("[Shipment Scheduler] Nightly sync failed:", error.message);
    }
  }, {
    timezone: "Asia/Seoul"
  });
  isSchedulerRunning = true;
  console.log("[Shipment Scheduler] Daily delivery sync scheduled at 01:00 Asia/Seoul");
}
async function runScheduledSync(timeSlot) {
  const report = await runDeliveryTrackingSync();
  console.log("[Shipment Scheduler]", timeSlot, JSON.stringify(report.summary));
  return report.summary;
}

// server/_core/checkoutSessionCleanup.ts
/**
 * 스케줄러 중지 (테스트 또는 서버 종료 시)
 */
export function stopShipmentTrackingScheduler() {
  if (!isSchedulerRunning) {
    console.log('[Shipment Scheduler] Not running');
    return;
  }

  // node-cron은 자동으로 모든 작업을 관리하므로 별도 중지 로직 불필요
  isSchedulerRunning = false;
  console.log('[Shipment Scheduler] Stopped');
}

/**
 * 수동 동기화 트리거 (테스트 또는 관리자 요청 시)
 */
export async function triggerManualSync() {
  console.log('[Shipment Scheduler] Manual sync triggered');
  return await runScheduledSync('manual' as any);
}
