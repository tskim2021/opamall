// November production behavior recovered into buildable source.
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { ChevronUp } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function AdminOrdersTab() {
  const [u, y] = React.useState(1),
    [D, x] = React.useState(),
    [g, O] = React.useState(null),
    [i, o] = React.useState(null),
    [T, w] = React.useState(""),
    [n, r] = React.useState({}),
    {
      data: k,
      isLoading: S
    } = trpc.admin.orders.useQuery({
      page: u,
      limit: 10,
      status: D
    }),
    m = k?.orders || k || [];
  React.useEffect(() => {
    if (m && m.length > 0) {
      const t = {};
      m.forEach(p => {
        p.shipment?.trackingNumber && (t[p.id] = p.shipment.trackingNumber);
      }), r(t);
    }
  }, [m]);
  const I = trpc.admin.updateOrderStatus.useMutation({
      onSuccess: () => {
        toast.success("주문 상태가 업데이트되었습니다"), o(null);
      },
      onError: t => {
        toast.error(t.message || "업데이트 실패");
      }
    }),
    c = trpc.admin.updateTrackingNumber.useMutation({
      onSuccess: () => {
        toast.success("추적번호가 저장되었습니다");
      },
      onError: t => {
        toast.error(t.message || "저장 실패");
      }
    }),
    a = (t, p) => {
      o(t), I.mutate({
        orderId: t,
        status: p,
        trackingNumber: n[t]
      });
    },
    A = (t, p) => {
      if (r(q => ({
        ...q,
        [t]: p
      })), p.trim().length > 0) {
        const q = setTimeout(() => {
          c.mutate({
            orderId: t,
            trackingNumber: p.trim(),
            carrier: "Japan Post"
          });
        }, 1e3);
        return () => clearTimeout(q);
      }
    },
    P = {
      pending: "보류중",
      confirmed: "확인됨",
      processing: "처리중",
      shipped: "발송됨",
      delivered: "배달완료",
      cancelled: "취소"
    },
    L = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      processing: "bg-purple-100 text-purple-800",
      shipped: "bg-orange-100 text-orange-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800"
    };
  if (S) return <div className={"p-4"} children={"로딩 중..."} />;
  const z = {
    total: m?.length || 0,
    pending: m?.filter(t => t.status === "pending").length || 0,
    processing: m?.filter(t => t.status === "processing").length || 0,
    shipped: m?.filter(t => t.status === "shipped").length || 0,
    delivered: m?.filter(t => t.status === "delivered").length || 0,
    totalRevenue: m?.reduce((t, p) => t + parseFloat(p.totalAmount || 0), 0) || 0
  };
  return <div className={"space-y-4"} children={[<div className={"grid grid-cols-2 md:grid-cols-5 gap-4"} children={[<Card children={<CardContent className={"p-4"} children={[<p className={"text-xs text-gray-600 mb-1"} children={"전체 주문 수"} />, <p className={"text-2xl font-bold"} children={z.total} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<p className={"text-xs text-gray-600 mb-1"} children={"보류 중"} />, <p className={"text-2xl font-bold text-yellow-600"} children={z.pending} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<p className={"text-xs text-gray-600 mb-1"} children={"처리 중"} />, <p className={"text-2xl font-bold text-purple-600"} children={z.processing} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<p className={"text-xs text-gray-600 mb-1"} children={"발송 완료"} />, <p className={"text-2xl font-bold text-orange-600"} children={z.shipped} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<p className={"text-xs text-gray-600 mb-1"} children={"배달 완료"} />, <p className={"text-2xl font-bold text-green-600"} children={z.delivered} />]} />} />]} />, <div className={"flex gap-4 items-end"} children={[<div className={"flex-1"} children={[<label className={"text-sm font-medium mb-1 block"} children={"주문번호 또는 고객명으로 검색"} />, <Input placeholder={"주문번호, 고객명, 이메일 주소로 검색..."} value={T} onChange={t => {
    w(t.target.value), y(1);
  }} className={"w-full"} />]} />, <div className={"flex-1"} children={[<label className={"text-sm font-medium mb-1 block"} children={"상태로 필터"} />, <Select value={D || "all"} onValueChange={t => {
    x(t === "all" ? void 0 : t), y(1);
  }} children={[<SelectTrigger children={<SelectValue placeholder={"모든 상태"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체 상태"} />, <SelectItem value={"pending"} children={"보류 중"} />, <SelectItem value={"confirmed"} children={"확인됨"} />, <SelectItem value={"processing"} children={"처리 중"} />, <SelectItem value={"shipped"} children={"발송 완료"} />, <SelectItem value={"delivered"} children={"배달 완료"} />, <SelectItem value={"cancelled"} children={"취소"} />]} />]} />]} />]} />, <div className={"space-y-2"} children={m && m.length > 0 ? m.map(t => <div className={"border rounded-lg overflow-hidden"} children={[<button onClick={() => O(g === t.id ? null : t.id)} className={"w-full p-4 bg-gray-50 hover:bg-gray-100 flex items-center justify-between"} children={[<div className={"flex-1 text-left"} children={[<div className={"flex items-center gap-3"} children={[<span className={"font-semibold"} children={["주문#", t.orderNumber]} />, <span className={`text-xs px-2 py-1 rounded-full ${L[t.status] || "bg-gray-100"}`} children={P[t.status] || t.status} />]} />, <div className={"text-sm text-gray-600 mt-1"} children={["고객: ", t.customerName, " | 금액: ", formatPrice(t.totalAmount)]} />, <div className={"text-xs text-gray-500 mt-1"} children={["주문일: ", new Date(t.createdAt).toLocaleDateString("ja-JP")]} />]} />, g === t.id ? <ChevronUp className={"w-5 h-5"} /> : <ChevronDown className={"w-5 h-5"} />]} />, g === t.id && <div className={"p-4 border-t space-y-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div children={[<p className={"text-sm font-medium text-gray-600"} children={"주문번호"} />, <p className={"text-sm"} children={t.orderNumber} />]} />, <div children={[<p className={"text-sm font-medium text-gray-600"} children={"고객명"} />, <p className={"text-sm"} children={t.customerName} />]} />, <div children={[<p className={"text-sm font-medium text-gray-600"} children={"이메일 주소"} />, <p className={"text-sm"} children={t.customerEmail} />]} />, <div children={[<p className={"text-sm font-medium text-gray-600"} children={"전화번호"} />, <p className={"text-sm"} children={t.customerPhone} />]} />, <div className={"col-span-2"} children={[<p className={"text-sm font-medium text-gray-600"} children={"배송지주소"} />, <p className={"text-sm"} children={[t.shippingPostalCode, " ", t.shippingPrefecture, " ", t.shippingCity, " ", t.shippingAddress]} />]} />]} />, <div className={"border-t pt-4"} children={[<p className={"text-sm font-medium mb-2"} children={"주문상품"} />, <div className={"space-y-2"} children={t.items && t.items.length > 0 ? t.items.map(p => <div className={"flex justify-between text-sm"} children={[<span children={[p.productName, " x ", p.quantity]} />, <span children={formatPrice(p.price)} />]} key={p.id} />) : <p className={"text-sm text-gray-500"} children={"상품 정보가 없습니다"} />} />]} />, <div className={"border-t pt-4"} children={[<p className={"text-sm font-medium mb-2"} children={"상태 변경"} />, <div className={"flex gap-2 flex-wrap"} children={["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map(p => <Button variant={t.status === p ? "default" : "outline"} size={"sm"} onClick={() => a(t.id, p)} disabled={i === t.id} children={P[p]} key={p} />)} />]} />, t.status === "shipped" && <div className={"border-t pt-4"} children={[<p className={"text-sm font-medium mb-2"} children={"운송장 번호"} />, <Input placeholder={"추적번호 입력"} value={n[t.id] || ""} onChange={p => A(t.id, p.target.value)} className={"w-full"} />, <p className={"text-xs text-gray-500 mt-1"} children={"발송 완료 시 운송장 번호를 입력해주세요"} />]} />, <div className={"border-t pt-4"} children={[<p className={"text-sm font-medium mb-2"} children={"주문 금액 상세"} />, <div className={"space-y-1 text-sm"} children={[<div className={"flex justify-between"} children={[<span className={"text-gray-600"} children={"소계"} />, <span children={formatPrice(parseFloat(t.totalAmount) - parseFloat(t.shippingFee || "0"))} />]} />, <div className={"flex justify-between"} children={[<span className={"text-gray-600"} children={"배송료"} />, <span children={formatPrice(parseFloat(t.shippingFee || "0"))} />]} />, t.pointsUsed > 0 && <div className={"flex justify-between text-green-600"} children={[<span children={"포인트 사용"} />, <span children={["-", formatPrice(t.pointsUsed)]} />]} />, <div className={"flex justify-between font-semibold border-t pt-1"} children={[<span children={"합계"} />, <span className={"text-pink-600"} children={formatPrice(t.totalAmount)} />]} />]} />]} />, <div className={"flex gap-2 justify-end"} children={<Button variant={"outline"} onClick={() => O(null)} children={"닫기"} />} />]} />]} key={t.id} />) : <div className={"p-4 text-center text-gray-500"} children={"주문이 없습니다"} />} />, m && Math.ceil((m?.length || 0) / 10) > 1 && <div className={"flex justify-center gap-2"} children={[<Button variant={"outline"} onClick={() => y(Math.max(1, u - 1))} disabled={u === 1} children={"이전"} />, <span className={"flex items-center px-4"} children={[u, " / ", Math.ceil((m?.length || 0) / 10)]} />, <Button variant={"outline"} onClick={() => y(Math.min(Math.ceil((m?.length || 0) / 10), u + 1))} disabled={u === Math.ceil((m?.length || 0) / 10)} children={"다음"} />]} />]} />;
}
export default AdminOrdersTab;
