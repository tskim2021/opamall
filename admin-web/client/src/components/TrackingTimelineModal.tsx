// November production behavior recovered into buildable source.
import { Truck } from "lucide-react";
import { CircleX } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CircleAlert } from "lucide-react";
import { Package } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { Copy } from "lucide-react";
import { Check } from "lucide-react";
import { MapPin } from "lucide-react";
import { TriangleAlert } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
const ee = {
    order_placed: {
      jp: "注文受付",
      kr: "주문 접수"
    },
    payment_confirmed: {
      jp: "入金確認",
      kr: "결제 확인"
    },
    processing: {
      jp: "処理中",
      kr: "처리 중"
    },
    picked_up: {
      jp: "集荷完了",
      kr: "집하 완료"
    },
    departed: {
      jp: "発送完了",
      kr: "발송 완료"
    },
    in_transit: {
      jp: "配送中",
      kr: "배송 중"
    },
    out_for_delivery: {
      jp: "配達中",
      kr: "배달 중"
    },
    delivered: {
      jp: "配達完了",
      kr: "배달 완료"
    },
    shipped: {
      jp: "発送済み",
      kr: "발송됨"
    },
    failed: {
      jp: "配達失敗",
      kr: "배달 실패"
    },
    returned: {
      jp: "返送中",
      kr: "반송 중"
    },
    pending: {
      jp: "準備中",
      kr: "준비 중"
    },
    exception: {
      jp: "配達失敗",
      kr: "배달 실패"
    },
    引受: {
      jp: "引受",
      kr: "발송 완료"
    },
    発送: {
      jp: "発送",
      kr: "발송 완료"
    },
    国際交換局から発送: {
      jp: "国際交換局から発送",
      kr: "국제교환국 발송"
    },
    到着: {
      jp: "到着",
      kr: "도착"
    },
    配達中: {
      jp: "配達中",
      kr: "배달 중"
    },
    お届け済み: {
      jp: "お届け済み",
      kr: "배달 완료"
    },
    配達完了: {
      jp: "配達完了",
      kr: "배달 완료"
    },
    不在: {
      jp: "不在",
      kr: "부재중"
    },
    持ち戻り: {
      jp: "持ち戻り",
      kr: "미배달 반환"
    },
    通関中: {
      jp: "通関中",
      kr: "통관 중"
    },
    通関手続中: {
      jp: "通関手続中",
      kr: "통관 수속 중"
    },
    保管中: {
      jp: "保管中",
      kr: "보관 중"
    },
    返送: {
      jp: "返送",
      kr: "반송"
    },
    税関から名宛人に照会中: {
      jp: "税関から名宛人に照会中",
      kr: "세관 조회 중"
    },
    税関検査のため税関へ提示: {
      jp: "税関検査のため税関へ提示",
      kr: "세관 검사 제출"
    },
    国際交換局に到着: {
      jp: "国際交換局に到着",
      kr: "국제교환국 도착"
    },
    配達希望受付: {
      jp: "配達希望受付",
      kr: "배달 희망 접수"
    }
  },
  te = {
    jp: {
      title: "配送タイムライン",
      productLabel: "",
      syncLabel: "同期",
      refresh: "更新",
      trackingLabel: "追跡番号",
      autoDetect: "自動検出",
      recipient: "受取人",
      copy: "コピー",
      copied: "コピー済",
      loading: "配送情報を読み込み中...",
      refreshing: "日本郵便から最新情報を取得中...",
      noCache: "同期済みの配送情報がありません。",
      noCacheHint: "更新ボタンを押して日本郵便から最新情報を取得してください。",
      fetchNow: "今すぐ取得",
      noEvents: "配送履歴がありません。",
      current: "現在",
      footerSync: "最終同期",
      footerAuto: "毎日自動更新",
      footerNoSync: "更新ボタンで最新情報を取得",
      close: "閉じる",
      alertPrefix: ""
    },
    kr: {
      title: "통합배송 타임라인",
      productLabel: "",
      syncLabel: "동기화",
      refresh: "새로고침",
      trackingLabel: "송장번호",
      autoDetect: "자동 감지",
      recipient: "수신자",
      copy: "복사",
      copied: "복사됨",
      loading: "배송 정보를 불러오는 중...",
      refreshing: "일본우편에서 최신 배송 정보를 가져오는 중...",
      noCache: "아직 동기화된 배송 정보가 없습니다.",
      noCacheHint: "새로고침 버튼을 눌러 일본우편에서 최신 정보를 가져오세요.",
      fetchNow: "지금 조회하기",
      noEvents: "배송 이력이 없습니다.",
      current: "현재",
      footerSync: "마지막 동기화",
      footerAuto: "매일 자동 업데이트",
      footerNoSync: "새로고침으로 최신 배송 정보 조회",
      close: "닫기",
      alertPrefix: ""
    }
  },
  _ = {
    customs: {
      jp: "税関照会",
      kr: "세관 조회"
    },
    absent: {
      jp: "不在・持ち戻り",
      kr: "부재중·미배달 반환"
    },
    failed: {
      jp: "配達失敗",
      kr: "배달 실패"
    },
    post_storage: {
      jp: "郵便局保管",
      kr: "우체국 보관"
    }
  };
