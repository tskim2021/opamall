// November production behavior recovered into buildable source.
import { X as XRecovered } from "lucide-react";
import { DialogFooter } from "@/components/ui/dialog";
import { Eye } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Pencil } from "lucide-react";
import { Plus } from "lucide-react";
import { Download } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Cell } from "recharts";
import { Pie } from "recharts";
import { PieChart } from "recharts";
import { Bar } from "recharts";
import { Legend } from "recharts";
import { Tooltip } from "recharts";
import { YAxis } from "recharts";
import { XAxis } from "recharts";
import { CartesianGrid } from "recharts";
import { BarChart } from "recharts";
import { ResponsiveContainer } from "recharts";
import { Clock } from "lucide-react";
import { FileText } from "lucide-react";
import { ChartNoAxesColumn } from "lucide-react";
import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Users } from "lucide-react";
import { User } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Settings } from "lucide-react";
import { Bell } from "lucide-react";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
const V = [{
    value: "admin",
    label: "관리자 공지"
  }, {
    value: "order",
    label: "주문 알림"
  }, {
    value: "tier",
    label: "등급 알림"
  }, {
    value: "coupon",
    label: "쿠폰 알림"
  }, {
    value: "point",
    label: "포인트 알림"
  }, {
    value: "system",
    label: "시스템 알림"
  }],
  D = {
    order: "주문",
    admin: "공지",
    tier: "등급",
    coupon: "쿠폰",
    point: "포인트",
    review: "리뷰",
    inquiry: "문의",
    system: "시스템"
  },
  Q = {
    order: "bg-blue-100 text-blue-700",
    admin: "bg-purple-100 text-purple-700",
    tier: "bg-yellow-100 text-yellow-700",
    coupon: "bg-green-100 text-green-700",
    point: "bg-orange-100 text-orange-700",
    review: "bg-pink-100 text-pink-700",
    inquiry: "bg-cyan-100 text-cyan-700",
    system: "bg-gray-100 text-gray-700"
  };
