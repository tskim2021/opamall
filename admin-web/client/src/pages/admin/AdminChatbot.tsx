// November production behavior recovered into buildable source.
import { CardDescription } from "@/components/ui/card";
import { Save } from "lucide-react";
import { DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";
import { SquarePen } from "lucide-react";
import { Plus } from "lucide-react";
import { DialogDescription } from "@/components/ui/dialog";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { toast } from "sonner";
import React from "react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { Users } from "lucide-react";
import { Clock } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { TabsContent } from "@/components/ui/tabs";
import { ShieldBan } from "lucide-react";
import { Settings } from "lucide-react";
import { CircleHelp } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { ChartColumn } from "lucide-react";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import { Bot } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
function DashboardTab() {
  const {
    data: e,
    isLoading: x
  } = trpc.adminChatbot.getStats.useQuery(void 0, {
    refetchInterval: 12e4
  });
  if (x) return <div className={"grid grid-cols-3 gap-4"} children={[1, 2, 3, 4, 5, 6].map(i => <Card className={"animate-pulse"} children={<CardContent className={"p-6"} children={[<div className={"h-4 bg-gray-200 rounded w-1/2 mb-2"} />, <div className={"h-8 bg-gray-200 rounded w-1/3"} />]} />} key={i} />)} />;
  const b = [{
    label: "전체 대화",
    value: e?.totalConversations ?? 0,
    icon: <MessageSquare className={"w-5 h-5"} />,
    color: "text-blue-600 bg-blue-50"
  }, {
    label: "오늘 대화",
    value: e?.todayConversations ?? 0,
    icon: <Clock className={"w-5 h-5"} />,
    color: "text-green-600 bg-green-50"
  }, {
    label: "활성 대화",
    value: e?.activeConversations ?? 0,
    icon: <Users className={"w-5 h-5"} />,
    color: "text-orange-600 bg-orange-50"
  }, {
    label: "전체 메시지",
    value: e?.totalMessages ?? 0,
    icon: <MessageSquare className={"w-5 h-5"} />,
    color: "text-purple-600 bg-purple-50"
  }, {
    label: "FAQ 매칭 수",
    value: e?.totalFaqMatches ?? 0,
    icon: <CircleHelp className={"w-5 h-5"} />,
    color: "text-pink-600 bg-pink-50"
  }, {
    label: "평균 메시지/대화",
    value: e?.avgMessagesPerConversation ?? 0,
    icon: <TrendingUp className={"w-5 h-5"} />,
    color: "text-indigo-600 bg-indigo-50"
  }];
  return <div className={"space-y-6"} children={[<div className={"grid grid-cols-3 gap-4"} children={b.map(i => <Card children={<CardContent className={"p-6"} children={<div className={"flex items-center justify-between"} children={[<div children={[<p className={"text-sm text-muted-foreground"} children={i.label} />, <p className={"text-xl font-bold mt-1"} children={i.value} />]} />, <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${i.color}`} children={i.icon} />]} />} />} key={i.label} />)} />, <Card children={[<CardHeader children={<CardTitle className={"text-base"} children={"챗봇 운영 안내"} />} />, <CardContent className={"text-sm text-muted-foreground space-y-2"} children={[<p children={"FAQ를 등록하면 LLM 호출 없이 즉시 응답하여 비용을 절감할 수 있습니다."} />, <p children={"차단 키워드를 등록하면 부적절한 질문을 자동으로 필터링합니다."} />, <p children={"설정 탭에서 챗봇 활성화/비활성화, 시스템 프롬프트 커스터마이징이 가능합니다."} />]} />]} />]} />;
}
function ConversationsTab() {
  const [e, x] = React.useState(null),
    [b, i] = React.useState("all"),
    [n, d] = React.useState(0),
    p = 20,
    {
      data: h,
      isLoading: j,
      refetch: A
    } = trpc.adminChatbot.getConversations.useQuery({
      limit: p,
      offset: n * p,
      status: b === "all" ? void 0 : b
    }),
    {
      data: c,
      isLoading: f
    } = trpc.adminChatbot.getMessages.useQuery({
      conversationId: e
    }, {
      enabled: !!e
    }),
    S = trpc.adminChatbot.endConversation.useMutation({
      onSuccess: () => {
        toast.success("대화가 종료되었습니다"), A();
      }
    });
  return <div className={"space-y-4"} children={[<div className={"flex items-center gap-4"} children={[<Select value={b} onValueChange={i} children={[<SelectTrigger className={"w-40"} children={<SelectValue placeholder={"상태 필터"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체"} />, <SelectItem value={"active"} children={"활성"} />, <SelectItem value={"ended"} children={"종료"} />]} />]} />, <Button variant={"outline"} size={"sm"} onClick={() => A()} children={[<RefreshCw className={"w-4 h-4 mr-1"} />, " 새로고침"]} />, <span className={"text-sm text-muted-foreground ml-auto"} children={["총 ", h?.total ?? 0, "건"]} />]} />, <div className={"border rounded-lg overflow-hidden"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50 border-b"} children={<tr children={[<th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"ID"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"세션"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"페이지"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"메시지"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"FAQ 매칭"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"상태"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"시작 시간"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"액션"} />]} />} />, <tbody children={j ? <tr children={<td colSpan={8} className={"text-center py-8 text-muted-foreground"} children={"로딩 중..."} />} /> : (h?.conversations ?? []).length === 0 ? <tr children={<td colSpan={8} className={"text-center py-8 text-muted-foreground"} children={"대화 기록이 없습니다"} />} /> : (h?.conversations ?? []).map(s => <tr className={"border-b hover:bg-gray-50"} children={[<td className={"px-3 py-2"} children={s.id} />, <td className={"px-3 py-2 font-mono text-xs truncate max-w-[120px]"} children={s.sessionId} />, <td className={"px-3 py-2"} children={s.pageContext || "-"} />, <td className={"px-3 py-2 text-center text-xs"} children={s.messageCount} />, <td className={"px-3 py-2 text-center text-xs"} children={s.faqMatchCount} />, <td className={"px-3 py-2 text-center text-xs"} children={<Badge variant={s.status === "active" ? "default" : "secondary"} children={s.status === "active" ? "활성" : "종료"} />} />, <td className={"px-3 py-2 text-xs"} children={new Date(s.startedAt).toLocaleString("ko-KR")} />, <td className={"px-3 py-2 text-center text-xs"} children={<div className={"flex items-center justify-center gap-1"} children={[<Button variant={"ghost"} size={"sm"} onClick={() => x(s.id)} children={<Eye className={"w-4 h-4"} />} />, s.status === "active" && <Button variant={"ghost"} size={"sm"} onClick={() => S.mutate({
    conversationId: s.id
  })} children={<ShieldBan className={"w-4 h-4 text-red-500"} />} />]} />} />]} key={s.id} />)} />]} />} />, (h?.total ?? 0) > p && <div className={"flex items-center justify-center gap-2"} children={[<Button variant={"outline"} size={"sm"} disabled={n === 0} onClick={() => d(s => s - 1)} children={"이전"} />, <span className={"text-sm text-muted-foreground"} children={[n + 1, " / ", Math.ceil((h?.total ?? 0) / p)]} />, <Button variant={"outline"} size={"sm"} disabled={(n + 1) * p >= (h?.total ?? 0)} onClick={() => d(s => s + 1)} children={"다음"} />]} />, <Dialog open={!!e} onOpenChange={s => !s && x(null)} children={<DialogContent className={"max-w-2xl max-h-[80vh] overflow-y-auto"} children={[<DialogHeader children={[<DialogTitle children={["대화 기록 #", e]} />, <DialogDescription children={"대화 내용을 확인합니다"} />]} />, <div className={"space-y-3 mt-4"} children={f ? <p className={"text-center text-muted-foreground py-4"} children={"로딩 중..."} /> : (c ?? []).length === 0 ? <p className={"text-center text-muted-foreground py-4"} children={"메시지가 없습니다"} /> : (c ?? []).map(s => <div className={`flex ${s.role === "user" ? "justify-end" : "justify-start"}`} children={<div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${s.role === "user" ? "bg-blue-100 text-blue-900" : "bg-gray-100 text-gray-900"}`} children={[<div className={"flex items-center gap-2 mb-1"} children={[<Badge variant={"outline"} className={"text-[10px]"} children={s.role === "user" ? "고객" : "AI"} />, s.isFaqMatch === 1 && <Badge variant={"secondary"} className={"text-[10px]"} children={"FAQ"} />, <span className={"text-[10px] text-muted-foreground"} children={new Date(s.createdAt).toLocaleTimeString("ko-KR")} />]} />, <p className={"whitespace-pre-wrap"} children={s.content} />]} />} key={s.id} />)} />]} />} />]} />;
}
function FaqTab() {
  const [e, x] = React.useState(null),
    [b, i] = React.useState(!1),
    [n, d] = React.useState({
      questionJa: "",
      questionKo: "",
      answerJa: "",
      answerKo: "",
      category: "other",
      keywords: "",
      sortOrder: 0,
      isActive: 1
    }),
    {
      data: p,
      isLoading: h,
      refetch: j
    } = trpc.adminChatbot.getFaqs.useQuery(),
    A = trpc.useUtils(),
    c = trpc.adminChatbot.createFaq.useMutation({
      onSuccess: () => {
        toast.success("FAQ가 등록되었습니다"), i(!1), s(), A.adminChatbot.getFaqs.invalidate();
      },
      onError: a => toast.error(a.message)
    }),
    f = trpc.adminChatbot.updateFaq.useMutation({
      onSuccess: () => {
        toast.success("FAQ가 수정되었습니다"), x(null), s(), A.adminChatbot.getFaqs.invalidate();
      },
      onError: a => toast.error(a.message)
    }),
    S = trpc.adminChatbot.deleteFaq.useMutation({
      onSuccess: () => {
        toast.success("FAQ가 삭제되었습니다"), A.adminChatbot.getFaqs.invalidate();
      },
      onError: a => toast.error(a.message)
    }),
    s = () => {
      d({
        questionJa: "",
        questionKo: "",
        answerJa: "",
        answerKo: "",
        category: "other",
        keywords: "",
        sortOrder: 0,
        isActive: 1
      });
    },
    l = a => {
      x(a), d({
        questionJa: a.questionJa || "",
        questionKo: a.questionKo || "",
        answerJa: a.answerJa || "",
        answerKo: a.answerKo || "",
        category: a.category || "other",
        keywords: a.keywords || "",
        sortOrder: a.sortOrder || 0,
        isActive: a.isActive ?? 1
      });
    },
    M = () => {
      e ? f.mutate({
        id: Number(e.id),
        ...n
      }) : c.mutate(n);
    },
    T = {
      product: "상품",
      order_shipping: "주문/배송",
      payment: "결제",
      member_points: "회원/포인트",
      other: "기타"
    },
    X = {
      product: "bg-blue-100 text-blue-800",
      order_shipping: "bg-green-100 text-green-800",
      payment: "bg-yellow-100 text-yellow-800",
      member_points: "bg-purple-100 text-purple-800",
      other: "bg-gray-100 text-gray-800"
    };
  return <div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={[<p className={"text-sm text-muted-foreground"} children={["FAQ를 등록하면 LLM 호출 없이 즉시 응답하여 비용을 절감합니다. (총 ", p?.length ?? 0, "건)"]} />, <Button onClick={() => {
    s(), i(!0);
  }} children={[<Plus className={"w-4 h-4 mr-1"} />, " FAQ 추가"]} />]} />, <div className={"border rounded-lg overflow-hidden"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50 border-b"} children={<tr children={[<th className={"text-left px-4 py-3 font-medium w-8"} children={"ID"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"질문 (일본어)"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"카테고리"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"매칭 수"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"활성"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"순서"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"액션"} />]} />} />, <tbody children={h ? <tr children={<td colSpan={7} className={"text-center py-8 text-muted-foreground"} children={"로딩 중..."} />} /> : (p ?? []).length === 0 ? <tr children={<td colSpan={7} className={"text-center py-8 text-muted-foreground"} children={"등록된 FAQ가 없습니다"} />} /> : (p ?? []).map(a => <tr className={"border-b hover:bg-gray-50"} children={[<td className={"px-3 py-2"} children={a.id} />, <td className={"px-4 py-3 max-w-[300px] truncate"} children={a.questionJa || a.questionKo || "-"} />, <td className={"px-3 py-2"} children={<Badge className={X[a.category] || "bg-gray-100"} variant={"secondary"} children={T[a.category] || a.category} />} />, <td className={"px-3 py-2 text-center text-xs"} children={a.matchCount} />, <td className={"px-3 py-2 text-center text-xs"} children={<Badge variant={a.isActive ? "default" : "secondary"} children={a.isActive ? "활성" : "비활성"} />} />, <td className={"px-3 py-2 text-center text-xs"} children={a.sortOrder} />, <td className={"px-3 py-2 text-center text-xs"} children={<div className={"flex items-center justify-center gap-1"} children={[<Button variant={"ghost"} size={"sm"} onClick={() => l(a)} children={<SquarePen className={"w-4 h-4"} />} />, <Button variant={"ghost"} size={"sm"} onClick={() => {
    confirm("정말 삭제하시겠습니까?") && S.mutate({
      id: a.id
    });
  }} children={<Trash2 className={"w-4 h-4 text-red-500"} />} />]} />} />]} key={a.id} />)} />]} />} />, <Dialog open={b || !!e} onOpenChange={a => {
    a || (i(!1), x(null), s());
  }} children={<DialogContent className={"max-w-2xl max-h-[85vh] overflow-y-auto"} children={[<DialogHeader children={[<DialogTitle children={e ? "FAQ 수정" : "FAQ 추가"} />, <DialogDescription children={"자주 묻는 질문과 답변을 등록합니다"} />]} />, <div className={"space-y-4 mt-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label children={"카테고리"} />, <Select value={n.category} onValueChange={a => d(o => ({
    ...o,
    category: a
  }))} children={[<SelectTrigger children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"product"} children={"상품"} />, <SelectItem value={"order_shipping"} children={"주문/배송"} />, <SelectItem value={"payment"} children={"결제"} />, <SelectItem value={"member_points"} children={"회원/포인트"} />, <SelectItem value={"other"} children={"기타"} />]} />]} />]} />, <div className={"grid grid-cols-2 gap-2"} children={[<div children={[<Label children={"정렬 순서"} />, <Input type={"number"} value={n.sortOrder} onChange={a => d(o => ({
    ...o,
    sortOrder: parseInt(a.target.value) || 0
  }))} />]} />, <div className={"flex items-end gap-2"} children={[<Label children={"활성"} />, <Switch checked={n.isActive === 1} onCheckedChange={a => d(o => ({
    ...o,
    isActive: a ? 1 : 0
  }))} />]} />]} />]} />, <div children={[<Label children={"질문 (일본어)"} />, <Input value={n.questionJa} onChange={a => d(o => ({
    ...o,
    questionJa: a.target.value
  }))} placeholder={"일본어 질문 입력"} />]} />, <div children={[<Label children={"질문 (한국어)"} />, <Input value={n.questionKo} onChange={a => d(o => ({
    ...o,
    questionKo: a.target.value
  }))} placeholder={"예: 배송비는 얼마인가요?"} />]} />, <div children={[<Label children={"답변 (일본어)"} />, <Textarea value={n.answerJa} onChange={a => d(o => ({
    ...o,
    answerJa: a.target.value
  }))} placeholder={"일본어 답변 입력"} rows={3} />]} />, <div children={[<Label children={"답변 (한국어)"} />, <Textarea value={n.answerKo} onChange={a => d(o => ({
    ...o,
    answerKo: a.target.value
  }))} placeholder={"예: 5,000엔 이상 주문 시 무료배송입니다."} rows={3} />]} />, <div children={[<Label children={"키워드 (쉼표 구분)"} />, <Input value={n.keywords} onChange={a => d(o => ({
    ...o,
    keywords: a.target.value
  }))} placeholder={"배송비,배송,shipping,배송비"} />, <p className={"text-xs text-muted-foreground mt-1"} children={"사용자 질문에 이 키워드가 포함되면 FAQ로 매칭됩니다"} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => {
    i(!1), x(null), s();
  }} children={"취소"} />, <Button onClick={M} disabled={c.isPending || f.isPending} children={[<Save className={"w-4 h-4 mr-1"} />, " ", e ? "수정" : "등록"]} />]} />]} />} />]} />;
}
function SettingsTab() {
  const {
      data: e,
      isLoading: x,
      refetch: b
    } = trpc.adminChatbot.getSettings.useQuery(),
    i = trpc.adminChatbot.updateSetting.useMutation({
      onSuccess: () => {
        toast.success("설정이 저장되었습니다"), b();
      },
      onError: l => toast.error(l.message)
    }),
    n = (l, M = "") => e?.find(T => T.key === l)?.value ?? M,
    [d, p] = React.useState(null),
    [h, j] = React.useState(""),
    [A, c] = React.useState(""),
    [f, S] = React.useState("");
  e && d === null && (p(n("CHATBOT_ENABLED", "true") !== "false"), j(n("SYSTEM_PROMPT", "")), c(n("WELCOME_MESSAGE", "안녕하세요! ココくすり 쇼핑을 지원합니다. 편하게 질문해 주세요.")), S(n("MAX_TOKENS", "500")));
  const s = (l, M, T) => {
    i.mutate({
      key: l,
      value: M,
      description: T
    });
  };
  return x ? <div className={"text-center py-8 text-muted-foreground"} children={"로딩 중..."} /> : <div className={"space-y-6 max-w-2xl"} children={[<Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"챗봇 활성화"} />, <CardDescription children={"챗봇을 활성화하거나 비활성화합니다"} />]} />, <CardContent children={<div className={"flex items-center gap-4"} children={[<Switch checked={d ?? !0} onCheckedChange={l => {
    p(l), s("CHATBOT_ENABLED", l ? "true" : "false", "챗봇 활성화 여부");
  }} />, <span className={"text-sm"} children={d ? "활성화됨" : "비활성화됨"} />]} />} />]} />, <Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"환영 메시지"} />, <CardDescription children={"챗봇 창을 열었을 때 표시되는 환영 메시지입니다"} />]} />, <CardContent className={"space-y-3"} children={[<Textarea value={A} onChange={l => c(l.target.value)} rows={3} placeholder={"안녕하세요! ココくすり 쇼핑을 지원합니다."} />, <Button size={"sm"} onClick={() => s("WELCOME_MESSAGE", A, "챗봇 환영 메시지")} disabled={i.isPending} children={[<Save className={"w-4 h-4 mr-1"} />, " 저장"]} />]} />]} />, <Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"시스템 프롬프트"} />, <CardDescription children={"AI 챗봇의 성격과 응답 스타일을 정의합니다. 비워두면 기본 프롬프트가 사용됩니다."} />]} />, <CardContent className={"space-y-3"} children={[<Textarea value={h} onChange={l => j(l.target.value)} rows={8} placeholder={"당신은 ココくすり의 AI 고객 지원 어시스턴트입니다..."} />, <Button size={"sm"} onClick={() => s("SYSTEM_PROMPT", h, "AI 시스템 프롬프트")} disabled={i.isPending} children={[<Save className={"w-4 h-4 mr-1"} />, " 저장"]} />]} />]} />, <Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"최대 토큰 수"} />, <CardDescription children={"AI 응답의 최대 길이를 설정합니다 (기본값: 500)"} />]} />, <CardContent className={"space-y-3"} children={[<Input type={"number"} value={f} onChange={l => S(l.target.value)} placeholder={"500"} className={"w-40"} />, <Button size={"sm"} onClick={() => s("MAX_TOKENS", f, "AI 응답 최대 토큰 수")} disabled={i.isPending} children={[<Save className={"w-4 h-4 mr-1"} />, " 저장"]} />]} />]} />]} />;
}
function BlockedKeywordsTab() {
  const [e, x] = React.useState(""),
    [b, i] = React.useState(""),
    {
      data: n,
      isLoading: d,
      refetch: p
    } = trpc.adminChatbot.getBlockedKeywords.useQuery(),
    h = trpc.useUtils(),
    j = trpc.adminChatbot.addBlockedKeyword.useMutation({
      onSuccess: () => {
        toast.success("차단 키워드가 등록되었습니다"), x(""), i(""), h.adminChatbot.getBlockedKeywords.invalidate();
      },
      onError: c => toast.error(c.message)
    }),
    A = trpc.adminChatbot.removeBlockedKeyword.useMutation({
      onSuccess: () => {
        toast.success("차단 키워드가 삭제되었습니다"), h.adminChatbot.getBlockedKeywords.invalidate();
      },
      onError: c => toast.error(c.message)
    });
  return <div className={"space-y-4"} children={[<Card children={[<CardHeader children={[<CardTitle className={"text-base"} children={"차단 키워드 추가"} />, <CardDescription children={"사용자 메시지에 이 키워드가 포함되면 자동으로 차단됩니다"} />]} />, <CardContent children={<div className={"flex gap-3 items-end"} children={[<div className={"flex-1"} children={[<Label children={"키워드"} />, <Input value={e} onChange={c => x(c.target.value)} placeholder={"차단할 키워드 입력"} />]} />, <div className={"flex-1"} children={[<Label children={"사유 (선택)"} />, <Input value={b} onChange={c => i(c.target.value)} placeholder={"차단 사유"} />]} />, <Button onClick={() => j.mutate({
    keyword: e,
    reason: b || void 0
  })} disabled={!e.trim() || j.isPending} children={[<Plus className={"w-4 h-4 mr-1"} />, " 추가"]} />]} />} />]} />, <div className={"border rounded-lg overflow-hidden"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50 border-b"} children={<tr children={[<th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"ID"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"키워드"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"사유"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"등록일"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"액션"} />]} />} />, <tbody children={d ? <tr children={<td colSpan={5} className={"text-center py-8 text-muted-foreground"} children={"로딩 중..."} />} /> : (n ?? []).length === 0 ? <tr children={<td colSpan={5} className={"text-center py-8 text-muted-foreground"} children={"등록된 차단 키워드가 없습니다"} />} /> : (n ?? []).map(c => <tr className={"border-b hover:bg-gray-50"} children={[<td className={"px-3 py-2"} children={c.id} />, <td className={"px-4 py-3 font-medium"} children={c.keyword} />, <td className={"px-4 py-3 text-muted-foreground"} children={c.reason || "-"} />, <td className={"px-3 py-2 text-xs"} children={new Date(c.createdAt).toLocaleDateString("ko-KR")} />, <td className={"px-3 py-2 text-center text-xs"} children={<Button variant={"ghost"} size={"sm"} onClick={() => {
    confirm("정말 삭제하시겠습니까?") && A.mutate({
      id: c.id
    });
  }} children={<Trash2 className={"w-4 h-4 text-red-500"} />} />} />]} key={c.id} />)} />]} />} />]} />;
}
function AdminChatbot() {
  return <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={<div className={"flex items-center gap-2"} children={[<div className={"w-8 h-8 rounded-lg bg-pink-50 flex items-center justify-center"} children={<Bot className={"w-4 h-4 text-pink-600"} />} />, <div children={[<h2 className={"text-xl font-bold"} children={"챗봇 관리"} />, <p className={"text-xs text-muted-foreground"} children={"AI 챗봇 설정, FAQ 관리, 대화 기록 확인"} />]} />]} />} />, <Tabs defaultValue={"dashboard"} className={"space-y-4"} children={[<TabsList className={"grid grid-cols-5 w-full max-w-xl"} children={[<TabsTrigger value={"dashboard"} className={"flex items-center gap-1.5"} children={[<ChartColumn className={"w-3.5 h-3.5"} />, " 대시보드"]} />, <TabsTrigger value={"conversations"} className={"flex items-center gap-1.5"} children={[<MessageSquare className={"w-3.5 h-3.5"} />, " 대화기록"]} />, <TabsTrigger value={"faq"} className={"flex items-center gap-1.5"} children={[<CircleHelp className={"w-3.5 h-3.5"} />, " FAQ"]} />, <TabsTrigger value={"settings"} className={"flex items-center gap-1.5"} children={[<Settings className={"w-3.5 h-3.5"} />, " 설정"]} />, <TabsTrigger value={"blocked"} className={"flex items-center gap-1.5"} children={[<ShieldBan className={"w-3.5 h-3.5"} />, " 차단"]} />]} />, <TabsContent value={"dashboard"} children={<DashboardTab />} />, <TabsContent value={"conversations"} children={<ConversationsTab />} />, <TabsContent value={"faq"} children={<FaqTab />} />, <TabsContent value={"settings"} children={<SettingsTab />} />, <TabsContent value={"blocked"} children={<BlockedKeywordsTab />} />]} />]} />} />;
}
export default AdminChatbot;
