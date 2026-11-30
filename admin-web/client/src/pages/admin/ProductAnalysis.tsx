// November production behavior recovered into buildable source.
import { TabsContent } from "@/components/ui/tabs";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import { ChartColumn } from "lucide-react";
import { Star } from "lucide-react";
import { Percent } from "lucide-react";
import { MousePointer } from "lucide-react";
import { Eye } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@shared/utils/formatPrice";
import { Package } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import React from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
function ProductAnalysis() {
  const {
      user: y
    } = useAuth(),
    {
      data: t
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!y
    }),
    [i, h] = React.useState("30d"),
    {
      data: r,
      isLoading: P
    } = trpc.analytics.getDashboard.useQuery({
      dateRange: i
    }, {
      enabled: t === !0
    }),
    {
      data: o,
      isLoading: b
    } = trpc.recommendations.getStats.useQuery(void 0, {
      enabled: t === !0
    }),
    {
      data: j
    } = trpc.recommendations.getTopProducts.useQuery({
      recommendationType: "tag_based",
      limit: 10
    }, {
      enabled: t === !0
    }),
    {
      data: A
    } = trpc.recommendations.getTopProducts.useQuery({
      recommendationType: "collaborative",
      limit: 10
    }, {
      enabled: t === !0
    }),
    {
      data: f
    } = trpc.recommendations.getTopProducts.useQuery({
      recommendationType: "category_based",
      limit: 10
    }, {
      enabled: t === !0
    }),
    {
      data: N
    } = trpc.recommendations.getTopProducts.useQuery({
      recommendationType: "after_review",
      limit: 10
    }, {
      enabled: t === !0
    });
  if (P || b) return <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-10 w-10 border-b-2 border-pink-600"} />} />} />;
  if (!t) return <AdminLayout children={<div className={"text-center py-12"} children={<h1 className={"text-xl font-bold text-gray-800"} children={"접근 권한이 없습니다"} />} />} />;
  const v = a => {
      switch (a) {
        case "tag_based":
          return "태그 기반";
        case "collaborative":
          return "협업 필터링";
        case "category_based":
          return "카테고리 기반";
        case "after_review":
          return "리뷰 후 추천";
        default:
          return a;
      }
    },
    w = a => {
      switch (a) {
        case "tag_based":
          return "bg-blue-500";
        case "collaborative":
          return "bg-green-500";
        case "category_based":
          return "bg-purple-500";
        default:
          return "bg-gray-400";
      }
    },
    l = a => !a || a.length === 0 ? <div className={"text-center py-10 text-gray-400"} children={[<Package className={"w-10 h-10 mx-auto mb-2 opacity-30"} />, <p className={"text-xs"} children={"데이터가 없습니다"} />]} /> : <div className={"space-y-1.5"} children={a.map((e, k) => <div className={"flex items-center justify-between p-2.5 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"} children={[<div className={"flex items-center gap-2.5"} children={[<div className={"flex items-center justify-center w-6 h-6 rounded-full bg-pink-50 text-pink-600 font-bold text-xs shrink-0"} children={k + 1} />, e.product.imageUrl ? <img src={e.product.imageUrl} alt={e.product.nameJa} className={"w-8 h-8 object-contain rounded border border-gray-100"} /> : <div className={"w-8 h-8 bg-gray-100 rounded flex items-center justify-center"} children={<Package className={"w-4 h-4 text-gray-400"} />} />, <div children={[<p className={"text-xs font-medium text-gray-800 line-clamp-1"} children={e.product.nameJa} />, <p className={"text-[10px] text-gray-400"} children={formatPrice(e.product.price)} />]} />]} />, <div className={"flex items-center gap-3 text-xs shrink-0"} children={[<div className={"text-center hidden sm:block"} children={[<p className={"text-[10px] text-gray-400"} children={"노출"} />, <p className={"text-xs font-bold text-gray-700"} children={e.impressions.toLocaleString()} />]} />, <div className={"text-center hidden sm:block"} children={[<p className={"text-[10px] text-gray-400"} children={"클릭"} />, <p className={"text-xs font-bold text-gray-700"} children={e.clicks.toLocaleString()} />]} />, <Badge variant={e.ctr > 5 ? "default" : "secondary"} className={"text-[10px] px-1.5 py-0"} children={["CTR ", e.ctr.toFixed(1), "%"]} />]} />]} key={e.product.id} />)} />,
    m = {
      "7d": "7일",
      "30d": "30일",
      "90d": "90일"
    };
  return <AdminLayout children={<div className={"space-y-5"} children={[<div className={"border-b border-gray-200 pb-4 flex items-center justify-between"} children={[<div children={[<h1 className={"text-lg font-bold text-gray-800"} children={"상품·추천 분석"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"베스트셀러 상품과 추천 엔진 성과를 분석하세요"} />]} />, <div className={"flex gap-1"} children={["7d", "30d", "90d"].map(a => <button onClick={() => h(a)} className={`px-2.5 py-0.5 rounded text-xs font-medium transition-colors ${i === a ? "bg-pink-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} children={m[a]} key={a} />)} />]} />, o && o.length > 0 && <div children={[<h3 className={"text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1.5"} children={[<TrendingUp className={"h-3.5 w-3.5 text-pink-500"} />, "추천 엔진 성과 요약"]} />, <div className={"grid grid-cols-3 gap-3"} children={o.map(a => <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"flex items-center justify-between mb-3"} children={[<span className={"text-xs font-semibold text-gray-700"} children={v(a.recommendationType)} />, <div className={`w-2 h-2 rounded-full ${w(a.recommendationType)}`} />]} />, <div className={"space-y-2"} children={[<div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-1 text-[10px] text-gray-400"} children={[<Eye className={"w-3 h-3"} />, <span children={"노출"} />]} />, <span className={"text-sm font-bold text-gray-800"} children={a.impressions.toLocaleString()} />]} />, <div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-1 text-[10px] text-gray-400"} children={[<MousePointer className={"w-3 h-3"} />, <span children={"클릭"} />]} />, <span className={"text-sm font-bold text-gray-800"} children={a.clicks.toLocaleString()} />]} />, <div className={"flex items-center justify-between pt-2 border-t border-gray-100"} children={[<div className={"flex items-center gap-1 text-[10px] text-gray-400"} children={[<Percent className={"w-3 h-3"} />, <span children={"CTR"} />]} />, <Badge variant={a.ctr > 5 ? "default" : "secondary"} className={"text-[10px] px-1.5 py-0"} children={[a.ctr.toFixed(2), "%"]} />]} />]} />]} key={a.recommendationType} />)} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[r && <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"mb-3"} children={[<h3 className={"text-sm font-bold text-gray-800 flex items-center gap-1.5"} children={[<Star className={"h-4 w-4 text-amber-500"} />, "베스트셀러 TOP 10"]} />, <p className={"text-[10px] text-gray-400 mt-0.5"} children={[m[i], " 기준 판매량 상위 상품"]} />]} />, <div className={"space-y-2"} children={r.topProducts.map((a, e) => <div className={"flex items-center gap-2.5"} children={[<div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${e === 0 ? "bg-amber-100 text-amber-600" : e === 1 ? "bg-gray-100 text-gray-600" : e === 2 ? "bg-orange-100 text-orange-600" : "bg-pink-50 text-pink-500"}`} children={e + 1} />, <div className={"flex-1 min-w-0"} children={[<p className={"text-xs font-medium text-gray-800 truncate"} children={a.productName} />, <p className={"text-[10px] text-gray-400"} children={[a.totalQuantity, "개 · ", formatPrice(a.totalRevenue)]} />]} />, <div className={"w-14 bg-gray-100 rounded-full h-1.5 overflow-hidden shrink-0"} children={<div className={"bg-pink-400 h-full rounded-full"} style={{
    width: `${Math.min(a.totalQuantity / (r.topProducts[0]?.totalQuantity || 1) * 100, 100)}%`
  }} />} />]} key={a.productId} />)} />]} />, <div className={"bg-white border border-gray-200 rounded-lg p-4"} children={[<div className={"mb-3"} children={[<h3 className={"text-sm font-bold text-gray-800 flex items-center gap-1.5"} children={[<ChartColumn className={"h-4 w-4 text-purple-500"} />, "추천 타입별 상위 상품"]} />, <p className={"text-[10px] text-gray-400 mt-0.5"} children={"추천 엔진 타입별 클릭 상위 상품"} />]} />, <Tabs defaultValue={"tag_based"} children={[<TabsList className={"w-full mb-3 h-7"} children={[<TabsTrigger value={"tag_based"} className={"flex-1 text-[10px]"} children={"태그 기반"} />, <TabsTrigger value={"collaborative"} className={"flex-1 text-[10px]"} children={"협업 필터링"} />, <TabsTrigger value={"category_based"} className={"flex-1 text-[10px]"} children={"카테고리"} />, <TabsTrigger value={"after_review"} className={"flex-1 text-[10px]"} children={"리뷰 후"} />]} />, <TabsContent value={"tag_based"} children={l(j)} />, <TabsContent value={"collaborative"} children={l(A)} />, <TabsContent value={"category_based"} children={l(f)} />, <TabsContent value={"after_review"} children={[<div className={"mb-2 p-2.5 bg-pink-50 rounded-lg border border-pink-100"} children={[<p className={"text-[10px] text-pink-700 font-medium"} children={'리뷰 제출 직후 표시되는 "이런 상품은 어때세요?" 섹션에서 클릭된 상품입니다.'} />, <p className={"text-[10px] text-pink-500 mt-0.5"} children={"높은 CTR = 리뷰 후 구매 전환율이 높은 상품"} />]} />, l(N)]} />]} />]} />]} />]} />} />;
}
export default ProductAnalysis;
