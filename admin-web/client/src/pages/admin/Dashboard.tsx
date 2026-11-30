// November production behavior recovered into buildable source.
import CancellationStatsWidget from "@/components/admin/CancellationStatsWidget";
import CategoryStatsChart from "@/components/admin/CategoryStatsChart";
import { CircleHelp } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { CircleAlert } from "lucide-react";
import { Package } from "lucide-react";
import { Users } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { DollarSign } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
function AdminDashboard() {
  const {
      user: s,
      loading: t
    } = useAuth(),
    {
      data: e,
      isLoading: i
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!s
    }),
    {
      data: n,
      isLoading: o
    } = trpc.admin.stats.useQuery(void 0, {
      enabled: e === !0
    }),
    {
      data: a,
      isLoading: r
    } = trpc.admin.dailyRevenueChart.useQuery(void 0, {
      enabled: e === !0
    }),
    {
      data: l,
      isLoading: c
    } = trpc.admin.topProducts.useQuery(void 0, {
      enabled: e === !0
    }),
    {
      data: u,
      isLoading: f
    } = trpc.admin.badgeCounts.useQuery(void 0, {
      enabled: e === !0,
      refetchInterval: 120 * 1e3
    });
  if (t || i) return <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-10 w-10 border-b-2 border-pink-600"} />} />} />;
  if (!s || !e) return <AdminLayout children={<div className={"text-center py-12"} children={[<h1 className={"text-xl font-bold text-gray-800 mb-2"} children={"접근 권한이 없습니다"} />, <Link href={"/"} className={"text-pink-600 hover:underline text-sm"} children={"홈페이지로 돌아가기"} />]} />} />;
  const p = (u?.pendingOrders || 0) + (u?.unansweredInquiries || 0) + (u?.unansweredProductQuestions || 0);
  return <AdminLayout children={<div className={"space-y-5"} children={[<div className={"border-b border-gray-200 pb-4"} children={[<h1 className={"text-lg font-bold text-gray-800"} children={"대시보드"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"쇼핑몰 현황을 한눈에 확인하세요"} />]} />, <div className={"grid grid-cols-4 gap-4"} children={[{
    label: "오늘의 주문",
    value: o ? "..." : n?.todayOrders || 0,
    icon: ShoppingCart,
    color: "text-pink-600"
  }, {
    label: "오늘의 매출",
    value: o ? "..." : formatPrice(n?.todayRevenue || 0),
    icon: DollarSign,
    color: "text-green-600"
  }, {
    label: "이번 달 매출",
    value: o ? "..." : formatPrice(n?.monthlyRevenue || 0),
    icon: TrendingUp,
    color: "text-blue-600"
  }, {
    label: "신규 고객 (오늘)",
    value: o ? "..." : n?.todayNewCustomers || 0,
    icon: Users,
    color: "text-purple-600"
  }].map(g => <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center justify-between mb-2"} children={[<p className={"text-xs text-gray-500"} children={g.label} />, <g.icon className={`h-4 w-4 ${g.color}`} />]} />, <p className={`text-xl font-bold ${g.color}`} children={g.value} />]} key={g.label} />)} />, <div className={"grid grid-cols-4 gap-4"} children={[{
    label: "총 주문 수",
    value: o ? "..." : n?.totalOrders || 0,
    icon: ShoppingCart
  }, {
    label: "총 누적 매출",
    value: o ? "..." : formatPrice(n?.totalRevenue || 0),
    icon: DollarSign
  }, {
    label: "누적 고객 수",
    value: o ? "..." : `${n?.totalCustomers || 0}명`,
    icon: Users
  }, {
    label: "등록 상품 수",
    value: o ? "..." : `${n?.totalProducts || 0}개`,
    icon: Package
  }].map(g => <div className={"bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3"} children={[<g.icon className={"h-5 w-5 text-gray-400 flex-shrink-0"} />, <div children={[<p className={"text-xs text-gray-500"} children={g.label} />, <p className={"text-base font-bold text-gray-800"} children={g.value} />]} />]} key={g.label} />)} />, <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center justify-between mb-3"} children={[<div className={"flex items-center gap-2"} children={[<CircleAlert className={"w-4 h-4 text-orange-500"} />, <h3 className={"text-sm font-bold text-gray-800"} children={"미처리 항목"} />]} />, p > 0 && <span className={"bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full"} children={p} />]} />, f ? <div className={"flex justify-center py-4"} children={<div className={"animate-spin rounded-full h-6 w-6 border-b-2 border-orange-500"} />} /> : p === 0 ? <p className={"text-sm text-gray-500 text-center py-3"} children={"처리가 필요한 항목이 없습니다"} /> : <div className={"grid grid-cols-3 gap-3"} children={[{
    title: "미처리 주문",
    count: u?.pendingOrders || 0,
    icon: ShoppingCart,
    href: "/admin/orders",
    color: "text-red-600"
  }, {
    title: "미답변 문의",
    count: u?.unansweredInquiries || 0,
    icon: MessageSquare,
    href: "/admin/inquiries",
    color: "text-blue-600"
  }, {
    title: "미답변 상품 Q&A",
    count: u?.unansweredProductQuestions || 0,
    icon: CircleHelp,
    href: "/admin/product-questions",
    color: "text-purple-600"
  }].map(g => <Link href={g.href} children={<div className={"border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<g.icon className={`w-4 h-4 ${g.color}`} />, <span className={"text-xs text-gray-700"} children={g.title} />]} />, <span className={`text-sm font-bold ${g.color}`} children={[g.count, "건"]} />]} />} key={g.href} />)} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<h3 className={"text-sm font-bold text-gray-800 mb-3"} children={"지난 7일 매출 추이"} />, r ? <div className={"flex items-center justify-center h-40"} children={<div className={"animate-spin rounded-full h-6 w-6 border-b-2 border-pink-600"} />} /> : <div className={"flex gap-2 h-40 items-end"} children={a && a.length > 0 ? a.map((g, m) => {
    const b = Math.max(...a.map(v => v.revenue)),
      y = b > 0 ? g.revenue / b * 100 : 0;
    return <div className={"flex-1 flex flex-col items-center justify-end gap-1"} children={[<div className={"w-full bg-pink-300 rounded-t"} style={{
      height: `${Number(g.revenue) > 0 ? Math.max(y, 4) : 2}px`,
      backgroundColor: Number(g.revenue) > 0 ? "#f9a8d4" : "#e5e7eb"
    }} />, <div className={"text-[10px] text-gray-500 text-center"} children={new Date(g.date).toLocaleDateString("ko-KR", {
      month: "numeric",
      day: "numeric",
      timeZone: "Asia/Tokyo"
    })} />, <div className={"text-[10px] font-bold text-pink-600"} children={[Number(g.revenue || 0).toLocaleString("ja-JP"), "円"]} />]} key={m} />;
  }) : <div className={"text-center text-gray-400 text-xs w-full flex items-center justify-center"} children={"데이터 없음"} />} />]} />, <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<h3 className={"text-sm font-bold text-gray-800 mb-3"} children={"상위 상품 (30일)"} />, c ? <div className={"flex items-center justify-center h-40"} children={<div className={"animate-spin rounded-full h-6 w-6 border-b-2 border-pink-600"} />} /> : <table className={"w-full"} children={[<thead children={<tr className={"border-b border-gray-100"} children={[<th className={"text-left py-1.5 text-xs font-semibold text-gray-500"} children={"순위"} />, <th className={"text-left py-1.5 text-xs font-semibold text-gray-500"} children={"상품명"} />, <th className={"text-right py-1.5 text-xs font-semibold text-gray-500"} children={"판매량"} />, <th className={"text-right py-1.5 text-xs font-semibold text-gray-500"} children={"매출"} />]} />} />, <tbody children={l && l.length > 0 ? l.slice(0, 7).map((g, m) => <tr className={"border-b border-gray-50 hover:bg-gray-50"} children={[<td className={"py-2 text-xs text-gray-500"} children={m + 1} />, <td className={"py-2 text-xs text-gray-800 max-w-[120px] truncate"} children={g.productName} />, <td className={"py-2 text-xs text-right text-gray-600"} children={g.totalQuantity} />, <td className={"py-2 text-xs text-right font-semibold text-pink-600"} children={formatPrice(Number(g.totalRevenue))} />]} key={m} />) : <tr children={<td colSpan={4} className={"py-6 text-center text-xs text-gray-400"} children={"데이터 없음"} />} />} />]} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<CategoryStatsChart />, <CancellationStatsWidget />]} />]} />} />;
}
export default AdminDashboard;
