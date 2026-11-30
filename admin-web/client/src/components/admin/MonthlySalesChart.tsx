// November production behavior recovered into buildable source.
import { Bar } from "recharts";
import { Tooltip } from "recharts";
import { YAxis } from "recharts";
import { XAxis } from "recharts";
import { CartesianGrid } from "recharts";
import { BarChart } from "recharts";
import { ResponsiveContainer } from "recharts";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
function formatYen(value) {
  return Number.isFinite(Number(value)) ? Number(value).toLocaleString("ja-JP") + "円" : "-";
}
function formatMonth(value) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    timeZone: "UTC"
  }).format(new Date(Number(value)));
}
function MonthlySalesChart() {
  const {
    data,
    isLoading,
    isError
  } = trpc.admin.monthlyRevenueChart.useQuery();
  const rows = (data || []).map(row => ({
    ...row,
    timestamp: Date.parse(row.month + "-01T00:00:00Z"),
    revenue: Number(row.revenue)
  }));
  return <section className={"bg-white border border-gray-200 rounded-lg p-4"} aria-label={"월별 판매금액"} children={[<h2 className={"text-sm font-bold text-gray-800"} children={"월별 판매금액"} />, <p className={"text-xs text-gray-500 mt-1"} children={"최근 12개월 · 취소 주문 제외 · 실제 수납액에서 환불액 차감 · 엔(円) · 이번 달은 집계 중"} />, isLoading ? <p className={"py-8 text-center text-gray-500"} children={"월별 매출을 불러오는 중입니다."} /> : isError ? <p className={"py-8 text-center text-gray-500"} children={"월별 매출을 불러오지 못했습니다. 새로고침해 주세요."} /> : <div style={{
    overflowX: "auto"
  }} children={<div style={{
    minWidth: 860,
    height: 280
  }} children={<ResponsiveContainer width={"100%"} height={"100%"} children={<BarChart data={rows} margin={{
    top: 34,
    right: 28,
    bottom: 8,
    left: 16
  }} barSize={30} children={[<CartesianGrid strokeDasharray={"3 3"} vertical={false} />, <XAxis dataKey={"timestamp"} type={"number"} scale={"time"} domain={["dataMin - 1400000000", "dataMax + 1400000000"]} ticks={rows.map(row => row.timestamp)} tickFormatter={formatMonth} tick={{
    fontSize: 11
  }} />, <YAxis type={"number"} domain={[0, "auto"]} tickFormatter={formatYen} width={90} tick={{
    fontSize: 11
  }} />, <Tooltip formatter={formatYen} labelFormatter={formatMonth} />, <Bar dataKey={"revenue"} name={"실매출"} fill={"#61A9BD"} isAnimationActive={false} label={{
    position: "top",
    formatter: formatYen,
    fontSize: 11
  }} />]} />} />} />} />]} />;
}
export default MonthlySalesChart;
