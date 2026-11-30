// November production behavior recovered into buildable source.
import { Bar } from "recharts";
import { Tooltip } from "recharts";
import { YAxis } from "recharts";
import { XAxis } from "recharts";
import { CartesianGrid } from "recharts";
import { BarChart } from "recharts";
import { ResponsiveContainer } from "recharts";
import * as jsxRuntime from "react/jsx-runtime";
function formatYen(value) {
  return Number.isFinite(Number(value)) ? Number(value).toLocaleString("ja-JP", {
    maximumFractionDigits: 0
  }) + "円" : "-";
}
function formatDay(value) {
  return new Date(Number(value)).toISOString().slice(5, 10);
}
function formatFullDate(value) {
  return new Date(Number(value)).toISOString().slice(0, 10);
}
function buildDailyRows(data, period, now = Date.now()) {
  const days = {
    "7d": 7,
    "30d": 30,
    "90d": 90
  }[period] || 30;
  const today = new Date(now + 9 * 3600000).toISOString().slice(0, 10);
  const end = Date.parse(today + "T00:00:00Z");
  const values = new Map((data || []).map(row => [row.fullDate, Number(row.revenue)]));
  return Array.from({
    length: days
  }, (_, index) => {
    const timestamp = end - (days - 1 - index) * 86400000;
    const date = new Date(timestamp).toISOString().slice(0, 10);
    return {
      timestamp,
      date,
      revenue: values.get(date) || 0
    };
  });
}
function DailySalesChart({
  data,
  period
}) {
  const rows = buildDailyRows(data, period);
  const max = Math.max(...rows.map(row => row.revenue));
  const maxIndex = rows.findIndex(row => row.revenue === max);
  const step = Math.ceil((rows.length - 1) / 6);
  const ticks = rows.filter((row, index) => index % step === 0 || index === rows.length - 1).map(row => row.timestamp);
  function revenueLabel(props) {
    if (!(props.value > 0) || rows.length > 7 && props.index !== maxIndex) return null;
    return <text x={props.x + props.width / 2} y={props.y - 8} textAnchor={"middle"} fill={"#334155"} fontSize={11} children={formatYen(props.value)} />;
  }
  return <div aria-label={"날짜별 실매출 그래프"} children={[<p className={"text-xs text-gray-500 mt-2 mb-3"} children={`${rows[0].date} ~ ${rows[rows.length - 1].date} · 주문일 기준 · 취소 제외 · 실수납액에서 환불액 차감 · 매출 없는 날은 0円 · 오늘은 집계 중`} />, <div style={{
    overflowX: "auto"
  }} children={<div style={{
    minWidth: rows.length > 30 ? 1080 : rows.length > 7 ? 900 : 700,
    height: 300
  }} children={<ResponsiveContainer width={"100%"} height={"100%"} children={<BarChart data={rows} margin={{
    top: 35,
    right: 25,
    bottom: 12,
    left: 10
  }} barSize={rows.length <= 7 ? 38 : rows.length <= 30 ? 18 : 8} children={[<CartesianGrid strokeDasharray={"3 3"} vertical={false} />, <XAxis dataKey={"timestamp"} type={"number"} scale={"time"} domain={[rows[0].timestamp - 43200000, rows[rows.length - 1].timestamp + 43200000]} ticks={ticks} tickFormatter={formatDay} tick={{
    fontSize: 11
  }} />, <YAxis type={"number"} domain={[0, max > 0 ? "auto" : 1000]} allowDecimals={false} tickCount={5} tickFormatter={formatYen} width={95} tick={{
    fontSize: 11
  }} />, <Tooltip formatter={formatYen} labelFormatter={formatFullDate} />, <Bar dataKey={"revenue"} name={"실매출"} fill={"#61A9BD"} isAnimationActive={false} label={revenueLabel} />]} />} />} />} />, max === 0 ? <p className={"text-xs text-gray-500 mt-2"} children={"선택한 기간의 매출은 0円입니다."} /> : null]} />;
}
export default DailySalesChart;
