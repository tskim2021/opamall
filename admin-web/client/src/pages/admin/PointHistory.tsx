// November production behavior recovered into buildable source.
import { DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { Coins } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { ArrowUp } from "lucide-react";
import { ArrowDown } from "lucide-react";
import { ArrowUpDown } from "lucide-react";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { RefreshCw } from "lucide-react";
import { Minus } from "lucide-react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
const b = 50,
  Nt = {
    earn: {
      label: "적립",
      color: "bg-green-100 text-green-700"
    },
    spend: {
      label: "사용",
      color: "bg-orange-100 text-orange-700"
    },
    admin_add: {
      label: "관리자 지급",
      color: "bg-blue-100 text-blue-700"
    },
    admin_deduct: {
      label: "관리자 차감",
      color: "bg-red-100 text-red-700"
    }
  };
function PointHistory() {
  const [v, f] = React.useState("all"),
    [S, C] = React.useState(""),
    [J, w] = React.useState(""),
    [k, A] = React.useState(""),
    [D, I] = React.useState(""),
    [i, L] = React.useState(void 0),
    [g, n] = React.useState(0),
    [Y, d] = React.useState(!1),
    [l, z] = React.useState("add"),
    [y, h] = React.useState(""),
    [o, j] = React.useState(null),
    [T, M] = React.useState(""),
    [P, R] = React.useState(""),
    {
      data: r,
      isLoading: Z,
      refetch: E
    } = trpc.point.adminGetAllTransactions.useQuery({
      limit: b,
      offset: g * b,
      type: v,
      search: J || void 0,
      dateFrom: k || void 0,
      dateTo: D || void 0,
      balanceSort: i
    }),
    {
      data: F,
      isFetching: W
    } = trpc.point.adminSearchUsers.useQuery({
      query: y
    }, {
      enabled: y.length >= 2
    }),
    u = trpc.point.adminAdjust.useMutation({
      onSuccess: s => {
        toast.success(l === "add" ? "포인트 지급 완료" : "포인트 차감 완료", {
          description: s.message
        }), d(!1), M(""), R(""), j(null), h(""), E();
      },
      onError: s => {
        toast.error("오류", {
          description: s.message
        });
      }
    }),
    _ = () => {
      w(S), n(0);
    },
    X = () => {
      f("all"), C(""), w(""), A(""), I(""), L(void 0), n(0);
    },
    tt = () => {
      if (!o) return toast.error("회원을 선택해주세요.");
      const s = parseInt(T);
      if (!s || s <= 0) return toast.error("올바른 포인트 금액을 입력해주세요.");
      if (!P.trim()) return toast.error("사유를 입력해주세요.");
      u.mutate({
        userId: o.id,
        amount: s,
        description: P,
        isAdd: l === "add"
      });
    },
    B = () => {
      L(s => {
        if (!s) return "desc";
        if (s === "desc") return "asc";
      }), n(0);
    },
    H = r ? Math.ceil(r.total / b) : 0;
  return <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={[<div children={[<h2 className={"text-xl font-bold"} children={"포인트 내역 / 지급 관리"} />, <p className={"text-xs text-gray-500 mt-1"} children={"전체 회원의 포인트 적립·사용 내역을 조회하고 수동으로 지급·차감할 수 있습니다."} />]} />, <div className={"flex gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => {
    z("add"), d(!0);
  }} className={"gap-1.5 text-blue-600 border-blue-200 hover:bg-blue-50"} children={[<Plus className={"w-4 h-4"} />, "포인트 지급"]} />, <Button variant={"outline"} size={"sm"} onClick={() => {
    z("deduct"), d(!0);
  }} className={"gap-1.5 text-red-600 border-red-200 hover:bg-red-50"} children={[<Minus className={"w-4 h-4"} />, "포인트 차감"]} />, <Button variant={"ghost"} size={"sm"} onClick={() => E()} children={<RefreshCw className={"w-4 h-4"} />} />]} />]} />, <Card children={<CardContent className={"pt-4 pb-3"} children={<div className={"flex flex-wrap gap-3 items-end"} children={[<div className={"flex-1 min-w-[220px]"} children={[<Label className={"text-xs text-gray-500 mb-1 block"} children={"검색 (ID / 회원명 / 이메일 / 주문번호)"} />, <div className={"flex gap-1"} children={[<Input className={"h-8 text-sm"} placeholder={"ID, 이름, 이메일, 주문번호 입력"} value={S} onChange={s => C(s.target.value)} onKeyDown={s => s.key === "Enter" && _()} />, <Button size={"sm"} className={"h-8 px-3"} onClick={_} children={<Search className={"w-3.5 h-3.5"} />} />]} />]} />, <div children={[<Label className={"text-xs text-gray-500 mb-1 block"} children={"거래 유형"} />, <Select value={v} onValueChange={s => {
    f(s), n(0);
  }} children={[<SelectTrigger className={"w-36 h-8 text-sm"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체"} />, <SelectItem value={"earn"} children={"적립"} />, <SelectItem value={"spend"} children={"사용"} />, <SelectItem value={"admin_add"} children={"관리자 지급"} />, <SelectItem value={"admin_deduct"} children={"관리자 차감"} />]} />]} />]} />, <div children={[<Label className={"text-xs text-gray-500 mb-1 block"} children={"날짜 범위"} />, <div className={"flex items-center gap-1"} children={[<Input type={"date"} className={"h-8 text-sm w-36"} value={k} onChange={s => {
    A(s.target.value), n(0);
  }} />, <span className={"text-gray-400 text-xs"} children={"~"} />, <Input type={"date"} className={"h-8 text-sm w-36"} value={D} onChange={s => {
    I(s.target.value), n(0);
  }} />]} />]} />, <div children={[<Label className={"text-xs text-gray-500 mb-1 block"} children={"잔액 정렬"} />, <Button variant={"outline"} size={"sm"} className={"h-8 gap-1.5 text-sm border border-gray-300"} onClick={B} children={[!i && <ArrowUpDown className={"w-3.5 h-3.5 text-gray-400"} />, i === "desc" && <ArrowDown className={"w-3.5 h-3.5 text-blue-500"} />, i === "asc" && <ArrowUp className={"w-3.5 h-3.5 text-blue-500"} />, i ? i === "desc" ? "많은순" : "적은순" : "기본"]} />]} />, <div children={[<Label className={"text-xs text-gray-500 mb-1 block invisible"} children={"초기화"} />, <Button variant={"outline"} size={"sm"} className={"h-8 text-xs text-gray-500 border border-gray-300 hover:bg-gray-50"} onClick={X} children={"필터 초기화"} />]} />]} />} />} />, <Card children={[<CardHeader className={"pb-2 pt-4 px-4"} children={<CardTitle className={"text-sm font-semibold text-gray-700 flex items-center gap-2"} children={[<Coins className={"w-4 h-4 text-yellow-500"} />, "포인트 거래 내역", r && <span className={"text-gray-400 font-normal"} children={["총 ", r.total.toLocaleString(), "건"]} />]} />} />, <CardContent className={"px-0 pb-0"} children={[<div className={"overflow-x-auto"} children={<table className={"w-full text-sm"} children={[<thead children={<tr className={"border-b bg-gray-50 text-xs text-gray-500"} children={[<th className={"px-4 py-2 text-left"} children={"ID"} />, <th className={"px-4 py-2 text-left"} children={"회원"} />, <th className={"px-4 py-2 text-left"} children={"유형"} />, <th className={"px-4 py-2 text-right"} children={"포인트"} />, <th className={"px-4 py-2 text-right cursor-pointer select-none hover:text-blue-600"} onClick={B} children={["잔액", !i && <ArrowUpDown className={"inline w-3 h-3 ml-1 text-gray-300"} />, i === "desc" && <ArrowDown className={"inline w-3 h-3 ml-1 text-blue-500"} />, i === "asc" && <ArrowUp className={"inline w-3 h-3 ml-1 text-blue-500"} />]} />, <th className={"px-4 py-2 text-left"} children={"사유"} />, <th className={"px-4 py-2 text-left"} children={"주문번호"} />, <th className={"px-4 py-2 text-left"} children={"일시"} />]} />} />, <tbody children={Z ? <tr children={<td colSpan={8} className={"text-center py-10 text-gray-400"} children={"로딩 중..."} />} /> : r?.rows?.length ? r.rows.map(s => {
    const U = Nt[s.type] ?? {
        label: s.type,
        color: "bg-gray-100 text-gray-600"
      },
      Q = s.amount > 0;
    return <tr className={"border-b hover:bg-gray-50 transition-colors"} children={[<td className={"px-4 py-2 text-gray-400 text-xs"} children={s.id} />, <td className={"px-4 py-2"} children={[<div className={"text-xs font-medium text-gray-800"} children={s.userEmail ?? "-"} />, s.userName && <div className={"text-xs text-gray-400"} children={s.userName} />]} />, <td className={"px-4 py-2"} children={<span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${U.color}`} children={U.label} />} />, <td className={`px-4 py-2 text-right font-semibold text-sm ${Q ? "text-blue-600" : "text-red-500"}`} children={[Q ? "+" : "", s.amount.toLocaleString(), "P"]} />, <td className={"px-4 py-2 text-right text-sm text-gray-700"} children={[s.balance.toLocaleString(), "P"]} />, <td className={"px-4 py-2 text-xs text-gray-600 max-w-[180px] truncate"} children={s.description ?? "-"} />, <td className={"px-4 py-2 text-xs text-gray-400"} children={s.orderId ? `#${s.orderId}` : "-"} />, <td className={"px-4 py-2 text-xs text-gray-400 whitespace-nowrap"} children={s.createdAt ? new Date(s.createdAt).toLocaleString("ko-KR") : "-"} />]} key={s.id} />;
  }) : <tr children={<td colSpan={8} className={"text-center py-10 text-gray-400"} children={"내역이 없습니다."} />} />} />]} />} />, H > 1 && <div className={"flex items-center justify-between px-4 py-3 border-t"} children={[<span className={"text-xs text-gray-500"} children={[g + 1, " / ", H, " 페이지"]} />, <div className={"flex gap-1"} children={[<Button variant={"ghost"} size={"sm"} disabled={g === 0} onClick={() => n(s => s - 1)} children={<ChevronLeft className={"w-4 h-4"} />} />, <Button variant={"ghost"} size={"sm"} disabled={g >= H - 1} onClick={() => n(s => s + 1)} children={<ChevronRight className={"w-4 h-4"} />} />]} />]} />]} />]} />, <Dialog open={Y} onOpenChange={d} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={<DialogTitle className={l === "add" ? "text-blue-700" : "text-red-600"} children={l === "add" ? "포인트 수동 지급" : "포인트 수동 차감"} />} />, <div className={"space-y-4 py-2"} children={[<div children={[<Label className={"text-sm font-medium"} children={"회원 검색"} />, <div className={"relative mt-1"} children={[<Search className={"absolute left-2.5 top-2.5 w-4 h-4 text-gray-400"} />, <Input className={"pl-8"} placeholder={"이름 또는 이메일 검색 (2자 이상)"} value={y} onChange={s => {
    h(s.target.value), j(null);
  }} />]} />, y.length >= 2 && <div className={"mt-1 border rounded-md max-h-40 overflow-y-auto bg-white"} children={W ? <div className={"text-center py-3 text-xs text-gray-400"} children={"검색 중..."} /> : F?.length ? F.map(s => <button className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${o?.id === s.id ? "bg-blue-50" : ""}`} onClick={() => {
    j(s), h(s.name ?? s.email);
  }} children={[<div children={[<div className={"font-medium text-gray-800"} children={s.name} />, <div className={"text-xs text-gray-400"} children={s.email} />]} />, <Badge variant={"outline"} className={"text-xs"} children={[s.points.toLocaleString(), "P"]} />]} key={s.id} />) : <div className={"text-center py-3 text-xs text-gray-400"} children={"검색 결과 없음"} />} />, o && <div className={"mt-2 px-3 py-2 bg-blue-50 rounded-md text-sm"} children={[<span className={"font-medium text-blue-800"} children={o.name} />, <span className={"text-blue-500 ml-2 text-xs"} children={o.email} />, <span className={"ml-2 text-blue-600 font-semibold"} children={["현재 ", o.points.toLocaleString(), "P"]} />]} />]} />, <div children={[<Label className={"text-sm font-medium"} children={[l === "add" ? "지급" : "차감", " 포인트"]} />, <Input type={"number"} min={1} className={"mt-1"} placeholder={"예: 1000"} value={T} onChange={s => M(s.target.value)} />]} />, <div children={[<Label className={"text-sm font-medium"} children={"사유"} />, <Textarea className={"mt-1 resize-none"} rows={2} placeholder={"예: CS 보상 지급, 이벤트 당첨 등"} value={P} onChange={s => R(s.target.value)} />]} />]} />, <DialogFooter children={[<Button variant={"ghost"} onClick={() => d(!1)} children={"취소"} />, <Button onClick={tt} disabled={u.isPending} className={l === "add" ? "bg-blue-600 hover:bg-blue-700" : "bg-red-600 hover:bg-red-700"} children={u.isPending ? "처리 중..." : l === "add" ? "지급하기" : "차감하기"} />]} />]} />} />]} />} />;
}
export default PointHistory;
