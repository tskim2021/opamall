// November production behavior recovered into buildable source.
import { RefreshCw } from "lucide-react";
import DailySalesChart from "@/components/admin/DailySalesChart";
import { ChartColumn } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { Users } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { DollarSign } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import MonthlySalesChart from "@/components/admin/MonthlySalesChart";
import { Download } from "lucide-react";
import { CircleX } from "lucide-react";
import { Truck } from "lucide-react";
import { Package } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import { Clock } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import React from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
function SalesStats() {
  const {
      user: v
    } = useAuth(),
    {
      data: m
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!v
    }),
    [b, w] = React.useState("daily"),
    [i, k] = React.useState("30d"),
    C = trpc.useUtils(),
    {
      data: l,
      isLoading: D
    } = trpc.admin.orderStatistics.useQuery({
      period: b
    }, {
      enabled: m === !0
    }),
    {
      data: c,
      isLoading: $
    } = trpc.analytics.getDashboard.useQuery({
      dateRange: i
    }, {
      enabled: m === !0
    }),
    R = async a => {
      try {
        const e = await C.analytics.exportCSV.fetch({
            dateRange: i,
            dataType: a
          }),
          r = new Blob([e.csvData], {
            type: "text/csv;charset=utf-8;"
          }),
          s = document.createElement("a"),
          d = URL.createObjectURL(r),
          V = {
            revenue: "매출데이터",
            topProducts: "베스트셀러상품",
            orderStatus: "주문상태"
          };
        s.href = d, s.download = `${V[a]}_${i}.csv`, document.body.appendChild(s), s.click(), document.body.removeChild(s), URL.revokeObjectURL(d), toast.success("CSV 파일을 다운로드했습니다");
      } catch {
        toast.error("CSV 내보내기에 실패했습니다");
      }
    };
  if (D || $) return <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-10 w-10 border-b-2 border-pink-600"} />} />} />;
  if (!m) return <AdminLayout children={<div className={"text-center py-12"} children={<h1 className={"text-xl font-bold text-gray-800 mb-2"} children={"접근 권한이 없습니다"} />} />} />;
  const n = l?.statusDistribution.reduce((a, e) => a + Number(e.count), 0) ?? 0,
    u = l?.chartData.reduce((a, e) => a + Number(e.revenue), 0) ?? 0,
    L = Number(l?.paidOrderCount) > 0 ? Math.round(u / Number(l.paidOrderCount)) : 0,
    y = {
      pending: {
        label: "주문 접수",
        icon: Clock,
        color: "text-yellow-600"
      },
      paid: {
        label: "결제완료",
        icon: CircleCheckBig,
        color: "text-blue-600"
      },
      confirmed: {
        label: "상품준비중",
        icon: CircleCheckBig,
        color: "text-blue-600"
      },
      processing: {
        label: "처리 중",
        icon: Package,
        color: "text-purple-600"
      },
      shipped: {
        label: "발송 완료",
        icon: Truck,
        color: "text-indigo-600"
      },
      delivered: {
        label: "배달 완료",
        icon: CircleCheckBig,
        color: "text-green-600"
      },
      cancelled: {
        label: "취소",
        icon: CircleX,
        color: "text-red-600"
      }
    },
    M = {
      pending: "bg-yellow-400",
      confirmed: "bg-blue-400",
      processing: "bg-purple-400",
      shipped: "bg-indigo-400",
      delivered: "bg-green-400",
      cancelled: "bg-red-400"
    },
    O = {
      daily: "일별",
      weekly: "주별",
      monthly: "월별"
    },
    U = {
      "7d": "7일",
      "30d": "30일",
      "90d": "90일"
    };
  return <AdminLayout children={<div className={"space-y-5"} children={[<div className={"border-b border-gray-200 pb-4 flex items-center justify-between"} children={[<div children={[<h1 className={"text-lg font-bold text-gray-800"} children={"매출·주문 통계"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"매출 현황과 주문 상태를 한눈에 확인하세요"} />]} />, <div className={"relative"} children={[<select onChange={a => {
    a.target.value && (R(a.target.value), a.target.value = "");
  }} className={"pl-3 pr-9 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 hover:border-gray-300 cursor-pointer appearance-none"} children={[<option value={""} children={"CSV 내보내기"} />, <option value={"revenue"} children={"매출 데이터"} />, <option value={"topProducts"} children={"베스트셀러 상품"} />, <option value={"orderStatus"} children={"주문 상태"} />]} />, <Download className={"absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none"} />]} />]} />, <MonthlySalesChart />, <div className={"grid grid-cols-4 gap-4"} children={[{
    label: "총 매출",
    value: c ? formatPrice(c.totalRevenue) : formatPrice(u),
    icon: DollarSign,
    color: "text-pink-600"
  }, {
    label: "총 주문 건수",
    value: `${c ? c.totalOrders.toLocaleString() : n}건`,
    icon: ShoppingCart,
    color: "text-blue-600"
  }, {
    label: "총 고객 수",
    value: `${c ? c.totalCustomers.toLocaleString() : "-"}명`,
    icon: Users,
    color: "text-purple-600"
  }, {
    label: "평균 주문 금액",
    value: c ? formatPrice(c.averageOrderValue) : formatPrice(L),
    icon: TrendingUp,
    color: "text-green-600"
  }].map(a => <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center justify-between mb-2"} children={[<p className={"text-xs text-gray-500"} children={a.label} />, <a.icon className={`h-4 w-4 ${a.color}`} />]} />, <p className={`text-xl font-bold ${a.color}`} children={a.value} />]} key={a.label} />)} />, c && <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center justify-between mb-3"} children={[<h3 className={"text-sm font-bold text-gray-800 flex items-center gap-1.5"} children={[<ChartColumn className={"h-4 w-4 text-pink-500"} />, "매출 추이"]} />, <div className={"flex gap-1"} children={["7d", "30d", "90d"].map(a => <button onClick={() => k(a)} className={`px-2.5 py-0.5 rounded text-xs font-medium transition-colors ${i === a ? "bg-pink-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} children={U[a]} key={a} />)} />]} />, <DailySalesChart data={c.revenueByDay} period={i} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[l && <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center justify-between mb-3"} children={[<h3 className={"text-sm font-bold text-gray-800 flex items-center gap-1.5"} children={[<ChartColumn className={"h-4 w-4 text-blue-500"} />, "상태별 주문 현황"]} />, <div className={"flex gap-1"} children={["daily", "weekly", "monthly"].map(a => <button onClick={() => w(a)} className={`px-2 py-0.5 rounded text-xs font-medium transition-colors ${b === a ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} children={O[a]} key={a} />)} />]} />, <div className={"grid grid-cols-6 gap-2 mb-3"} children={l.statusDistribution.map(a => {
    const e = y[a.status] || {
        label: a.status,
        icon: Package,
        color: "text-gray-600"
      },
      r = e.icon,
      s = Number(a.count),
      d = n > 0 ? Math.round(s / n * 100) : 0;
    return <div className={"text-center"} children={[<div className={"border border-gray-100 rounded-lg p-2 mb-1"} children={[<r className={`h-3.5 w-3.5 mx-auto ${e.color}`} />, <p className={"text-sm font-bold mt-0.5 text-gray-800"} children={s} />]} />, <p className={"text-[10px] text-gray-500 leading-tight"} children={e.label} />, <p className={"text-[10px] font-medium text-gray-600"} children={[d, "%"]} />]} key={a.status} />;
  })} />, <div className={"space-y-1.5"} children={l.statusDistribution.map(a => {
    const e = y[a.status] || {
        label: a.status
      },
      r = Number(a.count),
      s = n > 0 ? Math.round(r / n * 100) : 0,
      d = M[a.status] || "bg-gray-400";
    return <div className={"flex items-center gap-2"} children={[<span className={"text-[10px] text-gray-500 w-14 text-right shrink-0"} children={e.label} />, <div className={"flex-1 bg-gray-100 rounded-full h-3 overflow-hidden"} children={<div className={`${d} h-full rounded-full flex items-center justify-end pr-1 transition-all duration-500`} style={{
      width: `${Math.max(s, 2)}%`
    }} children={s >= 12 && <span className={"text-[9px] text-white font-medium"} children={[r, "건"]} />} />} />, <span className={"text-[10px] font-medium text-gray-600 w-7 shrink-0"} children={[s, "%"]} />]} key={a.status} />;
  })} />]} />, <div className={"space-y-4"} children={[c && <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<h3 className={"text-sm font-bold text-gray-800 flex items-center gap-1.5 mb-3"} children={[<RefreshCw className={"h-4 w-4 text-pink-500"} />, "재구매율"]} />, <div className={"flex items-center gap-4"} children={[<div className={"flex-1"} children={[<div className={"flex items-baseline gap-1"} children={<span className={"text-2xl font-bold text-pink-600"} children={[c.repeatCustomerRate.toFixed(1), "%"]} />} />, <p className={"text-[10px] text-gray-500 mt-0.5"} children={"기간 내 2회 이상 구매 고객 비율"} />, <div className={"mt-2 bg-gray-100 rounded-full h-2 overflow-hidden"} children={<div className={"bg-pink-500 h-full rounded-full transition-all duration-700"} style={{
    width: `${c.repeatCustomerRate}%`
  }} />} />]} />, <div className={"w-16 h-16 relative shrink-0"} children={[<svg className={"w-full h-full -rotate-90"} children={[<circle cx={"32"} cy={"32"} r={"26"} fill={"none"} stroke={"#f3f4f6"} strokeWidth={"7"} />, <circle cx={"32"} cy={"32"} r={"26"} fill={"none"} stroke={"#ec4899"} strokeWidth={"7"} strokeDasharray={`${c.repeatCustomerRate / 100 * 163} 163`} strokeLinecap={"round"} />]} />, <div className={"absolute inset-0 flex items-center justify-center"} children={<span className={"text-xs font-bold text-gray-800"} children={[c.repeatCustomerRate.toFixed(0), "%"]} />} />]} />]} />]} />, l && <div className={"bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between"} children={[<div children={[<p className={"text-xs text-gray-500"} children={"평균 배송 소요일"} />, <p className={"text-2xl font-bold text-gray-800 mt-0.5"} children={[Number(l.avgDeliveryDays).toFixed(1), <span className={"text-sm font-normal text-gray-500 ml-1"} children={"일"} />]} />]} />, <div className={"w-10 h-10 bg-orange-50 border border-orange-100 rounded-full flex items-center justify-center"} children={<Truck className={"h-5 w-5 text-orange-500"} />} />]} />]} />]} />, l?.carrierStats && l.carrierStats.length > 0 && <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<h3 className={"text-sm font-bold text-gray-800 flex items-center gap-1.5 mb-3"} children={[<Truck className={"h-4 w-4 text-indigo-500"} />, "운송사별 현황"]} />, <table className={"w-full"} children={[<thead children={<tr className={"border-b border-gray-100"} children={[<th className={"py-1.5 text-left text-xs font-semibold text-gray-500"} children={"운송사"} />, <th className={"py-1.5 text-right text-xs font-semibold text-gray-500"} children={"총 배송"} />, <th className={"py-1.5 text-right text-xs font-semibold text-gray-500"} children={"배달 완료"} />, <th className={"py-1.5 text-right text-xs font-semibold text-gray-500"} children={"성공률"} />]} />} />, <tbody children={l.carrierStats.map(a => {
    const e = Number(a.count),
      r = Number(a.delivered),
      s = e > 0 ? Math.round(r / e * 100) : 0;
    return <tr className={"border-b border-gray-50 hover:bg-gray-50"} children={[<td className={"py-2 text-xs font-medium text-gray-800"} children={a.carrier} />, <td className={"py-2 text-xs text-right text-gray-600"} children={[e, "건"]} />, <td className={"py-2 text-xs text-right text-green-600 font-medium"} children={[r, "건"]} />, <td className={"py-2 text-xs text-right"} children={<span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${s >= 90 ? "bg-green-50 text-green-700 border border-green-100" : s >= 70 ? "bg-yellow-50 text-yellow-700 border border-yellow-100" : "bg-red-50 text-red-700 border border-red-100"}`} children={[s, "%"]} />} />]} key={a.carrier} />;
  })} />]} />]} />, l?.chartData && l.chartData.length > 0 && <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<h3 className={"text-sm font-bold text-gray-800 flex items-center gap-1.5 mb-3"} children={[<ChartColumn className={"h-4 w-4 text-green-500"} />, "기간별 매출 데이터"]} />, <table className={"w-full"} children={[<thead children={<tr className={"border-b border-gray-100"} children={[<th className={"py-1.5 text-left text-xs font-semibold text-gray-500"} children={"기간"} />, <th className={"py-1.5 text-right text-xs font-semibold text-gray-500"} children={"주문 건수"} />, <th className={"py-1.5 text-right text-xs font-semibold text-gray-500"} children={"매출"} />]} />} />, <tbody children={l.chartData.map((a, e) => <tr className={"border-b border-gray-50 hover:bg-gray-50"} children={[<td className={"py-2 text-xs text-gray-700"} children={a.period} />, <td className={"py-2 text-xs text-right text-gray-600"} children={[Number(a.count), "건"]} />, <td className={"py-2 text-xs text-right font-semibold text-gray-800"} children={formatPrice(Number(a.revenue))} />]} key={e} />)} />]} />]} />]} />} />;
}
export default SalesStats;
