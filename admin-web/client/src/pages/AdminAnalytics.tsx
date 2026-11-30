// November production behavior recovered into buildable source.
import { Bar } from "recharts";
import { BarChart } from "recharts";
import { Search } from "lucide-react";
import { Cell } from "recharts";
import { Pie } from "recharts";
import { PieChart } from "recharts";
import { Globe } from "lucide-react";
import { Line } from "recharts";
import { Legend } from "recharts";
import { Tooltip } from "recharts";
import { YAxis } from "recharts";
import { XAxis } from "recharts";
import { CartesianGrid } from "recharts";
import { LineChart } from "recharts";
import { ResponsiveContainer } from "recharts";
import { ChartNoAxesColumn } from "lucide-react";
import { Users } from "lucide-react";
import { Eye } from "lucide-react";
import { TrendingUp } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import React from "react";
const m = ["#ec4899", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#14b8a6", "#f97316", "#06b6d4", "#84cc16"];
const trafficH = React.createElement;
const trafficColors = {
  "PC": "#61A9BD",
  "모바일": "#CED14E",
  "알 수 없음": "#DD83C9",
  "태블릿": "#1F74AD",
  "Chrome": "#61A9BD",
  "Safari": "#CED14E",
  "기타·알 수 없음": "#DD83C9",
  "Firefox": "#1F74AD",
  "Edge": "#E98E2E",
  "앱 내 브라우저": "#9267C6",
  "Opera": "#8D6C5B",
  "Internet Explorer": "#979797",
  "Samsung Internet": "#8CCEDE",
  "그 외 브라우저": "#979797"
};
function trafficNumber(value) {
  return Number(value).toLocaleString("ko-KR");
}
function trafficPercent(value, total) {
  if (!total || !value) return "0%";
  const percent = value / total * 100;
  return percent < 0.01 ? "<0.01%" : percent.toFixed(percent < 1 ? 2 : 1) + "%";
}
function trafficRows(rows) {
  return (rows || []).map(function (row) {
    return {
      name: row.name,
      value: Number(row.count)
    };
  }).filter(function (row) {
    return row.value > 0;
  }).sort(function (a, b) {
    return b.value - a.value;
  });
}
function trafficBrowserRows(rows) {
  const all = trafficRows(rows);
  if (all.length <= 5) return all;
  return all.slice(0, 4).concat([{
    name: "그 외 브라우저",
    value: all.slice(4).reduce(function (sum, row) {
      return sum + row.value;
    }, 0),
    members: all.slice(4)
  }]);
}
function TrafficTip(props) {
  if (!props.active || !props.payload || !props.payload.length) return null;
  const row = props.payload[0].payload;
  return trafficH("div", {
    style: {
      background: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: 10,
      padding: "10px 12px",
      boxShadow: "0 4px 16px #00000012",
      fontSize: 12,
      maxWidth: 260
    }
  }, trafficH("strong", null, row.name), trafficH("div", {
    style: {
      marginTop: 4
    }
  }, trafficNumber(row.value) + "건 · " + trafficPercent(row.value, row.total)), row.members && trafficH("div", {
    style: {
      borderTop: "1px solid #e5e7eb",
      marginTop: 7,
      paddingTop: 5
    }
  }, row.members.map(function (member) {
    return trafficH("div", {
      key: member.name,
      style: {
        fontSize: 11,
        marginTop: 3
      }
    }, member.name + " " + trafficNumber(member.value) + "건");
  })));
}
function TrafficEmpty() {
  return trafficH("div", {
    style: {
      minHeight: 240,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#6b7280",
      fontSize: 12
    }
  }, "선택한 기간에 접속 기록이 없습니다.");
}
function TrafficCard(props) {
  return trafficH("section", {
    "aria-label": props.title,
    className: "opamall-traffic-card",
    style: {
      minWidth: 0,
      background: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: 14,
      padding: 20,
      display: "flex",
      flexDirection: "column"
    }
  }, trafficH("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10
    }
  }, trafficH("h3", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "#1f2937",
      margin: 0
    }
  }, props.title), trafficH("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      borderRadius: 20,
      padding: "4px 8px",
      background: "#f3f4f6",
      color: "#6b7280",
      whiteSpace: "nowrap"
    }
  }, props.badge)), trafficH("p", {
    style: {
      fontSize: 11,
      color: "#6b7280",
      lineHeight: 1.6,
      margin: "6px 0 18px"
    }
  }, props.subtitle), props.children, trafficH("p", {
    style: {
      fontSize: 11,
      color: "#6b7280",
      lineHeight: 1.6,
      borderTop: "1px solid #f3f4f6",
      paddingTop: 12,
      marginTop: "auto",
      marginBottom: 0
    }
  }, props.footer));
}
function TrafficSourceChart(props) {
  const rows = trafficRows(props.rows);
  return trafficH(TrafficCard, {
    title: props.since ? "유입 출처 · 브라우저 세션" : "유입 출처 · 기존 방문 기록",
    badge: "TOP " + rows.length,
    subtitle: props.since ? "30분 비활동 기준 세션 · 최초 유입 출처 유지" : "기존 방문 기록 · 내부 이동은 외부 유입과 구분",
    footer: (props.since ? props.since + " 수집 시작 · 선택 기간 중 수집된 " : "선택 기간 전체 ") + trafficNumber(props.total) + "건 기준 · 상위 " + rows.length + "개 출처"
  }, rows.length ? trafficH("div", {
    style: {
      paddingBottom: 14
    }
  }, rows.map(function (row, index) {
    const label = row.name + " " + trafficNumber(row.value) + "건 (" + trafficPercent(row.value, props.total) + ")";
    return trafficH("div", {
      key: row.name,
      style: {
        marginBottom: 13
      }
    }, trafficH("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        gap: 10,
        alignItems: "baseline",
        marginBottom: 5,
        fontSize: 12
      }
    }, trafficH("span", {
      title: row.name,
      style: {
        display: "flex",
        alignItems: "baseline",
        gap: 8,
        minWidth: 0,
        color: "#374151"
      }
    }, trafficH("span", {
      style: {
        fontSize: 10,
        color: "#9ca3af",
        fontVariantNumeric: "tabular-nums",
        minWidth: 14
      }
    }, String(index + 1).padStart(2, "0")), trafficH("span", {
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, row.name)), trafficH("span", {
      style: {
        whiteSpace: "nowrap",
        fontVariantNumeric: "tabular-nums"
      }
    }, trafficH("strong", {
      style: {
        fontWeight: 600,
        color: "#374151"
      }
    }, trafficNumber(row.value) + "건"), trafficH("span", {
      style: {
        fontSize: 11,
        color: "#6b7280",
        marginLeft: 7
      }
    }, trafficPercent(row.value, props.total)))), trafficH("div", {
      role: "img",
      "aria-label": label,
      title: label,
      "data-traffic-bar": row.name,
      style: {
        height: 7,
        borderRadius: 5,
        background: "#f3f4f6",
        overflow: "hidden"
      }
    }, trafficH("div", {
      style: {
        height: "100%",
        width: row.value / props.total * 100 + "%",
        background: "#61A9BD",
        borderRadius: 5
      }
    })));
  })) : trafficH(TrafficEmpty));
}
function TrafficDonut(props) {
  const rows = props.rows.map(function (row) {
    return {
      ...row,
      total: props.total,
      color: trafficColors[row.name] || "#979797"
    };
  });
  return trafficH(TrafficCard, {
    title: props.title,
    badge: "방문 비중",
    subtitle: rows.length ? rows[0].name + " " + trafficPercent(rows[0].value, props.total) + "로 가장 많습니다." : "기기·브라우저별 방문 비중",
    footer: props.footer || "전체 " + trafficNumber(props.total) + "건 기준 · 알려진 봇 제외"
  }, rows.length ? trafficH(React.Fragment, null, trafficH("div", {
    role: "img",
    "aria-label": props.title + " 비중 도넛 차트",
    style: {
      height: 220,
      width: "100%",
      minWidth: 0,
      marginBottom: 12
    }
  }, trafficH(ResponsiveContainer, {
    width: "100%",
    height: "100%"
  }, trafficH(PieChart, {
    accessibilityLayer: true
  }, trafficH(Pie, {
    data: rows,
    dataKey: "value",
    nameKey: "name",
    cx: "50%",
    cy: "50%",
    innerRadius: 60,
    outerRadius: 88,
    stroke: "#fff",
    strokeWidth: 1,
    isAnimationActive: false
  }, rows.map(function (row) {
    return trafficH(Cell, {
      key: row.name,
      fill: row.color
    });
  })), trafficH(Tooltip, {
    content: TrafficTip,
    allowEscapeViewBox: {
      x: false,
      y: false
    }
  })))), trafficH("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "0 0 16px"
    }
  }, rows.map(function (row) {
    const details = row.members ? row.members.map(function (member) {
      return member.name + " " + trafficNumber(member.value) + "건";
    }).join(" / ") : row.name;
    return trafficH("li", {
      key: row.name,
      title: details,
      style: {
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) auto auto",
        alignItems: "center",
        gap: 10,
        padding: "7px 0",
        fontSize: 12,
        borderBottom: "1px solid #f3f4f6"
      }
    }, trafficH("span", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        minWidth: 0
      }
    }, trafficH("span", {
      "aria-hidden": true,
      style: {
        width: 9,
        height: 9,
        borderRadius: 3,
        flexShrink: 0,
        background: row.color
      }
    }), trafficH("span", {
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        color: "#374151"
      }
    }, row.name + (row.members ? " (" + row.members.length + "종)" : ""))), trafficH("strong", {
      style: {
        fontWeight: 600,
        fontVariantNumeric: "tabular-nums",
        color: "#374151"
      }
    }, trafficNumber(row.value) + "건"), trafficH("span", {
      style: {
        width: 48,
        textAlign: "right",
        fontSize: 11,
        color: "#6b7280",
        fontVariantNumeric: "tabular-nums"
      }
    }, trafficPercent(row.value, props.total)));
  }))) : trafficH(TrafficEmpty));
}
function TrafficCharts(props) {
  const data = props.data || {},
    total = Number(data.totalSessions) || 0,
    browsers = trafficRows(data.browsers);
  return trafficH("div", {
    className: "opamall-traffic-charts",
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,430px),1fr))",
      gap: 18,
      alignItems: "stretch"
    }
  }, trafficH(TrafficSourceChart, {
    rows: data.referrers,
    total
  }), data.sessionTraffic ? trafficH(TrafficSourceChart, {
    rows: data.sessionTraffic.rows,
    total: data.sessionTraffic.total,
    since: data.sessionTraffic.since
  }) : null, trafficH(TrafficDonut, {
    title: "접속 기기",
    rows: trafficRows(data.devices),
    total
  }), trafficH(TrafficDonut, {
    title: "접속 브라우저",
    rows: trafficBrowserRows(data.browsers),
    total,
    footer: browsers.length > 5 ? "상위 4개 + 그 외 " + (browsers.length - 4) + "종으로 묶음 · 전체 방문 기준" : "전체 " + trafficNumber(total) + "건 기준 · 알려진 봇 제외"
  }));
}
function TopPages({
  data
}) {
  const pages = (data?.topPages || []).slice(0, 20);
  return <section className={"bg-white border border-gray-200 rounded-lg p-4 min-w-0"} children={[<h3 className={"text-sm font-bold text-gray-800 mb-2"} children={"페이지뷰 TOP 20"} />, <p className={"text-xs text-gray-500 mb-3"} children={"선택한 기간의 봇 제외 조회수 순위입니다. 같은 페이지를 다시 보면 조회수가 추가됩니다."} />, pages.length ? <table className={"w-full table-fixed"} children={[<thead children={<tr className={"border-b border-gray-100"} children={[<th scope={"col"} className={"w-10 text-left py-2 text-xs font-semibold text-gray-500"} children={"순위"} />, <th scope={"col"} className={"text-left py-2 text-xs font-semibold text-gray-500"} children={"페이지"} />, <th scope={"col"} className={"w-20 text-right py-2 text-xs font-semibold text-gray-500"} children={"조회수"} />]} />} />, <tbody children={pages.map((row, index) => {
    const page = String(row.page || "");
    const href = /^\/(?!\/)/.test(page) ? page : undefined;
    return <tr className={"border-b border-gray-50 hover:bg-gray-50"} children={[<td className={"py-2 text-xs text-gray-400 align-top"} children={index + 1} />, <td className={"py-2 pr-2 text-xs break-all"} children={<a href={href} target={"_blank"} rel={"noopener noreferrer"} title={page} className={"text-gray-700 hover:text-blue-600 hover:underline"} children={[row.title && <span className={"block font-medium mb-1"} children={row.title} />, <span className={row.title ? "text-gray-500" : ""} children={page} />]} />} />, <td className={"py-2 text-xs text-right font-semibold text-blue-600 align-top"} children={(Number(row.count) || 0).toLocaleString("ko-KR")} />]} key={page} />;
  })} />]} /> : <div className={"h-40 flex items-center justify-center text-gray-400 text-xs"} children={"선택한 기간에 수집된 페이지뷰가 없습니다."} />]} />;
}
function shopAnalyticsDate(date) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}
function shopAnalyticsRange(period, now = new Date()) {
  const midnight = new Date(shopAnalyticsDate(now) + "T00:00:00+09:00");
  if (period === "yesterday") midnight.setUTCDate(midnight.getUTCDate() - 1);
  const days = typeof period === "number" ? period : 1;
  return {
    start: new Date(midnight.getTime() - (days - 1) * 86400000),
    end: new Date(midnight.getTime() + 86400000 - 1)
  };
}
function AdminAnalytics() {
  const [c, i] = React.useState(30),
    periodDay = shopAnalyticsDate(new Date()),
    periodDates = React.useMemo(() => shopAnalyticsRange(c), [c, periodDay]),
    e = periodDates.end,
    l = periodDates.start,
    {
      data: n,
      isLoading: k
    } = trpc.analytics.getSummary.useQuery({
      startDate: l,
      endDate: e
    }, {
      retry: !1
    }),
    {
      data: h
    } = trpc.analytics.getDailyStats.useQuery({
      startDate: shopAnalyticsDate(l),
      endDate: shopAnalyticsDate(e)
    }, {
      retry: !1
    }),
    {
      data: f
    } = trpc.analytics.getCountryStats.useQuery({
      date: shopAnalyticsDate(e)
    }, {
      retry: !1
    }),
    {
      data: y
    } = trpc.analytics.getSearchKeywords.useQuery({
      startDate: shopAnalyticsDate(l),
      endDate: shopAnalyticsDate(e),
      limit: 20
    }, {
      retry: !1
    }),
    b = React.useMemo(() => (h || []).map(s => ({
      date: s.date ? String(s.date).slice(5) : "",
      방문수: Number(s.totalSessions) || 0,
      페이지뷰: Number(s.totalPageViews) || 0,
      고유IP: Number(s.uniqueVisitors) || 0
    })), [h]),
    o = React.useMemo(() => (f || []).slice(0, 8).map(s => ({
      name: s.countryName || s.country || "Unknown",
      value: Number(s.sessions) || 0
    })), [f]),
    u = React.useMemo(() => (y || []).slice(0, 10).map(s => ({
      keyword: String(s.keyword || ""),
      검색수: Number(s.count) || 0
    })), [y]);
  return k ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-10 w-10 border-b-2 border-pink-600"} />} />} /> : <AdminLayout children={<div className={"space-y-5"} children={[<div className={"border-b border-gray-200 pb-4 flex flex-wrap gap-3 items-center justify-between"} children={[<div children={[<h1 className={"text-lg font-bold text-gray-800"} children={"방문자 애널리틱스"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={[shopAnalyticsDate(l).replaceAll("-", "."), " ~ ", shopAnalyticsDate(e).replaceAll("-", "."), " (일본·한국 시간) 기준 · 방문 통계: 알려진 봇 제외", n && <span className={"ml-2 text-blue-600"} children={`봇 ${Number(n.excludedBotVisits || 0).toLocaleString("ko-KR")}건 제외`} />]} />]} />, <div className={"flex flex-wrap gap-1 border border-gray-200 rounded-lg p-1 bg-gray-50"} children={[["today", "오늘"], ["yesterday", "어제"], [7, "7일"], [30, "30일"], [90, "90일"]].map(([value, label]) => <button aria-pressed={c === value} className={`px-3 py-1 text-xs rounded-md font-medium transition-colors ${c === value ? "bg-pink-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-100"}`} onClick={() => i(value)} children={label} key={value} />)} />]} />, <div title={"방문 수와 고유 IP는 보관된 접속 기록에서 알려진 검색봇·자동수집기의 User-Agent를 제외한 값입니다. 고유 IP는 사람 수가 아니며, 브라우저로 위장한 봇은 포함될 수 있습니다. 페이지뷰·이벤트는 2026-11-23부터 수집하며, 이벤트는 링크·버튼 클릭과 폼 제출입니다. 국가 정보는 별도 수집되지 않았습니다."} className={"grid grid-cols-4 gap-4"} children={[{
    label: "방문 수 · 일별 합계",
    value: n?.totalSessions ?? 0,
    icon: TrendingUp,
    color: "text-pink-600"
  }, {
    label: "페이지 뷰",
    value: n?.totalPageViews ?? null,
    icon: Eye,
    color: "text-blue-600"
  }, {
    label: "고유 IP · 보관 기록",
    value: n?.uniqueVisitors ?? 0,
    icon: Users,
    color: "text-green-600"
  }, {
    label: "총 이벤트",
    value: n?.totalEvents ?? null,
    icon: ChartNoAxesColumn,
    color: "text-purple-600"
  }].map(s => <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center justify-between mb-2"} children={[<p className={"text-xs text-gray-500"} children={s.label} />, <s.icon className={`h-4 w-4 ${s.color}`} />]} />, <p className={`text-xl font-bold ${s.color}`} children={s.value === null ? "집계 중" : Number.isFinite(Number(s.value)) ? Number(s.value).toLocaleString("ko-KR") : "확인 필요"} />]} key={s.label} />)} />, n?.webAnalyticsSince && <p className={"text-xs text-gray-500"} children={"페이지뷰·이벤트는 " + n.webAnalyticsSince + "부터 수집합니다. 이벤트는 링크·버튼 클릭 및 폼 제출이며, 과거 미수집 기록은 포함되지 않습니다."} />, <TrafficCharts data={n} />, <p className={"text-xs text-gray-500"} children={"유입 출처는 11월 25일부터 브라우저 세션 기준으로 수집합니다(30분 비활동 시 새 세션). 이전 기간은 기존 방문 기록 기준이며 내부 이동의 최초 출처는 복원할 수 없습니다. 기기·브라우저는 기존 방문 기록 기준입니다. 알려진 봇·점검 요청을 제외하지만 사람 수를 보장하지는 않습니다."} />, <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<h3 className={"text-sm font-bold text-gray-800 mb-3"} children={"일일 방문자 트렌드"} />, b.length > 0 ? <ResponsiveContainer width={"100%"} height={200} children={<LineChart data={b} margin={{
    top: 4,
    right: 8,
    left: -20,
    bottom: 0
  }} children={[<CartesianGrid strokeDasharray={"3 3"} stroke={"#f0f0f0"} />, <XAxis dataKey={"date"} tick={{
    fontSize: 10,
    fill: "#9ca3af"
  }} />, <YAxis tick={{
    fontSize: 10,
    fill: "#9ca3af"
  }} />, <Tooltip contentStyle={{
    fontSize: 11,
    borderRadius: 6
  }} />, <Legend wrapperStyle={{
    fontSize: 11
  }} />, <Line type={"monotone"} dataKey={"방문수"} stroke={"#ec4899"} strokeWidth={2} dot={b.length === 1} />, <Line type={"monotone"} dataKey={"고유IP"} stroke={"#10b981"} strokeWidth={2} dot={b.length === 1} />]} />} /> : <div className={"h-48 flex items-center justify-center text-gray-400 text-xs"} children={"방문자 추적이 시작되면 여기에 표시됩니다"} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center gap-2 mb-3"} children={[<Globe className={"w-4 h-4 text-blue-500"} />, <h3 className={"text-sm font-bold text-gray-800"} children={"국가별 방문자 · 기존 기록 미수집"} />]} />, o.length > 0 ? <div className={"flex gap-4 items-center"} children={[<ResponsiveContainer width={"50%"} height={160} children={<PieChart children={[<Pie data={o} cx={"50%"} cy={"50%"} innerRadius={40} outerRadius={65} dataKey={"value"} children={o.map((s, a) => <Cell fill={m[a % m.length]} key={`cell-${a}`} />)} />, <Tooltip contentStyle={{
    fontSize: 11,
    borderRadius: 6
  }} />]} />} />, <div className={"flex-1 space-y-1.5"} children={o.slice(0, 6).map((s, a) => <div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-1.5"} children={[<span className={"w-2 h-2 rounded-full flex-shrink-0"} style={{
    backgroundColor: m[a % m.length]
  }} />, <span className={"text-xs text-gray-700 truncate max-w-[80px]"} children={s.name} />]} />, <span className={"text-xs font-semibold text-gray-600"} children={s.value} />]} key={a} />)} />]} /> : <div className={"h-40 flex items-center justify-center text-gray-400 text-xs"} children={"데이터 없음"} />]} />, <TopPages data={n} />]} />, <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center gap-2 mb-3"} children={[<Search className={"w-4 h-4 text-purple-500"} />, <h3 className={"text-sm font-bold text-gray-800"} children={"사이트 내 검색 키워드 TOP 10"} />]} />, u.length > 0 ? <div className={"grid grid-cols-2 gap-6"} children={[<ResponsiveContainer width={"100%"} height={220} children={<BarChart data={u} layout={"vertical"} margin={{
    top: 0,
    right: 8,
    left: 0,
    bottom: 0
  }} children={[<CartesianGrid strokeDasharray={"3 3"} stroke={"#f0f0f0"} horizontal={!1} />, <XAxis type={"number"} tick={{
    fontSize: 10,
    fill: "#9ca3af"
  }} />, <YAxis dataKey={"keyword"} type={"category"} width={90} tick={{
    fontSize: 10,
    fill: "#6b7280"
  }} />, <Tooltip contentStyle={{
    fontSize: 11,
    borderRadius: 6
  }} />, <Bar dataKey={"검색수"} fill={"#8b5cf6"} radius={[0, 3, 3, 0]} />]} />} />, <table className={"w-full self-start"} children={[<thead children={<tr className={"border-b border-gray-100"} children={[<th className={"text-left py-1.5 text-xs font-semibold text-gray-500"} children={"순위"} />, <th className={"text-left py-1.5 text-xs font-semibold text-gray-500"} children={"키워드"} />, <th className={"text-right py-1.5 text-xs font-semibold text-gray-500"} children={"검색 횟수"} />]} />} />, <tbody children={(y || []).slice(0, 10).map((s, a) => <tr className={"border-b border-gray-50 hover:bg-gray-50"} children={[<td className={"py-1.5 text-xs text-gray-400"} children={a + 1} />, <td className={"py-1.5 text-xs text-gray-800 font-medium"} children={String(s.keyword || "")} />, <td className={"py-1.5 text-xs text-right font-semibold text-purple-600"} children={[Number(s.count) || 0, "회"]} />]} key={a} />)} />]} />]} /> : <div className={"h-32 flex items-center justify-center text-gray-400 text-xs"} children={"검색 데이터가 쌓이면 여기에 표시됩니다"} />]} />]} />} />;
}
export default AdminAnalytics;