function NotificationSendTab() {
  const [n, r] = React.useState({
      userId: "",
      type: "admin",
      title: "",
      message: "",
      link: ""
    }),
    [l, p] = React.useState({
      type: "admin",
      title: "",
      message: "",
      link: ""
    }),
    [M, d] = React.useState(1),
    {
      data: g,
      refetch: t,
      isLoading: c
    } = trpc.notification.adminList.useQuery({
      page: M,
      limit: 20
    }, {
      refetchOnWindowFocus: !1
    }),
    i = trpc.notification.adminSend.useMutation({
      onSuccess: () => {
        toast.success("알림 발송 완료", {
          description: "사용자에게 알림이 발송되었습니다."
        }), r({
          userId: "",
          type: "admin",
          title: "",
          message: "",
          link: ""
        }), t();
      },
      onError: e => toast.error("발송 실패", {
        description: e.message
      })
    }),
    o = trpc.notification.adminBroadcast.useMutation({
      onSuccess: e => {
        toast.success("전체 발송 완료", {
          description: `${e.count}명에게 알림이 발송되었습니다.`
        }), p({
          type: "admin",
          title: "",
          message: "",
          link: ""
        }), t();
      },
      onError: e => toast.error("발송 실패", {
        description: e.message
      })
    }),
    _ = trpc.notification.adminDelete.useMutation({
      onSuccess: () => {
        toast.success("삭제 완료"), t();
      },
      onError: e => toast.error("삭제 실패", {
        description: e.message
      })
    }),
    x = () => {
      if (!n.userId || !n.title || !n.message) {
        toast.error("입력 오류", {
          description: "사용자 ID, 제목, 내용을 모두 입력해주세요."
        });
        return;
      }
      i.mutate({
        userId: parseInt(n.userId),
        type: n.type,
        title: n.title,
        message: n.message,
        link: n.link || void 0
      });
    },
    y = () => {
      if (!l.title || !l.message) {
        toast.error("입력 오류", {
          description: "제목과 내용을 입력해주세요."
        });
        return;
      }
      confirm("전체 사용자에게 알림을 발송하시겠습니까?") && o.mutate({
        type: l.type,
        title: l.title,
        message: l.message,
        link: l.link || void 0
      });
    },
    z = e => new Date(e).toLocaleString("ko-KR", {
      timeZone: "Asia/Tokyo"
    });
  return <div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={[<p className={"text-xs text-muted-foreground"} children={"사용자에게 인앱 알림을 발송하고 관리합니다."} />, <Button variant={"outline"} size={"sm"} onClick={() => t()} children={[<RefreshCw className={"w-4 h-4 mr-2"} />, "새로고침"]} />]} />, <Tabs defaultValue={"send"} children={[<TabsList className={"grid w-full grid-cols-3"} children={[<TabsTrigger value={"send"} children={[<User className={"w-4 h-4 mr-2"} />, "개별 발송"]} />, <TabsTrigger value={"broadcast"} children={[<Users className={"w-4 h-4 mr-2"} />, "전체 발송"]} />, <TabsTrigger value={"history"} children={[<Bell className={"w-4 h-4 mr-2"} />, "발송 이력"]} />]} />, <TabsContent value={"send"} children={<Card children={[<CardHeader children={<CardTitle className={"text-base"} children={"특정 사용자에게 알림 발송"} />} />, <CardContent className={"space-y-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div className={"space-y-1.5"} children={[<Label children={["사용자 ID ", <span className={"text-red-500"} children={"*"} />]} />, <Input type={"number"} placeholder={"사용자 DB ID 입력"} value={n.userId} onChange={e => r(m => ({
    ...m,
    userId: e.target.value
  }))} />, <p className={"text-xs text-gray-400"} children={"고객 목록에서 사용자 ID를 확인하세요"} />]} />, <div className={"space-y-1.5"} children={[<Label children={"알림 유형"} />, <Select value={n.type} onValueChange={e => r(m => ({
    ...m,
    type: e
  }))} children={[<SelectTrigger children={<SelectValue />} />, <SelectContent children={V.map(e => <SelectItem value={e.value} children={e.label} key={e.value} />)} />]} />]} />]} />, <div className={"space-y-1.5"} children={[<Label children={["제목 ", <span className={"text-red-500"} children={"*"} />]} />, <Input placeholder={"알림 제목"} value={n.title} onChange={e => r(m => ({
    ...m,
    title: e.target.value
  }))} maxLength={200} />]} />, <div className={"space-y-1.5"} children={[<Label children={["내용 ", <span className={"text-red-500"} children={"*"} />]} />, <Textarea placeholder={"알림 내용을 입력하세요"} value={n.message} onChange={e => r(m => ({
    ...m,
    message: e.target.value
  }))} rows={3} />]} />, <div className={"space-y-1.5"} children={[<Label children={"링크 (선택)"} />, <Input placeholder={"/mypage/orders/123"} value={n.link} onChange={e => r(m => ({
    ...m,
    link: e.target.value
  }))} />]} />, <Button onClick={x} disabled={i.isPending} className={"w-full bg-purple-600 hover:bg-purple-700"} children={[<Send className={"w-4 h-4 mr-2"} />, i.isPending ? "발송 중..." : "알림 발송"]} />]} />]} />} />, <TabsContent value={"broadcast"} children={<Card children={[<CardHeader children={<CardTitle className={"text-base"} children={"전체 사용자에게 알림 발송 (브로드캐스트)"} />} />, <CardContent className={"space-y-4"} children={[<div className={"p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-700"} children={"⚠️ 전체 발송은 모든 회원에게 알림을 보냅니다. 신중하게 사용하세요."} />, <div className={"space-y-1.5"} children={[<Label children={"알림 유형"} />, <Select value={l.type} onValueChange={e => p(m => ({
    ...m,
    type: e
  }))} children={[<SelectTrigger children={<SelectValue />} />, <SelectContent children={V.map(e => <SelectItem value={e.value} children={e.label} key={e.value} />)} />]} />]} />, <div className={"space-y-1.5"} children={[<Label children={["제목 ", <span className={"text-red-500"} children={"*"} />]} />, <Input placeholder={"알림 제목"} value={l.title} onChange={e => p(m => ({
    ...m,
    title: e.target.value
  }))} maxLength={200} />]} />, <div className={"space-y-1.5"} children={[<Label children={["내용 ", <span className={"text-red-500"} children={"*"} />]} />, <Textarea placeholder={"알림 내용을 입력하세요"} value={l.message} onChange={e => p(m => ({
    ...m,
    message: e.target.value
  }))} rows={3} />]} />, <div className={"space-y-1.5"} children={[<Label children={"링크 (선택)"} />, <Input placeholder={"/sale"} value={l.link} onChange={e => p(m => ({
    ...m,
    link: e.target.value
  }))} />]} />, <Button onClick={y} disabled={o.isPending} className={"w-full bg-red-600 hover:bg-red-700"} children={[<Users className={"w-4 h-4 mr-2"} />, o.isPending ? "발송 중..." : "전체 발송"]} />]} />]} />} />, <TabsContent value={"history"} children={<Card children={[<CardHeader children={<CardTitle className={"text-base"} children={"최근 알림 발송 이력"} />} />, <CardContent children={c ? <div className={"text-center py-8 text-gray-400"} children={"로딩 중..."} /> : g?.notifications?.length ? <div className={"space-y-2"} children={[g.notifications.map(e => <div className={`flex items-start justify-between p-3 rounded-lg border ${e.isRead ? "bg-gray-50" : "bg-white border-purple-200"}`} children={[<div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 mb-1"} children={[<Badge className={`text-xs ${Q[e.type] || "bg-gray-100 text-gray-700"}`} children={V.find(m => m.value === e.type)?.label || e.type} />, <span className={"text-xs text-gray-400"} children={["사용자: ", e.userId]} />, !e.isRead && <span className={"w-2 h-2 rounded-full bg-purple-500 inline-block"} />]} />, <p className={"font-medium text-sm text-gray-900 truncate"} children={e.title} />, <p className={"text-xs text-gray-500 truncate"} children={e.message} />, <p className={"text-xs text-gray-400 mt-1"} children={z(e.createdAt)} />]} />, <Button variant={"ghost"} size={"sm"} className={"text-red-400 hover:text-red-600 ml-2 shrink-0"} onClick={() => _.mutate({
    notificationId: e.id
  })} disabled={_.isPending} children={<Trash2 className={"w-4 h-4"} />} />]} key={e.id} />), <div className={"flex justify-between items-center pt-3"} children={[<Button variant={"outline"} size={"sm"} disabled={M <= 1} onClick={() => d(e => e - 1)} children={"이전"} />, <span className={"text-sm text-gray-500"} children={[M, " / ", Math.ceil((g.total || 0) / 20), " 페이지"]} />, <Button variant={"outline"} size={"sm"} disabled={M >= Math.ceil((g.total || 0) / 20)} onClick={() => d(e => e + 1)} children={"다음"} />]} />]} /> : <div className={"text-center py-8 text-gray-400"} children={[<Bell className={"w-10 h-10 mx-auto mb-2 opacity-30"} />, <p children={"발송된 알림이 없습니다"} />]} />} />]} />} />]} />]} />;
}
const Pa = [{
    eventType: "order_created",
    label: "주문 생성 완료",
    defaultTitle: "ご注文を承りました",
    defaultMessage: "ご注文ありがとうございます。注文番号：{{orderNumber}}"
  }, {
    eventType: "order_cancelled",
    label: "주문 취소 완료",
    defaultTitle: "ご注文がキャンセルされました",
    defaultMessage: "注文番号：{{orderNumber}} がキャンセルされました。"
  }, {
    eventType: "order_refunded",
    label: "환불 처리 완료",
    defaultTitle: "返金処理が完了しました",
    defaultMessage: "注文番号：{{orderNumber}} の返金処理が完了しました。"
  }, {
    eventType: "order_delivered",
    label: "배송 완료",
    defaultTitle: "商品が届きました！",
    defaultMessage: "ご注文の商品が届きました。レビューをお書きください。"
  }, {
    eventType: "review_approved",
    label: "리뷰 승인",
    defaultTitle: "レビューが承認されました",
    defaultMessage: "投稿されたレビューが承認されました。"
  }, {
    eventType: "review_rejected",
    label: "리뷰 반려",
    defaultTitle: "レビューが却下されました",
    defaultMessage: "投稿されたレビューが却下されました。"
  }, {
    eventType: "review_points",
    label: "리뷰 포인트 적립",
    defaultTitle: "レビューポイントが付与されました",
    defaultMessage: "レビュー投稿で{{points}}ポイントが付与されました。"
  }, {
    eventType: "tier_upgrade",
    label: "등급 업그레이드",
    defaultTitle: "会員ランクがアップしました！",
    defaultMessage: "ランクが「{{newTier}}」にアップグレードされました。"
  }, {
    eventType: "tier_downgrade",
    label: "등급 다운그레이드",
    defaultTitle: "会員ランクが変更されました",
    defaultMessage: "ランクが「{{newTier}}」に変更されました。"
  }, {
    eventType: "coupon_issued",
    label: "쿠폰 발급",
    defaultTitle: "クーポンが発行されました！",
    defaultMessage: "クーポン（コード：{{code}}）が発行されました。"
  }, {
    eventType: "point_adjusted",
    label: "포인트 조정",
    defaultTitle: "ポイントが付与されました",
    defaultMessage: "{{points}}ポイントが付与されました。"
  }, {
    eventType: "password_changed",
    label: "비밀번호 변경",
    defaultTitle: "パスワードが変更されました",
    defaultMessage: "パスワードが変更されました。"
  }, {
    eventType: "welcome",
    label: "회원가입 환영",
    defaultTitle: "ご登録ありがとうございます！",
    defaultMessage: "Kusuri Mallへようこそ！"
  }, {
    eventType: "inquiry_replied",
    label: "문의 답변",
    defaultTitle: "お問い合わせに回答が届きました",
    defaultMessage: "「{{title}}」への回答が届きました。"
  }, {
    eventType: "qa_replied",
    label: "Q&A 답변",
    defaultTitle: "商品Q&Aに回答が届きました",
    defaultMessage: "「{{question}}」への回答が届きました。"
  }],
  W = {
    orderNumber: "ORD-2026-001",
    status: "発送済み",
    trackingNumber: "EMS123456789JP",
    points: "500",
    tierName: "ゴールド",
    previousTier: "シルバー",
    discountRate: "10",
    pointRate: "3",
    code: "WELCOME10",
    discount: "10%",
    discountText: "10%OFF",
    title: "商品について質問があります",
    question: "この商品は妊婦でも使えますか？",
    reason: "内容が不適切です",
    name: "田中様",
    newTier: "ゴールド"
  },
  La = [["order_created", "주문 생성 완료", "{{orderNumber}}"], ["order_cancelled", "주문 취소", "-"], ["order_delivered", "배송 완료", "-"], ["order_status_update", "주문 상태 변경", "{{orderNumber}}, {{status}}"], ["order_refunded", "환불 처리 완료", "-"], ["review_point", "리뷰 포인트 적립", "{{points}}"], ["review_approved", "리뷰 승인", "-"], ["review_rejected", "리뷰 반려", "-"], ["inquiry_replied", "문의 답변", "{{title}}"], ["qa_replied", "상품 Q&A 답변", "{{title}}"], ["tier_upgraded", "등급 업그레이드", "{{tierName}}, {{previousTier}}, {{discountRate}}, {{pointRate}}"], ["tier_downgraded", "등급 다운그레이드", "{{tierName}}"], ["coupon_issued", "쿠폰 발급", "{{code}}, {{discount}}"], ["point_adjusted", "포인트 지급/조정", "{{points}}, {{reason}}"], ["welcome", "회원가입 환영", "-"], ["password_changed", "비밀번호 변경", "-"]],
  O = ["#3b82f6", "#8b5cf6", "#f59e0b", "#10b981", "#f97316", "#ec4899", "#06b6d4", "#6b7280"];
