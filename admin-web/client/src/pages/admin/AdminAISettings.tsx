// November production behavior recovered into buildable source.
import { ExternalLink } from "lucide-react";
import { ko as koRecovered } from "date-fns/locale";
import { formatDistanceToNow } from "date-fns";
import { Clock } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { TriangleAlert } from "lucide-react";
import { Send } from "lucide-react";
import { FlaskConical } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { ChartColumn } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { ko } from "date-fns/locale";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { CardContent } from "@/components/ui/card";
import { CardDescription } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Save } from "lucide-react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useLocation } from "wouter";
function AdminAISettings() {
  const [, Z] = useLocation();
  React.useEffect(() => {
    const s = new URLSearchParams(window.location.search),
      H = s.get("q"),
      Y = s.get("a");
    (H || Y) && (N(H || ""), b(Y || ""), u({
      open: !0
    }), window.history.replaceState({}, "", "/admin/ai-settings"));
  }, []);
  const [I, L] = React.useState(!0),
    [v, P] = React.useState(.7),
    [w, E] = React.useState(""),
    [y, D] = React.useState(""),
    [ee, m] = React.useState(!1),
    {
      data: r,
      isLoading: se,
      refetch: te
    } = trpc.admin.aiSettings.get.useQuery(),
    {
      data: x,
      isLoading: ae,
      refetch: $
    } = trpc.admin.aiSettings.getPendingReviews.useQuery(),
    C = trpc.admin.aiSettings.save.useMutation({
      onSuccess: () => {
        toast.success("AI 자동 답변 설정이 저장되었습니다."), m(!1), te();
      },
      onError: s => {
        toast.error(`저장 실패: ${s.message}`);
      }
    }),
    k = trpc.admin.aiSettings.markReviewed.useMutation({
      onSuccess: () => {
        toast.success("검토 완료 처리되었습니다."), $();
      },
      onError: s => {
        toast.error(`처리 실패: ${s.message}`);
      }
    }),
    [ne, u] = React.useState({
      open: !1
    }),
    [q, N] = React.useState(""),
    [F, b] = React.useState(""),
    [B, ie] = React.useState("other"),
    [V, J] = React.useState(""),
    {
      data: t,
      isLoading: K,
      refetch: ce
    } = trpc.admin.aiSettings.getStats.useQuery(),
    [M, de] = React.useState(""),
    [g, le] = React.useState(null),
    Q = trpc.admin.aiSettings.test.useMutation({
      onSuccess: s => {
        le(s);
      },
      onError: s => {
        toast.error(`테스트 실패: ${s.message}`);
      }
    }),
    R = trpc.admin.aiSettings.saveAsFAQ.useMutation({
      onSuccess: () => {
        toast.success("FAQ에 추가되었습니다."), u({
          open: !1
        }), N(""), b(""), J("");
      },
      onError: s => {
        toast.error(`FAQ 저장 실패: ${s.message}`);
      }
    });
  React.useEffect(() => {
    r && (L(r.enabled), P(r.confidenceThreshold), E(r.systemPrompt), D(r.cannotAnswerMessage), m(!1));
  }, [r]);
  const me = () => {
      C.mutate({
        enabled: I,
        confidenceThreshold: v,
        systemPrompt: w,
        cannotAnswerMessage: y
      });
    },
    re = s => {
      N(s.inquiryTitle || ""), b(s.content.replace(/\n\n---\n\*.+\*$/, "").trim()), u({
        open: !0,
        commentId: s.commentId,
        inquiryTitle: s.inquiryTitle || "",
        content: s.content
      });
    },
    U = t && t.totalInquiries > 0 ? Math.round(t.aiAnswered / t.totalInquiries * 100) : 0,
    _ = t && t.aiAnswered > 0 ? Math.round(t.reviewed / t.aiAnswered * 100) : 0;
  return <AdminLayout children={<div className={"p-6 max-w-4xl mx-auto space-y-6"} children={[<div className={"flex items-center justify-between"} children={[<div children={[<h1 className={"text-2xl font-bold text-gray-900 flex items-center gap-2"} children={[<Bot className={"w-6 h-6 text-violet-600"} />, "AI 자동 답변 설정"]} />, <p className={"text-sm text-gray-500 mt-1"} children={"고객 문의에 대한 AI 자동 답변 동작을 설정합니다."} />]} />, <Button onClick={me} disabled={C.isPending || !ee} className={"bg-violet-600 hover:bg-violet-700 text-white"} children={[C.isPending ? <LoaderCircle className={"w-4 h-4 mr-2 animate-spin"} /> : <Save className={"w-4 h-4 mr-2"} />, "설정 저장"]} />]} />, se ? <div className={"flex items-center justify-center py-12"} children={<LoaderCircle className={"w-6 h-6 animate-spin text-violet-600"} />} /> : <jsxRuntime.Fragment children={[<Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"기본 설정"} />, <CardDescription children={"AI 자동 답변 활성화 및 답변 기준을 설정합니다."} />]} />, <CardContent className={"space-y-6"} children={[<div className={"flex items-center justify-between p-4 bg-gray-50 rounded-lg"} children={[<div children={[<Label className={"text-sm font-semibold"} children={"AI 자동 답변 활성화"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"비활성화 시 모든 문의는 담당자가 직접 답변해야 합니다."} />]} />, <div className={"flex items-center gap-3"} children={[<Badge variant={I ? "default" : "secondary"} className={I ? "bg-emerald-100 text-emerald-700 border-emerald-200" : ""} children={I ? "활성화" : "비활성화"} />, <Switch checked={I} onCheckedChange={s => {
    L(s), m(!0);
  }} />]} />]} />, <div className={"space-y-3"} children={[<div className={"flex items-center justify-between"} children={[<Label className={"text-sm font-semibold"} children={"자동 답변 확신도 임계값"} />, <span className={"text-sm font-bold text-violet-600"} children={[Math.round(v * 100), "%"]} />]} />, <Slider min={0} max={1} step={.05} value={[v]} onValueChange={([s]) => {
    P(s), m(!0);
  }} className={"w-full"} />, <div className={"flex justify-between text-xs text-gray-400"} children={[<span children={"0% (모두 자동 답변)"} />, <span children={"100% (거의 자동 답변 안 함)"} />]} />, <div className={"flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-700"} children={[<ko className={"w-3.5 h-3.5 mt-0.5 flex-shrink-0"} />, <span children={["AI가 이 확신도 이상일 때만 자동 답변합니다. 미만이면 담당자 확인 안내 메시지가 자동 등록됩니다. 권장값: ", <strong children={"70%"} />]} />]} />]} />]} />]} />, <Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"AI 시스템 프롬프트"} />, <CardDescription children={"AI가 답변을 생성할 때 사용하는 기본 지침입니다. 쇼핑몰 정보, 답변 스타일 등을 설정하세요."} />]} />, <CardContent children={[<Textarea value={w} onChange={s => {
    E(s.target.value), m(!0);
  }} rows={12} className={"font-mono text-xs resize-none"} placeholder={"AI 시스템 프롬프트를 입력하세요..."} />, <p className={"text-xs text-gray-400 mt-2 text-right"} children={[w.length, "자"]} />]} />]} />, <Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"담당자 확인 안내 메시지"} />, <CardDescription children={"AI가 답변하기 어려운 문의에 자동으로 등록되는 안내 메시지입니다."} />]} />, <CardContent children={[<Textarea value={y} onChange={s => {
    D(s.target.value), m(!0);
  }} rows={8} className={"text-sm resize-none"} placeholder={"담당자 안내 메시지를 입력하세요..."} />, <p className={"text-xs text-gray-400 mt-2 text-right"} children={[y.length, "자"]} />]} />]} />]} />, <Card children={[<CardHeader children={<div className={"flex items-center justify-between"} children={[<div children={[<CardTitle className={"text-base flex items-center gap-2"} children={[<ChartColumn className={"w-4 h-4 text-violet-600"} />, "AI 자동 답변 통계"]} />, <CardDescription children={"AI 자동 답변 운영 현황을 확인합니다."} />]} />, <Button variant={"ghost"} size={"sm"} onClick={() => ce()} children={<RefreshCw className={"w-3.5 h-3.5"} />} />]} />} />, <CardContent children={[K ? <div className={"flex items-center justify-center py-8"} children={<LoaderCircle className={"w-5 h-5 animate-spin text-gray-400"} />} /> : <div className={"grid grid-cols-2 md:grid-cols-5 gap-4"} children={[<div className={"bg-gray-50 rounded-lg p-4 text-center"} children={[<p className={"text-2xl font-bold text-gray-900"} children={t?.totalInquiries ?? 0} />, <p className={"text-xs text-gray-500 mt-1"} children={"전체 문의"} />]} />, <div className={"bg-violet-50 rounded-lg p-4 text-center"} children={[<p className={"text-2xl font-bold text-violet-700"} children={t?.aiAnswered ?? 0} />, <p className={"text-xs text-violet-600 mt-1"} children={"AI 자동 답변"} />]} />, <div className={"bg-amber-50 rounded-lg p-4 text-center"} children={[<p className={"text-2xl font-bold text-amber-700"} children={t?.pendingReview ?? 0} />, <p className={"text-xs text-amber-600 mt-1"} children={"검토 필요"} />]} />, <div className={"bg-emerald-50 rounded-lg p-4 text-center"} children={[<p className={"text-2xl font-bold text-emerald-700"} children={t?.reviewed ?? 0} />, <p className={"text-xs text-emerald-600 mt-1"} children={"검토 완료"} />]} />, <div className={"bg-blue-50 rounded-lg p-4 text-center"} children={[<p className={"text-2xl font-bold text-blue-700"} children={t?.faqSaved ?? 0} />, <p className={"text-xs text-blue-600 mt-1"} children={"FAQ 등록"} />]} />]} />, !K && t && <div className={"mt-4 grid grid-cols-2 gap-4"} children={[<div className={"flex items-center gap-3 p-3 bg-gray-50 rounded-lg"} children={[<TrendingUp className={"w-4 h-4 text-violet-600"} />, <div children={[<p className={"text-xs text-gray-500"} children={"AI 자동 답변 비율"} />, <p className={"text-sm font-bold text-violet-700"} children={[U, "%"]} />]} />, <div className={"flex-1 bg-gray-200 rounded-full h-2 ml-auto"} children={<div className={"bg-violet-500 h-2 rounded-full transition-all"} style={{
    width: `${U}%`
  }} />} />]} />, <div className={"flex items-center gap-3 p-3 bg-gray-50 rounded-lg"} children={[<CircleCheck className={"w-4 h-4 text-emerald-600"} />, <div children={[<p className={"text-xs text-gray-500"} children={"검토 완료율"} />, <p className={"text-sm font-bold text-emerald-700"} children={[_, "%"]} />]} />, <div className={"flex-1 bg-gray-200 rounded-full h-2 ml-auto"} children={<div className={"bg-emerald-500 h-2 rounded-full transition-all"} style={{
    width: `${_}%`
  }} />} />]} />]} />]} />]} />, <Card children={[<CardHeader children={[<CardTitle className={"text-base flex items-center gap-2"} children={[<FlaskConical className={"w-4 h-4 text-blue-600"} />, "AI 답변 테스트"]} />, <CardDescription children={"가상 문의를 입력하여 현재 AI 설정으로 어떤 답변이 생성되는지 미리 확인합니다."} />]} />, <CardContent className={"space-y-4"} children={[<div className={"space-y-2"} children={[<Label className={"text-sm font-semibold"} children={"테스트 문의 내용"} />, <Textarea value={M} onChange={s => de(s.target.value)} rows={4} className={"resize-none text-sm"} placeholder={"예: 배송은 얼마나 걸리나요? / 반품은 어떻게 하나요?"} />]} />, <Button onClick={() => Q.mutate({
    question: M
  })} disabled={Q.isPending || !M.trim()} className={"bg-blue-600 hover:bg-blue-700 text-white"} children={[Q.isPending ? <LoaderCircle className={"w-4 h-4 mr-2 animate-spin"} /> : <Send className={"w-4 h-4 mr-2"} />, "AI 답변 테스트"]} />, g && <div className={`rounded-lg border p-4 space-y-3 ${g.canAnswer ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`} children={[<div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={g.canAnswer ? <jsxRuntime.Fragment children={[<CircleCheck className={"w-4 h-4 text-emerald-600"} />, <span className={"text-sm font-semibold text-emerald-700"} children={"자동 답변 가능"} />]} /> : <jsxRuntime.Fragment children={[<TriangleAlert className={"w-4 h-4 text-amber-600"} />, <span className={"text-sm font-semibold text-amber-700"} children={"담당자 안내 메시지 발송"} />]} />} />, <Badge variant={"outline"} className={g.canAnswer ? "border-emerald-300 text-emerald-700" : "border-amber-300 text-amber-700"} children={["확신도 ", Math.round(g.confidence * 100), "%"]} />]} />, <div className={"bg-white rounded-md border border-gray-200 p-3"} children={[<p className={"text-xs text-gray-500 mb-1 font-semibold"} children={"AI 생성 답변:"} />, <p className={"text-sm text-gray-800 whitespace-pre-wrap"} children={g.reply} />]} />]} />]} />]} />, <Card children={[<CardHeader children={<div className={"flex items-center justify-between"} children={[<div children={[<CardTitle className={"text-base flex items-center gap-2"} children={[<TriangleAlert className={"w-4 h-4 text-amber-500"} />, "AI 자동 답변 검토 목록", x && x.length > 0 && <Badge className={"bg-red-100 text-red-700 border-red-200 text-xs"} children={[x.length, "건"]} />]} />, <CardDescription children={"AI가 자동으로 답변한 문의입니다. 내용을 확인하고 검토 완료 처리하세요."} />]} />, <Button variant={"ghost"} size={"sm"} onClick={() => $()} children={<RefreshCw className={"w-3.5 h-3.5"} />} />]} />} />, <CardContent children={ae ? <div className={"flex items-center justify-center py-8"} children={<LoaderCircle className={"w-5 h-5 animate-spin text-gray-400"} />} /> : !x || x.length === 0 ? <div className={"text-center py-8 text-gray-400"} children={[<CircleCheck className={"w-10 h-10 mx-auto mb-2 text-emerald-300"} />, <p className={"text-sm"} children={"검토 필요한 AI 답변이 없습니다."} />]} /> : <div className={"space-y-3"} children={x.map(s => <div className={"border border-amber-200 bg-amber-50 rounded-lg p-4 space-y-3"} children={[<div className={"flex items-start justify-between gap-2"} children={<div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 mb-1"} children={[<MessageSquare className={"w-3.5 h-3.5 text-amber-600 flex-shrink-0"} />, <span className={"text-sm font-semibold text-gray-800 truncate"} children={s.inquiryTitle || "제목 없음"} />, <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-100 text-violet-700 border border-violet-200 flex-shrink-0"} children={[<Bot className={"w-2.5 h-2.5"} />, "AI自動回答"]} />]} />, <p className={"text-xs text-gray-600 line-clamp-3 whitespace-pre-wrap"} children={s.content} />, <p className={"text-xs text-gray-400 mt-1 flex items-center gap-1"} children={[<Clock className={"w-3 h-3"} />, s.createdAt ? formatDistanceToNow(new Date(s.createdAt), {
    addSuffix: !0,
    locale: koRecovered
  }) : ""]} />]} />} />, <div className={"flex items-center gap-2 flex-wrap"} children={[<Button size={"sm"} variant={"outline"} className={"h-7 text-xs px-3 border-violet-200 text-violet-700 hover:bg-violet-50"} onClick={() => Z("/admin/inquiries")} children={[<ExternalLink className={"w-3 h-3 mr-1"} />, "문의 보기"]} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs px-3 border-emerald-200 text-emerald-700 hover:bg-emerald-50"} onClick={() => re({
    commentId: s.commentId,
    inquiryTitle: s.inquiryTitle,
    content: s.content
  })} children={[<ko className={"w-3 h-3 mr-1"} />, "FAQ로 저장"]} />, <Button size={"sm"} className={"h-7 text-xs px-3 bg-emerald-600 hover:bg-emerald-700 text-white"} onClick={() => k.mutate({
    commentId: s.commentId
  })} disabled={k.isPending} children={[k.isPending ? <LoaderCircle className={"w-3 h-3 mr-1 animate-spin"} /> : <CircleCheck className={"w-3 h-3 mr-1"} />, "검토 완료"]} />]} />]} key={s.commentId} />)} />} />]} />, ne.open && <div className={"fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"} children={<div className={"bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 space-y-4"} children={[<div className={"flex items-center gap-2"} children={[<ko className={"w-5 h-5 text-emerald-600"} />, <h2 className={"text-base font-bold"} children={"FAQ로 저장"} />]} />, <p className={"text-xs text-gray-500"} children={"이 답변을 챗봇 FAQ에 추가하면 유사한 문의에 더 정확하게 자동 답변할 수 있습니다."} />, <div className={"space-y-3"} children={[<div children={[<Label className={"text-xs font-semibold"} children={"질문 (일본어)"} />, <Textarea value={q} onChange={s => N(s.target.value)} rows={2} className={"mt-1 text-sm resize-none"} placeholder={"FAQ 질문을 입력하세요..."} />]} />, <div children={[<Label className={"text-xs font-semibold"} children={"답변 (일본어)"} />, <Textarea value={F} onChange={s => b(s.target.value)} rows={5} className={"mt-1 text-sm resize-none"} placeholder={"FAQ 답변을 입력하세요..."} />]} />, <div className={"grid grid-cols-2 gap-3"} children={[<div children={[<Label className={"text-xs font-semibold"} children={"카테고리"} />, <select value={B} onChange={s => ie(s.target.value)} className={"mt-1 w-full text-sm border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-500"} children={[<option value={"product"} children={"상품"} />, <option value={"order_shipping"} children={"주문/배송"} />, <option value={"payment"} children={"결제"} />, <option value={"member_points"} children={"회원/포인트"} />, <option value={"other"} children={"기타"} />]} />]} />, <div children={[<Label className={"text-xs font-semibold"} children={"키워드 (쉼표 구분)"} />, <input type={"text"} value={V} onChange={s => J(s.target.value)} className={"mt-1 w-full text-sm border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-500"} placeholder={"배송, 추적, 운송장..."} />]} />]} />]} />, <div className={"flex justify-end gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => u({
    open: !1
  })} children={"취소"} />, <Button size={"sm"} className={"bg-emerald-600 hover:bg-emerald-700 text-white"} onClick={() => R.mutate({
    questionJa: q,
    answerJa: F,
    category: B,
    keywords: V || void 0
  })} disabled={R.isPending || !q.trim() || !F.trim()} children={[R.isPending ? <LoaderCircle className={"w-3.5 h-3.5 mr-1 animate-spin"} /> : <Save className={"w-3.5 h-3.5 mr-1"} />, "FAQ 저장"]} />]} />]} />} />]} />} />;
}
export default AdminAISettings;
