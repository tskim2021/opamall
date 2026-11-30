// November production behavior recovered into buildable source.
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { SquarePen } from "lucide-react";
import { ToggleLeft } from "lucide-react";
import { ToggleRight } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { Copy } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Ticket } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import React from "react";
function AdminCoupons() {
  const [couponView, setCouponView] = React.useState(() => {
    const value = new URLSearchParams(window.location.search).get("type");
    return ["manual", "welcome", "all"].includes(value) ? value : "manual";
  });
  const {
      user: f,
      loading: D
    } = useAuth(),
    [U, l] = React.useState(!1),
    [x, N] = React.useState(null),
    [e, n] = React.useState({
      code: "",
      nameJa: "",
      description: "",
      discountType: "percentage",
      discountValue: 0,
      minOrderAmount: 0,
      maxDiscountAmount: 0,
      maxUses: 0,
      maxUsesPerUser: 1,
      startsAt: "",
      expiresAt: ""
    }),
    {
      data: b,
      isLoading: w
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!f
    }),
    {
      data: allCoupons,
      isLoading: T,
      refetch: u
    } = trpc.coupon.adminList.useQuery(void 0, {
      enabled: b === !0
    }),
    i = (allCoupons || []).filter(a => couponView === "all" || a.couponOrigin === couponView),
    h = trpc.coupon.adminCreate.useMutation({
      onSuccess: () => {
        toast.success("쿠폰이 생성되었습니다"), l(!1), j(), u();
      },
      onError: a => toast.error(a.message)
    }),
    C = trpc.coupon.adminUpdate.useMutation({
      onSuccess: () => {
        toast.success("쿠폰이 업데이트되었습니다"), l(!1), j(), u();
      },
      onError: a => toast.error(a.message)
    }),
    F = trpc.coupon.adminDelete.useMutation({
      onSuccess: () => {
        toast.success("쿠폰이 삭제되었습니다"), u();
      },
      onError: a => toast.error(a.message)
    }),
    M = trpc.coupon.adminUpdate.useMutation({
      onSuccess: () => {
        u();
      }
    }),
    j = () => {
      n({
        code: "",
        nameJa: "",
        description: "",
        discountType: "percentage",
        discountValue: 0,
        minOrderAmount: 0,
        maxDiscountAmount: 0,
        maxUses: 0,
        maxUsesPerUser: 1,
        startsAt: "",
        expiresAt: ""
      }), N(null);
    },
    P = () => {
      const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let t = "";
      for (let A = 0; A < 8; A++) t += a.charAt(Math.floor(Math.random() * a.length));
      n({
        ...e,
        code: t
      });
    },
    O = () => {
      if (!e.code || !e.nameJa) {
        toast.error("쿠폰 코드와 이름은 필수입니다");
        return;
      }
      if (e.discountValue <= 0) {
        toast.error("할인값은 0보다 큰 값을 입력해주세요");
        return;
      }
      if (e.discountType === "percentage" && e.discountValue > 100) {
        toast.error("할인율은 100% 이하로 입력해주세요");
        return;
      }
      const a = {
        ...e,
        maxUses: e.maxUses > 0 ? e.maxUses : void 0,
        maxDiscountAmount: e.maxDiscountAmount > 0 ? e.maxDiscountAmount : void 0,
        startsAt: e.startsAt ? new Date(e.startsAt).toISOString() : void 0,
        expiresAt: e.expiresAt ? new Date(e.expiresAt).toISOString() : void 0
      };
      x ? C.mutate({
        id: x.id,
        ...a
      }) : h.mutate(a);
    },
    $ = a => {
      N(a), n({
        code: a.code,
        nameJa: a.nameJa,
        description: a.description || "",
        discountType: a.discountType,
        discountValue: parseFloat(a.discountValue),
        minOrderAmount: parseFloat(a.minOrderAmount || "0"),
        maxDiscountAmount: parseFloat(a.maxDiscountAmount || "0"),
        maxUses: a.maxUses || 0,
        maxUsesPerUser: a.maxUsesPerUser || 1,
        startsAt: a.startsAt ? (() => {
          const t = new Date(a.startsAt);
          return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
        })() : "",
        expiresAt: a.expiresAt ? (() => {
          const t = new Date(a.expiresAt);
          return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
        })() : ""
      }), l(!0);
    },
    E = a => {
      confirm("이 쿠폰을 삭제하시겠습니까?") && F.mutate({
        id: a
      });
    },
    V = a => {
      navigator.clipboard.writeText(a), toast.success("코드를 복사했습니다");
    },
    g = a => a ? new Date(a) < new Date() : !1;
  return D || w ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : !f || !b ? <AdminLayout children={<div className={"text-center py-12"} children={<h2 className={"text-xl font-bold text-gray-800 mb-4"} children={"접근 권한이 없습니다"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<style children={'.admin-root:has([aria-label="쿠폰 유형 선택"]),.admin-root:has([aria-label="쿠폰 유형 선택"])>.flex{min-width:0!important;width:100%}'} />, <div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-3"} children={[<Ticket className={"w-8 h-8 text-pink-600"} />, <h2 className={"text-xl font-bold"} children={"쿠폰 관리"} />]} />, <Button onClick={() => {
    j(), l(!0);
  }} className={"bg-pink-600 hover:bg-pink-700 flex items-center gap-2"} children={[<Plus size={20} />, "신규 쿠폰 생성"]} />]} />, <section aria-label={"쿠폰 유형 선택"} style={{
    background: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: 10,
    padding: 18
  }} children={[<div className={"flex flex-wrap gap-2"} role={"tablist"} aria-label={"쿠폰 유형"} children={[["manual", "수동 생성 쿠폰"], ["welcome", "신규가입 자동 발급 쿠폰"], ["all", "전체 쿠폰"]].map(([value, label]) => <button type={"button"} role={"tab"} aria-selected={couponView === value} onClick={() => {
    setCouponView(value);
    const url = new URL(window.location.href);
    url.searchParams.set("type", value);
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }} style={{
    padding: "12px 18px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 15,
    border: "1px solid " + (couponView === value ? "#2563eb" : "#cbd5e1"),
    background: couponView === value ? "#2563eb" : "white",
    color: couponView === value ? "white" : "#334155",
    cursor: "pointer"
  }} children={label + " (" + (allCoupons || []).filter(a => value === "all" || a.couponOrigin === value).length + ")"} key={value} />)} />, <p style={{
    marginTop: 12,
    fontSize: 13,
    color: "#475569"
  }} children={couponView === "welcome" ? "회원가입 시 자동으로 발급된 신규회원 쿠폰만 표시합니다." : couponView === "manual" ? "직접 생성한 쿠폰만 표시합니다. 신규회원 자동 발급 쿠폰은 이 목록에서 제외됩니다." : "수동 생성 쿠폰과 신규회원 자동 발급 쿠폰을 모두 표시합니다."} />]} />, <div className={"grid grid-cols-4 gap-4"} children={[<Card children={<CardContent className={"pt-6"} children={[<div className={"text-sm text-gray-500"} children={"총 쿠폰 수"} />, <div className={"text-xl font-bold"} children={i?.length || 0} />]} />} />, <Card children={<CardContent className={"pt-6"} children={[<div className={"text-sm text-gray-500"} children={"활성쿠폰"} />, <div className={"text-xl font-bold text-green-600"} children={i?.filter(a => a.isActive && !g(a.expiresAt)).length || 0} />]} />} />, <Card children={<CardContent className={"pt-6"} children={[<div className={"text-sm text-gray-500"} children={"기간 만료"} />, <div className={"text-xl font-bold text-red-600"} children={i?.filter(a => g(a.expiresAt)).length || 0} />]} />} />, <Card children={<CardContent className={"pt-6"} children={[<div className={"text-sm text-gray-500"} children={"총 사용 횟수"} />, <div className={"text-xl font-bold text-blue-600"} children={i?.reduce((a, t) => a + (t.currentUses || 0), 0) || 0} />]} />} />]} />, <Card children={[<CardHeader children={<CardTitle children={"쿠폰 목록"} />} />, <CardContent children={<div className={"overflow-x-auto"} children={<table className={"w-full"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"코드"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"이름"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"할인"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"최소 주문 금액"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"사용 현황"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"유효기간"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"상태"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"작업"} />]} />} />, <tbody className={"divide-y divide-gray-200"} children={T ? <tr children={<td colSpan={8} className={"px-3 py-4 text-center text-xs text-gray-500"} children={"로딩 중..."} />} /> : i?.length === 0 ? <tr children={<td colSpan={8} className={"px-3 py-4 text-center text-xs text-gray-500"} children={"쿠폰이 없습니다"} />} /> : i?.map(a => <tr className={`hover:bg-gray-50 ${g(a.expiresAt) ? "opacity-50" : ""}`} children={[<td className={"px-3 py-2"} children={<div className={"flex items-center gap-2"} children={[<code className={"bg-gray-100 px-2 py-1 rounded text-sm font-mono font-bold"} children={a.code} />, <button onClick={() => V(a.code)} className={"text-gray-400 hover:text-gray-600"} children={<Copy className={"w-4 h-4"} />} />]} />} />, <td className={"px-3 py-2 text-xs"} children={a.nameJa} />, <td className={"px-3 py-2 text-xs font-medium"} children={a.discountType === "percentage" ? <span className={"text-pink-600"} children={[parseFloat(a.discountValue), "% OFF"]} /> : <span className={"text-pink-600"} children={[formatPrice(Math.round(parseFloat(a.discountValue))), " OFF"]} />} />, <td className={"px-3 py-2 text-xs"} children={parseFloat(a.minOrderAmount || "0") > 0 ? formatPrice(Math.round(parseFloat(a.minOrderAmount))) : "-"} />, <td className={"px-3 py-2 text-xs"} children={[a.currentUses, "/", a.maxUses || "∞"]} />, <td className={"px-3 py-2 text-xs"} children={a.expiresAt ? <span className={g(a.expiresAt) ? "text-red-600" : ""} children={new Date(a.expiresAt).toLocaleDateString("ja-JP", {
    timeZone: "Asia/Tokyo"
  })} /> : "무기한"} />, <td className={"px-3 py-2"} children={<button disabled={a.source === "legacy"} title={a.source === "legacy" ? "기존 발급형 쿠폰은 조회 전용입니다." : void 0} onClick={() => M.mutate({
    id: a.id,
    isActive: !a.isActive
  })} className={`flex items-center gap-1 text-sm ${a.isActive ? "text-green-600" : "text-gray-400"}`} children={[a.isActive ? <ToggleRight className={"w-5 h-5"} /> : <ToggleLeft className={"w-5 h-5"} />, a.isActive ? "활성" : "비활성"]} />} />, <td className={"px-3 py-2"} children={<div className={"flex items-center gap-2"} children={[<Button variant={"outline"} size={"sm"} disabled={a.source === "legacy"} title={a.source === "legacy" ? "기존 발급형 쿠폰은 조회 전용입니다." : void 0} onClick={() => $(a)} children={[<SquarePen className={"h-4 w-4 mr-1"} />, "편집"]} />, <Button variant={"outline"} size={"sm"} disabled={a.source === "legacy"} title={a.source === "legacy" ? "기존 발급형 쿠폰은 조회 전용입니다." : void 0} onClick={() => E(a.id)} className={"text-red-600 hover:text-red-700"} children={[<Trash2 className={"h-4 w-4 mr-1"} />, "삭제"]} />]} />} />]} key={a.id} />)} />]} />} />} />]} />, <Dialog open={U} onOpenChange={l} children={<DialogContent className={"max-w-2xl max-h-[90vh] overflow-y-auto"} children={[<DialogHeader children={<DialogTitle children={x ? "쿠폰 편집" : "신규 쿠폰 생성"} />} />, <div className={"space-y-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"쿠폰 코드 *"} />, <div className={"flex gap-2"} children={[<Input value={e.code} onChange={a => n({
    ...e,
    code: a.target.value.toUpperCase()
  })} placeholder={"예: WELCOME20"} className={"font-mono"} disabled={!!x} />, !x && <Button variant={"outline"} onClick={P} type={"button"} children={"자동 생성"} />]} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"쿠폰명 *"} />, <Input value={e.nameJa} onChange={a => n({
    ...e,
    nameJa: a.target.value
  })} placeholder={"예: 신규 회원 20% 할인 쿠폰"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"설명"} />, <Input value={e.description} onChange={a => n({
    ...e,
    description: a.target.value
  })} placeholder={"쿠폰 설명 (선택)"} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"할인유형 *"} />, <select value={e.discountType} onChange={a => n({
    ...e,
    discountType: a.target.value
  })} className={"w-full border rounded-md px-3 py-2 text-sm"} children={[<option value={"percentage"} children={"할인율 (%)"} />, <option value={"fixed"} children={"고정 금액 (円)"} />]} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={["할인값 * ", e.discountType === "percentage" ? "(%)" : "(円)"]} />, <Input type={"number"} value={e.discountValue || ""} onChange={a => n({
    ...e,
    discountValue: parseFloat(a.target.value) || 0
  })} placeholder={e.discountType === "percentage" ? "예: 20" : "예: 500"} min={0} max={e.discountType === "percentage" ? 100 : void 0} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"최소 주문 금액 (円)"} />, <Input type={"number"} value={e.minOrderAmount || ""} onChange={a => n({
    ...e,
    minOrderAmount: parseFloat(a.target.value) || 0
  })} placeholder={"0 = 제한 없음"} min={0} />]} />, e.discountType === "percentage" && <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"최대 할인 금액 (円)"} />, <Input type={"number"} value={e.maxDiscountAmount || ""} onChange={a => n({
    ...e,
    maxDiscountAmount: parseFloat(a.target.value) || 0
  })} placeholder={"0 = 제한 없음"} min={0} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"전체 사용 상한"} />, <Input type={"number"} value={e.maxUses || ""} onChange={a => n({
    ...e,
    maxUses: parseInt(a.target.value) || 0
  })} placeholder={"0 = 무제한"} min={0} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"1인당 사용 상한"} />, <Input type={"number"} value={e.maxUsesPerUser || ""} onChange={a => n({
    ...e,
    maxUsesPerUser: parseInt(a.target.value) || 1
  })} placeholder={"1"} min={1} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"활성시작일"} />, <Input type={"datetime-local"} value={e.startsAt} onChange={a => n({
    ...e,
    startsAt: a.target.value
  })} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"활성종료일"} />, <Input type={"datetime-local"} value={e.expiresAt} onChange={a => n({
    ...e,
    expiresAt: a.target.value
  })} />]} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => l(!1)} children={"취소"} />, <Button onClick={O} disabled={h.isPending || C.isPending} className={"bg-pink-600 hover:bg-pink-700"} children={h.isPending || C.isPending ? "저장 중..." : "저장"} />]} />]} />} />]} />} />;
}
export default AdminCoupons;
