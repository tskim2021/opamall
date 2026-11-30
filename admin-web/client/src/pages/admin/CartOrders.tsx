// November production behavior recovered into buildable source.
import { CircleAlert } from "lucide-react";
import { CircleX } from "lucide-react";
import { CreditCard } from "lucide-react";
import { Clock } from "lucide-react";
import TrackingTimelineModal from "@/components/TrackingTimelineModal";
import { MapPin } from "lucide-react";
import { Box } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { ChevronUp } from "lucide-react";
import { FileText } from "lucide-react";
import { Package } from "lucide-react";
import { Eye } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import { Mail } from "lucide-react";
import { FileSpreadsheet } from "lucide-react";
import { DialogFooter } from "@/components/ui/dialog";
import { DialogDescription } from "@/components/ui/dialog";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { Square } from "lucide-react";
import { SquareCheckBig } from "lucide-react";
import { ArrowUpNarrowWide } from "lucide-react";
import { ArrowDownWideNarrow } from "lucide-react";
import { X as CloseIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Truck } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { Upload } from "lucide-react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import React from "react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
const STATUS_LABELS = {
    pending: {
      label: "입금 대기",
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      icon: <Clock className={"w-3 h-3"} />
    },
    paid: {
      label: "결제 완료",
      color: "bg-blue-100 text-blue-800 border-blue-200",
      icon: <CreditCard className={"w-3 h-3"} />
    },
    confirmed: {
      label: "주문 확인",
      color: "bg-indigo-100 text-indigo-800 border-indigo-200",
      icon: <CircleCheckBig className={"w-3 h-3"} />
    },
    shipped: {
      label: "배송 중",
      color: "bg-orange-100 text-orange-800 border-orange-200",
      icon: <Truck className={"w-3 h-3"} />
    },
    delivered: {
      label: "배송 완료",
      color: "bg-green-100 text-green-800 border-green-200",
      icon: <CircleCheckBig className={"w-3 h-3"} />
    },
    completed: {
      label: "주문 완료",
      color: "bg-emerald-100 text-emerald-800 border-emerald-200",
      icon: <CircleCheckBig className={"w-3 h-3"} />
    },
    cancelled: {
      label: "취소",
      color: "bg-red-100 text-red-800 border-red-200",
      icon: <CircleX className={"w-3 h-3"} />
    },
    partially_cancelled: {
      label: "부분 취소",
      color: "bg-pink-100 text-pink-800 border-pink-200",
      icon: <CircleAlert className={"w-3 h-3"} />
    }
  },
  ms = {
    card: "카드",
    bank_transfer: "무통장입금",
    stripe: "카드(Stripe)",
    point: "포인트"
  },
  ps = a => `https://www.17track.net/en/track?nums=${a}`,
  gs = {
    pending: {
      label: "배송 준비",
      color: "text-gray-600",
      bgColor: "bg-gray-100",
      progress: 10
    },
    picked_up: {
      label: "집하 완료",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      progress: 30
    },
    in_transit: {
      label: "운송 중",
      color: "text-indigo-700",
      bgColor: "bg-indigo-50",
      progress: 55
    },
    out_for_delivery: {
      label: "배달 예정",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      progress: 80
    },
    delivered: {
      label: "배달 완료",
      color: "text-green-700",
      bgColor: "bg-green-50",
      progress: 100
    },
    failed: {
      label: "배달 실패",
      color: "text-red-600",
      bgColor: "bg-red-50",
      progress: 70
    },
    returned: {
      label: "반송 중",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      progress: 40
    }
  };