function ne(t, i) {
  const s = ee[t];
  return s ? s[i] : t;
}
function getEventIcon(t) {
  return t === "delivered" || t === "お届け済み" || t === "配達完了" ? <CircleCheck className={"w-3.5 h-3.5"} /> : t === "failed" || t === "不在" || t === "持ち戻り" ? <CircleX className={"w-3.5 h-3.5"} /> : t === "order_placed" || t === "payment_confirmed" ? <Package className={"w-3.5 h-3.5"} /> : <Truck className={"w-3.5 h-3.5"} />;
}
function se(t, i) {
  return t === "delivered" || t === "お届け済み" || t === "配達完了" ? "bg-green-500 text-white" : t === "failed" || t === "不在" || t === "持ち戻り" ? "bg-red-400 text-white" : i ? "bg-pink-600 text-white ring-4 ring-pink-100" : "bg-gray-200 text-gray-500";
}
function ce(t, i = "jp") {
  return t ? {
    "Japan Post": {
      jp: "日本郵便",
      kr: "일본우편 (日本郵便)"
    },
    Yamato: {
      jp: "ヤマト運輸",
      kr: "야마토운수 (ヤマト)"
    },
    Sagawa: {
      jp: "佐川急便",
      kr: "사가와 (佐川急便)"
    },
    DHL: {
      jp: "DHL",
      kr: "DHL"
    },
    FedEx: {
      jp: "FedEx",
      kr: "FedEx"
    },
    EMS: {
      jp: "EMS（国際特急郵便）",
      kr: "EMS (국제특급우편)"
    }
  }[t]?.[i] ?? t : i === "jp" ? "自動検出" : "자동 감지";
}
function ie(t, i) {
  const s = new Date(t),
    p = i === "jp" ? "ja-JP" : "ko-KR";
  return s.toLocaleString(p, {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  });
}
function le(t, i) {
  if (!t) return "";
  const s = new Date(t),
    p = i === "jp" ? "ja-JP" : "ko-KR";
  return s.toLocaleString(p, {
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  });
}
function TrackingTimelineModal({
  open: t,
  onClose: i,
  trackingNumber: s,
  orderStatus: p,
  productName: u,
  orderId: g,
  carrier: M,
  shippingName: b
}) {
  const [y, N] = React.useState(!1),
    [c, w] = React.useState("jp"),
    a = te[c],
    h = trpc.admin.getTrackingCached.useQuery({
      trackingNumber: s
    }, {
      enabled: t && !!s
    }),
    v = trpc.admin.refreshTrackingCache.useMutation({
      onSuccess: n => {
        if (h.refetch(), n.hasAlert) {
          const r = n.alertType ? _[n.alertType]?.[c] ?? n.alertType : c === "jp" ? "確認が必要です" : "확인 필요";
          toast.warning(`⚠️ ${c === "jp" ? "警告イベント検出" : "경고 이벤트 감지"}: ${r}`);
        } else toast.success(c === "jp" ? "配送情報が更新されました。" : "배송 정보가 업데이트되었습니다.");
      },
      onError: () => {
        toast.error(c === "jp" ? "配送情報の更新に失敗しました。" : "배송 정보 업데이트에 실패했습니다.");
      }
    }),
    C = () => {
      v.mutate({
        trackingNumber: s,
        carrier: M || "Japan Post",
        orderId: g ? typeof g == "string" ? parseInt(g, 10) : g : void 0
      });
    },
    l = h.data?.cached,
    o = !l?.events || l.events.length === 0 ? [] : l.events.map(n => {
      const r = n.description || n.status || "";
      return {
        timestamp: new Date(n.timestamp),
        type: n.status || r,
        label: ne(r, c),
        location: n.location || void 0
      };
    }).sort((n, r) => r.timestamp.getTime() - n.timestamp.getTime()),
    j = h.isLoading,
    x = v.isPending,
    $ = l?.hasAlert,
    f = l?.alertDescription,
    R = l?.lastSyncedAt,
    z = () => {
      navigator.clipboard.writeText(s).then(() => {
        N(!0), toast.success(c === "jp" ? "追跡番号をコピーしました。" : "송장번호가 복사되었습니다."), setTimeout(() => N(!1), 2e3);
      });
    },
    H = `https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=${s}&locale=ja`,
    J = `https://www.17track.net/ko/track?nums=${s}`;
  return <Dialog open={t} onOpenChange={n => !n && i()} children={<DialogContent className={"max-w-lg w-full p-0 gap-0 overflow-hidden max-h-[90vh] flex flex-col"} children={[<DialogHeader className={"px-5 pt-5 pb-3 border-b border-gray-100 flex-shrink-0"} children={<div className={"flex flex-col gap-3"} children={[<div className={"flex items-start justify-between gap-3"} children={<div className={"flex-1 min-w-0"} children={[<DialogTitle className={"text-base font-bold text-gray-900 flex items-center gap-2"} children={[<Clock className={"w-4 h-4 text-pink-600 flex-shrink-0"} />, <span children={a.title} />, o.length > 0 && <span className={"text-sm font-normal text-gray-400"} children={[o.length, c === "jp" ? "件" : "건"]} />]} />, u && <p className={"text-xs text-gray-400 mt-0.5 truncate max-w-[280px]"} children={u} />]} />} />, <div className={"flex items-center justify-end gap-2"} children={[<div className={"flex items-center rounded-md border border-gray-200 overflow-hidden text-xs font-medium"} children={[<button onClick={() => w("jp")} className={`px-2.5 py-1 transition-colors ${c === "jp" ? "bg-pink-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`} children={"JP"} />, <button onClick={() => w("kr")} className={`px-2.5 py-1 transition-colors border-l border-gray-200 ${c === "kr" ? "bg-pink-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`} children={"KR"} />]} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs gap-1 px-2.5"} onClick={C} disabled={x} children={[x ? <LoaderCircle className={"w-3 h-3 animate-spin"} /> : <RefreshCw className={"w-3 h-3"} />, a.refresh]} />]} />]} />} />, $ && f && <div className={"mx-5 mt-3 flex items-start gap-2 text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2.5 border border-amber-200 flex-shrink-0"} children={[<TriangleAlert className={"w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-amber-500"} />, <span children={c === "jp" ? f : (() => {
    let n = f;
    for (const [r, m] of Object.entries(_)) n = n.replace(new RegExp(m.jp, "g"), m.kr);
    return n;
  })()} />]} />, <div className={"px-5 pt-3 pb-3 flex-shrink-0"} children={<div className={"bg-gray-50 rounded-xl px-4 py-3 border border-gray-200 flex items-center justify-between gap-3"} children={[<div className={"min-w-0"} children={[<p className={"text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5"} children={[a.trackingLabel, " · ", ce(M, c)]} />, <p className={"font-mono text-sm font-bold text-gray-800 truncate"} children={s} />, b && <p className={"text-[11px] text-gray-400 mt-0.5 flex items-center gap-1"} children={[<MapPin className={"w-2.5 h-2.5"} />, a.recipient, ": ", b]} />]} />, <div className={"flex items-center gap-1.5 flex-shrink-0"} children={[<Button size={"sm"} variant={"outline"} className={"h-7 text-xs gap-1 px-2"} onClick={z} children={[y ? <Check className={"w-3 h-3 text-green-500"} /> : <Copy className={"w-3 h-3"} />, y ? a.copied : a.copy]} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs gap-1 px-2"} onClick={() => window.open(H, "_blank", "noopener,noreferrer")} children={[<ExternalLink className={"w-3 h-3"} />, "JP"]} />, <Button size={"sm"} className={"h-7 text-xs gap-1 px-2 bg-blue-600 hover:bg-blue-700 text-white"} onClick={() => window.open(J, "_blank", "noopener,noreferrer")} children={[<ExternalLink className={"w-3 h-3"} />, "17track"]} />]} />]} />} />, <div className={"flex-1 overflow-y-auto px-5 pb-5"} children={[j && <div className={"flex items-center justify-center gap-2 py-10 text-sm text-gray-400"} children={[<LoaderCircle className={"w-4 h-4 animate-spin"} />, a.loading]} />, x && o.length > 0 && <div className={"flex items-center gap-2 text-xs text-blue-600 bg-blue-50 rounded-lg px-3 py-2 mb-3 border border-blue-100"} children={[<LoaderCircle className={"w-3 h-3 animate-spin flex-shrink-0"} />, a.refreshing]} />, !j && !l && <div className={"flex flex-col items-center justify-center py-8 text-center"} children={[<Package className={"w-10 h-10 text-gray-200 mb-3"} />, <p className={"text-sm text-gray-500 font-medium"} children={a.noCache} />, <p className={"text-xs text-gray-400 mt-1 mb-4"} children={a.noCacheHint} />, <Button size={"sm"} variant={"outline"} className={"gap-1.5 text-xs"} onClick={C} disabled={x} children={[x ? <LoaderCircle className={"w-3 h-3 animate-spin"} /> : <RefreshCw className={"w-3 h-3"} />, a.fetchNow]} />]} />, !j && l && o.length === 0 && <div className={"flex flex-col items-center justify-center py-8 text-center"} children={[<CircleAlert className={"w-8 h-8 text-gray-200 mb-3"} />, <p className={"text-sm text-gray-400"} children={a.noEvents} />, l.syncError && <p className={"text-xs text-red-400 mt-1"} children={l.syncError} />]} />, o.length > 0 && <div className={"relative"} children={[<div className={"absolute left-[19px] top-5 bottom-5 w-px bg-gray-200"} />, <div className={"space-y-0"} children={o.map((n, r) => {
    const m = r === 0,
      F = se(n.type, m);
    return <div className={"flex gap-4 relative"} children={[<div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 transition-all ${F}`} children={getEventIcon(n.type)} />, <div className={`flex-1 ${r === o.length - 1 ? "pb-0" : "pb-5"}`} children={[<div className={"flex items-center gap-2 flex-wrap"} children={[<p className={`text-sm font-semibold ${m ? "text-gray-900" : "text-gray-600"}`} children={n.label} />, m && <Badge variant={"outline"} className={"text-[9px] px-1.5 py-0 text-pink-500 border-pink-200 bg-pink-50 leading-tight"} children={a.current} />]} />, n.location && <p className={"text-xs text-gray-400 flex items-center gap-1 mt-0.5"} children={[<MapPin className={"w-2.5 h-2.5"} />, n.location]} />, <p className={"text-[11px] text-gray-400 mt-0.5"} children={ie(n.timestamp, c)} />]} />]} key={r} />;
  })} />]} />]} />, <div className={"px-5 py-3 border-t border-gray-100 flex items-center justify-between flex-shrink-0 bg-gray-50"} children={[<p className={"text-[10px] text-gray-400"} children={l ? `${a.footerSync}: ${le(R, c)} · ${a.footerAuto}` : a.footerNoSync} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs"} onClick={i} children={a.close} />]} />]} />} />;
}
export default TrackingTimelineModal;