function X(n, r) {
  return n.replace(/\{\{(\w+)\}\}/g, (l, p) => r[p] ?? `{{${p}}}`);
}
function AdvancedStatsTab() {
  const {
      data: n
    } = trpc.notification.getStats.useQuery(),
    {
      data: r = []
    } = trpc.notification.getStatsByDay.useQuery();
  if (!n) return <div className={"text-center py-12 text-gray-400"} children={"통계 데이터 없음"} />;
  const l = n.byType.map((t, c) => ({
      name: D[t.type] ?? t.type,
      value: t.count,
      color: O[c % O.length]
    })),
    p = new Date(),
    M = Array.from({
      length: 14
    }, (t, c) => {
      const i = new Date(p);
      return i.setDate(i.getDate() - (13 - c)), i.toISOString().slice(0, 10);
    }),
    d = Array.from(new Set(n.byType.map(t => t.type))),
    g = M.map(t => {
      const c = r.find(o => o.day === t),
        i = {
          day: t.slice(5)
        };
      for (const o of d) i[o] = c && Number(c[o]) || 0;
      return i;
    });
  return <div className={"space-y-5"} children={[<div className={"grid grid-cols-3 gap-4"} children={[<Card children={<CardContent className={"pt-4 text-center"} children={[<div className={"text-2xl font-bold"} children={n.total} />, <div className={"text-xs text-gray-500 mt-1"} children={"전체 알림"} />]} />} />, <Card children={<CardContent className={"pt-4 text-center"} children={[<div className={"text-2xl font-bold text-amber-600"} children={n.unread} />, <div className={"text-xs text-gray-500 mt-1"} children={"미읽음"} />]} />} />, <Card children={<CardContent className={"pt-4 text-center"} children={[<div className={"text-2xl font-bold text-blue-600"} children={n.recent7d} />, <div className={"text-xs text-gray-500 mt-1"} children={"최근 7일"} />]} />} />]} />, <Card children={[<CardHeader children={<CardTitle className={"text-sm"} children={"최근 14일 발송 추이"} />} />, <CardContent children={r.length === 0 ? <div className={"text-center py-8 text-gray-400 text-sm"} children={"아직 발송 데이터가 없습니다"} /> : <ResponsiveContainer width={"100%"} height={220} children={<BarChart data={g} margin={{
    top: 4,
    right: 8,
    left: -20,
    bottom: 0
  }} children={[<CartesianGrid strokeDasharray={"3 3"} stroke={"#f0f0f0"} />, <XAxis dataKey={"day"} tick={{
    fontSize: 11
  }} />, <YAxis tick={{
    fontSize: 11
  }} allowDecimals={!1} />, <Tooltip />, <Legend wrapperStyle={{
    fontSize: 11
  }} formatter={t => D[t] ?? t} />, d.map((t, c) => <Bar dataKey={t} stackId={"a"} fill={O[c % O.length]} name={t} key={t} />)]} />} />} />]} />, l.length > 0 && <Card children={[<CardHeader children={<CardTitle className={"text-sm"} children={"유형별 발송 비율"} />} />, <CardContent className={"flex flex-col md:flex-row items-center gap-6"} children={[<div style={{
    width: 180,
    height: 180,
    flexShrink: 0
  }} children={<PieChart width={180} height={180} children={[<Pie data={l} cx={"50%"} cy={"50%"} innerRadius={50} outerRadius={80} dataKey={"value"} paddingAngle={2} children={l.map((t, c) => <Cell fill={t.color} key={c} />)} />, <Tooltip formatter={t => `${t}건`} />]} />} />, <div className={"flex-1 space-y-2 w-full"} children={l.map((t, c) => <div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<div className={"w-3 h-3 rounded-full"} style={{
    background: t.color
  }} />, <span className={"text-sm"} children={t.name} />]} />, <span className={"text-sm font-semibold"} children={[t.value, "건"]} />]} key={c} />)} />]} />]} />]} />;
}
function AdvancedSettingsTab() {
  const {
      data: n = [],
      refetch: r
    } = trpc.notification.getSettings.useQuery(),
    l = trpc.notification.upsertSetting.useMutation({
      onSuccess: () => {
        r(), toast.success("설정이 저장되었습니다.");
      }
    }),
    p = d => {
      const g = n.find(t => t.eventType === d);
      return g ? g.isEnabled : !0;
    },
    M = (d, g) => {
      l.mutate({
        eventType: d.eventType,
        label: d.label,
        isEnabled: g,
        defaultTitle: d.defaultTitle,
        defaultMessage: d.defaultMessage
      });
    };
  return <div className={"space-y-2"} children={[<p className={"text-sm text-gray-500 mb-4"} children={"각 이벤트별로 인앱 알림 발송 여부를 ON/OFF 할 수 있습니다."} />, Pa.map(d => <div className={"flex items-center justify-between p-3 border rounded-lg bg-white hover:bg-gray-50"} children={[<div children={[<div className={"font-medium text-sm"} children={d.label} />, <div className={"text-xs text-gray-400 mt-0.5"} children={d.defaultTitle} />]} />, <Switch checked={p(d.eventType)} onCheckedChange={g => M(d, g)} disabled={l.isPending} />]} key={d.eventType} />)]} />;
}
function AdvancedTemplatesTab() {
  const {
      data: n = [],
      refetch: r
    } = trpc.notification.listTemplates.useQuery(),
    l = trpc.notification.createTemplate.useMutation({
      onSuccess: () => {
        r(), toast.success("템플릿이 생성되었습니다."), t(!1);
      }
    }),
    p = trpc.notification.updateTemplate.useMutation({
      onSuccess: () => {
        r(), toast.success("템플릿이 수정되었습니다."), i(null);
      }
    }),
    M = trpc.notification.deleteTemplate.useMutation({
      onSuccess: () => {
        r(), toast.success("삭제되었습니다.");
      }
    }),
    d = trpc.notification.seedDefaultTemplates.useMutation({
      onSuccess: s => {
        r(), toast.success(`기본 템플릿 ${s.created}개 등록, ${s.skipped}개 건너뜀`);
      },
      onError: () => toast.error("일괄 등록에 실패했습니다.")
    }),
    [g, t] = React.useState(!1),
    [c, i] = React.useState(null),
    [o, _] = React.useState(!1),
    [x, y] = React.useState({
      name: "",
      type: "admin",
      title: "",
      message: "",
      link: "",
      isDefault: !1
    }),
    z = () => {
      y({
        name: "",
        type: "admin",
        title: "",
        message: "",
        link: "",
        isDefault: !1
      }), t(!0), _(!1);
    },
    e = s => {
      y({
        name: s.name,
        type: s.type,
        title: s.title,
        message: s.message,
        link: s.link ?? "",
        isDefault: s.isDefault
      }), i(s), _(!1);
    },
    m = React.useMemo(() => X(x.title, W), [x.title]),
    la = React.useMemo(() => X(x.message, W), [x.message]),
    K = React.useMemo(() => {
      const s = Array.from((x.title + "" + x.message).matchAll(/\{\{(\w+)\}\}/g));
      return Array.from(new Set(s.map(h => h[1])));
    }, [x.title, x.message]);
  return <div className={"space-y-4"} children={[<div className={"flex justify-between items-start gap-2"} children={[<div className={"text-sm text-gray-500 space-y-1"} children={[<p children={"재사용 가능한 알림 메시지 템플릿을 관리합니다."} />, <p className={"text-xs text-amber-600 font-medium"} children={"⚡ 표준 name 키로 등록하면 이벤트 발생 시 자동 적용됩니다."} />]} />, <div className={"flex gap-2 flex-shrink-0"} children={[<Button size={"sm"} variant={"outline"} onClick={() => d.mutate()} disabled={d.isPending} children={[<Download className={"w-4 h-4 mr-1"} />, d.isPending ? "등록 중..." : "기본 16종 일괄 등록"]} />, <Button size={"sm"} onClick={z} children={[<Plus className={"w-4 h-4 mr-1"} />, "추가"]} />]} />]} />, n.length === 0 && <div className={"text-center py-12 text-gray-400"} children={[<p children={"등록된 템플릿이 없습니다."} />, <p className={"text-xs mt-2"} children={"「기본 16종 일괄 등록」으로 표준 템플릿을 한 번에 등록하세요."} />]} />, <div className={"space-y-2"} children={n.map(s => <div className={"flex items-start justify-between p-3 border rounded-lg bg-white"} children={[<div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 flex-wrap"} children={[<span className={`text-xs px-2 py-0.5 rounded-full font-medium ${Q[s.type] ?? ""}`} children={D[s.type]} />, <span className={"font-medium text-sm font-mono text-blue-700"} children={s.name} />, s.isDefault && <Badge variant={"secondary"} className={"text-xs"} children={"기본"} />]} />, <div className={"text-sm text-gray-700 mt-1 font-medium"} children={s.title} />, <div className={"text-xs text-gray-400 mt-0.5 truncate"} children={s.message} />]} />, <div className={"flex gap-1 ml-2"} children={[<Button size={"icon"} variant={"ghost"} className={"h-7 w-7"} onClick={() => e(s)} children={<Pencil className={"w-3.5 h-3.5"} />} />, <Button size={"icon"} variant={"ghost"} className={"h-7 w-7 text-red-500"} onClick={() => M.mutate({
    id: s.id
  })} children={<Trash2 className={"w-3.5 h-3.5"} />} />]} />]} key={s.id} />)} />, <Dialog open={g || !!c} onOpenChange={s => {
    s || (t(!1), i(null));
  }} children={<DialogContent className={"max-w-lg max-h-[90vh] overflow-y-auto"} children={[<DialogHeader children={<DialogTitle children={c ? "템플릿 수정" : "템플릿 추가"} />} />, <div className={"space-y-3"} children={[<div children={[<Input placeholder={"템플릿 이름 (예: order_created)"} value={x.name} onChange={s => y(h => ({
    ...h,
    name: s.target.value
  }))} />, <details className={"mt-1"} children={[<summary className={"text-xs text-amber-600 cursor-pointer hover:underline"} children={"📋 자동 적용 표준 name 키 목록 보기"} />, <div className={"mt-1 border rounded overflow-auto max-h-48"} children={<table className={"text-xs w-full"} children={[<thead children={<tr className={"bg-amber-50"} children={[<th className={"px-2 py-1 text-left"} children={"name 키"} />, <th className={"px-2 py-1 text-left"} children={"이벤트"} />, <th className={"px-2 py-1 text-left"} children={"변수"} />]} />} />, <tbody children={La.map(([s, h, oa], da) => <tr className={da % 2 === 0 ? "bg-white" : "bg-gray-50"} children={[<td className={"px-2 py-1 font-mono text-blue-700 cursor-pointer hover:bg-blue-50"} onClick={() => y(ra => ({
    ...ra,
    name: s
  }))} children={s} />, <td className={"px-2 py-1"} children={h} />, <td className={"px-2 py-1 text-gray-400"} children={oa} />]} key={s} />)} />]} />} />, <p className={"text-xs text-gray-400 mt-1"} children={"💡 name 키를 클릭하면 자동 입력됩니다."} />]} />]} />, <Select value={x.type} onValueChange={s => y(h => ({
    ...h,
    type: s
  }))} children={[<SelectTrigger children={<SelectValue />} />, <SelectContent children={Object.entries(D).map(([s, h]) => <SelectItem value={s} children={h} key={s} />)} />]} />, <Input placeholder={"제목 (변수: {{orderNumber}}, {{points}} 등)"} value={x.title} onChange={s => y(h => ({
    ...h,
    title: s.target.value
  }))} />, <Textarea placeholder={"메시지 내용"} rows={3} value={x.message} onChange={s => y(h => ({
    ...h,
    message: s.target.value
  }))} />, <Input placeholder={"링크 (선택, 예: /mypage/orders)"} value={x.link} onChange={s => y(h => ({
    ...h,
    link: s.target.value
  }))} />, (x.title || x.message) && <div children={[<Button type={"button"} size={"sm"} variant={"outline"} className={"w-full text-xs"} onClick={() => _(s => !s)} children={[<Eye className={"w-3.5 h-3.5 mr-1"} />, o ? "미리보기 닫기" : "변수 치환 미리보기"]} />, o && <div className={"mt-2 border rounded-lg p-3 bg-amber-50 space-y-2"} children={[<div className={"text-xs font-medium text-amber-700 mb-1"} children={"📱 실제 알림 미리보기 (샘플 데이터 적용)"} />, <div className={"bg-white rounded-lg p-3 border"} children={<div className={"flex items-start gap-2"} children={[<div className={"w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0"} children={<Bell className={"w-4 h-4 text-amber-600"} />} />, <div className={"flex-1 min-w-0"} children={[<div className={"font-medium text-sm text-gray-900"} children={m || "(제목 없음)"} />, <div className={"text-xs text-gray-500 mt-0.5"} children={la || "(메시지 없음)"} />, <div className={"text-xs text-gray-300 mt-1"} children={"방금 전"} />]} />]} />} />, K.length > 0 && <div className={"text-xs text-gray-500"} children={[<span className={"font-medium"} children={"사용된 변수:"} />, " ", K.map(s => <span className={"inline-block bg-blue-100 text-blue-700 rounded px-1 mr-1 font-mono"} children={`{{${s}}}`} key={s} />)]} />]} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => {
    t(!1), i(null);
  }} children={"취소"} />, <Button onClick={() => {
    c ? p.mutate({
      id: c.id,
      ...x
    }) : l.mutate(x);
  }} disabled={l.isPending || p.isPending} children={c ? "수정" : "추가"} />]} />]} />} />]} />;
}
const G = {
  pending: {
    label: "대기",
    color: "bg-yellow-100 text-yellow-700"
  },
  sent: {
    label: "발송완료",
    color: "bg-green-100 text-green-700"
  },
  cancelled: {
    label: "취소",
    color: "bg-gray-100 text-gray-500"
  },
  failed: {
    label: "실패",
    color: "bg-red-100 text-red-700"
  }
};
function AdvancedSchedulesTab() {
  const {
      data: n,
      refetch: r
    } = trpc.notification.listSchedules.useQuery({
      page: 1,
      limit: 50
    }),
    l = n?.schedules ?? [],
    p = trpc.notification.createSchedule.useMutation({
      onSuccess: () => {
        r(), toast.success("예약 발송이 등록되었습니다."), g(!1);
      }
    }),
    M = trpc.notification.cancelSchedule.useMutation({
      onSuccess: () => {
        r(), toast.success("예약이 취소되었습니다.");
      }
    }),
    [d, g] = React.useState(!1),
    [t, c] = React.useState({
      title: "",
      message: "",
      link: "",
      type: "admin",
      targetType: "all",
      scheduledAt: ""
    });
  return <div className={"space-y-4"} children={[<div className={"flex justify-between items-center"} children={[<p className={"text-sm text-gray-500"} children={"예약 시각에 자동으로 알림을 발송합니다."} />, <Button size={"sm"} onClick={() => g(!0)} children={[<Plus className={"w-4 h-4 mr-1"} />, "예약 추가"]} />]} />, l.length === 0 && <div className={"text-center py-12 text-gray-400"} children={"등록된 예약 발송이 없습니다."} />, <div className={"space-y-2"} children={l.map(i => <div className={"flex items-start justify-between p-3 border rounded-lg bg-white"} children={[<div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 flex-wrap"} children={[<span className={`text-xs px-2 py-0.5 rounded-full font-medium ${G[i.status]?.color ?? ""}`} children={G[i.status]?.label} />, <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${Q[i.type] ?? ""}`} children={D[i.type]} />, <span className={"font-medium text-sm"} children={i.title} />]} />, <div className={"text-xs text-gray-400 mt-1"} children={["예약 시각: ", new Date(i.scheduledAt).toLocaleString("ko-KR"), " · 대상: ", i.targetType === "all" ? "전체" : i.targetType === "segment" ? "세그먼트" : "개별", i.sentCount > 0 && ` · ${i.sentCount}명 발송`]} />]} />, i.status === "pending" && <Button size={"sm"} variant={"ghost"} className={"text-red-500 ml-2"} onClick={() => M.mutate({
    id: i.id
  })} children={[<XRecovered className={"w-3.5 h-3.5 mr-1"} />, "취소"]} />]} key={i.id} />)} />, <Dialog open={d} onOpenChange={g} children={<DialogContent children={[<DialogHeader children={<DialogTitle children={"예약 발송 추가"} />} />, <div className={"space-y-3"} children={[<Input placeholder={"제목"} value={t.title} onChange={i => c(o => ({
    ...o,
    title: i.target.value
  }))} />, <Textarea placeholder={"메시지 내용"} rows={3} value={t.message} onChange={i => c(o => ({
    ...o,
    message: i.target.value
  }))} />, <Input placeholder={"링크 (선택)"} value={t.link} onChange={i => c(o => ({
    ...o,
    link: i.target.value
  }))} />, <div className={"grid grid-cols-2 gap-2"} children={[<Select value={t.type} onValueChange={i => c(o => ({
    ...o,
    type: i
  }))} children={[<SelectTrigger children={<SelectValue placeholder={"유형"} />} />, <SelectContent children={Object.entries(D).map(([i, o]) => <SelectItem value={i} children={o} key={i} />)} />]} />, <Select value={t.targetType} onValueChange={i => c(o => ({
    ...o,
    targetType: i
  }))} children={[<SelectTrigger children={<SelectValue placeholder={"발송 대상"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체 사용자"} />, <SelectItem value={"segment"} children={"세그먼트"} />, <SelectItem value={"individual"} children={"개별 지정"} />]} />]} />]} />, <Input type={"datetime-local"} value={t.scheduledAt} onChange={i => c(o => ({
    ...o,
    scheduledAt: i.target.value
  }))} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => g(!1)} children={"취소"} />, <Button onClick={() => {
    if (!t.title || !t.message || !t.scheduledAt) {
      toast.error("필수 항목을 입력해주세요.");
      return;
    }
    p.mutate({
      ...t,
      scheduledAt: new Date(t.scheduledAt)
    });
  }} disabled={p.isPending} children={[<Send className={"w-4 h-4 mr-1"} />, "예약 등록"]} />]} />]} />} />]} />;
}
function AdvancedTab() {
  return <div className={"space-y-4"} children={[<div children={<p className={"text-xs text-muted-foreground"} children={"이벤트 설정 · 메시지 템플릿 · 예약 발송 · 통계를 관리합니다."} />} />, <Tabs defaultValue={"stats"} children={[<TabsList className={"grid grid-cols-4 w-full"} children={[<TabsTrigger value={"stats"} className={"flex items-center gap-1.5"} children={[<ChartNoAxesColumn className={"w-4 h-4"} />, "통계"]} />, <TabsTrigger value={"settings"} className={"flex items-center gap-1.5"} children={[<Settings className={"w-4 h-4"} />, "이벤트 설정"]} />, <TabsTrigger value={"templates"} className={"flex items-center gap-1.5"} children={[<FileText className={"w-4 h-4"} />, "템플릿"]} />, <TabsTrigger value={"schedules"} className={"flex items-center gap-1.5"} children={[<Clock className={"w-4 h-4"} />, "예약 발송"]} />]} />, <TabsContent value={"stats"} className={"mt-4"} children={<AdvancedStatsTab />} />, <TabsContent value={"settings"} className={"mt-4"} children={<AdvancedSettingsTab />} />, <TabsContent value={"templates"} className={"mt-4"} children={<AdvancedTemplatesTab />} />, <TabsContent value={"schedules"} className={"mt-4"} children={<AdvancedSchedulesTab />} />]} />]} />;
}
function NotificationsManagement() {
  return <AdminLayout children={<div className={"space-y-4"} children={[<div children={[<h2 className={"text-xl font-bold"} children={"알림 관리"} />, <p className={"text-xs text-muted-foreground mt-0.5"} children={"알림 발송 관리와 고도화 설정을 한 곳에서 관리합니다."} />]} />, <Tabs defaultValue={"send"} children={[<TabsList className={"grid grid-cols-2 w-full max-w-sm"} children={[<TabsTrigger value={"send"} className={"flex items-center gap-1.5"} children={[<Bell className={"w-4 h-4"} />, "알림 관리"]} />, <TabsTrigger value={"advanced"} className={"flex items-center gap-1.5"} children={[<Settings className={"w-4 h-4"} />, "고도화 설정"]} />]} />, <TabsContent value={"send"} className={"mt-4"} children={<NotificationSendTab />} />, <TabsContent value={"advanced"} className={"mt-4"} children={<AdvancedTab />} />]} />]} />} />;
}
export default NotificationsManagement;
