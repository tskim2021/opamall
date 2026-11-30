// November production behavior recovered into buildable source.
import { DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { FileText } from "lucide-react";
import { Link } from "wouter";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Crown } from "lucide-react";
import { ShieldCheck } from "lucide-react";
import { Star } from "lucide-react";
import { UserCheck } from "lucide-react";
import { Users } from "lucide-react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function hs(i) {
  if (!i) return "-";
  const o = new Date(i),
    b = o.getFullYear().toString().slice(2),
    k = String(o.getMonth() + 1).padStart(2, "0"),
    y = String(o.getDate()).padStart(2, "0");
  return `${b}-${k}-${y}`;
}
function TierBadge({
  name: i,
  color: o
}) {
  return i ? <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-medium text-white"} style={{
    backgroundColor: o || "#6B7280",
    fontSize: "10px",
    borderRadius: "10px"
  }} children={[<Crown className={"w-3 h-3"} />, i]} /> : <span className={"text-gray-400 text-xs"} children={"-"} />;
}
function Customers() {
  const [i, o] = React.useState(1),
    [b, k] = React.useState(""),
    [y, X] = React.useState("all"),
    [L, Z] = React.useState(""),
    [$, ss] = React.useState(""),
    [h, es] = React.useState("all"),
    [E, as] = React.useState(""),
    [B, ts] = React.useState(""),
    [d, U] = React.useState({
      search: "",
      searchType: "all",
      dateFrom: "",
      dateTo: "",
      tierFilter: "all",
      lastNameKatakana: "",
      firstNameKatakana: ""
    }),
    [Cs, O] = React.useState(!1),
    [V, Vs] = React.useState(null),
    [a, m] = React.useState({
      nameKanji: "",
      nameHiragana: "",
      lastNameKanji: "",
      firstNameKanji: "",
      lastNameKatakana: "",
      firstNameKatakana: "",
      nickname: "",
      phone: "",
      email: "",
      role: "user",
      points: 0
    }),
    [p, w] = React.useState(new Set()),
    [js, j] = React.useState(!1),
    [S, _] = React.useState("add_points"),
    [R, f] = React.useState(0),
    [cs, K] = React.useState(""),
    {
      data: Ns
    } = trpc.membership.tiers.list.useQuery(),
    H = Ns ?? [],
    {
      data: ns,
      isLoading: vs,
      refetch: rs
    } = trpc.admin.users.useQuery({
      page: i,
      limit: 50,
      search: d.search || void 0,
      searchType: d.searchType,
      dateFrom: d.dateFrom || void 0,
      dateTo: d.dateTo || void 0,
      tierFilter: d.tierFilter === "all" ? void 0 : d.tierFilter || void 0,
      lastNameKatakana: d.lastNameKatakana || void 0,
      firstNameKatakana: d.firstNameKatakana || void 0
    }),
    bs = trpc.admin.updateUser.useMutation({
      onSuccess: () => {
        toast.success("회원 정보가 수정되었습니다."), O(!1), rs();
      },
      onError: e => toast.error(e.message)
    }),
    ys = trpc.admin.bulkMemberAction.useMutation({
      onSuccess: e => {
        toast.success(e.message), j(!1), w(new Set()), rs();
      },
      onError: e => toast.error(e.message)
    }),
    g = ns?.users ?? [],
    P = ns?.total ?? 0,
    N = Math.max(1, Math.ceil(P / 50)),
    Q = React.useMemo(() => {
      const e = new Date(),
        u = new Date(e.getTime() - 720 * 60 * 60 * 1e3),
        t = new Date(e.getTime() - 10080 * 60 * 1e3),
        M = new Date(e.getTime() - 4320 * 60 * 60 * 1e3);
      let v = 0,
        ls = 0,
        is = 0,
        os = 0;
      return g.forEach(T => {
        const Fs = new Date(T.createdAt),
          z = T.lastSignedIn ? new Date(T.lastSignedIn) : null;
        Fs >= u && v++, z && z >= t && ls++, (!z || z < M) && is++, T.role === "admin" && os++;
      }), {
        newMembers: v,
        activeMembers: ls,
        dormantMembers: is,
        adminCount: os
      };
    }, [g]),
    D = React.useCallback(() => {
      o(1), U({
        search: b,
        searchType: y,
        dateFrom: L,
        dateTo: $,
        tierFilter: h,
        lastNameKatakana: E,
        firstNameKatakana: B
      });
    }, [b, y, L, $, h, E, B]),
    ws = () => {
      k(""), X("all"), Z(""), ss(""), es("all"), as(""), ts(""), o(1), U({
        search: "",
        searchType: "all",
        dateFrom: "",
        dateTo: "",
        tierFilter: "all",
        lastNameKatakana: "",
        firstNameKatakana: ""
      });
    },
    fs = () => {
      V && bs.mutate({
        id: V.id,
        ...a
      });
    },
    ks = e => {
      w(u => {
        const t = new Set(u);
        return t.has(e) ? t.delete(e) : t.add(e), t;
      });
    },
    Ss = () => {
      p.size === g.length ? w(new Set()) : w(new Set(g.map(e => e.id)));
    },
    Ks = () => {
      if (p.size === 0) {
        toast.error("회원을 선택해주세요.");
        return;
      }
      ys.mutate({
        userIds: Array.from(p),
        action: S,
        value: R,
        description: cs || void 0
      });
    },
    Ds = async () => {
      try {
        const e = await window.__trpcClient?.admin.exportMembersCSV.query({
          tierFilter: d.tierFilter === "all" ? void 0 : d.tierFilter
        });
        if (e?.csv) {
          const t = new Blob(["\uFEFF" + e.csv], {
              type: "text/csv;charset=utf-8;"
            }),
            M = URL.createObjectURL(t),
            v = document.createElement("a");
          v.href = M, v.download = `members_${new Date().toISOString().slice(0, 10)}.csv`, v.click(), URL.revokeObjectURL(M), toast.success(`${e.count}명의 회원 데이터를 내보냈습니다.`);
        }
      } catch {
        toast.error("내보내기에 실패했습니다.");
      }
    },
    F = e => {
      es(e), o(1), U(u => ({
        ...u,
        tierFilter: e
      }));
    };
  return <AdminLayout children={<div className={"space-y-5"} children={[<div className={"border-b border-gray-200 pb-4 flex items-center justify-between"} children={[<div children={[<h1 className={"text-lg font-bold text-gray-800"} children={"회원 관리"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"전체 회원 현황을 확인하고 관리하세요"} />]} />, <Button variant={"outline"} size={"sm"} onClick={Ds} className={"h-8 text-xs flex items-center gap-1.5"} children={[<Download className={"w-3.5 h-3.5"} />, " CSV 내보내기"]} />]} />, <div className={"grid grid-cols-4 gap-4"} children={[{
    label: "총 회원 수",
    value: P,
    icon: Users,
    color: "text-pink-600",
    onClick: () => F("all"),
    active: h === "all"
  }, {
    label: "신규 가입 (30일)",
    value: Q.newMembers,
    icon: UserCheck,
    color: "text-green-600",
    onClick: void 0,
    active: !1
  }, {
    label: "활성 회원 (7일)",
    value: Q.activeMembers,
    icon: Star,
    color: "text-blue-600",
    onClick: void 0,
    active: !1
  }, {
    label: "관리자",
    value: Q.adminCount,
    icon: ShieldCheck,
    color: "text-purple-600",
    onClick: void 0,
    active: !1
  }].map(e => <div className={`bg-white border rounded-lg p-4 ${e.onClick ? "cursor-pointer hover:border-pink-300 transition-colors" : ""} ${e.active ? "border-pink-400 ring-1 ring-pink-300" : "border-gray-200"}`} onClick={e.onClick} children={[<div className={"flex items-center justify-between mb-2"} children={[<p className={"text-xs text-gray-500"} children={e.label} />, <e.icon className={`h-4 w-4 ${e.color}`} />]} />, <p className={`text-xl font-bold ${e.color}`} children={e.value.toLocaleString()} />]} key={e.label} />)} />, H.length > 0 && <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<h3 className={"text-xs font-semibold text-gray-500 mb-3"} children={"등급별 필터"} />, <div className={"flex flex-wrap gap-2"} children={[<button onClick={() => F("all")} className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors ${h === "all" ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`} children={"전체"} />, <button onClick={() => F("none")} className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors ${h === "none" ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`} children={"등급 미지정"} />, H.map(e => <button onClick={() => F(String(e.id))} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-medium border transition-colors"} style={{
    backgroundColor: h === String(e.id) ? e.color || "#6B7280" : "white",
    color: h === String(e.id) ? "white" : e.color || "#6B7280",
    borderColor: e.color || "#e5e7eb"
  }} children={[<Crown className={"w-3 h-3"} />, e.name]} key={e.id} />)]} />]} />, <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={<div className={"space-y-2"} children={[<div className={"flex items-center gap-2 flex-wrap"} children={[<Select value={y} onValueChange={e => X(e)} children={[<SelectTrigger className={"h-8 w-28 text-xs"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체"} />, <SelectItem value={"id"} children={"아이디"} />, <SelectItem value={"name"} children={"이름"} />, <SelectItem value={"email"} children={"이메일"} />, <SelectItem value={"phone"} children={"연락처"} />]} />]} />, <div className={"flex-1 min-w-[200px]"} children={<Input className={"h-8 text-xs"} placeholder={"검색어 입력..."} value={b} onChange={e => k(e.target.value)} onKeyDown={e => e.key === "Enter" && D()} />} />, <Input type={"date"} className={"h-8 text-xs w-32"} value={L} onChange={e => Z(e.target.value)} />, <span className={"text-gray-400 text-xs"} children={"~"} />, <Input type={"date"} className={"h-8 text-xs w-32"} value={$} onChange={e => ss(e.target.value)} />, <Button onClick={D} size={"sm"} className={"h-8 bg-pink-600 hover:bg-pink-700 text-white px-4 text-xs"} children={[<Search className={"w-3.5 h-3.5 mr-1"} />, " 검색"]} />, <Button variant={"outline"} size={"sm"} onClick={ws} className={"h-8 px-3 text-xs"} children={"초기화"} />]} />, <div className={"flex items-center gap-2 p-2 bg-purple-50 rounded border border-purple-100 flex-wrap"} children={[<span className={"text-xs text-purple-700 font-medium whitespace-nowrap"} children={"フリガナ検索"} />, <div className={"flex items-center gap-1"} children={[<span className={"text-xs text-gray-500 whitespace-nowrap"} children={"セイ"} />, <Input className={"h-7 text-xs w-28"} placeholder={"アイウエオ..."} value={E} onChange={e => as(e.target.value)} onKeyDown={e => e.key === "Enter" && D()} />]} />, <div className={"flex items-center gap-1"} children={[<span className={"text-xs text-gray-500 whitespace-nowrap"} children={"メイ"} />, <Input className={"h-7 text-xs w-28"} placeholder={"タロウ..."} value={B} onChange={e => ts(e.target.value)} onKeyDown={e => e.key === "Enter" && D()} />]} />]} />]} />} />, p.size > 0 && <div className={"bg-white border border-blue-200 rounded-lg p-3 flex items-center justify-between flex-wrap gap-2"} children={[<span className={"text-sm font-medium text-gray-700 flex items-center gap-1.5"} children={[<Users className={"w-4 h-4 text-blue-500"} />, p.size, "명 선택됨"]} />, <div className={"flex flex-wrap gap-2"} children={[<Button size={"sm"} variant={"outline"} className={"h-8 text-xs border-green-300 text-green-700 hover:bg-green-50"} onClick={() => {
    _("add_points"), f(0), K(""), j(!0);
  }} children={[<Star className={"h-3.5 w-3.5 mr-1"} />, "포인트 지급"]} />, <Button size={"sm"} variant={"outline"} className={"h-8 text-xs border-orange-300 text-orange-700 hover:bg-orange-50"} onClick={() => {
    _("deduct_points"), f(0), K(""), j(!0);
  }} children={[<Star className={"h-3.5 w-3.5 mr-1"} />, "포인트 차감"]} />, <Button size={"sm"} variant={"outline"} className={"h-8 text-xs border-purple-300 text-purple-700 hover:bg-purple-50"} onClick={() => {
    _("change_tier"), f(0), K(""), j(!0);
  }} children={[<Crown className={"h-3.5 w-3.5 mr-1"} />, "등급 변경"]} />, <Button size={"sm"} variant={"ghost"} className={"h-8 text-xs text-gray-500"} onClick={() => w(new Set())} children={"선택 해제"} />]} />]} />, <div className={"bg-white border border-gray-200 rounded-lg overflow-hidden"} children={[<div className={"flex items-center justify-between px-4 py-3 border-b border-gray-100"} children={[<h3 className={"text-sm font-bold text-gray-800"} children={"회원 목록"} />, <span className={"text-xs text-gray-500"} children={["총 ", P.toLocaleString(), "명"]} />]} />, <div className={"overflow-x-auto"} children={<table className={"w-full text-nowrap"} children={[<thead children={<tr className={"border-b border-gray-100 bg-gray-50"} children={[<th className={"w-10 px-2 py-2 text-left"} children={<input type={"checkbox"} checked={g.length > 0 && p.size === g.length} onChange={Ss} className={"rounded"} />} />, <th className={"px-2 py-2 text-left text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"아이디"} />, <th className={"px-2 py-2 text-left text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"이메일"} />, <th className={"px-2 py-2 text-left text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"이름"} />, <th className={"w-20 px-2 py-2 text-center text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"등급"} />, <th className={"w-20 px-2 py-2 text-left text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"연락처"} />, <th className={"w-16 px-2 py-2 text-right text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"잔여 포인트"} />, <th className={"w-12 px-2 py-2 text-center text-xs font-semibold text-gray-500 whitespace-nowrap"} title={"입금전·취소 주문 제외"} children={"주문 횟수"} />, <th className={"w-24 px-2 py-2 text-right text-xs font-semibold text-gray-500 whitespace-nowrap"} title={"입금 확인 이후 취소되지 않은 주문의 실제 수납액에서 환불액을 뺀 합계 (엔)"} children={"실주문금액"} />, <th className={"w-12 px-2 py-2 text-center text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"인증"} />, <th className={"w-16 px-2 py-2 text-center text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"최종접속"} />, <th className={"w-16 px-2 py-2 text-center text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"가입일"} />, <th className={"w-12 px-2 py-2 text-center text-xs font-semibold text-gray-500 whitespace-nowrap"} children={"작업"} />]} />} />, <tbody children={vs ? <tr children={<td colSpan={13} className={"px-3 py-8 text-center"} children={<div className={"flex justify-center"} children={<div className={"animate-spin rounded-full h-6 w-6 border-b-2 border-pink-600"} />} />} />} /> : g.length === 0 ? <tr children={<td colSpan={13} className={"px-3 py-8 text-center text-xs text-gray-400"} children={"회원이 없습니다"} />} /> : g.map(e => <tr tabIndex={0} title={"회원 상세정보 보기"} onClick={t => {
    if (t.target.closest("a,button,input,select,textarea,label") || window.getSelection()?.toString()) return;
    const cell = t.target.closest("td");
    if (cell?.querySelector("input,button,select,textarea")) return;
    const link = cell?.querySelector('a[href^="/admin/orders?customerId="]') || t.currentTarget.querySelector('a[href^="/admin/customers/"]');
    link?.click();
  }} onKeyDown={t => {
    if (t.target === t.currentTarget && (t.key === "Enter" || t.key === " ")) {
      t.preventDefault();
      t.currentTarget.querySelector('a[href^="/admin/customers/"]')?.click();
    }
  }} className={`border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${p.has(e.id) ? "bg-blue-50" : ""}`} children={[<td className={"px-2 py-2"} children={<input type={"checkbox"} checked={p.has(e.id)} onChange={() => ks(e.id)} className={"rounded"} />} />, <td className={"px-2 py-2 text-xs text-gray-600 font-mono"} children={e.openId || "-"} />, <td className={"px-2 py-2 text-xs text-gray-600 whitespace-nowrap"} children={<div className={"flex items-center gap-1"} children={[e.role === "admin" && <span title={"관리자"} className={"inline-flex items-center justify-center"} children={<Crown className={"w-3 h-3 text-yellow-500"} />} />, <span children={e.email} />]} />} />, <td className={"px-2 py-2"} children={<div className={"flex items-center gap-1.5"} children={[<div className={"w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-semibold text-xs flex-shrink-0"} children={(e.lastNameKanji || e.nameKanji)?.charAt(0) || e.email?.charAt(0)?.toUpperCase() || "?"} />, <div className={"min-w-0"} children={[<p className={"text-xs font-medium text-gray-800 truncate"} children={e.lastNameKanji && e.firstNameKanji ? `${e.lastNameKanji}　${e.firstNameKanji}` : e.lastNameKanji || e.nameKanji || "-"} />, <p className={"text-[10px] text-gray-400 truncate"} children={e.lastNameKatakana && e.firstNameKatakana ? `${e.lastNameKatakana}　${e.firstNameKatakana}` : e.lastNameKatakana || e.nameHiragana || ""} />]} />]} />} />, <td className={"px-2 py-2 text-center"} children={<TierBadge name={e.tierName} color={e.tierColor} />} />, <td className={"px-2 py-2 text-xs text-gray-600 whitespace-nowrap"} children={e.phone || "-"} />, <td className={"px-2 py-2 text-xs font-semibold text-pink-600 text-right whitespace-nowrap"} children={Number(e.points || 0).toLocaleString("ko-KR") + " P"} />, <td className={"px-2 py-2 text-xs text-center font-medium text-gray-700 whitespace-nowrap"} children={<Link href={`/admin/orders?customerId=${encodeURIComponent(String(e.id))}`} title={"이 고객의 전체 주문 보기"} className={"block text-blue-600 hover:underline"} children={Number(e.orderCount || 0).toLocaleString("ko-KR") + "회"} />} />, <td className={"px-2 py-2 text-xs text-right font-medium text-gray-700 whitespace-nowrap"} children={<Link href={`/admin/orders?customerId=${encodeURIComponent(String(e.id))}`} title={"이 고객의 전체 주문 보기"} className={"block text-blue-600 hover:underline"} children={Number(e.totalSpent || 0).toLocaleString("ja-JP") + "円"} />} />, <td className={"px-2 py-2 text-center"} children={e.isEmailVerified ? <span className={"inline-block w-2 h-2 rounded-full bg-green-500"} title={"인증완료"} /> : <span className={"inline-block w-2 h-2 rounded-full bg-gray-300"} title={"미인증"} />} />, <td className={"px-2 py-2 text-xs text-gray-500 text-center whitespace-nowrap"} children={hs(e.lastSignedIn)} />, <td className={"px-2 py-2 text-xs text-gray-500 text-center whitespace-nowrap"} children={hs(e.createdAt)} />, <td className={"px-2 py-2 text-center"} children={<Link href={`/admin/customers/${e.id}`} children={<span className={"inline-flex items-center gap-0.5 px-1.5 py-1 text-xs border border-gray-200 rounded hover:bg-pink-50 hover:border-pink-300 hover:text-pink-600 text-gray-600 cursor-pointer transition-colors whitespace-nowrap"} children={<FileText className={"w-3 h-3"} />} />} />} />]} key={e.id} />)} />]} />} />]} />, <div className={"flex items-center justify-center gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => o(Math.max(1, i - 1))} disabled={i === 1} className={"h-8 text-xs"} children={<ChevronLeft className={"w-3.5 h-3.5"} />} />, Array.from({
    length: N
  }).map((e, u) => {
    const t = u + 1;
    return N <= 7 || Math.abs(t - i) <= 2 || t === 1 || t === N ? <Button variant={i === t ? "default" : "outline"} size={"sm"} onClick={() => o(t)} className={"h-8 w-8 text-xs"} children={t} key={t} /> : t === 2 || t === N - 1 ? <span className={"text-gray-400"} children={"..."} key={t} /> : null;
  }), <Button variant={"outline"} size={"sm"} onClick={() => o(Math.min(N, i + 1))} disabled={i === N} className={"h-8 text-xs"} children={<ChevronRight className={"w-3.5 h-3.5"} />} />]} />, <Dialog open={Cs} onOpenChange={O} children={<DialogContent className={"max-w-2xl"} children={[<DialogHeader children={<DialogTitle children={"회원 정보 수정"} />} />, V && <div className={"space-y-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label className={"text-xs"} children={"이메일"} />, <Input disabled={!0} value={a.email} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"역할"} />, <Select value={a.role} onValueChange={e => m({
    ...a,
    role: e
  })} children={[<SelectTrigger className={"text-xs h-8"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"user"} children={"일반"} />, <SelectItem value={"admin"} children={"관리자"} />]} />]} />]} />, <div children={[<Label className={"text-xs"} children={"한자 이름"} />, <Input value={a.nameKanji} onChange={e => m({
    ...a,
    nameKanji: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"히라가나 이름"} />, <Input value={a.nameHiragana} onChange={e => m({
    ...a,
    nameHiragana: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"성 (한자)"} />, <Input value={a.lastNameKanji} onChange={e => m({
    ...a,
    lastNameKanji: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"이름 (한자)"} />, <Input value={a.firstNameKanji} onChange={e => m({
    ...a,
    firstNameKanji: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"성 (가타카나)"} />, <Input value={a.lastNameKatakana} onChange={e => m({
    ...a,
    lastNameKatakana: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"이름 (가타카나)"} />, <Input value={a.firstNameKatakana} onChange={e => m({
    ...a,
    firstNameKatakana: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"닉네임"} />, <Input value={a.nickname} onChange={e => m({
    ...a,
    nickname: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"연락처"} />, <Input value={a.phone} onChange={e => m({
    ...a,
    phone: e.target.value
  })} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"포인트"} />, <Input type={"number"} value={a.points} onChange={e => m({
    ...a,
    points: parseInt(e.target.value) || 0
  })} className={"text-xs"} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => O(!1)} className={"text-xs h-8"} children={"취소"} />, <Button onClick={fs} className={"text-xs h-8 bg-pink-600 hover:bg-pink-700"} children={"저장"} />]} />]} />]} />} />, <Dialog open={js} onOpenChange={j} children={<DialogContent children={[<DialogHeader children={<DialogTitle children={S === "add_points" ? "포인트 지급" : S === "deduct_points" ? "포인트 차감" : "등급 변경"} />} />, <div className={"space-y-4"} children={[S !== "change_tier" ? <jsxRuntime.Fragment children={[<div children={[<Label className={"text-xs"} children={"포인트"} />, <Input type={"number"} value={R} onChange={e => f(parseInt(e.target.value) || 0)} className={"text-xs"} />]} />, <div children={[<Label className={"text-xs"} children={"사유 (선택)"} />, <Input value={cs} onChange={e => K(e.target.value)} placeholder={"예: 이벤트 보상"} className={"text-xs"} />]} />]} /> : <div children={[<Label className={"text-xs"} children={"등급"} />, <Select value={String(R)} onValueChange={e => f(parseInt(e) || 0)} children={[<SelectTrigger className={"text-xs h-8"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"0"} children={"등급 미지정"} />, H.map(e => <SelectItem value={String(e.id)} children={e.name} key={e.id} />)]} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => j(!1)} className={"text-xs h-8"} children={"취소"} />, <Button onClick={Ks} className={"text-xs h-8 bg-pink-600 hover:bg-pink-700"} children={"적용"} />]} />]} />]} />} />]} />} />;
}
export default Customers;
