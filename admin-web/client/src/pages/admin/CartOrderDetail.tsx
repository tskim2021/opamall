// November production behavior recovered into buildable source.
import { Search } from "lucide-react";
import { Pen } from "lucide-react";
import { Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CircleX } from "lucide-react";
import { Truck } from "lucide-react";
import TrackingTimelineModal from "@/components/TrackingTimelineModal";
import { MessageSquare } from "lucide-react";
import { MapPin } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Phone } from "lucide-react";
import { Mail } from "lucide-react";
import { User } from "lucide-react";
import { Clock } from "lucide-react";
import { Gift } from "lucide-react";
import { Star } from "lucide-react";
import { Tag } from "lucide-react";
import { CreditCard } from "lucide-react";
import { Package } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import { Box } from "lucide-react";
import { TriangleAlert } from "lucide-react";
import { Calendar } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CircleAlert } from "lucide-react";
import { RefreshCw } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import React from "react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { useRoute } from "wouter";
const STATUS_LABELS = {
    pending: {
      label: "입금 대기",
      color: "text-amber-700",
      bg: "bg-amber-50 border-amber-200",
      icon: <Clock className={"w-3.5 h-3.5"} />
    },
    paid: {
      label: "결제 완료",
      color: "text-blue-700",
      bg: "bg-blue-50 border-blue-200",
      icon: <CreditCard className={"w-3.5 h-3.5"} />
    },
    confirmed: {
      label: "주문 확인",
      color: "text-indigo-700",
      bg: "bg-indigo-50 border-indigo-200",
      icon: <CircleCheckBig className={"w-3.5 h-3.5"} />
    },
    shipped: {
      label: "배송 중",
      color: "text-orange-700",
      bg: "bg-orange-50 border-orange-200",
      icon: <Truck className={"w-3.5 h-3.5"} />
    },
    delivered: {
      label: "배송 완료",
      color: "text-green-700",
      bg: "bg-green-50 border-green-200",
      icon: <CircleCheckBig className={"w-3.5 h-3.5"} />
    },
    completed: {
      label: "주문 완료",
      color: "text-emerald-700",
      bg: "bg-emerald-50 border-emerald-200",
      icon: <CircleCheckBig className={"w-3.5 h-3.5"} />
    },
    cancelled: {
      label: "취소",
      color: "text-red-700",
      bg: "bg-red-50 border-red-200",
      icon: <CircleX className={"w-3.5 h-3.5"} />
    },
    partially_cancelled: {
      label: "부분 취소",
      color: "text-pink-700",
      bg: "bg-pink-50 border-pink-200",
      icon: <CircleAlert className={"w-3.5 h-3.5"} />
    }
  },
  ve = [{
    value: "pending",
    label: "입금 대기"
  }, {
    value: "paid",
    label: "결제 완료"
  }, {
    value: "confirmed",
    label: "주문 확인"
  }, {
    value: "shipped",
    label: "배송 중"
  }, {
    value: "delivered",
    label: "배송 완료"
  }, {
    value: "completed",
    label: "주문 완료"
  }, {
    value: "cancelled",
    label: "취소"
  }],
  K = [{
    value: "",
    label: "택배사 선택"
  }, {
    value: "yamato",
    label: "야마토운수 (クロネコヤマト)"
  }, {
    value: "sagawa",
    label: "사가와 (佐川急便)"
  }, {
    value: "japanpost",
    label: "일본우편 (日本郵便)"
  }, {
    value: "fukuyama",
    label: "후쿠야마통운 (福山通運)"
  }, {
    value: "seino",
    label: "세이노운수 (西濃運輸)"
  }, {
    value: "nittsu",
    label: "닛쓰 (日通)"
  }, {
    value: "dhl",
    label: "DHL"
  }, {
    value: "fedex",
    label: "FedEx"
  }, {
    value: "ups",
    label: "UPS"
  }, {
    value: "ems",
    label: "EMS"
  }, {
    value: "other",
    label: "기타"
  }],
  Q = {
    card: "카드 결제",
    bank_transfer: "무통장입금",
    stripe: "Stripe",
    point: "포인트 결제",
    paypal: "PayPal",
    cod: "착불"
  };
