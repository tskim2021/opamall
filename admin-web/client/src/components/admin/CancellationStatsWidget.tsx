// November production behavior recovered into buildable source.
import { Badge } from "@/components/ui/badge";
import { TriangleAlert } from "lucide-react";
import { Bar } from "recharts";
import { Tooltip } from "recharts";
import { YAxis } from "recharts";
import { XAxis } from "recharts";
import { CartesianGrid } from "recharts";
import { BarChart } from "recharts";
import { ResponsiveContainer } from "recharts";
import { ChartColumn } from "lucide-react";
import { TrendingDown } from "lucide-react";
import { DollarSign } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { Package } from "lucide-react";
import { CircleX } from "lucide-react";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import React from "react";
const id = {
    "7days": "7일",
    "30days": "30일",
    "90days": "90일",
    all: "전체"
  },
  nd = {
    stripe: "카드결제",
    bank_transfer: "무통장입금",
    cod: "착불",
    unknown: "기타"
  },
  $t = ["#ef4444", "#f97316", "#f59e0b", "#84cc16", "#10b981", "#06b6d4", "#6366f1", "#8b5cf6", "#ec4899", "#94a3b8"];
function CancellationStatsWidget() {
  const [s, t] = React.useState("30days"),
    {
      data: e,
      isLoading: i
    } = trpc.admin.cancellationStats.useQuery({
      period: s
    }, {
      refetchInterval: 120 * 1e3
    });
  if (i) return <div className={"bg-white border border-gray-200 rounded-lg p-4 animate-pulse"} children={[<div className={"h-5 bg-gray-100 rounded w-24 mb-4"} />, <div className={"h-32 bg-gray-100 rounded"} />]} />;
  const n = (e?.monthlyTrend || []).map(o => ({
    ...o,
    monthLabel: o.month ? `${o.month.slice(5)}월` : ""
  }));
  return <div className={"bg-white border border-gray-200 rounded-lg p-4 space-y-4"} children={[<div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<CircleX className={"w-4 h-4 text-red-500"} />, <h3 className={"text-sm font-bold text-gray-800"} children={"취소 통계"} />]} />, <div className={"flex gap-1"} children={["7days", "30days", "90days", "all"].map(o => <button onClick={() => t(o)} className={`px-2 py-0.5 text-xs rounded-full font-medium transition-colors ${s === o ? "bg-red-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} children={id[o]} key={o} />)} />]} />, <div className={"grid grid-cols-2 md:grid-cols-4 gap-2"} children={[{
    label: "취소 주문",
    value: (e?.totalCancelledOrders || 0).toLocaleString(),
    unit: "건",
    icon: CircleX,
    color: "text-red-600",
    border: "border-red-100"
  }, {
    label: "취소 상품",
    value: (e?.totalCancelledItems || 0).toLocaleString(),
    unit: "개",
    icon: Package,
    color: "text-orange-600",
    border: "border-orange-100"
  }, {
    label: "환불 금액",
    value: formatPrice(e?.totalRefundAmount || 0),
    unit: "합계",
    icon: DollarSign,
    color: "text-yellow-600",
    border: "border-yellow-100"
  }, {
    label: "취소율",
    value: `${e?.cancellationRate ?? 0}%`,
    unit: "전체 대비",
    icon: TrendingDown,
    color: "text-purple-600",
    border: "border-purple-100"
  }].map(o => <div className={`border ${o.border} rounded-lg p-3`} children={[<div className={"flex items-center justify-between mb-1"} children={[<span className={"text-[10px] text-gray-500 font-medium"} children={o.label} />, <o.icon className={`w-3 h-3 ${o.color}`} />]} />, <div className={`text-base font-bold ${o.color}`} children={o.value} />, <div className={"text-[10px] text-gray-400 mt-0.5"} children={o.unit} />]} key={o.label} />)} />, n.length > 0 && <div className={"border border-gray-100 rounded-lg p-3"} children={[<h4 className={"text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1"} children={[<ChartColumn className={"w-3 h-3 text-red-500"} />, "월별 취소 주문 · 주문일 기준 (최근 6개월)"]} />, <ResponsiveContainer width={"100%"} height={140} children={<BarChart data={n} margin={{
    top: 4,
    right: 8,
    left: 0,
    bottom: 0
  }} children={[<CartesianGrid strokeDasharray={"3 3"} stroke={"#f3f4f6"} />, <XAxis dataKey={"monthLabel"} tick={{
    fontSize: 10
  }} />, <YAxis tick={{
    fontSize: 10
  }} />, <Tooltip formatter={(o, a) => [a === "cancelledOrders" ? `${o}건` : formatPrice(o), a === "cancelledOrders" ? "취소 주문" : "환불 금액"]} />, <Bar dataKey={"cancelledOrders"} fill={"#ef4444"} radius={[3, 3, 0, 0]} name={"cancelledOrders"} />]} />} />]} />, <div className={"grid grid-cols-1 md:grid-cols-2 gap-3"} children={[<div className={"border border-gray-100 rounded-lg p-3"} children={[<h4 className={"text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1"} children={[<TriangleAlert className={"w-3 h-3 text-orange-500"} />, "취소 사유 TOP 10"]} />, e?.reasonStats?.length ? <div className={"space-y-2"} children={e.reasonStats.map((o, a) => {
    const r = e.reasonStats[0]?.count || 1,
      l = Math.round(o.count / r * 100);
    return <div className={"flex items-center gap-2"} children={[<div className={"w-1.5 h-1.5 rounded-full flex-shrink-0"} style={{
      backgroundColor: $t[a % $t.length]
    }} />, <div className={"flex-1 min-w-0"} children={[<div className={"flex items-center justify-between mb-0.5"} children={[<span className={"text-[10px] text-gray-700 truncate max-w-[120px]"} children={o.reason} />, <span className={"text-[10px] font-semibold text-gray-600 ml-1"} children={[o.count, "건"]} />]} />, <div className={"h-1 bg-gray-100 rounded-full overflow-hidden"} children={<div className={"h-full rounded-full transition-all"} style={{
      width: `${l}%`,
      backgroundColor: $t[a % $t.length]
    }} />} />]} />, <span className={"text-[10px] text-gray-400 w-14 text-right flex-shrink-0"} children={formatPrice(o.refundAmount)} />]} key={a} />;
  })} /> : <div className={"text-center py-4 text-gray-400 text-xs"} children={"취소 데이터 없음"} />]} />, <div className={"border border-gray-100 rounded-lg p-3"} children={[<h4 className={"text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1"} children={[<DollarSign className={"w-3 h-3 text-blue-500"} />, "결제 수단별 취소"]} />, e?.paymentMethodStats?.length ? <div className={"space-y-2"} children={e.paymentMethodStats.map((o, a) => <div className={"flex items-center justify-between"} children={[<Badge variant={"outline"} className={"text-[10px] px-1.5 py-0"} style={{
    borderColor: $t[a],
    color: $t[a]
  }} children={nd[o.paymentMethod] || o.paymentMethod} />, <div className={"text-right"} children={[<div className={"text-xs font-semibold text-gray-800"} children={[o.count, "건"]} />, <div className={"text-[10px] text-gray-400"} children={formatPrice(o.refundAmount)} />]} />]} key={a} />)} /> : <div className={"text-center py-4 text-gray-400 text-xs"} children={"취소 데이터 없음"} />]} />]} />]} />;
}
export default CancellationStatsWidget;