function hs(a) {
  const t = (a || "").toLowerCase();
  return t.includes("yamato") || t.includes("クロネコ") || t.includes("야마토") ? "YMT" : t.includes("sagawa") || t.includes("佐川") || t.includes("사가와") ? "SGW" : t.includes("japanpost") || t.includes("japan post") || t.includes("日本郵便") || t.includes("일본우편") || t === "japan post" ? "JP" : t.includes("fukuyama") || t.includes("福山") || t.includes("후쿠야마") ? "FKY" : t.includes("seino") || t.includes("西濃") || t.includes("세이노") ? "SNO" : t.includes("nittsu") || t.includes("日通") || t.includes("닛쓰") ? "NTT" : t.includes("dhl") ? "DHL" : t.includes("fedex") ? "FDX" : t.includes("ups") ? "UPS" : t.includes("ems") ? "EMS" : t ? t.slice(0, 3).toUpperCase() : "JP";
}
function ShipmentStatusBadge({
  status: a,
  carrier: t
}) {
  const p = gs[a] || {
      label: a,
      color: "text-gray-600",
      bgColor: "bg-gray-100"
    },
    k = a === "delivered",
    b = a === "failed";
  return <div className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border ${p.bgColor} ${k ? "border-green-200" : b ? "border-red-200" : "border-indigo-100"} whitespace-nowrap`} children={[<Truck className={`w-2.5 h-2.5 flex-shrink-0 ${p.color}`} />, <span className={`text-[9px] font-semibold ${p.color}`} children={p.label} />, t && <span className={"text-[9px] text-gray-400 font-mono"} children={t} />]} />;
}
function StatusBadge({
  status: a
}) {
  const t = STATUS_LABELS[a] || {
    label: a,
    color: "bg-gray-100 text-gray-700 border-gray-200"
  };
  return <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full font-medium border ${t.color}`} style={{
    fontSize: "10px"
  }} children={t.label} />;
}
function ItemTrackingRow({
  item: a,
  orderId: t,
  orderStatus: p,
  shippingName: k
}) {
  const b = trpc.useUtils(),
    [D, T] = React.useState(a.itemTrackingNumber || ""),
    [j, x] = React.useState(a.itemCarrier || ""),
    [g, r] = React.useState(!a.itemTrackingNumber),
    [C, O] = React.useState(!1),
    y = trpc.admin.updateItemTracking.useMutation({
      onSuccess: () => {
        toast.success(`${a.productNameJa || a.productName}의 송장번호가 저장되었습니다.`), b.admin.getCartGroups.invalidate(), r(!1);
      },
      onError: m => toast.error(m.message)
    }),
    n = a.itemTrackingNumber;
  return <jsxRuntime.Fragment children={[<div className={`flex items-center gap-3 p-3 rounded-lg border ${n ? "bg-green-50 border-green-200" : "bg-white border-gray-200"}`} children={[<div className={"w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0"} children={a.imageUrl ? <img src={a.imageUrl} alt={a.productNameJa} className={"w-full h-full object-contain bg-gray-50"} /> : <div className={"w-full h-full flex items-center justify-center"} children={<Package className={"w-5 h-5 text-gray-400"} />} />} />, <div className={"flex-1 min-w-0"} children={[<p className={"text-sm font-medium text-gray-900 truncate"} children={a.productNameJa || a.productName} />, a.tierName && <p className={"text-xs text-gray-500"} children={a.tierName} />, <p className={"text-xs text-gray-500"} children={["수량: ", a.quantity, "개 · 단가: ¥", Number(a.unitPrice).toLocaleString(), " · 소계: ", <span className={"font-semibold text-gray-700"} children={["¥", (Number(a.unitPrice) * Number(a.quantity)).toLocaleString()]} />]} />]} />, g ? <div className={"flex items-center gap-2 flex-shrink-0"} children={[<Input value={D} onChange={m => T(m.target.value)} placeholder={"송장번호 입력"} className={"w-40 h-7 text-xs"} />, <Button size={"sm"} className={"h-7 text-xs bg-pink-600 hover:bg-pink-700"} onClick={() => y.mutate({
    orderId: t,
    orderItemId: a.id,
    trackingNumber: D || "",
    carrier: j || "Japan Post"
  })} disabled={y.isPending} children={"저장"} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs"} onClick={() => {
    r(!1), T(a.itemTrackingNumber || "");
  }} children={"취소"} />]} /> : <div className={"flex items-center gap-2 flex-shrink-0"} children={n ? <div className={"text-right"} children={[<div className={"flex items-center gap-1"} children={[<p className={"text-xs text-green-600 font-mono"} children={a.itemTrackingNumber} />, <button type={"button"} onClick={m => {
    m.stopPropagation(), O(!0);
  }} className={"inline-flex items-center gap-0.5 text-[10px] bg-blue-100 hover:bg-blue-200 text-blue-700 px-1.5 py-0.5 rounded font-medium transition-colors"} title={"배송 타임라인 보기"} children={[<Truck className={"w-2.5 h-2.5"} />, "배송추적"]} />]} />, <Button size={"sm"} variant={"outline"} className={"h-6 text-xs mt-1"} onClick={() => r(!0)} children={"수정"} />]} /> : null} />]} />, n && <TrackingTimelineModal open={C} onClose={() => O(!1)} trackingNumber={a.itemTrackingNumber} orderStatus={p || "shipped"} productName={a.productNameJa || a.productName} orderId={t} carrier={a.itemCarrier} shippingName={k} />]} />;
}
function CartGroupRow({
  group: a,
  onViewDetail: t,
  selected: p,
  onToggleSelect: k,
  onConfirmBank: b,
  trackingNumber: D,
  onTrackingChange: T
}) {
  const [j, x] = React.useState(!1),
    [, g] = useLocation(),
    r = a.orders.flatMap(n => n.itemsWithImages || []),
    C = r.filter(n => n.itemTrackingNumber).length,
    O = a.orders.map(n => n.id);
  trpc.useUtils();
  const y = D || a.groupTrackingNumber || "";
  return <div className={`border rounded-xl overflow-hidden hover:shadow-md transition-shadow ${p ? "border-pink-400 bg-pink-50/30" : "border-gray-200 bg-white"}`} children={[<div className={"flex items-center gap-3 px-4 py-3"} style={{
    paddingTop: "10px",
    paddingBottom: "10px"
  }} children={[<button onClick={n => {
    n.stopPropagation(), k(a.cartGroupId, O);
  }} className={"flex-shrink-0 text-gray-400 hover:text-pink-600"} children={p ? <SquareCheckBig className={"w-5 h-5 text-pink-600"} /> : <Square className={"w-5 h-5"} />} />, <div className={"w-[130px] flex-shrink-0 cursor-pointer"} onClick={() => x(!j)} children={<div children={[<p className={"font-bold text-pink-700 font-mono"} style={{
    fontSize: "14px"
  }} children={[a.cartGroupId]} />, <p className={"text-gray-400"} style={{
    fontSize: "11px",
    marginTop: "-5px"
  }} children={new Date(a.createdAt).toLocaleString("ko-KR", {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  })} />]} />} />, <div className={"w-px h-8 bg-gray-200 flex-shrink-0"} />, <div className={"w-[120px] flex-shrink-0 cursor-pointer"} onClick={() => x(!j)} children={[<p className={"text-sm text-gray-900"} style={{
    fontWeight: "400"
  }} children={a.shippingNameKanji || a.shippingName || a.userName || "-"} />, a.shippingNameKana && <p className={"text-xs text-gray-500 truncate max-w-[120px]"} children={a.shippingNameKana} />, a.userId && <p className={"text-xs text-gray-400 truncate max-w-[120px]"} children={a.userId} />]} />, <div className={"w-[148px] flex-shrink-0 cursor-pointer"} onClick={() => x(!j)} children={<div className={"flex items-center gap-1"} children={[r.slice(0, 3).map((n, m) => <div className={"w-8 h-8 rounded border border-gray-200 overflow-hidden bg-gray-100 flex-shrink-0"} children={n.imageUrl ? <img src={n.imageUrl} alt={""} className={"w-full h-full object-contain bg-gray-50"} /> : <div className={"w-full h-full flex items-center justify-center"} children={<Package className={"w-3 h-3 text-gray-400"} />} />} key={n.id || m} />), r.length > 3 && <div className={"w-8 h-8 rounded border border-gray-200 bg-gray-100 flex items-center justify-center flex-shrink-0"} children={<span className={"text-[9px] text-gray-500"} children={["+", r.length - 3]} />} />]} />} />, <div className={"w-[110px] flex-shrink-0 cursor-pointer"} onClick={() => x(!j)} children={[<p className={"text-sm font-bold text-pink-700"} children={["¥", a.totalAmount.toLocaleString()]} />, a.paymentMethod && <p className={"text-gray-500"} style={{
    fontSize: "10px"
  }} children={ms[a.paymentMethod] || a.paymentMethod} />]} />, <div className={"w-[90px] flex-shrink-0 cursor-pointer"} onClick={() => x(!j)} children={[a.daysDelayed && a.daysDelayed > 0 && <div className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold mb-0.5 ${a.daysDelayed >= 30 ? "bg-red-100 text-red-700" : a.daysDelayed >= 21 ? "bg-orange-100 text-orange-700" : "bg-yellow-100 text-yellow-700"}`} children={[<Truck className={"w-2.5 h-2.5"} />, a.daysDelayed, "일 지연"]} />, <StatusBadge status={a.status} />, a.status === "pending" && a.paymentMethod === "bank_transfer" && b && <button className={"mt-1 text-[9px] bg-pink-200 hover:bg-pink-300 text-purple-800 px-2 py-0.5 rounded-full font-medium transition-colors border border-purple-700"} onClick={n => {
    n.stopPropagation(), b(O);
  }} style={{
    fontSize: "10px"
  }} children={"입금확인"} />]} />, <div className={"flex items-center gap-1.5 flex-shrink-0"} children={[<Input value={y} onChange={n => T(n.target.value)} placeholder={"송장번호 입력"} className={"h-7 text-xs"} style={{
    width: "120px"
  }} />, a.groupShipmentStatus && a.groupShipmentStatus !== "pending" && y && <ShipmentStatusBadge status={a.groupShipmentStatus} carrier={hs(a.groupCarrier || "")} />]} />, <div className={"ml-auto flex items-center gap-1.5 flex-shrink-0"} children={[<Button size={"sm"} variant={"outline"} className={"h-8 w-8 p-0 flex items-center justify-center"} onClick={n => {
    n.stopPropagation(), t(a.cartGroupId);
  }} title={"상세보기"} children={<FileText className={"w-4 h-4"} />} />, <button className={"p-1 rounded hover:bg-gray-100 transition-colors"} onClick={() => x(!j)} children={j ? <ChevronUp className={"w-5 h-5 text-gray-500"} /> : <ChevronDown className={"w-5 h-5 text-gray-500"} />} />]} />]} />, j && <div className={"border-t border-gray-100 bg-gray-50 px-4 py-4"} children={[<div className={"mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200"} children={<p className={"text-xs font-semibold text-blue-700 mb-2"} style={{
    fontSize: "12px",
    fontWeight: "500",
    marginBottom: "0px"
  }} children={'💡 팁: 위의 "송장번호" 버튼에서 한 번에 모든 상품에 같은 송장번호를 적용할 수 있습니다. 상품별로 다른 송장번호가 필요한 경우 아래에서 개별 수정하세요.'} />} />, <div className={"mb-3 flex items-center gap-2"} children={[<Box className={"w-4 h-4 text-pink-600"} />, <span className={"text-sm font-semibold text-gray-700"} children={"상품별 송장번호 관리"} />, <span className={"text-xs text-gray-500"} children={["(", C, "/", a.itemCount, " 입력 완료)"]} />]} />, <div className={"space-y-2"} children={a.orders.map(n => <div children={n.itemsWithImages && n.itemsWithImages.length > 0 && <div className={"space-y-2"} children={[<div className={"flex items-center gap-1.5 px-1"} children={[<span className={"text-[11px] font-semibold text-gray-500"} children={"주문번호:"} />, <button className={"text-[11px] font-mono text-pink-700 font-bold hover:text-pink-500 hover:underline cursor-pointer transition-colors"} onClick={m => {
    m.stopPropagation(), g(`/admin/cart-orders/${a.cartGroupId.replace(/^#/, "")}`);
  }} title={"주문 상세 페이지로 이동"} children={["#", n.orderNumber || n.id]} />]} />, n.itemsWithImages.slice(0, 3).map(m => <ItemTrackingRow item={m} orderId={n.id} orderStatus={a.status} shippingName={a.shippingName} key={m.id} />), n.itemsWithImages.length > 3 && <div className={"text-xs text-gray-500 px-3 py-2 bg-white rounded border border-gray-200"} children={["+", n.itemsWithImages.length - 3, "개 상품"]} />]} />} key={n.id} />)} />, <div className={"mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200"} children={[<p className={"text-xs font-semibold text-gray-700 mb-2"} children={"결제 금액 요약"} />, <div className={"space-y-1"} children={[<div className={"flex justify-between text-xs text-gray-600"} children={[<span children={"총 결제금액"} />, <span children={["¥", Number(a.totalAmount).toLocaleString()]} />]} />, a.couponDiscount > 0 && <div className={"flex justify-between text-xs text-orange-600"} children={[<span children={"쿠폰 할인"} />, <span className={"font-bold"} children={["-¥", Number(a.couponDiscount).toLocaleString()]} />]} />, a.pointsUsed > 0 && <div className={"flex justify-between text-xs text-blue-600"} children={[<span children={"포인트 할인"} />, <span className={"font-bold"} children={["-¥", Number(a.pointsUsed).toLocaleString()]} />]} />, <div className={"flex justify-between text-xs font-bold text-gray-900 border-t border-gray-300 pt-1 mt-1"} children={[<span children={"최종 결제금액"} />, <span className={"text-pink-700"} children={["¥", (Number(a.totalAmount) - Number(a.couponDiscount || 0) - Number(a.pointsUsed || 0)).toLocaleString()]} />]} />]} />]} />, (a.couponDiscount > 0 || a.pointsUsed > 0) && <div className={"mt-2 p-2 bg-yellow-50 rounded-lg border border-yellow-200"} children={[<p className={"text-xs font-semibold text-yellow-700 mb-1"} children={"할인 정보"} />, a.couponDiscount > 0 && <p className={"text-xs text-yellow-800"} children={["구매 쿠폰 할인: ", <span className={"font-bold"} children={["-¥", Number(a.couponDiscount).toLocaleString()]} />]} />, a.pointsUsed > 0 && <p className={"text-xs text-yellow-800"} children={["포인트 사용: ", <span className={"font-bold"} children={["-¥", Number(a.pointsUsed).toLocaleString()]} />]} />]} />, <div className={"mt-4 p-3 bg-white rounded-lg border border-gray-200"} children={[<p className={"text-xs font-semibold text-gray-600 mb-2 flex items-center gap-1"} children={[<MapPin className={"w-3 h-3"} />, "배송지 정보"]} />, <p className={"text-sm text-gray-800"} children={[a.shippingName, " · ", a.shippingPhone ? a.shippingPhone.replace(/^(\d{2,4})(\d{3,4})(\d{4})$/, "$1-$2-$3") : "-"]} />, <p className={"text-sm text-gray-600"} children={[a.shippingPostalCode ? `〒${a.shippingPostalCode} ` : "", a.shippingAddress]} />]} />]} />]} />;
}
function DelayedOrdersTab() {
  const [, a] = useLocation(),
    [t, p] = React.useState(new Set()),
    [k, b] = React.useState(!1),
    {
      data: D,
      isLoading: T,
      refetch: j
    } = trpc.admin.delayedOrders.useQuery(),
    x = trpc.admin.sendDelayedShipmentEmails.useMutation({
      onSuccess: r => {
        b(!1), p(new Set()), toast.success(`이메일 발송 완료: 성공 ${r.successCount}건${r.failCount > 0 ? `, 실패 ${r.failCount}건` : ""}`);
      },
      onError: r => toast.error(r.message)
    }),
    g = D || [];
  return <div className={"bg-white rounded-xl border border-red-200 overflow-hidden"} children={[<div className={"px-4 py-3 bg-red-50 border-b border-red-100 flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<Truck className={"w-4 h-4 text-red-500"} />, <span className={"text-sm font-semibold text-red-700"} children={"배송 지연 주문 (발송 후 14일 이상 경과)"} />, g.length > 0 && <span className={"text-xs text-red-500"} children={[g.length, "건"]} />, t.size > 0 && <span className={"text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium"} children={[t.size, "건 선택"]} />]} />, <div className={"flex items-center gap-2"} children={[g.length > 0 && <Button size={"sm"} className={"h-7 text-xs bg-orange-500 hover:bg-orange-600"} onClick={() => b(!0)} children={[<Mail className={"w-3 h-3 mr-1"} />, t.size > 0 ? `${t.size}건 이메일 발송` : "전체 이메일 발송"]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs border-red-300 text-red-600 hover:bg-red-50"} onClick={() => j()} children={"새로고침"} />]} />]} />, <table className={"w-full"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-3 py-2 w-8"} children={<input type={"checkbox"} className={"rounded cursor-pointer"} checked={g.length > 0 && t.size === g.length} onChange={r => p(r.target.checked ? new Set(g.map(C => C.id)) : new Set())} />} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"주문번호"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"주문자"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"수취인"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"금액"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"발송일"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"지연 일수"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"송장번호"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500"} children={"작업"} />]} />} />, <tbody className={"divide-y divide-gray-100"} children={T ? <tr children={<td colSpan={9} className={"py-12 text-center text-gray-400"} children={[<div className={"animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto mb-2"} />, "로딩 중..."]} />} /> : g.length === 0 ? <tr children={<td colSpan={9} className={"py-12 text-center text-gray-400"} children={[<CircleCheckBig className={"w-8 h-8 mx-auto mb-2 text-green-400"} />, <p className={"text-sm"} children={"배송 지연 주문이 없습니다."} />]} />} /> : g.map(r => <tr className={`hover:bg-red-50 cursor-pointer ${t.has(r.id) ? "bg-orange-50" : ""}`} onClick={() => a(`/admin/cart-orders/${r.cartGroupId || r.id}`)} children={[<td className={"px-3 py-2"} onClick={C => C.stopPropagation()} children={<input type={"checkbox"} className={"rounded cursor-pointer"} checked={t.has(r.id)} onChange={C => {
    const O = new Set(t);
    C.target.checked ? O.add(r.id) : O.delete(r.id), p(O);
  }} />} />, <td className={"px-2 py-2"} children={[<p className={"text-sm font-mono text-gray-900"} children={r.orderNumber} />, r.cartGroupId && <p className={"text-xs text-pink-600 font-medium"} children={r.cartGroupId} />, <p className={"text-xs text-gray-400"} children={r.createdAt ? new Date(r.createdAt).toLocaleDateString("ko-KR") : "-"} />]} />, <td className={"px-2 py-2"} children={[<p className={"text-sm text-gray-900"} children={r.userName || "-"} />, <p className={"text-xs text-gray-400"} children={r.userEmail || ""} />]} />, <td className={"px-2 py-2"} children={[<p className={"text-sm text-gray-900"} children={r.shippingName} />, <p className={"text-xs text-gray-400"} children={r.shippingPhone || ""} />]} />, <td className={"px-2 py-2"} children={<p className={"text-sm font-semibold text-gray-900"} children={["¥", Number(r.totalAmount).toLocaleString()]} />} />, <td className={"px-2 py-2"} children={<p className={"text-sm text-gray-600"} children={r.shippedAt ? new Date(r.shippedAt).toLocaleDateString("ko-KR") : "-"} />} />, <td className={"px-2 py-2"} children={<span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-bold rounded-full ${r.daysDelayed >= 30 ? "bg-red-100 text-red-700" : r.daysDelayed >= 21 ? "bg-orange-100 text-orange-700" : "bg-yellow-100 text-yellow-700"}`} children={[r.daysDelayed, "일 지연"]} />} />, <td className={"px-2 py-2"} onClick={C => C.stopPropagation()} children={r.shipment ? <div className={"flex items-center gap-1"} children={[<span className={"text-xs text-gray-600 font-mono"} children={r.shipment.trackingNumber} />, <a href={ps(r.shipment.trackingNumber)} target={"_blank"} rel={"noopener noreferrer"} className={"text-blue-500 hover:text-blue-700"} title={"17track에서 배송 추적"} children={<ExternalLink className={"w-3 h-3"} />} />]} /> : <span className={"text-xs text-gray-300 italic"} children={"미입력"} />} />, <td className={"px-2 py-2"} onClick={C => C.stopPropagation()} children={<Button size={"sm"} variant={"outline"} className={"h-7 text-xs"} onClick={() => a(`/admin/cart-orders/${r.cartGroupId || r.id}`)} children={[<Eye className={"w-3 h-3 mr-1"} />, "상세"]} />} />]} key={r.id} />)} />]} />, <Dialog open={k} onOpenChange={b} children={<DialogContent children={[<DialogHeader children={[<DialogTitle className={"flex items-center gap-2"} children={[<Mail className={"w-5 h-5 text-orange-500"} />, "배송 지연 이메일 발송"]} />, <DialogDescription children={[t.size > 0 ? `선택한 ${t.size}건` : `전체 ${g.length}건`, "의 배송 지연 고객에게 안내 이메일을 발송합니다."]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => b(!1)} children={"취소"} />, <Button className={"bg-orange-500 hover:bg-orange-600"} disabled={x.isPending} onClick={() => x.mutate({
    orderIds: t.size > 0 ? Array.from(t) : g.map(r => r.id)
  })} children={x.isPending ? "발송 중..." : "이메일 발송"} />]} />]} />} />]} />;
}
function CartOrders() {
  const [, a] = useLocation(),
    t = trpc.useUtils(),
    [p, k] = React.useState("orders"),
    [b, D] = React.useState(""),
    [T, j] = React.useState(""),
    [x, g] = React.useState("all"),
    [r, C] = React.useState("all"),
    [O, y] = React.useState(""),
    [n, m] = React.useState(""),
    [G, xe] = React.useState("desc"),
    [w, f] = React.useState(1),
    me = 20,
    [M, z] = React.useState(new Set()),
    [E, $] = React.useState(new Set()),
    [pe, Me] = React.useState({}),
    [$e, W] = React.useState(!1),
    [se, ge] = React.useState(""),
    [ze, ae] = React.useState(!1),
    [R, he] = React.useState([]),
    [te, re] = React.useState(null),
    [ue, Ce] = React.useState(""),
    [Pe, ce] = React.useState(!1),
    [J, Ie] = React.useState(null),
    Ae = React.useMemo(() => ({
      page: w,
      limit: me,
      status: x !== "all" ? x : void 0,
      search: b || void 0,
      dateFrom: O || void 0,
      dateTo: n || void 0,
      paymentMethod: r !== "all" ? r : void 0,
      sortOrder: G
    }), [w, x, b, O, n, r, G]),
    {
      data: be,
      isLoading: Le,
      refetch: V
    } = trpc.admin.getCartGroups.useQuery(Ae),
    L = be?.groups || [],
    X = be?.total || 0,
    P = Math.ceil(X / me),
    {
      data: I
    } = trpc.admin.orderStatusCounts.useQuery(),
    U = trpc.admin.bulkUpdateStatus.useMutation({
      onSuccess: s => {
        toast.success(`${s?.success ?? 0}건 상태 변경 완료${(s?.failed ?? 0) > 0 ? `, ${s.failed}건 실패` : ""}`), z(new Set()), $(new Set()), W(!1), ge(""), V();
      },
      onError: s => toast.error(s.message)
    }),
    q = trpc.admin.bulkConfirmBankTransfer.useMutation({
      onSuccess: s => {
        Ie(s), ce(!0), s.success > 0 ? (toast.success(`${s.success}건 입금 확인 완료${s.skipped > 0 ? `, ${s.skipped}건 스킵` : ""}`), z(new Set()), $(new Set()), V()) : toast.warning(`처리된 건이 없습니다. (${s.skipped}건 스킵)`);
      },
      onError: s => toast.error(s.message)
    }),
    ne = trpc.admin.exportOrders.useMutation({
      onSuccess: s => {
        if (s.count === 0) {
          toast.info("내보낼 주문이 없습니다.");
          return;
        }
        const c = ["주문번호", "상태", "주문일시", "고객명", "이메일", "전화번호", "총액", "배송비", "포인트사용", "배송성명", "우편번호", "배송주소", "배송전화", "추적번호", "운송사", "결제방법", "상품내역", "관리자메모"],
          l = s.data.map(o => [o.orderNumber, o.status, o.createdAt ? new Date(o.createdAt).toLocaleString("ko-KR") : "", o.userName, o.userEmail, o.userPhone, o.totalAmount, o.shippingFee, o.pointsUsed, o.shippingName, o.shippingZip, o.shippingAddress, o.shippingPhone, o.trackingNumber, o.carrier, o.paymentMethod, o.itemsSummary, o.adminMemo]),
          h = [c, ...l].map(o => o.map(A => `"${String(A ?? "").replace(/"/g, '""')}"`).join(",")).join(`
`),
          B = new Blob(["\uFEFF" + h], {
            type: "text/csv;charset=utf-8;"
          }),
          v = URL.createObjectURL(B),
          S = document.createElement("a");
        S.href = v, S.download = `orders_${new Date().toISOString().slice(0, 10)}.csv`, S.click(), URL.revokeObjectURL(v), toast.success(`${s.count}건 내보내기 완료`);
      },
      onError: s => toast.error(s.message)
    }),
    de = trpc.admin.bulkUpdateTracking.useMutation({
      onSuccess: s => {
        re(s.results), toast.success(`${s.success}건 성공, ${s.failed}건 실패`), V();
      },
      onError: s => toast.error(s.message)
    }),
    le = trpc.admin.bulkSaveCartGroupTracking.useMutation({
      onSuccess: s => {
        toast.success(`${s.success}건 송장번호 저장 완료${s.failed > 0 ? `, ${s.failed}건 실패` : ""}`), z(new Set()), $(new Set()), t.admin.getCartGroups.invalidate();
      },
      onError: s => toast.error(s.message)
    }),
    je = () => {
      D(T), f(1);
    },
    Ue = () => {
      j(""), D(""), g("all"), C("all"), y(""), m(""), xe("desc"), f(1), z(new Set()), $(new Set());
    },
    Ee = s => {
      const c = new Date(),
        l = c.toISOString().slice(0, 10);
      if (s === -1) y(""), m("");else if (s === 0) y(l), m(l);else {
        const h = new Date(c);
        h.setDate(c.getDate() - s), y(h.toISOString().slice(0, 10)), m(l);
      }
      f(1);
    },
    Re = (s, c) => {
      z(l => {
        const h = new Set(l);
        return h.has(s) ? (h.delete(s), $(B => {
          const v = new Set(B);
          return c.forEach(S => v.delete(S)), v;
        })) : (h.add(s), $(B => {
          const v = new Set(B);
          return c.forEach(S => v.add(S)), v;
        })), h;
      });
    },
    Be = () => {
      if (M.size === L.length) z(new Set()), $(new Set());else {
        const s = new Set(L.map(l => l.cartGroupId)),
          c = new Set(L.flatMap(l => l.orders.map(h => h.id)));
        z(s), $(c);
      }
    },
    Fe = s => {
      const c = s.target.files?.[0];
      if (!c) return;
      Ce(c.name), re(null);
      const l = new FileReader();
      l.onload = h => {
        const v = (h.target?.result).split(`
`).filter(o => o.trim()),
          S = [];
        for (let o = 1; o < v.length; o++) {
          const A = v[o].split(",").map(We => We.trim().replace(/^"|"$/g, ""));
          A.length >= 2 && A[0] && A[1] && S.push({
            orderNumber: A[0],
            trackingNumber: A[1],
            carrier: A[2] || "japanpost"
          });
        }
        he(S);
      }, l.readAsText(c), s.target.value = "";
    },
    Ge = () => {
      const s = `orderNumber,trackingNumber,carrier
ORD-20260101-XXXXX,JP1234567890,japanpost
`,
        c = new Blob([s], {
          type: "text/csv"
        }),
        l = URL.createObjectURL(c),
        h = document.createElement("a");
      h.href = l, h.download = "tracking_template.csv", h.click(), URL.revokeObjectURL(l);
    },
    _e = [{
      key: "all",
      label: "전체",
      count: I?.all
    }, {
      key: "pending",
      label: "입금대기",
      count: I?.pending
    }, {
      key: "paid",
      label: "결제완료",
      count: I?.paid
    }, {
      key: "confirmed",
      label: "주문확인",
      count: I?.confirmed
    }, {
      key: "shipped",
      label: "배송중",
      count: I?.shipped
    }, {
      key: "delivered",
      label: "배송완료",
      count: I?.delivered
    }, {
      key: "completed",
      label: "완료",
      count: I?.completed
    }, {
      key: "cancelled",
      label: "취소",
      count: I?.cancelled
    }];
  return <AdminLayout children={[<div className={"min-h-screen bg-gray-50"} children={[<div className={"bg-gradient-to-r from-pink-600 to-pink-500 px-6 py-5"} children={<div className={"flex items-center justify-between"} children={[<div children={[<h1 className={"text-2xl font-bold text-white flex items-center gap-2"} children={[<ShoppingCart className={"w-6 h-6"} />, "장바구니 주문 관리"]} />, <p className={"text-pink-100 text-sm mt-1"} children={"장바구니 단위로 주문을 통합 관리합니다"} />]} />, <div className={"flex items-center gap-2"} children={[<div className={"bg-white/20 rounded-lg px-4 py-2 text-center"} children={[<p className={"text-pink-100 text-xs"} children={"전체 장바구니"} />, <p className={"text-white text-xl font-bold"} children={X.toLocaleString()} />]} />, <Button variant={"outline"} size={"sm"} className={"bg-white/10 border-white/30 text-white hover:bg-white/20"} onClick={() => ne.mutate({
    status: x !== "all" ? x : void 0,
    search: b || void 0,
    dateFrom: O || void 0,
    dateTo: n || void 0
  })} disabled={ne.isPending} children={[<Download className={"w-4 h-4 mr-1"} />, ne.isPending ? "내보내는 중..." : "CSV 내보내기"]} />, <Button variant={"outline"} size={"sm"} className={"bg-white/10 border-white/30 text-white hover:bg-white/20"} onClick={() => {
    ae(!0), he([]), re(null), Ce("");
  }} children={[<Upload className={"w-4 h-4 mr-1"} />, "CSV 송장 등록"]} />, <Button variant={"outline"} size={"sm"} className={"bg-white/10 border-white/30 text-white hover:bg-white/20"} onClick={() => V()} children={[<RefreshCw className={"w-4 h-4 mr-1"} />, "새로고침"]} />]} />]} />} />, <div className={"px-6 py-4 space-y-4"} children={[<div className={"flex items-center gap-1 border-b border-gray-200"} children={[<button onClick={() => k("orders")} className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${p === "orders" ? "border-pink-600 text-pink-700" : "border-transparent text-gray-500 hover:text-gray-700"}`} children={"전체 주문"} />, <button onClick={() => k("delayed")} className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${p === "delayed" ? "border-red-500 text-red-700" : "border-transparent text-gray-500 hover:text-gray-700"}`} children={[<Truck className={"w-4 h-4"} />, "배송 지연"]} />]} />, p === "delayed" ? <DelayedOrdersTab /> : <jsxRuntime.Fragment children={[<div className={"flex gap-1 flex-wrap"} children={_e.map(s => <button onClick={() => {
    g(s.key), f(1);
  }} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${x === s.key ? "bg-pink-600 text-white shadow-sm" : "bg-white text-gray-600 border border-gray-200 hover:border-pink-300 hover:text-pink-600"}`} children={[s.label, s.count !== void 0 && <span className={`rounded-full px-1.5 py-0.5 text-xs ${x === s.key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`} children={s.count} />]} key={s.key} />)} />, <div className={"bg-white rounded-xl border border-gray-200 overflow-hidden"} children={[<div className={"px-4 pt-4 pb-3 border-b border-gray-100"} children={<div className={"flex items-center gap-3"} children={[<div className={"flex-1 relative"} children={[<Search className={"absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"} />, <Input value={T} onChange={s => j(s.target.value)} onKeyDown={s => s.key === "Enter" && je()} placeholder={"주문번호, 장바구니번호, 수취인명, 전화번호 검색..."} className={"pl-9 h-9"} />]} />, <Button size={"sm"} className={"h-9 bg-pink-600 hover:bg-pink-700"} onClick={je} children={[<Search className={"w-4 h-4 mr-1"} />, "검색"]} />, <Button variant={"outline"} size={"sm"} className={"h-9"} onClick={Ue} children={[<CloseIcon className={"w-4 h-4 mr-1"} />, "초기화"]} />]} />} />, <div className={"divide-y divide-gray-100"} children={[<div className={"flex items-center px-4 py-3 gap-4 flex-wrap"} children={[<span className={"w-20 shrink-0 text-sm font-medium text-gray-600"} children={"주문일자"} />, <div className={"flex items-center gap-2 flex-wrap"} children={[<Input type={"date"} value={O} onChange={s => {
    y(s.target.value), f(1);
  }} className={"h-8 text-sm w-36"} />, <span className={"text-gray-400 text-sm"} children={"~"} />, <Input type={"date"} value={n} onChange={s => {
    m(s.target.value), f(1);
  }} className={"h-8 text-sm w-36"} />, [{
    label: "오늘",
    days: 0
  }, {
    label: "7일",
    days: 7
  }, {
    label: "14일",
    days: 14
  }, {
    label: "1개월",
    days: 30
  }, {
    label: "3개월",
    days: 90
  }, {
    label: "전체",
    days: -1
  }].map(({
    label: s,
    days: c
  }) => <button onClick={() => Ee(c)} className={"px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-100 text-gray-600 whitespace-nowrap"} children={s} key={s} />)]} />]} />, <div className={"flex items-center px-4 py-3 gap-4"} children={[<span className={"w-20 shrink-0 text-sm font-medium text-gray-600"} children={"결제수단"} />, <div className={"flex items-center gap-4"} children={[{
    value: "all",
    label: "전체"
  }, {
    value: "stripe",
    label: "카드결제"
  }, {
    value: "bank_transfer",
    label: "무통장 입금"
  }].map(({
    value: s,
    label: c
  }) => <label className={"flex items-center gap-1.5 cursor-pointer"} children={[<input type={"radio"} name={"paymentMethod"} checked={r === s} onChange={() => {
    C(s), f(1);
  }} className={"accent-pink-600"} />, <span className={"text-sm text-gray-700"} children={c} />]} key={s} />)} />]} />, <div className={"flex items-center px-4 py-3 gap-4"} children={[<span className={"w-20 shrink-0 text-sm font-medium text-gray-600"} children={"정렬"} />, <Button variant={"outline"} size={"sm"} className={"h-8"} onClick={() => {
    xe(G === "desc" ? "asc" : "desc"), f(1);
  }} children={[G === "desc" ? <ArrowDownWideNarrow className={"w-4 h-4 mr-1"} /> : <ArrowUpNarrowWide className={"w-4 h-4 mr-1"} />, G === "desc" ? "최신순" : "오래된순"]} />]} />]} />]} />, M.size > 0 && <div className={"bg-pink-50 border border-pink-200 rounded-xl p-3 flex items-center justify-between"} children={[<span className={"text-sm text-pink-700 font-medium"} children={[M.size, "개 장바구니 선택 (", E.size, "건 주문)"]} />, <div className={"flex items-center gap-2 flex-wrap"} children={[<Button size={"sm"} variant={"outline"} className={"border-orange-400 text-orange-700 hover:bg-orange-50 h-8"} onClick={() => {
    const s = Array.from(M).map(c => ({
      cartGroupId: c,
      trackingNumber: pe[c] || ""
    })).filter(c => c.trackingNumber.trim());
    if (s.length === 0) {
      toast.warning("송장번호를 입력해주세요.");
      return;
    }
    le.mutate({
      entries: s
    });
  }} disabled={le.isPending} children={le.isPending ? "저장 중..." : "송장번호 일괄 저장"} />, <Button size={"sm"} variant={"outline"} className={"border-green-400 text-green-700 hover:bg-green-50 h-8"} onClick={() => q.mutate({
    orderIds: Array.from(E)
  })} disabled={q.isPending} children={q.isPending ? "처리 중..." : "일괄 입금확인"} />, <Button size={"sm"} variant={"outline"} className={"border-blue-300 text-blue-700 hover:bg-blue-50 h-8"} onClick={() => U.mutate({
    orderIds: Array.from(E),
    status: "confirmed"
  })} disabled={U.isPending} children={"일괄 주문확인"} />, <Button size={"sm"} variant={"outline"} className={"border-indigo-300 text-indigo-700 hover:bg-indigo-50 h-8"} onClick={() => U.mutate({
    orderIds: Array.from(E),
    status: "shipped"
  })} disabled={U.isPending} children={"일괄 발송처리"} />, <Button size={"sm"} variant={"outline"} className={"border-pink-300 text-pink-600 hover:bg-pink-100 h-8"} onClick={() => W(!0)} children={"기타 상태 변경"} />, <Button size={"sm"} variant={"ghost"} className={"h-8"} onClick={() => {
    z(new Set()), $(new Set());
  }} children={"선택 해제"} />]} />]} />, <div className={"flex items-center justify-between px-1"} children={<div className={"flex items-center gap-2"} children={[<button onClick={Be} className={"text-gray-400 hover:text-pink-600 transition-colors"} children={M.size === L.length && L.length > 0 ? <SquareCheckBig className={"w-5 h-5 text-pink-600"} /> : <Square className={"w-5 h-5"} />} />, <span className={"text-sm text-gray-500"} children={["총 ", X, "건"]} />, M.size > 0 && <span className={"text-sm text-pink-600 font-medium"} children={["(", M.size, "개 선택)"]} />]} />} />, Le ? <div className={"space-y-3"} children={[...Array(5)].map((s, c) => <div className={"h-20 bg-white rounded-xl border border-gray-200 animate-pulse"} key={c} />)} /> : L.length === 0 ? <div className={"bg-white rounded-xl border border-gray-200 py-20 text-center"} children={[<ShoppingCart className={"w-12 h-12 text-gray-300 mx-auto mb-3"} />, <p className={"text-gray-500 font-medium"} children={"주문이 없습니다"} />, <p className={"text-gray-400 text-sm mt-1"} children={"검색 조건을 변경해보세요"} />]} /> : <div children={[<div className={"hidden md:flex items-center gap-3 px-4 py-2 mb-1 text-xs font-semibold text-gray-400 uppercase tracking-wide border-b border-gray-200"} children={[<div className={"w-5 flex-shrink-0"} />, <div className={"w-[130px] flex-shrink-0"} children={"장바구니 / 일시"} />, <div className={"w-px"} />, <div className={"w-[120px] flex-shrink-0"} children={"주문자"} />, <div className={"w-[148px] flex-shrink-0"} children={"상품"} />, <div className={"w-[110px] flex-shrink-0"} children={"결제금액"} />, <div className={"w-[90px] flex-shrink-0"} children={"상태"} />, <div className={"ml-auto w-[72px] flex-shrink-0 text-right"} children={"액션"} />]} />, <div className={"space-y-1"} children={L.map(s => <CartGroupRow group={s} onViewDetail={c => a(`/admin/cart-orders/${c.replace(/^#/, "")}`)} selected={M.has(s.cartGroupId)} onToggleSelect={Re} onConfirmBank={c => q.mutate({
    orderIds: c
  })} trackingNumber={pe[s.cartGroupId] || ""} onTrackingChange={c => Me(l => ({
    ...l,
    [s.cartGroupId]: c
  }))} key={s.cartGroupId} />)} />]} />, P > 1 && <div className={"flex items-center justify-center gap-2 mt-4"} children={[<Button variant={"outline"} size={"sm"} disabled={w <= 1} onClick={() => f(s => Math.max(1, s - 1))} children={<ChevronLeft className={"w-4 h-4"} />} />, Array.from({
    length: Math.min(7, P)
  }, (s, c) => {
    let l;
    return P <= 7 || w <= 4 ? l = c + 1 : w >= P - 3 ? l = P - 6 + c : l = w - 3 + c, <Button variant={w === l ? "default" : "outline"} size={"sm"} className={w === l ? "bg-pink-600 hover:bg-pink-700" : ""} onClick={() => f(l)} children={l} key={l} />;
  }), <Button variant={"outline"} size={"sm"} disabled={w >= P} onClick={() => f(s => Math.min(P, s + 1))} children={<ChevronRight className={"w-4 h-4"} />} />, <span className={"text-sm text-gray-500 ml-2"} children={[w, " / ", P, " 페이지 (총 ", X, "건)"]} />]} />]} />]} />]} />, <Dialog open={$e} onOpenChange={W} children={<DialogContent children={[<DialogHeader children={[<DialogTitle children={"일괄 상태 변경"} />, <DialogDescription children={[M.size, "개 장바구니(", E.size, "건 주문)의 상태를 변경합니다."]} />]} />, <div className={"space-y-2 py-2"} children={["pending", "paid", "confirmed", "shipped", "delivered", "cancelled"].map(s => <label className={"flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-gray-50"} children={[<input type={"radio"} name={"bulkStatus"} value={s} checked={se === s} onChange={() => ge(s)} className={"accent-pink-600"} />, <StatusBadge status={s} />]} key={s} />)} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => W(!1)} children={"취소"} />, <Button className={"bg-pink-600 hover:bg-pink-700"} disabled={!se || U.isPending} onClick={() => U.mutate({
    orderIds: Array.from(E),
    status: se
  })} children={U.isPending ? "처리 중..." : "변경"} />]} />]} />} />, <Dialog open={Pe} onOpenChange={ce} children={<DialogContent children={[<DialogHeader children={<DialogTitle children={"입금 확인 결과"} />} />, J && <div className={"space-y-3"} children={[<div className={"flex gap-4"} children={[<div className={"flex-1 bg-green-50 rounded-lg p-3 text-center"} children={[<p className={"text-2xl font-bold text-green-700"} children={J.success} />, <p className={"text-xs text-green-600"} children={"성공"} />]} />, <div className={"flex-1 bg-gray-50 rounded-lg p-3 text-center"} children={[<p className={"text-2xl font-bold text-gray-500"} children={J.skipped} />, <p className={"text-xs text-gray-400"} children={"스킵"} />]} />]} />, <div className={"max-h-48 overflow-y-auto space-y-1"} children={J.results?.map(s => <div className={`flex items-center justify-between px-3 py-1.5 rounded text-xs ${s.success ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-500"}`} children={[<span className={"font-mono"} children={s.orderNumber} />, <span children={s.success ? "✓ 완료" : s.reason || "스킵"} />]} key={s.orderId} />)} />]} />, <DialogFooter children={<Button onClick={() => ce(!1)} children={"확인"} />} />]} />} />, <Dialog open={ze} onOpenChange={ae} children={<DialogContent className={"max-w-2xl"} children={[<DialogHeader children={[<DialogTitle className={"flex items-center gap-2"} children={[<FileSpreadsheet className={"w-5 h-5 text-green-600"} />, "CSV 일괄 송장 등록"]} />, <DialogDescription children={"CSV 파일로 여러 주문의 송장번호를 한 번에 등록합니다."} />]} />, <div className={"space-y-4"} children={[<div className={"flex items-center gap-3"} children={[<Button variant={"outline"} size={"sm"} onClick={Ge} children={[<Download className={"w-4 h-4 mr-1"} />, "템플릿 다운로드"]} />, <label className={"cursor-pointer"} children={[<Button variant={"outline"} size={"sm"} asChild={!0} children={<span children={[<Upload className={"w-4 h-4 mr-1"} />, "CSV 파일 선택"]} />} />, <input type={"file"} accept={".csv"} className={"hidden"} onChange={Fe} />]} />, ue && <span className={"text-sm text-gray-600"} children={ue} />]} />, R.length > 0 && <div children={[<p className={"text-sm font-medium text-gray-700 mb-2"} children={[R.length, "건 파싱됨"]} />, <div className={"max-h-48 overflow-y-auto border rounded-lg"} children={<table className={"w-full text-xs"} children={[<thead className={"bg-gray-50 sticky top-0"} children={<tr children={[<th className={"px-3 py-2 text-left text-gray-500"} children={"주문번호"} />, <th className={"px-3 py-2 text-left text-gray-500"} children={"송장번호"} />, <th className={"px-3 py-2 text-left text-gray-500"} children={"택배사"} />]} />} />, <tbody className={"divide-y divide-gray-100"} children={R.map((s, c) => <tr className={"hover:bg-gray-50"} children={[<td className={"px-3 py-1.5 font-mono"} children={s.orderNumber} />, <td className={"px-3 py-1.5"} children={s.trackingNumber} />, <td className={"px-3 py-1.5"} children={s.carrier} />]} key={c} />)} />]} />} />]} />, te && <div children={[<p className={"text-sm font-medium text-gray-700 mb-2"} children={"처리 결과"} />, <div className={"max-h-48 overflow-y-auto space-y-1"} children={te.map((s, c) => <div className={`flex items-center justify-between px-3 py-1.5 rounded text-xs ${s.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`} children={[<span className={"font-mono"} children={s.orderNumber} />, <span children={s.message} />]} key={c} />)} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => ae(!1)} children={"닫기"} />, R.length > 0 && !te && <Button className={"bg-green-600 hover:bg-green-700"} disabled={de.isPending} onClick={() => de.mutate({
    entries: R
  })} children={de.isPending ? "처리 중..." : `${R.length}건 일괄 등록`} />]} />]} />} />]} />;
}
export default CartOrders;