function Y(t) {
  if (!t) return "-";
  const i = t.replace(/[^0-9]/g, "");
  return i.length === 11 ? `${i.slice(0, 3)}-${i.slice(3, 7)}-${i.slice(7)}` : i.length === 10 ? `${i.slice(0, 3)}-${i.slice(3, 6)}-${i.slice(6)}` : t;
}
function z(t) {
  return t ? new Date(t).toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }) : "-";
}
function ItemTrackingCard({
  item: t,
  orderNumber: i,
  orderStatus: d,
  onSaved: h,
  onTrackingClick: $
}) {
  const [n, D] = React.useState(t.itemTrackingNumber || ""),
    [b, l] = React.useState(t.itemCarrier || ""),
    [S, O] = React.useState(!t.itemTrackingNumber),
    [u, o] = React.useState(d),
    p = trpc.admin.updateItemTracking.useMutation({
      onSuccess: () => {
        toast.success("송장번호가 저장되었습니다."), O(!1), h();
      },
      onError: r => toast.error(r.message)
    }),
    g = trpc.admin.updateOrderStatus.useMutation({
      onSuccess: () => {
        toast.success(`주문 #${i} 상태가 변경되었습니다.`), h();
      },
      onError: r => toast.error(r.message)
    }),
    y = !!t.itemTrackingNumber,
    s = !!t.cancelledAt,
    x = K.find(r => r.value === (b || t.itemCarrier))?.label || b || t.itemCarrier || "",
    m = STATUS_LABELS[d] || STATUS_LABELS.pending,
    C = t.trackingHasAlert && t.trackingAlertType === "customs",
    N = t.trackingHasAlert;
  return <div className={`rounded-xl border transition-all ${s ? "bg-gray-50 border-gray-200 opacity-60" : C ? "bg-amber-50 border-amber-300" : y && !S ? "bg-green-50 border-green-200" : "bg-white border-gray-200"}`} children={[<div className={"flex items-center justify-between px-4 pt-3 pb-2"} children={[<div className={"flex items-center gap-2"} children={[<span className={"inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1 text-xs font-mono text-gray-700 font-semibold"} children={["주문번호 ", i]} />, C && <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-300"} children={[<TriangleAlert className={"w-3 h-3"} />, "세관 조회 중"]} />, N && !C && <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 border border-orange-300"} children={[<TriangleAlert className={"w-3 h-3"} />, "배송 문제"]} />]} />, <div className={"flex items-center gap-1.5"} children={[s && <Badge variant={"destructive"} className={"text-xs"} children={"취소됨"} />, <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium border ${m.bg} ${m.color}`} style={{
    fontSize: "11px"
  }} children={[m.icon, m.label]} />]} />]} />, <div className={"px-4 pb-4"} children={<div className={"flex gap-4"} children={[<div className={"w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200"} children={t.productImageUrl ? <img src={t.productImageUrl} alt={t.productNameJa} className={"w-full h-full object-cover"} /> : <div className={"w-full h-full flex items-center justify-center"} children={<Package className={"w-6 h-6 text-gray-400"} />} />} />, <div className={"flex-1 min-w-0"} children={[<div className={"min-w-0"} children={[<p className={"font-semibold text-gray-900 text-sm leading-snug"} children={t.productNameJa || t.productName} />, t.productName && t.productName !== t.productNameJa && <p className={"text-xs text-gray-400 mt-0.5"} children={t.productName} />, t.tierName && <span className={"inline-block text-xs text-pink-600 bg-pink-50 border border-pink-200 px-1.5 py-0.5 rounded mt-1"} children={t.tierName} />]} />, <div className={"flex items-center gap-3 mt-2 flex-wrap"} children={[<span className={"text-xs bg-pink-50 text-pink-700 border border-pink-200 px-2 py-0.5 rounded-full font-medium"} children={["수량 ", t.quantity, "개"]} />, <span className={"text-xs text-gray-500"} children={["단가 ¥", Number(t.unitPrice).toLocaleString()]} />, <span className={"text-sm font-bold text-gray-900"} children={["소계 ¥", Number(t.subtotal).toLocaleString()]} />, Number(t.discountAmount) > 0 && <span className={"text-xs text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full font-medium"} children={["할인 -¥", Number(t.discountAmount).toLocaleString()]} />]} />, !s && <div className={"mt-3 pt-3 border-t border-gray-100"} children={S ? <div className={"flex flex-wrap gap-2 items-center"} children={[<select value={b} onChange={r => l(r.target.value)} className={"text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent min-w-[180px]"} children={K.map(r => <option value={r.value} children={r.label} key={r.value} />)} />, <Input value={n} onChange={r => D(r.target.value)} placeholder={"송장번호 입력"} className={"w-44 h-9 text-sm font-mono"} onKeyDown={r => {
    r.key === "Enter" && p.mutate({
      orderId: t.orderId,
      orderItemId: t.id,
      trackingNumber: n || "",
      carrier: b || "Japan Post"
    });
  }} />, <Button size={"sm"} className={"bg-pink-600 hover:bg-pink-700 h-9 px-4"} onClick={() => p.mutate({
    orderId: t.orderId,
    orderItemId: t.id,
    trackingNumber: n || "",
    carrier: b || "Japan Post"
  })} disabled={p.isPending} children={[<Save className={"w-4 h-4 mr-1.5"} />, p.isPending ? "저장 중..." : "저장"]} />, y && <Button size={"sm"} variant={"outline"} className={"h-9"} onClick={() => {
    O(!1), D(t.itemTrackingNumber || ""), l(t.itemCarrier || "");
  }} children={"취소"} />]} /> : <div className={"flex items-center gap-2 flex-wrap"} children={[<div className={"flex items-center gap-1.5 border border-gray-200 rounded-lg px-2.5 py-1.5 min-w-0"} style={{
    backgroundColor: "#ffffff"
  }} children={[<Truck className={"w-3.5 h-3.5 text-green-600 flex-shrink-0"} />, <span className={"text-xs text-green-700 font-medium truncate max-w-[80px]"} title={x} children={x} />, <span className={"text-xs font-mono text-green-800 tracking-wide"} style={{
    fontWeight: "600",
    color: "#000000"
  }} children={t.itemTrackingNumber} />]} />, <button onClick={() => O(!0)} className={"flex items-center gap-1 h-7 px-2 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"} style={{
    color: "#000000",
    backgroundColor: "#ffffff"
  }} children={[<Pen className={"w-3 h-3"} />, "수정"]} />, <button onClick={() => $({
    ...t,
    orderStatus: d
  })} className={"flex items-center gap-1 h-7 px-2.5 text-xs text-blue-600 border border-blue-200 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors font-medium"} children={[<Search className={"w-3 h-3"} />, "추적"]} />, <div className={"flex items-center gap-1 ml-auto"} children={[<select value={u} onChange={r => o(r.target.value)} className={"text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-pink-400 h-7"} children={ve.map(r => <option value={r.value} children={r.label} key={r.value} />)} />, <button className={`h-7 px-2.5 text-xs rounded-lg font-medium transition-colors ${u === d || g.isPending ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-pink-500 hover:bg-pink-600 text-white"}`} disabled={u === d || g.isPending} onClick={() => g.mutate({
    orderId: t.orderId,
    status: u
  })} children={"변경"} />]} />]} />} />]} />]} />} />]} />;
}
function InfoRow({
  label: t,
  value: i,
  highlight: d
}) {
  return <div className={"flex items-start justify-between py-2.5 border-b border-gray-50 last:border-0 gap-3"} children={[<span className={"text-xs text-gray-500 font-medium flex-shrink-0"} children={t} />, <span className={`text-sm text-right ${d ? "font-bold text-pink-600" : "text-gray-900"}`} children={i} />]} />;
}
function CartOrderDetail() {
  const [, t] = useRoute("/admin/cart-orders/:cartGroupId"),
    [, i] = useLocation(),
    d = t?.cartGroupId || "",
    h = d.startsWith("#") ? d : d ? `#${d}` : "",
    $ = trpc.useUtils(),
    [n, D] = React.useState(null),
    b = a => {
      D({
        open: !0,
        orderId: a.orderId,
        trackingNumber: a.itemTrackingNumber || "",
        carrier: a.itemCarrier || "japanpost",
        status: a.orderStatus || "",
        productName: a.productNameJa || a.productName || "",
        shippingName: a.shippingName || ""
      });
    },
    {
      data: l,
      isLoading: S,
      refetch: O
    } = trpc.admin.getCartGroupDetail.useQuery({
      cartGroupId: h
    }, {
      enabled: !!h
    }),
    u = () => {
      O(), $.admin.getCartGroups.invalidate();
    },
    o = React.useMemo(() => l ? l.orders.flatMap(a => (a.items || []).map(c => ({
      ...c,
      orderNumber: a.orderNumber,
      orderId: a.id,
      orderStatus: a.status,
      orderCreatedAt: a.createdAt,
      orderPaymentMethod: a.paymentMethod,
      orderBankTransferConfirmedAt: a.bankTransferConfirmedAt,
      orderBankTransferConfirmedBy: a.bankTransferConfirmedBy,
      orderPointsEarned: a.pointsEarned,
      orderPointsUsed: a.pointsUsed,
      orderPointsAdded: a.pointsAdded,
      orderMembershipDiscount: a.membershipDiscount,
      orderMembershipTierName: a.membershipTierName,
      orderCouponDiscount: a.couponDiscount,
      orderCouponInfo: a.couponInfo
    }))) : [], [l]),
    p = o.filter(a => a.itemTrackingNumber && !a.cancelledAt).length,
    g = o.filter(a => !a.cancelledAt),
    y = g.length > 0 ? Math.round(p / g.length * 100) : 0;
  if (S) return <AdminLayout children={<div className={"flex items-center justify-center h-64"} children={[<RefreshCw className={"w-8 h-8 text-pink-500 animate-spin"} />, <span className={"ml-3 text-gray-500"} children={"주문 정보를 불러오는 중..."} />]} />} />;
  if (!l) return <AdminLayout children={<div className={"p-8 text-center"} children={[<CircleAlert className={"w-12 h-12 text-gray-400 mx-auto mb-3"} />, <p className={"text-gray-600 font-medium"} children={"주문을 찾을 수 없습니다."} />, <p className={"text-sm text-gray-400 mt-1"} children={["장바구니 번호: ", h]} />, <Button className={"mt-4 bg-pink-600 hover:bg-pink-700"} onClick={() => i("/admin/cart-orders")} children={[<ArrowLeft className={"w-4 h-4 mr-1"} />, "목록으로"]} />]} />} />;
  const s = l.orders[0],
    x = l.user,
    m = l.totalAmount,
    C = h.replace("#", "").toUpperCase(),
    N = l.orders.reduce((a, c) => a + Number(c.couponDiscount || 0), 0),
    r = l.orders.reduce((a, c) => a + Number(c.membershipDiscount || 0), 0),
    f = l.orders.reduce((a, c) => a + Number(c.pointsUsed || 0), 0),
    _ = l.orders.reduce((a, c) => a + Number(c.pointsEarned || 0), 0),
    G = l.purchasePointsPercent ?? 1,
    te = Math.floor(Number(m) * (G / 100)),
    se = s?.pointsAdded && _ > 0 ? _ : te,
    J = l.orders.reduce((a, c) => a + Number(c.shippingFee || 0), 0),
    re = m + N + r + f,
    le = s?.paymentMethod === "bank_transfer",
    E = s?.bankTransferConfirmedAt,
    ie = l.orders.filter(a => a.couponInfo).map(a => a.couponInfo),
    ce = s?.status || "pending",
    A = STATUS_LABELS[ce] || STATUS_LABELS.pending;
  return <AdminLayout children={[<div className={"min-h-screen bg-gray-50"} children={[<div className={"bg-white border-b border-gray-200 px-6 py-3"} children={<div className={"flex items-center gap-3"} children={[<button onClick={() => i("/admin/cart-orders")} className={"flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 transition-colors"} children={[<ArrowLeft className={"w-4 h-4"} />, "목록으로"]} />, <span className={"text-gray-300"} children={"|"} />, <h1 className={"text-base font-bold text-gray-900"} children={"주문목록 상세"} />]} />} />, <div className={"px-6 py-5 space-y-4"} children={[<div className={"bg-white border border-gray-200 rounded-xl px-6 py-4"} children={<div className={"flex items-center justify-between gap-4 flex-wrap"} children={[<div className={"flex items-center gap-6 flex-wrap"} children={[<div className={"flex items-center gap-2"} children={[<ShoppingCart className={"w-4 h-4 text-pink-500"} />, <span className={"font-mono font-bold text-pink-700 text-sm"} style={{
    fontSize: "14px",
    fontWeight: "600"
  }} children={["#", C]} />, <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${A.bg} ${A.color}`} style={{
    fontSize: "11px"
  }} children={[A.icon, A.label]} />]} />, <div className={"h-4 w-px bg-gray-200"} />, <div className={"flex items-center gap-1.5 text-sm text-gray-600"} children={[<Calendar className={"w-3.5 h-3.5 text-gray-400"} />, <span className={"text-gray-400 text-xs"} children={"주문일시"} />, <span className={"font-medium"} children={z(s?.createdAt)} />]} />, <div className={"h-4 w-px bg-gray-200"} />, <div className={"flex items-center gap-1.5 text-sm text-gray-600"} children={[<span className={"text-gray-400 text-xs"} children={"결제"} />, <span className={"font-medium"} children={s?.paymentMethod === "bank_transfer" ? "무통장입금" : s?.paymentMethod === "stripe" ? "카드결제" : s?.paymentMethod || "-"} />]} />, <div className={"h-4 w-px bg-gray-200"} />, <div className={"flex items-center gap-1.5 text-sm"} children={[<span className={"text-gray-400 text-xs"} children={"총금액"} />, <span className={"font-bold text-gray-900"} children={["¥", Number(m).toLocaleString()]} />]} />]} />, (() => {
    const a = o.filter(v => v.trackingHasAlert && v.trackingAlertType === "customs"),
      c = o.filter(v => v.trackingHasAlert && v.trackingAlertType !== "customs");
    return a.length === 0 && c.length === 0 ? null : <div className={"flex items-center gap-2 flex-shrink-0"} children={[a.length > 0 && <span className={"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300"} children={[<TriangleAlert className={"w-3.5 h-3.5"} />, "세관 조회 중 (", a.length, "건)"]} />, c.length > 0 && <span className={"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-100 text-orange-800 border border-orange-300"} children={[<TriangleAlert className={"w-3.5 h-3.5"} />, "배송 문제 (", c.length, "건)"]} />]} />;
  })()]} />} />, <div className={"grid grid-cols-1 xl:grid-cols-3 gap-5"} children={[<div className={"xl:col-span-2 space-y-4"} children={[<div className={"bg-white rounded-xl border border-gray-200 overflow-hidden"} children={[<div className={"px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50"} children={[<h2 className={"font-semibold text-gray-900 flex items-center gap-2"} children={[<Box className={"w-4 h-4 text-pink-600"} />, "구매 상품 목록", <span className={"text-sm font-normal text-gray-400"} children={["(", o.length, "개)"]} />]} />, <div className={"flex items-center gap-3"} children={[<div className={"flex items-center gap-2"} children={[<span className={"text-xs text-gray-400"} style={{
    fontSize: "12px"
  }} children={"송장입력"} />, <div className={"w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden"} children={<div className={"h-full bg-pink-500 rounded-full transition-all"} style={{
    width: `${y}%`
  }} />} />, <span className={"text-xs font-bold text-gray-700"} style={{
    fontSize: "12px",
    fontWeight: "500"
  }} children={[p, "/", g.length]} />]} />, y === 100 ? <span className={"text-xs text-green-700 bg-green-100 border border-green-200 px-2.5 py-1 rounded-full font-medium flex items-center gap-1"} style={{
    fontSize: "11px"
  }} children={[<CircleCheckBig className={"w-3 h-3"} />, "전체 송장 입력 완료"]} /> : <span className={"text-xs text-orange-700 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-full font-medium"} children={[g.length - p, "개 미입력"]} />]} />]} />, <div className={"p-4 space-y-3"} children={o.length === 0 ? <div className={"text-center py-8 text-gray-400"} children={[<Package className={"w-10 h-10 mx-auto mb-2 opacity-40"} />, <p className={"text-sm"} children={"상품 정보가 없습니다."} />]} /> : o.map(a => <ItemTrackingCard item={a} orderNumber={a.orderNumber} orderStatus={a.orderStatus} onSaved={u} onTrackingClick={b} key={a.id} />)} />]} />, <div className={"bg-white rounded-xl border border-gray-200 overflow-hidden"} children={[<div className={"px-5 py-4 border-b border-gray-100 bg-gray-50"} children={<h2 className={"font-semibold text-gray-900 flex items-center gap-2"} children={[<CreditCard className={"w-4 h-4 text-pink-600"} />, "결제 내역 상세"]} />} />, <div className={"p-5"} children={[<div className={"space-y-2 mb-4"} children={l.orders.map(a => <div className={"flex items-center justify-between py-2 border-b border-gray-50 last:border-0"} children={[<div className={"flex items-center gap-2 flex-wrap"} children={[<span className={"text-xs font-mono bg-gray-100 text-gray-600 px-2 py-0.5 rounded"} children={["#", a.orderNumber]} />, <span className={"text-xs text-gray-500"} children={Q[a.paymentMethod] || a.paymentMethod} />, a.couponInfo && <span className={"text-xs text-pink-600 bg-pink-50 border border-pink-100 px-1.5 py-0.5 rounded flex items-center gap-0.5"} children={[<Tag className={"w-3 h-3"} />, "쿠폰 -", Number(a.couponInfo.discountAmount).toLocaleString()]} />, Number(a.membershipDiscount) > 0 && <span className={"text-xs text-purple-600 bg-purple-50 border border-purple-100 px-1.5 py-0.5 rounded flex items-center gap-0.5"} children={[<Star className={"w-3 h-3"} />, "등급할인 -", Number(a.membershipDiscount).toLocaleString()]} />]} />, <span className={"text-sm font-semibold text-gray-900"} children={["¥", Number(a.totalAmount).toLocaleString()]} />]} key={a.id} />)} />, <div className={"bg-gray-50 rounded-xl p-4 space-y-2"} children={[<div className={"flex justify-between text-sm"} children={[<span className={"text-gray-600"} children={"상품 소계"} />, <span className={"text-gray-900"} children={["¥", re.toLocaleString()]} />]} />, J > 0 && <div className={"flex justify-between text-sm"} children={[<span className={"text-gray-600"} children={"배송비"} />, <span className={"text-gray-900"} children={["+¥", J.toLocaleString()]} />]} />, N > 0 && <div className={"flex justify-between text-sm"} children={[<span className={"text-pink-600 flex items-center gap-1"} children={[<Tag className={"w-3.5 h-3.5"} />, "쿠폰 할인"]} />, <span className={"text-pink-600 font-medium"} children={["-¥", N.toLocaleString()]} />]} />, r > 0 && <div className={"flex justify-between text-sm"} children={[<span className={"text-purple-600 flex items-center gap-1"} children={[<Star className={"w-3.5 h-3.5"} />, "등급 할인", s?.membershipTierName && <span className={"text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded"} children={s.membershipTierName} />]} />, <span className={"text-purple-600 font-medium"} children={["-¥", r.toLocaleString()]} />]} />, f > 0 && <div className={"flex justify-between text-sm"} children={[<span className={"text-blue-600 flex items-center gap-1"} children={[<Gift className={"w-3.5 h-3.5"} />, "포인트 사용"]} />, <span className={"text-blue-600 font-medium"} children={["-", f.toLocaleString(), "P"]} />]} />, <div className={"border-t border-gray-200 pt-2 flex justify-between items-center"} children={[<span className={"font-bold text-gray-900"} children={"최종 결제 금액"} />, <span className={"text-xl font-bold text-pink-600"} children={["¥", m.toLocaleString()]} />]} />]} />, (N > 0 || r > 0 || f > 0) && <div className={"mt-4 p-3 bg-blue-50 border border-blue-100 rounded-xl"} children={[<p className={"text-xs font-semibold text-blue-700 mb-2 flex items-center gap-1"} children={[<Gift className={"w-3.5 h-3.5"} />, "적용된 할인 방법"]} />, <div className={"space-y-1"} children={[ie.map((a, c) => <p className={"text-xs text-blue-600"} children={["쿠폰: ", a.nameJa || a.code, " (", a.code, ") — -¥", Number(a.discountAmount).toLocaleString()]} key={c} />), r > 0 && <p className={"text-xs text-purple-600"} children={["회원 등급 할인 (", s?.membershipTierName || "등급", ") — -¥", r.toLocaleString()]} />, f > 0 && <p className={"text-xs text-blue-600"} children={["포인트 사용 — -", f.toLocaleString(), "P"]} />]} />]} />, <div className={"mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<Star className={"w-4 h-4 text-amber-500"} />, <div children={[<p className={"text-xs font-semibold text-amber-700"} children={"주문 완료 후 적립 예정 포인트"} />, <p className={"text-xs text-amber-600 mt-0.5"} children={s?.pointsAdded ? "이미 적립 완료" : "주문 완료(completed) 상태 전환 시 자동 적립"} />]} />]} />, <div className={"text-right"} children={[<span className={`text-lg font-bold ${s?.pointsAdded ? "text-green-600" : "text-amber-600"}`} children={["+", se.toLocaleString(), "P"]} />, s?.pointsAdded ? <p className={"text-xs text-green-600 font-medium"} children={"적립 완료"} /> : <p className={"text-xs text-amber-500"} children={["예상 (", G, "%)"]} />]} />]} />]} />]} />]} />, <div className={"space-y-4"} children={[<div className={"bg-white rounded-xl border border-gray-200 overflow-hidden"} children={[<div className={"px-5 py-3.5 border-b border-gray-100 bg-gray-50"} children={<h2 className={"font-semibold text-gray-900 flex items-center gap-2 text-sm"} children={[<Calendar className={"w-4 h-4 text-pink-600"} />, "주문 정보"]} />} />, <div className={"px-5 py-2"} children={[<InfoRow label={"장바구니 번호"} value={<span className={"font-mono text-xs bg-gray-100 px-2 py-0.5 rounded"} children={["#", C]} />} />, <InfoRow label={"주문 일시"} value={z(s?.createdAt)} />, <InfoRow label={"결제 수단"} value={Q[s?.paymentMethod ?? ""] || s?.paymentMethod || "-"} />, <InfoRow label={"주문 건수"} value={`${l.orders.length}건`} />, <InfoRow label={"총 상품 수"} value={`${o.length}개`} />, le && <jsxRuntime.Fragment children={<div className={"py-2.5 border-b border-gray-50"} children={[<div className={"flex items-center justify-between"} children={[<span className={"text-xs text-gray-500 font-medium"} children={"입금 확인"} />, E ? <span className={"inline-flex items-center gap-1 text-xs text-green-700 bg-green-100 border border-green-200 px-2 py-0.5 rounded-full font-medium"} children={[<CircleCheckBig className={"w-3 h-3"} />, "확인 완료"]} /> : <span className={"inline-flex items-center gap-1 text-xs text-amber-700 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-full font-medium"} children={[<Clock className={"w-3 h-3"} />, "미확인"]} />]} />, E && <div className={"mt-1 flex items-center justify-between"} children={[<span className={"text-xs text-gray-400"} children={"확인 일시"} />, <span className={"text-xs text-gray-700 font-medium"} children={z(E)} />]} />]} />} />]} />]} />, <div className={"bg-white rounded-xl border border-gray-200 overflow-hidden"} children={[<div className={"px-5 py-3.5 border-b border-gray-100 bg-gray-50"} children={<h2 className={"font-semibold text-gray-900 flex items-center gap-2 text-sm"} children={[<User className={"w-4 h-4 text-pink-600"} />, "주문자 정보"]} />} />, <div className={"p-4 space-y-2.5"} children={[x?.email && <div className={"flex items-center gap-2.5"} children={[<Mail className={"w-4 h-4 text-gray-400 flex-shrink-0"} />, <span className={"text-sm text-gray-600 break-all"} children={x.email} />]} />, <div className={"flex items-center gap-2.5"} children={[<User className={"w-4 h-4 text-gray-400 flex-shrink-0"} />, <span className={"text-sm font-semibold text-gray-900"} children={s?.shippingName || x?.nameKanji || x?.name || "-"} />]} />, s?.shippingPhone && <div className={"flex items-center gap-2.5"} children={[<Phone className={"w-4 h-4 text-gray-400 flex-shrink-0"} />, <span className={"text-sm text-gray-600"} children={Y(s.shippingPhone)} />]} />, x && <Button variant={"outline"} size={"sm"} className={"w-full mt-1 text-xs border-gray-300"} onClick={() => i(`/admin/users/${x.id}`)} children={[<User className={"w-3 h-3 mr-1"} />, "회원 정보 보기", <ChevronRight className={"w-3 h-3 ml-auto"} />]} />]} />]} />, <div className={"bg-white rounded-xl border border-gray-200 overflow-hidden"} children={[<div className={"px-5 py-3.5 border-b border-gray-100 bg-gray-50"} children={<h2 className={"font-semibold text-gray-900 flex items-center gap-2 text-sm"} children={[<MapPin className={"w-4 h-4 text-pink-600"} />, "배송지 정보"]} />} />, <div className={"p-4 space-y-1.5"} children={[<p className={"text-sm font-semibold text-gray-900"} children={s?.shippingName} />, s?.shippingPhone && <p className={"text-sm text-gray-600"} children={Y(s.shippingPhone)} />, s?.shippingPostalCode && <p className={"text-xs text-gray-500"} children={["〒 ", s.shippingPostalCode]} />, <p className={"text-sm text-gray-700 leading-relaxed"} children={s?.shippingAddress} />]} />]} />, s?.adminNotes && <div className={"bg-yellow-50 rounded-xl border border-yellow-200 overflow-hidden"} children={[<div className={"px-5 py-3.5 border-b border-yellow-100"} children={<h2 className={"font-semibold text-yellow-800 flex items-center gap-2 text-sm"} children={[<MessageSquare className={"w-4 h-4"} />, "관리자 메모"]} />} />, <div className={"p-4"} children={<p className={"text-sm text-yellow-700 leading-relaxed"} children={s.adminNotes} />} />]} />]} />]} />]} />]} />, n && <TrackingTimelineModal open={n.open} onClose={() => D(null)} trackingNumber={n.trackingNumber} orderStatus={n.status} productName={n.productName} orderId={n.orderId} carrier={n.carrier} shippingName={n.shippingName} />]} />;
}
export default CartOrderDetail;
