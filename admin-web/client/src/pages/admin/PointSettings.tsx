// November production behavior recovered into buildable source.
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { Eye } from "lucide-react";
import { Clock } from "lucide-react";
import { Star } from "lucide-react";
import { Send } from "lucide-react";
import { CardDescription } from "@/components/ui/card";
import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TabsContent } from "@/components/ui/tabs";
import { History } from "lucide-react";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import { Coins } from "lucide-react";
import { RefreshCw } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import React from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
const POINT_SETTINGS_CONFIG = [{
    group: "리뷰 포인트",
    icon: <Star className={"w-5 h-5 text-amber-500"} />,
    items: [{
      key: "REVIEW_POINTS",
      label: "리뷰 기본 포인트",
      description: "리뷰를 작성했을 때 지급되는 포인트",
      unit: "pt",
      min: 0,
      max: 1e4
    }, {
      key: "REVIEW_IMAGE_POINTS",
      label: "이미지 첨부 보너스",
      description: "리뷰에 이미지를 첨부했을 때 추가로 지급되는 포인트",
      unit: "pt",
      min: 0,
      max: 5e3
    }, {
      key: "REVIEW_DETAIL_POINTS",
      label: "상세 리뷰 보너스",
      description: "100자 이상의 상세 리뷰를 작성했을 때 추가로 지급되는 포인트",
      unit: "pt",
      min: 0,
      max: 5e3
    }]
  }, {
    group: "회원가입 포인트",
    icon: <ShoppingBag className={"w-5 h-5 text-blue-500"} />,
    items: [{
      key: "SIGNUP_POINTS",
      label: "신규 회원가입 포인트",
      description: "신규 회원가입 시 지급되는 포인트",
      unit: "pt",
      min: 0,
      max: 1e4
    }]
  }, {
    group: "포인트 유효기간",
    icon: <Clock className={"w-5 h-5 text-purple-500"} />,
    items: [{
      key: "POINT_EXPIRY_MONTHS",
      label: "포인트 유효기간",
      description: "포인트 지급 후 만료까지의 기간(개월). 0 = 무기한",
      unit: "개월",
      min: 0,
      max: 60
    }, {
      key: "POINT_EXPIRY_ALERT_DAYS",
      label: "만료 알림 발송 시점",
      description: "만료 며칠 전에 알림 이메일을 발송할지 설정",
      unit: "일 전",
      min: 1,
      max: 90
    }]
  }],
  $ = {
    REVIEW_POINTS: "리뷰 기본 포인트",
    REVIEW_IMAGE_POINTS: "이미지 첨부 보너스",
    REVIEW_DETAIL_POINTS: "상세 리뷰 보너스",
    SIGNUP_POINTS: "신규 회원가입 포인트",
    POINT_EXPIRY_MONTHS: "포인트 유효기간",
    POINT_EXPIRY_ALERT_DAYS: "만료 알림 발송 시점"
  };
