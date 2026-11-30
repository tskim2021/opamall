// November production behavior recovered into buildable source.
import { TriangleAlert } from "lucide-react";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Coins } from "lucide-react";
import { UserMinus } from "lucide-react";
import { Award } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { UserPlus } from "lucide-react";
import { Users } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import React from "react";
function S(t) {
  return t.toLocaleString();
}
function L(t) {
  return `¥${t.toLocaleString()}`;
}
function BarChart({
  data: t,
  maxHeight: n = 120
}) {
  const l = Math.max(...t.map(r => r.value), 1);
  return <div className={"flex items-end gap-1 h-[120px]"} children={t.map((r, c) => <div className={"flex flex-col items-center flex-1 min-w-0"} children={[<span className={"text-[10px] text-gray-500 mb-1"} children={r.value} />, <div className={"w-full rounded-t"} style={{
    height: `${r.value / l * n}px`,
    backgroundColor: r.color || "#ec4899",
    minHeight: r.value > 0 ? "4px" : "0px"
  }} />, <span className={"text-[9px] text-gray-400 mt-1 truncate w-full text-center"} children={r.label} />]} key={c} />)} />;
}
function DonutChart({
  data: t
}) {
  const n = t.reduce((a, m) => a + m.value, 0);
  if (n === 0) return <div className={"text-center text-gray-400 py-8"} children={"데이터 없음"} />;
  let l = 0;
  const c = t.filter(a => a.value > 0).map(a => {
    const m = a.value / n * 100,
      M = l;
    return l += m, {
      ...a,
      percent: m,
      startPercent: M
    };
  }).map(a => `${a.color} ${a.startPercent}% ${a.startPercent + a.percent}%`).join(", ");
  return <div className={"flex items-center gap-4"} children={[<div className={"w-32 h-32 rounded-full flex-shrink-0"} style={{
    background: `conic-gradient(${c})`,
    position: "relative"
  }} children={<div className={"absolute inset-4 bg-white rounded-full flex items-center justify-center"} children={<span className={"text-sm font-bold"} children={[n, "명"]} />} />} />, <div className={"space-y-1 flex-1"} children={t.filter(a => a.value > 0).map((a, m) => <div className={"flex items-center gap-2 text-sm"} children={[<div className={"w-3 h-3 rounded-full flex-shrink-0"} style={{
    backgroundColor: a.color
  }} />, <span className={"text-gray-600"} children={a.label} />, <span className={"ml-auto font-medium"} children={[a.value, "명"]} />, <span className={"text-gray-400 text-xs"} children={["(", (a.value / n * 100).toFixed(1), "%)"]} />]} key={m} />)} />]} />;
}
function MemberStats() {
  const [t, n] = React.useState("daily"),
    [l, r] = React.useState(30),
    {
      data: c,
      isLoading: a
    } = trpc.membership.stats.overview.useQuery(),
    {
      data: m,
      isLoading: M
    } = trpc.membership.stats.tierDistribution.useQuery(),
    {
      data: j,
      isLoading: C
    } = trpc.membership.stats.signupTrend.useQuery({
      period: t,
      days: l
    }),
    {
      data: x,
      isLoading: k
    } = trpc.membership.stats.referralStats.useQuery(),
    {
      data: p,
      isLoading: P
    } = trpc.membership.stats.loginStats.useQuery();
  return <AdminLayout children={<div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={<h2 className={"text-xl font-bold"} children={"회원 통계"} />} />, <div className={"grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"} children={[<Card children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<Users className={"w-4 h-4 text-blue-500"} />, <span className={"text-xs text-gray-500"} children={"총 회원수"} />]} />, <p className={"text-2xl font-bold"} children={a ? "-" : S(c?.totalMembers || 0)} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<UserPlus className={"w-4 h-4 text-green-500"} />, <span className={"text-xs text-gray-500"} children={"이번 주 신규"} />]} />, <p className={"text-2xl font-bold"} children={a ? "-" : S(c?.newMembersThisWeek || 0)} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<TrendingUp className={"w-4 h-4 text-purple-500"} />, <span className={"text-xs text-gray-500"} children={"이번 달 신규"} />]} />, <p className={"text-2xl font-bold"} children={a ? "-" : S(c?.newMembersThisMonth || 0)} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<Award className={"w-4 h-4 text-orange-500"} />, <span className={"text-xs text-gray-500"} children={"활성 회원"} />]} />, <p className={"text-2xl font-bold"} children={a ? "-" : S(c?.activeMembers || 0)} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<UserMinus className={"w-4 h-4 text-red-500"} />, <span className={"text-xs text-gray-500"} children={"휴면 회원"} />]} />, <p className={"text-2xl font-bold"} children={a ? "-" : S(c?.dormantMembers || 0)} />]} />} />, <Card children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<Coins className={"w-4 h-4 text-yellow-500"} />, <span className={"text-xs text-gray-500"} children={"평균 구매액"} />]} />, <p className={"text-2xl font-bold"} children={a ? "-" : L(c?.avgPurchaseAmount || 0)} />]} />} />]} />, <div className={"grid grid-cols-1 lg:grid-cols-2 gap-6"} children={[<Card children={[<CardHeader children={<CardTitle className={"text-lg"} children={"등급별 회원 분포"} />} />, <CardContent children={M ? <div className={"text-center py-8 text-gray-400"} children={"로딩 중..."} /> : <DonutChart data={(m || []).map(s => ({
    label: s.tierNameKo || s.tierName,
    value: s.count,
    color: s.color
  }))} />} />]} />, <Card children={[<CardHeader children={<div className={"flex items-center justify-between"} children={[<CardTitle className={"text-lg"} children={"신규 가입 추이"} />, <div className={"flex gap-2"} children={[<Select value={t} onValueChange={s => n(s)} children={[<SelectTrigger className={"w-24 h-8 text-xs"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"daily"} children={"일별"} />, <SelectItem value={"weekly"} children={"주별"} />, <SelectItem value={"monthly"} children={"월별"} />]} />]} />, <Select value={String(l)} onValueChange={s => r(Number(s))} children={[<SelectTrigger className={"w-20 h-8 text-xs"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"7"} children={"7일"} />, <SelectItem value={"14"} children={"14일"} />, <SelectItem value={"30"} children={"30일"} />, <SelectItem value={"90"} children={"90일"} />]} />]} />]} />]} />} />, <CardContent children={C ? <div className={"text-center py-8 text-gray-400"} children={"로딩 중..."} /> : j && j.length > 0 ? <BarChart data={j.map(s => ({
    label: s.date.slice(-5),
    value: s.count,
    color: "#8b5cf6"
  }))} /> : <div className={"text-center py-8 text-gray-400"} children={"데이터 없음"} />} />]} />]} />, <div className={"grid grid-cols-1 lg:grid-cols-2 gap-6"} children={[<Card children={[<CardHeader children={<CardTitle className={"text-lg"} children={"추천 활동 현황"} />} />, <CardContent children={k ? <div className={"text-center py-8 text-gray-400"} children={"로딩 중..."} /> : <div className={"space-y-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div className={"bg-blue-50 rounded-lg p-3"} children={[<p className={"text-xs text-blue-600"} children={"총 추천 건수"} />, <p className={"text-xl font-bold text-blue-700"} children={x?.totalReferrals || 0} />]} />, <div className={"bg-green-50 rounded-lg p-3"} children={[<p className={"text-xs text-green-600"} children={"추천 가입 회원"} />, <p className={"text-xl font-bold text-green-700"} children={x?.membersWithReferral || 0} />]} />, <div className={"bg-purple-50 rounded-lg p-3"} children={[<p className={"text-xs text-purple-600"} children={"가입 보상"} />, <p className={"text-xl font-bold text-purple-700"} children={[x?.signupRewards || 0, "건"]} />]} />, <div className={"bg-orange-50 rounded-lg p-3"} children={[<p className={"text-xs text-orange-600"} children={"구매 보상"} />, <p className={"text-xl font-bold text-orange-700"} children={[x?.purchaseRewards || 0, "건"]} />]} />]} />, <div className={"bg-gray-50 rounded-lg p-3"} children={[<p className={"text-xs text-gray-600"} children={"총 보상 지급액"} />, <p className={"text-xl font-bold text-gray-800"} children={L(x?.totalRewardAmount || 0)} />]} />, x?.recentTrend && x.recentTrend.length > 0 && <div children={[<p className={"text-xs text-gray-500 mb-2"} children={"최근 30일 추천 추이"} />, <BarChart data={x.recentTrend.map(s => ({
    label: s.date.slice(-5),
    value: s.count,
    color: "#3b82f6"
  }))} />]} />]} />} />]} />, <Card children={[<CardHeader children={<CardTitle className={"text-lg"} children={"접속 현황"} />} />, <CardContent children={P ? <div className={"text-center py-8 text-gray-400"} children={"로딩 중..."} /> : <div className={"space-y-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div className={"bg-indigo-50 rounded-lg p-3"} children={[<p className={"text-xs text-indigo-600"} children={"최근 7일 접속"} />, <p className={"text-xl font-bold text-indigo-700"} children={[p?.loginLast7Days || 0, "회"]} />]} />, <div className={"bg-teal-50 rounded-lg p-3"} children={[<p className={"text-xs text-teal-600"} children={"최근 30일 접속"} />, <p className={"text-xl font-bold text-teal-700"} children={[p?.loginLast30Days || 0, "회"]} />]} />]} />, p?.dailyLogins && p.dailyLogins.length > 0 && <div children={[<p className={"text-xs text-gray-500 mb-2"} children={"일별 접속 추이 (30일)"} />, <BarChart data={p.dailyLogins.map(s => ({
    label: s.date.slice(-5),
    value: s.count,
    color: "#14b8a6"
  }))} />]} />]} />} />]} />]} />, <Card children={[<CardHeader children={<CardTitle className={"flex items-center gap-2"} children={[<TriangleAlert className={"w-5 h-5 text-amber-500"} />, "휴면 회원 목록 (6개월 이상 미접속)"]} />} />, <CardContent children={<DormantMembersList />} />]} />]} />} />;
}
function DormantMembersList() {
  const [t, n] = React.useState(1),
    {
      data: l,
      isLoading: r
    } = trpc.membership.stats.dormantList.useQuery({
      months: 6,
      page: t,
      limit: 10
    });
  if (r) return <div className={"text-center py-4 text-gray-400"} children={"로딩 중..."} />;
  if (!l || l.users.length === 0) return <div className={"text-center py-4 text-gray-400"} children={"휴면 회원이 없습니다"} />;
  const c = Math.ceil(l.total / l.limit);
  return <div children={[<div className={"text-sm text-gray-500 mb-3"} children={["총 ", l.total, "명의 휴면 회원"]} />, <div className={"overflow-x-auto"} children={<table className={"w-full text-sm"} children={[<thead children={<tr className={"border-b text-left text-gray-500"} children={[<th className={"pb-2 font-medium"} children={"이름"} />, <th className={"pb-2 font-medium"} children={"이메일"} />, <th className={"pb-2 font-medium"} children={"마지막 접속"} />, <th className={"pb-2 font-medium"} children={"누적 구매액"} />, <th className={"pb-2 font-medium"} children={"가입일"} />]} />} />, <tbody children={l.users.map(a => <tr className={"border-b last:border-0 hover:bg-gray-50"} children={[<td className={"py-2"} children={a.nameKanji} />, <td className={"py-2 text-gray-600"} children={a.email} />, <td className={"py-2 text-red-500"} children={a.lastSignedIn ? new Date(a.lastSignedIn).toLocaleDateString("ko-KR") : "-"} />, <td className={"py-2"} children={["¥", (a.totalPurchaseAmount || 0).toLocaleString()]} />, <td className={"py-2 text-gray-500"} children={a.createdAt ? new Date(a.createdAt).toLocaleDateString("ko-KR") : "-"} />]} key={a.id} />)} />]} />} />, c > 1 && <div className={"flex justify-center gap-2 mt-4"} children={[<button onClick={() => n(a => Math.max(1, a - 1))} disabled={t === 1} className={"px-3 py-1 text-sm border rounded disabled:opacity-50"} children={"이전"} />, <span className={"px-3 py-1 text-sm"} children={[t, " / ", c]} />, <button onClick={() => n(a => Math.min(c, a + 1))} disabled={t === c} className={"px-3 py-1 text-sm border rounded disabled:opacity-50"} children={"다음"} />]} />]} />;
}
export default MemberStats;