function AuditLogTab() {
  const [s, g] = React.useState(0),
    d = 20,
    {
      data: c,
      isLoading: o,
      refetch: n
    } = trpc.pointSettings.getAuditLogs.useQuery({
      limit: d,
      offset: s
    }),
    r = i => new Date(i).toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  return o ? <div className={"flex items-center justify-center h-32"} children={<RefreshCw className={"w-5 h-5 animate-spin text-muted-foreground"} />} /> : <div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={[<p className={"text-sm text-muted-foreground"} children={"설정 변경 이력을 확인할 수 있습니다. 변경자·변경 전후 값이 기록됩니다."} />, <Button variant={"ghost"} size={"sm"} onClick={() => n()} children={[<RefreshCw className={"w-4 h-4 mr-1"} />, "새로고침"]} />]} />, !c || c.length === 0 ? <Card children={<CardContent className={"flex flex-col items-center justify-center h-32 text-muted-foreground"} children={[<History className={"w-8 h-8 mb-2 opacity-40"} />, <p className={"text-sm"} children={"변경 이력이 없습니다"} />]} />} /> : <div className={"space-y-2"} children={c.map(i => <Card className={"overflow-hidden"} children={<CardContent className={"p-4"} children={<div className={"flex items-start justify-between gap-4"} children={[<div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 mb-1"} children={[<span className={"font-medium text-sm"} children={$[i.settingKey] ?? i.settingKey} />, <Badge variant={"outline"} className={"text-xs font-mono"} children={i.settingKey} />]} />, <div className={"flex items-center gap-2 text-sm"} children={[<span className={"text-muted-foreground line-through"} children={i.previousValue ?? "（미설정）"} />, <ChevronRight className={"w-3 h-3 text-muted-foreground shrink-0"} />, <span className={"font-semibold text-foreground"} children={i.newValue ?? "（삭제）"} />]} />, i.changeNote && <p className={"text-xs text-muted-foreground mt-1 italic"} children={["메모: ", i.changeNote]} />]} />, <div className={"text-right shrink-0"} children={[<p className={"text-xs text-muted-foreground"} children={r(i.createdAt)} />, i.changedByName && <p className={"text-xs font-medium mt-0.5"} children={i.changedByName} />]} />]} />} />} key={i.id} />)} />, <div className={"flex items-center justify-between pt-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => g(Math.max(0, s - d))} disabled={s === 0} children={[<ChevronLeft className={"w-4 h-4 mr-1"} />, "이전 페이지"]} />, <span className={"text-sm text-muted-foreground"} children={[s + 1, " ~ ", s + (c?.length ?? 0), " 건"]} />, <Button variant={"outline"} size={"sm"} onClick={() => g(s + d)} disabled={!c || c.length < d} children={["다음 페이지", <ChevronRight className={"w-4 h-4 ml-1"} />]} />]} />]} />;
}
function AdminPointSettings() {
  const {
      data: s,
      isLoading: g,
      refetch: d
    } = trpc.pointSettings.getAll.useQuery(),
    c = trpc.pointSettings.updateMany.useMutation({
      onSuccess: () => {
        toast.success("포인트 설정을 저장했습니다"), d();
      },
      onError: e => toast.error(`저장 실패: ${e.message}`)
    }),
    o = trpc.pointExpiry.sendExpiryAlerts.useMutation({
      onSuccess: e => {
        toast.success(`만료 알림 이메일 발송 완료: ${e.sent}건 발송, ${e.skipped}건 건너뜀 (총 ${e.total}건)`);
      },
      onError: e => toast.error(`발송 실패: ${e.message}`)
    }),
    [n, r] = React.useState({});
  React.useEffect(() => {
    s && r(s);
  }, [s]);
  const i = () => {
      const e = Object.entries(n).map(([a, P]) => ({
        key: a,
        value: P
      }));
      c.mutate(e);
    },
    R = () => {
      s && r(s);
    },
    f = s && Object.entries(n).some(([e, a]) => s[e] !== a);
  return g ? <AdminLayout children={<div className={"flex items-center justify-center h-64"} children={<RefreshCw className={"w-6 h-6 animate-spin text-muted-foreground"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={<div children={[<h1 className={"text-2xl font-bold flex items-center gap-2"} children={[<Coins className={"w-6 h-6 text-amber-500"} />, "포인트 설정"]} />, <p className={"text-muted-foreground mt-1"} children={"포인트 지급량·유효기간·알림 발송 시점을 관리합니다"} />]} />} />, <Tabs defaultValue={"settings"} children={[<TabsList children={[<TabsTrigger value={"settings"} className={"gap-1.5"} children={[<Coins className={"w-4 h-4"} />, "설정"]} />, <TabsTrigger value={"history"} className={"gap-1.5"} children={[<History className={"w-4 h-4"} />, "변경 이력"]} />]} />, <TabsContent value={"settings"} className={"space-y-6 mt-4"} children={[<div className={"flex justify-end gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={R} disabled={!f} children={[<RefreshCw className={"w-4 h-4 mr-1"} />, "초기화"]} />, <Button size={"sm"} onClick={i} disabled={!f || c.isPending} children={[<Save className={"w-4 h-4 mr-1"} />, c.isPending ? "저장 중..." : "변경사항 저장"]} />]} />, POINT_SETTINGS_CONFIG.map(e => <Card children={[<CardHeader children={<CardTitle className={"flex items-center gap-2 text-base"} children={[e.icon, e.group]} />} />, <CardContent className={"space-y-5"} children={e.items.map(a => <div className={"grid grid-cols-1 md:grid-cols-3 gap-3 items-start"} children={[<div className={"md:col-span-2"} children={[<Label htmlFor={a.key} className={"font-medium"} children={a.label} />, <p className={"text-xs text-muted-foreground mt-0.5"} children={a.description} />]} />, <div className={"flex items-center gap-2"} children={[<Input id={a.key} type={"number"} min={a.min} max={a.max} value={n[a.key] ?? ""} onChange={P => r(C => ({
    ...C,
    [a.key]: P.target.value
  }))} className={"w-28 text-right"} />, <span className={"text-sm text-muted-foreground whitespace-nowrap"} children={a.unit} />, s && n[a.key] !== s[a.key] && <Badge variant={"outline"} className={"text-amber-600 border-amber-300 text-xs"} children={"변경됨"} />]} />]} key={a.key} />)} />]} key={e.group} />), <Card children={[<CardHeader children={[<CardTitle className={"flex items-center gap-2 text-base"} children={[<Bell className={"w-5 h-5 text-red-500"} />, "만료 알림 이메일"]} />, <CardDescription children={["현재 만료까지 ", n.POINT_EXPIRY_ALERT_DAYS || "30", "일 이내의 포인트를 보유한 회원 중 아직 알림을 받지 않은 회원에게만 이메일을 일괄 발송합니다."]} />]} />, <CardContent children={[<Button variant={"outline"} onClick={() => o.mutate()} disabled={o.isPending} className={"border-red-200 text-red-600 hover:bg-red-50"} children={[<Send className={"w-4 h-4 mr-2"} />, o.isPending ? "발송 중..." : "만료 알림 이메일 지금 발송"]} />, <p className={"text-xs text-muted-foreground mt-2"} children={"※ 이미 알림을 받은 회원에게는 이메일을 발송하지 않습니다."} />]} />]} />, <Card className={"bg-blue-50 border-blue-200"} children={[<CardHeader children={<CardTitle className={"text-sm text-blue-900"} children={"현재 설정 요약"} />} />, <CardContent children={<div className={"space-y-3"} children={[<div className={"grid grid-cols-1 md:grid-cols-3 gap-3"} children={[<div className={"flex items-center gap-2"} children={[<Star className={"w-4 h-4 text-amber-400"} />, <div children={[<div className={"text-xs text-muted-foreground"} children={"리뷰 기본"} />, <div className={"font-semibold text-sm"} children={[n.REVIEW_POINTS || 1500, "pt"]} />]} />]} />, <div className={"flex items-center gap-2"} children={[<Clock className={"w-4 h-4 text-purple-400"} />, <div children={[<div className={"text-xs text-muted-foreground"} children={"유효기간"} />, <div className={"font-semibold text-sm"} children={n.POINT_EXPIRY_MONTHS === "0" ? "무기한" : `${n.POINT_EXPIRY_MONTHS || 12}개월`} />]} />]} />, <div className={"flex items-center gap-2"} children={[<Bell className={"w-4 h-4 text-red-400"} />, <div children={[<div className={"text-xs text-muted-foreground"} children={"알림 시점"} />, <div className={"font-semibold text-sm"} children={["만료 ", n.POINT_EXPIRY_ALERT_DAYS || 30, "일 전"]} />]} />]} />]} />, <div className={"border-t border-blue-200 pt-3"} children={<div className={"flex items-center justify-between"} children={[<div children={[<div className={"text-sm font-medium text-blue-900"} children={"구매 적립률"} />, <div className={"text-xs text-blue-700 mt-0.5"} children={"등급별 적립 상세보기"} />]} />, <Button variant={"outline"} size={"sm"} onClick={() => window.location.href = "/admin/membership-tiers"} className={"gap-1.5"} children={[<Eye className={"w-4 h-4"} />, "상세보기"]} />]} />} />]} />} />]} />]} />, <TabsContent value={"history"} className={"mt-4"} children={<AuditLogTab />} />]} />]} />} />;
}
export default AdminPointSettings;
