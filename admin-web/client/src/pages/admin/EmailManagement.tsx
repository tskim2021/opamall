// November production behavior recovered into buildable source.
import { CalendarDays } from "lucide-react";
import { Gift } from "lucide-react";
import { MessageCircle } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { TrendingUp } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { TableCell } from "@/components/ui/table";
import { TableBody } from "@/components/ui/table";
import { TableHead } from "@/components/ui/table";
import { TableRow } from "@/components/ui/table";
import { TableHeader } from "@/components/ui/table";
import { Table } from "@/components/ui/table";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { SkipForward } from "lucide-react";
import { CircleX } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Eye } from "lucide-react";
import { ChartColumn } from "lucide-react";
import { Mail } from "lucide-react";
import { Settings } from "lucide-react";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
const $ = {
    order_confirmation: "주문 확인",
    order_shipped: "배송 출발",
    order_delivered: "배송 완료",
    order_cancelled: "주문 취소",
    order_cancellation: "주문 취소",
    refund_processed: "환불 처리",
    password_changed: "비밀번호 변경",
    registration_complete: "회원가입 완료",
    profile_updated: "프로필 수정",
    review_approved: "리뷰 승인",
    review_rejected: "리뷰 반려",
    review_reminder: "리뷰 요청",
    review_reminder_7days: "리뷰 요청 (7일)",
    review_reminder_30days: "리뷰 요청 (30일)",
    inquiry_reply: "문의 답변",
    inquiry_receipt: "문의 접수 확인",
    product_qa_reply: "상품 Q&A 답변",
    new_product_question: "상품 Q&A 알림",
    coupon_issued: "쿠폰 발급",
    coupon_expiry_warning: "쿠폰 만료 예정",
    birthday_coupon: "생일 쿠폰",
    point_earned: "포인트 적립",
    point_expiry_alert: "포인트 만료 알림",
    event_started: "이벤트 시작",
    event_ending_soon: "이벤트 종료 임박",
    first_purchase_coupon: "첫 구매 감사 쿠폰",
    restock_alert: "재입고 알림",
    price_drop: "가격 인하",
    announcement: "공지사항",
    newsletter: "뉴스레터",
    delivery_completion: "배송 완료",
    delayed_shipment: "배송 지연",
    retry_payment: "재결제 유도",
    test_email: "테스트 이메일",
    test_point_expiry: "테스트 - 포인트 만료",
    test_delivery: "테스트 - 배송 완료",
    test_review_reminder: "테스트 - 리뷰 요청"
  },
  D = [{
    key: "EMAIL_REGISTER_COMPLETE",
    label: "회원가입 완료 안내",
    description: "새 회원이 가입하면 환영 이메일을 발송합니다.",
    category: "회원 관리",
    defaultEnabled: !0,
    trigger: "회원가입 완료 시"
  }, {
    key: "EMAIL_PASSWORD_CHANGED",
    label: "비밀번호 변경 완료 안내",
    description: "비밀번호가 변경되면 보안 알림 이메일을 발송합니다.",
    category: "회원 관리",
    defaultEnabled: !0,
    trigger: "비밀번호 변경 시"
  }, {
    key: "EMAIL_PROFILE_UPDATED",
    label: "프로필 수정 확인 안내",
    description: "회원 정보가 변경되면 확인 이메일을 발송합니다.",
    category: "회원 관리",
    defaultEnabled: !0,
    trigger: "프로필 수정 시"
  }, {
    key: "EMAIL_TIER_UPGRADE",
    label: "회원 등급 업그레이드 안내",
    description: "회원 등급이 상승하면 혜택 안내 이메일을 발송합니다.",
    category: "회원 관리",
    defaultEnabled: !0,
    trigger: "등급 변경 시"
  }, {
    key: "EMAIL_DORMANT_ACCOUNT",
    label: "휴면 계정 전환 예고 안내",
    description: "장기 미접속 회원에게 휴면 전환 예고 이메일을 발송합니다.",
    category: "회원 관리",
    defaultEnabled: !0,
    trigger: "마지막 로그인 후 11개월"
  }, {
    key: "EMAIL_WITHDRAWAL_COMPLETE",
    label: "회원 탈퇴 완료 안내",
    description: "회원 탈퇴 시 탈퇴 완료 이메일을 발송합니다.",
    category: "회원 관리",
    defaultEnabled: !0,
    trigger: "회원 탈퇴 시"
  }, {
    key: "EMAIL_ORDER_CONFIRMED",
    label: "주문 접수 확인 안내",
    description: "주문이 접수되면 주문 상세 정보를 이메일로 발송합니다.",
    category: "주문/배송/결제",
    defaultEnabled: !0,
    trigger: "결제 완료 시"
  }, {
    key: "EMAIL_ORDER_SHIPPED",
    label: "배송 시작 안내",
    description: "상품이 발송되면 운송장 번호와 함께 이메일을 발송합니다.",
    category: "주문/배송/결제",
    defaultEnabled: !0,
    trigger: "배송 시작 시"
  }, {
    key: "EMAIL_ORDER_DELIVERED",
    label: "배송 완료 및 리뷰 요청",
    description: "배송 완료 후 리뷰 작성 요청 이메일을 발송합니다.",
    category: "주문/배송/결제",
    defaultEnabled: !0,
    trigger: "배송 완료 시"
  }, {
    key: "EMAIL_ORDER_CANCELLED",
    label: "주문 취소 안내",
    description: "주문이 취소되면 취소 확인 이메일을 발송합니다.",
    category: "주문/배송/결제",
    defaultEnabled: !0,
    trigger: "주문 취소 시"
  }, {
    key: "EMAIL_REFUND_COMPLETE",
    label: "환불 완료 안내",
    description: "환불이 처리되면 환불 금액과 함께 이메일을 발송합니다.",
    category: "주문/배송/결제",
    defaultEnabled: !0,
    trigger: "환불 처리 시"
  }, {
    key: "EMAIL_BANK_TRANSFER_REMINDER",
    label: "은행송금 기한 경고",
    description: "은행송금 결제 기한이 임박하면 알림 이메일을 발송합니다.",
    category: "주문/배송/결제",
    defaultEnabled: !0,
    trigger: "결제 기한 24시간 전"
  }, {
    key: "EMAIL_ADMIN_NEW_ORDER",
    label: "관리자 신규 주문 알림",
    description: "새 주문이 접수되면 관리자에게 알림 이메일을 발송합니다.",
    category: "주문/배송/결제",
    defaultEnabled: !0,
    trigger: "신규 주문 접수 시"
  }, {
    key: "EMAIL_INQUIRY_REPLIED",
    label: "1:1 문의 답변 안내",
    description: "문의에 답변이 등록되면 이메일로 알려드립니다.",
    category: "문의/리뷰",
    defaultEnabled: !0,
    trigger: "문의 답변 등록 시"
  }, {
    key: "EMAIL_QA_ANSWERED",
    label: "상품 Q&A 답변 안내",
    description: "상품 Q&A에 답변이 등록되면 이메일로 알려드립니다.",
    category: "문의/리뷰",
    defaultEnabled: !0,
    trigger: "Q&A 답변 등록 시"
  }, {
    key: "EMAIL_REVIEW_APPROVED",
    label: "리뷰 승인 안내",
    description: "작성한 리뷰가 승인되면 이메일로 알려드립니다.",
    category: "문의/리뷰",
    defaultEnabled: !0,
    trigger: "리뷰 승인 시"
  }, {
    key: "EMAIL_REVIEW_REJECTED",
    label: "리뷰 반려 안내",
    description: "작성한 리뷰가 반려되면 사유와 함께 이메일을 발송합니다.",
    category: "문의/리뷰",
    defaultEnabled: !0,
    trigger: "리뷰 반려 시"
  }, {
    key: "EMAIL_REVIEW_POINTS",
    label: "리뷰 포인트 적립 안내",
    description: "리뷰 작성 후 포인트가 적립되면 이메일로 알려드립니다.",
    category: "문의/리뷰",
    defaultEnabled: !0,
    trigger: "리뷰 포인트 적립 시"
  }, {
    key: "EMAIL_COUPON_ISSUED",
    label: "쿠폰 발급 안내",
    description: "새 쿠폰이 발급되면 쿠폰 코드와 함께 이메일을 발송합니다.",
    category: "쿠폰/포인트",
    defaultEnabled: !0,
    trigger: "쿠폰 발급 시"
  }, {
    key: "EMAIL_COUPON_EXPIRING",
    label: "쿠폰 만료 예정 안내",
    description: "쿠폰 만료 3일 전에 사용 촉진 이메일을 발송합니다.",
    category: "쿠폰/포인트",
    defaultEnabled: !0,
    trigger: "쿠폰 만료 3일 전"
  }, {
    key: "EMAIL_BIRTHDAY_COUPON",
    label: "생일 축하 쿠폰 발송",
    description: "생일 당일에 축하 메시지와 쿠폰을 이메일로 발송합니다.",
    category: "쿠폰/포인트",
    defaultEnabled: !0,
    trigger: "생일 당일"
  }, {
    key: "EMAIL_FIRST_PURCHASE_COUPON",
    label: "첫 구매 감사 쿠폰 발송",
    description: "첫 구매 완료 후 감사 쿠폰을 이메일로 발송합니다.",
    category: "쿠폰/포인트",
    defaultEnabled: !0,
    trigger: "첫 구매 배송 완료 시"
  }, {
    key: "EMAIL_POINTS_EARNED",
    label: "포인트 적립 안내",
    description: "포인트가 적립되면 잔여 포인트와 함께 이메일을 발송합니다.",
    category: "쿠폰/포인트",
    defaultEnabled: !0,
    trigger: "포인트 적립 시"
  }, {
    key: "EMAIL_POINTS_EXPIRING",
    label: "포인트 만료 예정 안내",
    description: "포인트 만료 7일 전에 사용 촉진 이메일을 발송합니다.",
    category: "쿠폰/포인트",
    defaultEnabled: !1,
    trigger: "포인트 만료 7일 전"
  }, {
    key: "EMAIL_EVENT_STARTED",
    label: "이벤트 시작 안내",
    description: "새 이벤트가 시작되면 전체 회원에게 이메일을 발송합니다.",
    category: "이벤트",
    defaultEnabled: !0,
    trigger: "이벤트 등록 시"
  }, {
    key: "EMAIL_EVENT_ENDING_SOON",
    label: "이벤트 종료 임박 안내",
    description: "이벤트 종료 24시간 전에 참여 촉진 이메일을 발송합니다.",
    category: "이벤트",
    defaultEnabled: !0,
    trigger: "이벤트 종료 24시간 전"
  }, {
    key: "EMAIL_EVENT_WINNER",
    label: "이벤트 당첨 안내",
    description: "이벤트 당첨자에게 당첨 축하 이메일을 발송합니다.",
    category: "이벤트",
    defaultEnabled: !0,
    trigger: "당첨자 선정 시"
  }, {
    key: "EMAIL_NEW_PRODUCT",
    label: "신상품 입고 안내",
    description: "새 상품이 등록되면 관심 고객에게 이메일을 발송합니다.",
    category: "이벤트",
    defaultEnabled: !1,
    trigger: "신상품 등록 시"
  }, {
    key: "EMAIL_PRICE_DROP",
    label: "가격 인하 알림",
    description: "관심 상품의 가격이 인하되면 이메일로 알려드립니다.",
    category: "이벤트",
    defaultEnabled: !1,
    trigger: "가격 변경 시"
  }, {
    key: "EMAIL_RESTOCK",
    label: "재입고 알림",
    description: "품절 상품이 재입고되면 대기 고객에게 이메일을 발송합니다.",
    category: "이벤트",
    defaultEnabled: !0,
    trigger: "재입고 시"
  }, {
    key: "EMAIL_NEWSLETTER",
    label: "뉴스레터",
    description: "정기 뉴스레터를 구독 회원에게 발송합니다.",
    category: "이벤트",
    defaultEnabled: !1,
    trigger: "수동 발송"
  }],
  CATEGORY_ICONS = {
    "회원 관리": <Users className={"w-4 h-4"} />,
    "주문/배송/결제": <ShoppingBag className={"w-4 h-4"} />,
    "문의/리뷰": <MessageCircle className={"w-4 h-4"} />,
    "쿠폰/포인트": <Gift className={"w-4 h-4"} />,
    이벤트: <CalendarDays className={"w-4 h-4"} />
  },
  La = {
    "회원 관리": "bg-blue-50 border-blue-200",
    "주문/배송/결제": "bg-green-50 border-green-200",
    "문의/리뷰": "bg-purple-50 border-purple-200",
    "쿠폰/포인트": "bg-orange-50 border-orange-200",
    이벤트: "bg-pink-50 border-pink-200"
  },
  Ca = {
    "회원 관리": "bg-blue-100 text-blue-700",
    "주문/배송/결제": "bg-green-100 text-green-700",
    "문의/리뷰": "bg-purple-100 text-purple-700",
    "쿠폰/포인트": "bg-orange-100 text-orange-700",
    이벤트: "bg-pink-100 text-pink-700"
  };
function EmailSettingsTab() {
  const [n, i] = React.useState(() => {
      const s = {};
      return D.forEach(l => {
        s[l.key] = l.defaultEnabled;
      }), s;
    }),
    [N, o] = React.useState(!1),
    {
      data: x
    } = trpc.admin.getEmailSettings.useQuery();
  React.useEffect(() => {
    if (x && x.length > 0) {
      const s = {};
      D.forEach(l => {
        s[l.key] = l.defaultEnabled;
      }), x.forEach(l => {
        s[l.key] = l.value === "true";
      }), i(s);
    }
  }, [x]);
  const h = trpc.admin.updateEmailSetting.useMutation(),
    d = async (s, l) => {
      i(b => ({
        ...b,
        [s]: l
      }));
      try {
        await h.mutateAsync({
          key: s,
          value: l ? "true" : "false"
        }), toast.success("이메일 설정이 저장되었습니다.");
      } catch {
        i(b => ({
          ...b,
          [s]: !l
        })), toast.error("설정 저장에 실패했습니다.");
      }
    },
    u = async () => {
      o(!0);
      try {
        await Promise.all(Object.entries(n).map(([s, l]) => h.mutateAsync({
          key: s,
          value: l ? "true" : "false"
        }))), toast.success("모든 이메일 설정이 저장되었습니다.");
      } catch {
        toast.error("설정 저장에 실패했습니다.");
      } finally {
        o(!1);
      }
    },
    M = () => {
      const s = {};
      D.forEach(l => {
        s[l.key] = !0;
      }), i(s);
    },
    w = () => {
      const s = {};
      D.forEach(l => {
        s[l.key] = !1;
      }), i(s);
    },
    y = Array.from(new Set(D.map(s => s.category))),
    k = Object.values(n).filter(Boolean).length;
  return <div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={[<div children={<p className={"text-xs text-muted-foreground"} children={"각 이벤트별 이메일 발송 여부를 설정합니다. 변경 시 즉시 저장됩니다."} />} />, <div className={"flex items-center gap-2"} children={[<Badge variant={"outline"} className={"text-xs px-2 py-0.5"} children={[k, " / ", D.length, " 활성화"]} />, <Button variant={"outline"} size={"sm"} onClick={M} children={"전체 활성화"} />, <Button variant={"outline"} size={"sm"} onClick={w} children={"전체 비활성화"} />, <Button size={"sm"} onClick={u} disabled={N} className={"bg-pink-600 hover:bg-pink-700 text-white"} children={N ? "저장 중..." : "전체 저장"} />]} />]} />, <div className={"flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800"} children={[<Info className={"w-4 h-4 mt-0.5 flex-shrink-0"} />, <div children={[<strong children={"이메일 발송 안내"} />, <p className={"mt-1 text-blue-700"} children={["이메일 발송은 Resend API를 통해 이루어집니다. 발송 이력은 ", <strong children={"발송 이력"} />, " 탭에서 확인할 수 있습니다. 스케줄 발송(쿠폰 만료, 생일 쿠폰 등)은 별도 스케줄러 설정이 필요합니다."]} />]} />]} />, y.map(s => {
    const l = D.filter(r => r.category === s),
      b = l.filter(r => n[r.key]).length;
    return <Card className={`border ${La[s] || "bg-gray-50 border-gray-200"}`} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"flex items-center gap-2 text-base"} children={[<span className={`p-1.5 rounded-md ${Ca[s]}`} children={CATEGORY_ICONS[s]} />, s, <Badge variant={"outline"} className={"ml-auto text-xs"} children={[b, " / ", l.length, " 활성"]} />]} />} />, <CardContent className={"space-y-3"} children={l.map(r => <div className={"flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100"} children={[<div className={"flex-1 min-w-0 mr-4"} children={[<div className={"flex items-center gap-2"} children={[<span className={"font-medium text-sm text-gray-900"} children={r.label} />, <Badge variant={"secondary"} className={"text-[10px] px-1.5 py-0 h-4 bg-gray-100 text-gray-500"} children={r.trigger} />]} />, <p className={"text-xs text-gray-500 mt-0.5"} children={r.description} />]} />, <Switch checked={n[r.key] ?? r.defaultEnabled} onCheckedChange={t => d(r.key, t)} className={"flex-shrink-0"} />]} key={r.key} />)} />]} key={s} />;
  })]} />;
}
function StatusBadge({
  status: n
}) {
  return n === "sent" ? <Badge className={"bg-green-100 text-green-700 border-green-200"} children={[<CircleCheck className={"w-3 h-3 mr-1"} />, "발송 완료"]} /> : n === "failed" ? <Badge className={"bg-red-100 text-red-700 border-red-200"} children={[<CircleX className={"w-3 h-3 mr-1"} />, "발송 실패"]} /> : n === "skipped" ? <Badge className={"bg-yellow-100 text-yellow-700 border-yellow-200"} children={[<SkipForward className={"w-3 h-3 mr-1"} />, "건너뜀"]} /> : <Badge variant={"outline"} children={n} />;
}
function EmailLogsTab() {
  const [n, i] = React.useState("all"),
    [N, o] = React.useState("all"),
    [x, h] = React.useState(0),
    [d, u] = React.useState(null),
    M = 20,
    {
      data: w,
      isLoading: y,
      refetch: k
    } = trpc.emailLogs.getAll.useQuery({
      emailType: n !== "all" ? n : void 0,
      status: N !== "all" ? N : void 0,
      limit: M,
      offset: x * M
    }),
    {
      data: s
    } = trpc.emailLogs.getStats.useQuery(),
    l = w?.rows ?? [],
    b = w?.total ?? 0,
    r = Math.ceil(b / M),
    t = s?.filter(e => e.status === "sent").reduce((e, m) => e + m.count, 0) ?? 0,
    g = s?.filter(e => e.status === "failed").reduce((e, m) => e + m.count, 0) ?? 0,
    I = s?.filter(e => e.status === "skipped").reduce((e, m) => e + m.count, 0) ?? 0,
    c = t + g + I;
  return <div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={[<p className={"text-xs text-muted-foreground"} children={"시스템에서 발송된 모든 이메일 내역을 조회합니다."} />, <Button variant={"outline"} size={"sm"} onClick={() => k()} className={"gap-1.5"} children={[<RefreshCw className={"w-3.5 h-3.5"} />, "새로고침"]} />]} />, <div className={"grid grid-cols-4 gap-3"} children={[{
    label: "전체 발송",
    value: c,
    icon: <Mail className={"w-4 h-4 text-blue-600"} />,
    bg: "bg-blue-100",
    color: ""
  }, {
    label: "발송 완료",
    value: t,
    icon: <CircleCheck className={"w-4 h-4 text-green-600"} />,
    bg: "bg-green-100",
    color: "text-green-600"
  }, {
    label: "발송 실패",
    value: g,
    icon: <CircleX className={"w-4 h-4 text-red-600"} />,
    bg: "bg-red-100",
    color: "text-red-600"
  }, {
    label: "건너뜀",
    value: I,
    icon: <SkipForward className={"w-4 h-4 text-yellow-600"} />,
    bg: "bg-yellow-100",
    color: "text-yellow-600"
  }].map(e => <Card className={"border-0"} children={<CardContent className={"p-4"} children={<div className={"flex items-center gap-2"} children={[<div className={`w-8 h-8 rounded-lg ${e.bg} flex items-center justify-center`} children={e.icon} />, <div children={[<p className={"text-xs text-muted-foreground"} children={e.label} />, <p className={`text-lg font-bold ${e.color}`} children={e.value.toLocaleString()} />]} />]} />} />} key={e.label} />)} />, s && s.length > 0 && <Card className={"border-0"} children={[<CardHeader className={"pb-2 pt-4 px-4"} children={<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<ChartColumn className={"w-4 h-4"} />, "유형별 발송 현황"]} />} />, <CardContent className={"px-4 pb-4"} children={<div className={"flex flex-wrap gap-2"} children={Object.entries(s.reduce((e, m) => {
    const R = m.emailType;
    return e[R] || (e[R] = {
      sent: 0,
      failed: 0,
      skipped: 0
    }), e[R][m.status] = m.count, e;
  }, {})).map(([e, m]) => <div className={"flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5 text-xs"} children={[<span className={"font-medium text-gray-700"} children={$[e] ?? e} />, m.sent > 0 && <span className={"text-green-600"} children={["✓", m.sent]} />, m.failed > 0 && <span className={"text-red-600"} children={["✗", m.failed]} />, m.skipped > 0 && <span className={"text-yellow-600"} children={["⊘", m.skipped]} />]} key={e} />)} />} />]} />, <Card className={"border-0"} children={<CardContent className={"p-4"} children={<div className={"flex gap-3"} children={[<div className={"flex-1"} children={<Select value={n} onValueChange={e => {
    i(e), h(0);
  }} children={[<SelectTrigger className={"h-8 text-xs"} children={<SelectValue placeholder={"이메일 유형"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체 유형"} />, Object.entries($).map(([e, m]) => <SelectItem value={e} children={m} key={e} />)]} />]} />} />, <div className={"flex-1"} children={<Select value={N} onValueChange={e => {
    o(e), h(0);
  }} children={[<SelectTrigger className={"h-8 text-xs"} children={<SelectValue placeholder={"발송 상태"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체 상태"} />, <SelectItem value={"sent"} children={"발송 완료"} />, <SelectItem value={"failed"} children={"발송 실패"} />, <SelectItem value={"skipped"} children={"건너뜀"} />]} />]} />} />, <div className={"text-xs text-muted-foreground flex items-center"} children={["총 ", b.toLocaleString(), "건"]} />]} />} />} />, <Card className={"border-0"} children={<CardContent className={"p-0"} children={<Table children={[<TableHeader children={<TableRow className={"bg-gray-50"} children={[<TableHead className={"text-xs px-3 py-2 w-[160px]"} children={"발송 일시"} />, <TableHead className={"text-xs px-3 py-2 w-[140px]"} children={"이메일 유형"} />, <TableHead className={"text-xs px-3 py-2"} children={"수신자"} />, <TableHead className={"text-xs px-3 py-2"} children={"제목"} />, <TableHead className={"text-xs px-3 py-2 w-[100px]"} children={"상태"} />, <TableHead className={"text-xs px-3 py-2 w-[60px]"} children={"상세"} />]} />} />, <TableBody children={y ? <TableRow children={<TableCell colSpan={6} className={"text-center py-8 text-xs text-muted-foreground"} children={"로딩 중..."} />} /> : l.length === 0 ? <TableRow children={<TableCell colSpan={6} className={"text-center py-8 text-xs text-muted-foreground"} children={[<Mail className={"w-8 h-8 mx-auto mb-2 text-gray-300"} />, "발송 이력이 없습니다."]} />} /> : l.map(e => <TableRow className={"hover:bg-gray-50 cursor-pointer"} onClick={() => u(e)} children={[<TableCell className={"text-xs px-3 py-2 text-muted-foreground"} children={new Date(e.sentAt).toLocaleString("ko-KR", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  })} />, <TableCell className={"text-xs px-3 py-2"} children={<span className={"bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-[11px]"} children={$[e.emailType] ?? e.emailType} />} />, <TableCell className={"text-xs px-3 py-2 font-mono"} children={e.to} />, <TableCell className={"text-xs px-3 py-2 max-w-[200px] truncate"} children={e.subject} />, <TableCell className={"text-xs px-3 py-2"} children={<StatusBadge status={e.status} />} />, <TableCell className={"text-xs px-3 py-2"} children={<Button variant={"ghost"} size={"sm"} className={"h-6 px-2 text-xs"} children={"보기"} />} />]} key={e.id} />)} />]} />} />} />, r > 1 && <div className={"flex items-center justify-center gap-2"} children={[<Button variant={"outline"} size={"sm"} disabled={x === 0} onClick={() => h(e => e - 1)} className={"h-7 px-2"} children={<ChevronLeft className={"w-3.5 h-3.5"} />} />, <span className={"text-xs text-muted-foreground"} children={[x + 1, " / ", r]} />, <Button variant={"outline"} size={"sm"} disabled={x >= r - 1} onClick={() => h(e => e + 1)} className={"h-7 px-2"} children={<ChevronRight className={"w-3.5 h-3.5"} />} />]} />, <Dialog open={!!d} onOpenChange={() => u(null)} children={<DialogContent className={"max-w-lg"} children={[<DialogHeader children={<DialogTitle className={"text-sm"} children={"이메일 발송 상세"} />} />, d && <div className={"space-y-3 text-xs"} children={[<div className={"grid grid-cols-2 gap-2"} children={[<div children={[<p className={"text-muted-foreground mb-0.5"} children={"발송 일시"} />, <p className={"font-medium"} children={new Date(d.sentAt).toLocaleString("ko-KR")} />]} />, <div children={[<p className={"text-muted-foreground mb-0.5"} children={"상태"} />, <StatusBadge status={d.status} />]} />, <div children={[<p className={"text-muted-foreground mb-0.5"} children={"이메일 유형"} />, <p className={"font-medium"} children={$[d.emailType] ?? d.emailType} />]} />, <div children={[<p className={"text-muted-foreground mb-0.5"} children={"수신자"} />, <p className={"font-mono"} children={d.to} />]} />]} />, <div children={[<p className={"text-muted-foreground mb-0.5"} children={"제목"} />, <p className={"font-medium"} children={d.subject} />]} />, d.errorMessage && <div children={[<p className={"text-muted-foreground mb-0.5"} children={"오류 메시지"} />, <p className={"text-red-600 bg-red-50 rounded p-2 font-mono"} children={d.errorMessage} />]} />, d.metadata && <div children={[<p className={"text-muted-foreground mb-0.5"} children={"메타데이터"} />, <pre className={"bg-gray-50 rounded p-2 text-[11px] overflow-auto max-h-32"} children={JSON.stringify(JSON.parse(d.metadata), null, 2)} />]} />, d.resendId && <div children={[<p className={"text-muted-foreground mb-0.5"} children={"Resend ID"} />, <p className={"font-mono text-[11px] text-blue-600"} children={d.resendId} />]} />]} />]} />} />]} />;
}
function EmailStatsTab() {
  const {
      data: n,
      isLoading: i,
      refetch: N
    } = trpc.emailLogs.getStats.useQuery(),
    {
      data: o,
      isLoading: x
    } = trpc.emailLogs.getStatsByDate.useQuery(),
    {
      data: h,
      isLoading: d
    } = trpc.emailLogs.getStatsByType.useQuery(),
    u = n?.filter(t => t.status === "sent").reduce((t, g) => t + g.count, 0) ?? 0,
    M = n?.filter(t => t.status === "failed").reduce((t, g) => t + g.count, 0) ?? 0,
    w = n?.filter(t => t.status === "skipped").reduce((t, g) => t + g.count, 0) ?? 0,
    y = u + M + w,
    k = y > 0 ? Math.round(u / y * 100) : 0,
    s = o?.slice(-7) ?? [],
    l = s.reduce((t, g) => t + g.total, 0),
    b = s.reduce((t, g) => t + g.sent, 0),
    r = Math.max(...(o?.map(t => t.total) ?? [1]));
  return <div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={[<p className={"text-xs text-muted-foreground"} children={"전체 이메일 발송 현황 및 성공률을 확인합니다."} />, <Button variant={"outline"} size={"sm"} onClick={() => N()} className={"gap-1.5"} children={[<RefreshCw className={"w-3.5 h-3.5"} />, "새로고침"]} />]} />, <div className={"grid grid-cols-2 lg:grid-cols-4 gap-4"} children={[<Card className={"border-0 bg-gradient-to-br from-blue-50 to-blue-100"} children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<Mail className={"w-5 h-5 text-blue-600"} />, <span className={"text-sm font-medium text-blue-700"} children={"전체 발송"} />]} />, <p className={"text-3xl font-bold text-blue-900"} children={y.toLocaleString()} />, <p className={"text-xs text-blue-600 mt-1"} children={"누적 이메일 수"} />]} />} />, <Card className={"border-0 bg-gradient-to-br from-green-50 to-green-100"} children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<CircleCheck className={"w-5 h-5 text-green-600"} />, <span className={"text-sm font-medium text-green-700"} children={"발송 성공"} />]} />, <p className={"text-3xl font-bold text-green-900"} children={u.toLocaleString()} />, <p className={"text-xs text-green-600 mt-1"} children={["성공률 ", k, "%"]} />]} />} />, <Card className={"border-0 bg-gradient-to-br from-red-50 to-red-100"} children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<CircleX className={"w-5 h-5 text-red-600"} />, <span className={"text-sm font-medium text-red-700"} children={"발송 실패"} />]} />, <p className={"text-3xl font-bold text-red-900"} children={M.toLocaleString()} />, <p className={"text-xs text-red-600 mt-1"} children={["실패율 ", y > 0 ? Math.round(M / y * 100) : 0, "%"]} />]} />} />, <Card className={"border-0 bg-gradient-to-br from-amber-50 to-amber-100"} children={<CardContent className={"p-4"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<TrendingUp className={"w-5 h-5 text-amber-600"} />, <span className={"text-sm font-medium text-amber-700"} children={"최근 7일"} />]} />, <p className={"text-3xl font-bold text-amber-900"} children={l.toLocaleString()} />, <p className={"text-xs text-amber-600 mt-1"} children={["성공 ", b, "건"]} />]} />} />]} />, <Card className={"border-0"} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-base font-semibold flex items-center gap-2"} children={[<ChartColumn className={"w-4 h-4 text-blue-600"} />, "전체 발송 성공률"]} />} />, <CardContent className={"space-y-3"} children={[<div className={"space-y-1"} children={[<div className={"flex justify-between text-sm"} children={[<span className={"text-green-700 font-medium"} children={"발송 성공"} />, <span className={"text-green-700 font-bold"} children={[k, "%"]} />]} />, <Progress value={k} className={"h-3 bg-gray-100"} />]} />, <div className={"grid grid-cols-3 gap-3 pt-2"} children={[<div className={"text-center p-2 bg-green-50 rounded-lg"} children={[<p className={"text-lg font-bold text-green-700"} children={u.toLocaleString()} />, <p className={"text-xs text-green-600"} children={"성공"} />]} />, <div className={"text-center p-2 bg-red-50 rounded-lg"} children={[<p className={"text-lg font-bold text-red-700"} children={M.toLocaleString()} />, <p className={"text-xs text-red-600"} children={"실패"} />]} />, <div className={"text-center p-2 bg-amber-50 rounded-lg"} children={[<p className={"text-lg font-bold text-amber-700"} children={w.toLocaleString()} />, <p className={"text-xs text-amber-600"} children={"건너뜀"} />]} />]} />]} />]} />, <Card className={"border-0"} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-base font-semibold flex items-center gap-2"} children={[<Calendar className={"w-4 h-4 text-purple-600"} />, "최근 30일 발송 추이"]} />} />, <CardContent children={x ? <div className={"h-32 bg-gray-100 rounded animate-pulse"} /> : o && o.length > 0 ? <div className={"space-y-2"} children={[<div className={"flex items-end gap-1 h-32"} children={o.map((t, g) => {
    const I = r > 0 ? t.total / r * 100 : 0,
      c = t.total > 0 ? t.sent / t.total * 100 : 0;
    return <div className={"flex-1 flex flex-col items-center gap-0.5 group relative"} title={`${t.date}: 총 ${t.total}건 (성공 ${t.sent}, 실패 ${t.failed})`} children={<div className={"w-full rounded-t overflow-hidden"} style={{
      height: `${Math.max(I, 4)}%`
    }} children={[<div className={"w-full bg-green-400 rounded-t"} style={{
      height: `${c}%`
    }} />, t.failed > 0 && <div className={"w-full bg-red-400"} style={{
      height: `${100 - c}%`
    }} />]} />} key={g} />;
  })} />, <div className={"flex justify-between text-xs text-gray-400"} children={[<span children={o[0]?.date?.slice(5)} />, <span children={o[o.length - 1]?.date?.slice(5)} />]} />, <div className={"flex gap-4 text-xs text-gray-500"} children={[<span className={"flex items-center gap-1"} children={[<span className={"w-3 h-3 rounded bg-green-400 inline-block"} />, "성공"]} />, <span className={"flex items-center gap-1"} children={[<span className={"w-3 h-3 rounded bg-red-400 inline-block"} />, "실패"]} />]} />]} /> : <div className={"flex flex-col items-center justify-center h-32 text-gray-400"} children={[<Calendar className={"w-8 h-8 mb-2 opacity-30"} />, <p className={"text-sm"} children={"최근 30일 발송 데이터가 없습니다."} />]} />} />]} />, <Card className={"border-0"} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-base font-semibold flex items-center gap-2"} children={[<Mail className={"w-4 h-4 text-indigo-600"} />, "이메일 타입별 발송 현황"]} />} />, <CardContent children={d ? <div className={"space-y-2"} children={[1, 2, 3, 4, 5].map(t => <div className={"h-10 bg-gray-100 rounded animate-pulse"} key={t} />)} /> : h && h.length > 0 ? <div className={"space-y-2"} children={h.map(t => {
    const g = t.total > 0 ? Math.round(t.sent / t.total * 100) : 0;
    return <div className={"flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"} children={[<div className={"w-40 shrink-0"} children={[<p className={"text-sm font-medium text-gray-800 truncate"} children={$[t.emailType] ?? t.emailType} />, <p className={"text-xs text-gray-400"} children={t.emailType} />]} />, <div className={"flex-1"} children={<Progress value={g} className={"h-2"} />} />, <div className={"flex items-center gap-2 shrink-0 text-xs"} children={[<Badge variant={"outline"} className={"bg-green-50 text-green-700 border-green-200 text-[11px]"} children={["성공 ", t.sent]} />, t.failed > 0 && <Badge variant={"outline"} className={"bg-red-50 text-red-700 border-red-200 text-[11px]"} children={["실패 ", t.failed]} />, <span className={"text-gray-500 w-10 text-right"} children={[g, "%"]} />]} />]} key={t.emailType} />;
  })} /> : <div className={"flex flex-col items-center justify-center h-32 text-gray-400"} children={[<Mail className={"w-8 h-8 mb-2 opacity-30"} />, <p className={"text-sm"} children={"이메일 발송 데이터가 없습니다."} />]} />} />]} />]} />;
}
const q = [{
    label: "회원 관리",
    icon: "👤",
    types: [{
      key: "registration_complete",
      label: "회원가입 완료",
      desc: "신규 회원 가입 시 발송"
    }, {
      key: "password_changed",
      label: "비밀번호 변경 완료",
      desc: "비밀번호 변경 시 발송"
    }, {
      key: "profile_updated",
      label: "프로필 수정 확인",
      desc: "프로필 정보 변경 시 발송"
    }]
  }, {
    label: "주문 / 배송",
    icon: "📦",
    types: [{
      key: "order_confirmation",
      label: "주문 확인",
      desc: "주문 완료 시 발송"
    }, {
      key: "order_shipped",
      label: "배송 출발",
      desc: "배송 시작 시 발송"
    }, {
      key: "delivery_completion",
      label: "배송 완료",
      desc: "배송 완료 시 발송"
    }, {
      key: "order_cancellation",
      label: "주문 취소",
      desc: "주문 취소 시 발송"
    }, {
      key: "delayed_shipment",
      label: "배송 지연",
      desc: "배송 지연 시 발송"
    }, {
      key: "retry_payment",
      label: "재결제 유도",
      desc: "결제 실패 후 발송"
    }]
  }, {
    label: "문의 / 리뷰",
    icon: "💬",
    types: [{
      key: "inquiry_receipt",
      label: "문의 접수 확인",
      desc: "1:1 문의 접수 시 발송"
    }, {
      key: "inquiry_reply",
      label: "문의 답변",
      desc: "1:1 문의 답변 시 발송"
    }, {
      key: "new_product_question",
      label: "상품 Q&A 알림",
      desc: "상품 Q&A 등록 시 발송"
    }, {
      key: "review_approved",
      label: "리뷰 승인",
      desc: "리뷰 승인 시 발송"
    }, {
      key: "review_rejected",
      label: "리뷰 반려",
      desc: "리뷰 반려 시 발송"
    }, {
      key: "review_reminder_7days",
      label: "리뷰 요청 (7일)",
      desc: "구매 7일 후 발송"
    }, {
      key: "review_reminder_30days",
      label: "리뷰 요청 (30일)",
      desc: "구매 30일 후 발송"
    }]
  }, {
    label: "쿠폰 / 포인트",
    icon: "🎁",
    types: [{
      key: "coupon_issued",
      label: "쿠폰 발급",
      desc: "쿠폰 발급 시 발송"
    }, {
      key: "coupon_expiry_warning",
      label: "쿠폰 만료 예정",
      desc: "쿠폰 만료 3일 전 발송"
    }, {
      key: "birthday_coupon",
      label: "생일 쿠폰",
      desc: "생일 당일 발송"
    }, {
      key: "first_purchase_coupon",
      label: "첫 구매 감사 쿠폰",
      desc: "첫 구매 완료 시 발송"
    }, {
      key: "point_earned",
      label: "포인트 적립",
      desc: "포인트 적립 시 발송"
    }, {
      key: "point_expiry_alert",
      label: "포인트 만료 알림",
      desc: "포인트 만료 30일 전 발송"
    }]
  }, {
    label: "이벤트 / 알림",
    icon: "🎉",
    types: [{
      key: "event_started",
      label: "이벤트 시작",
      desc: "이벤트 시작 시 발송"
    }, {
      key: "event_ending_soon",
      label: "이벤트 종료 임박",
      desc: "이벤트 종료 1일 전 발송"
    }, {
      key: "restock_alert",
      label: "재입고 알림",
      desc: "재입고 시 발송"
    }, {
      key: "price_drop",
      label: "가격 인하",
      desc: "가격 인하 시 발송"
    }, {
      key: "announcement",
      label: "공지사항",
      desc: "공지사항 등록 시 발송"
    }]
  }, {
    label: "테스트",
    icon: "🧪",
    types: [{
      key: "test_email",
      label: "테스트 이메일",
      desc: "이메일 시스템 테스트용"
    }, {
      key: "test_delivery",
      label: "테스트 - 배송 완료",
      desc: "배송 완료 이메일 테스트"
    }, {
      key: "test_point_expiry",
      label: "테스트 - 포인트 만료",
      desc: "포인트 만료 이메일 테스트"
    }, {
      key: "test_review_reminder",
      label: "테스트 - 리뷰 요청",
      desc: "리뷰 요청 이메일 테스트"
    }]
  }],
  Ra = q.flatMap(n => n.types);
function EmailPreviewTab() {
  const [n, i] = React.useState("order_confirmation"),
    [N, o] = React.useState(!1),
    [x, h] = React.useState(""),
    [d, u] = React.useState(!1),
    {
      data: M,
      isLoading: w,
      refetch: y
    } = trpc.emailLogs.getPreviewHtml.useQuery({
      emailType: n
    }, {
      enabled: N
    }),
    {
      data: k,
      refetch: s
    } = trpc.admin.getEmailSettings.useQuery(),
    l = trpc.admin.updateEmailSetting.useMutation({
      onSuccess: () => {
        toast.success("설정이 저장되었습니다."), s();
      },
      onError: c => toast.error(c.message || "저장에 실패했습니다.")
    }),
    b = trpc.emailLogs.sendTestDelivery.useMutation({
      onSuccess: () => {
        toast.success(`테스트 이메일이 ${x}로 발송되었습니다.`), u(!1);
      },
      onError: c => {
        toast.error(c.message || "테스트 발송에 실패했습니다."), u(!1);
      }
    }),
    r = () => {
      if (!x) {
        toast.error("이메일 주소를 입력하세요.");
        return;
      }
      u(!0), b.mutate({
        to: x
      });
    },
    t = (c, e) => {
      l.mutate({
        key: `email_enabled_${c}`,
        value: (!e).toString()
      });
    },
    g = c => {
      if (!k) return !0;
      const e = k.find(m => m.key === `email_enabled_${c}`);
      return e ? e.value !== "false" : !0;
    },
    I = Ra.find(c => c.key === n)?.label || n;
  return <div className={"space-y-6"} children={[<div className={"grid grid-cols-1 lg:grid-cols-3 gap-6"} children={[<div className={"lg:col-span-1 space-y-4"} children={[<Card className={"border-0"} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-semibold flex items-center gap-2"} children={[<Send className={"w-4 h-4 text-blue-600"} />, "테스트 이메일 발송"]} />} />, <CardContent className={"space-y-3"} children={[<div children={[<Label className={"text-xs text-gray-600"} children={"수신 이메일 주소"} />, <Input type={"email"} placeholder={"test@example.com"} value={x} onChange={c => h(c.target.value)} className={"mt-1 h-8 text-sm"} />]} />, <Button size={"sm"} className={"w-full gap-1.5 bg-blue-600 hover:bg-blue-700"} onClick={r} disabled={d || !x} children={[<Send className={"w-3.5 h-3.5"} />, d ? "발송 중..." : "테스트 발송"]} />, <p className={"text-xs text-gray-400"} children={"배송 완료 이메일 템플릿으로 테스트 발송됩니다."} />]} />]} />, <Card className={"border-0"} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-semibold flex items-center gap-2"} children={[<Eye className={"w-4 h-4 text-purple-600"} />, "미리보기 이메일 선택"]} />} />, <CardContent children={[<Select value={n} onValueChange={i} children={[<SelectTrigger className={"h-8 text-sm"} children={<SelectValue placeholder={"이메일 타입 선택"} />} />, <SelectContent children={q.map(c => <div children={[<div className={"px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50"} children={[c.icon, " ", c.label]} />, c.types.map(e => <SelectItem value={e.key} className={"text-sm pl-4"} children={e.label} key={e.key} />)]} key={c.label} />)} />]} />, <Button size={"sm"} variant={"outline"} className={"w-full mt-2 gap-1.5"} onClick={() => o(!0)} children={[<Eye className={"w-3.5 h-3.5"} />, I, " 미리보기"]} />]} />]} />]} />, <div className={"lg:col-span-2"} children={<Card className={"border-0"} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-base font-semibold flex items-center gap-2"} children={[<Settings className={"w-4 h-4 text-gray-600"} />, "이메일 발송 활성화 설정"]} />} />, <CardContent children={<div className={"space-y-1"} children={q.map(c => <div children={[<div className={"flex items-center gap-2 py-2 px-3 bg-gray-50 rounded-lg mb-1 mt-3 first:mt-0"} children={[<span className={"text-base"} children={c.icon} />, <span className={"text-sm font-semibold text-gray-700"} children={c.label} />, <Badge variant={"outline"} className={"text-[10px] ml-auto"} children={[c.types.length, "개"]} />]} />, c.types.map(e => {
    const m = g(e.key);
    return <div className={`flex items-center justify-between p-3 rounded-lg border transition-colors cursor-pointer hover:bg-gray-50 ${n === e.key ? "border-blue-200 bg-blue-50" : "border-transparent"}`} onClick={() => i(e.key)} children={[<div className={"flex items-center gap-3"} children={[<div className={`w-2 h-2 rounded-full ${m ? "bg-green-500" : "bg-gray-300"}`} />, <div children={[<p className={"text-sm font-medium text-gray-800"} children={e.label} />, <p className={"text-xs text-gray-400"} children={e.desc} />]} />]} />, <div className={"flex items-center gap-2"} children={[<Button size={"sm"} variant={"ghost"} className={"h-7 w-7 p-0 text-gray-400 hover:text-blue-600"} onClick={R => {
      R.stopPropagation(), i(e.key), o(!0);
    }} title={"미리보기"} children={<Eye className={"w-3.5 h-3.5"} />} />, <Switch checked={m} onCheckedChange={() => t(e.key, m)} onClick={R => R.stopPropagation()} className={"data-[state=checked]:bg-green-500"} />]} />]} key={e.key} />;
  })]} key={c.label} />)} />} />]} />} />]} />, <Dialog open={N} onOpenChange={o} children={<DialogContent className={"max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"} children={[<DialogHeader children={<DialogTitle className={"flex items-center gap-2"} children={[<Mail className={"w-5 h-5 text-blue-600"} />, "이메일 미리보기: ", I, <Badge variant={"outline"} className={"ml-2 text-xs"} children={n} />]} />} />, <div className={"flex gap-2 mb-2"} children={<Button size={"sm"} variant={"outline"} className={"gap-1.5"} onClick={() => y()} children={[<RefreshCw className={"w-3.5 h-3.5"} />, "새로고침"]} />} />, <div className={"flex-1 overflow-auto border rounded-lg bg-gray-50"} children={w ? <div className={"flex items-center justify-center h-64"} children={<div className={"animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"} />} /> : M?.html ? <iframe srcDoc={M.html} className={"w-full h-full min-h-[500px] border-0"} title={"이메일 미리보기"} sandbox={"allow-same-origin"} /> : <div className={"flex flex-col items-center justify-center h-64 text-gray-400"} children={[<Mail className={"w-10 h-10 mb-3 opacity-30"} />, <p children={"이 이메일 타입의 미리보기를 불러올 수 없습니다."} />]} />} />]} />} />]} />;
}
function EmailManagement() {
  return <AdminLayout children={<div className={"space-y-4"} children={[<div children={[<h2 className={"text-xl font-bold"} children={"이메일 관리"} />, <p className={"text-xs text-muted-foreground mt-0.5"} children={"이메일 알림 설정, 발송 이력, 통계, 미리보기를 한 곳에서 관리합니다."} />]} />, <Tabs defaultValue={"settings"} children={[<TabsList className={"grid grid-cols-4 w-full"} children={[<TabsTrigger value={"settings"} className={"flex items-center gap-1.5"} children={[<Settings className={"w-4 h-4"} />, "알림 설정"]} />, <TabsTrigger value={"logs"} className={"flex items-center gap-1.5"} children={[<Mail className={"w-4 h-4"} />, "발송 이력"]} />, <TabsTrigger value={"stats"} className={"flex items-center gap-1.5"} children={[<ChartColumn className={"w-4 h-4"} />, "통계"]} />, <TabsTrigger value={"preview"} className={"flex items-center gap-1.5"} children={[<Eye className={"w-4 h-4"} />, "미리보기"]} />]} />, <TabsContent value={"settings"} className={"mt-4"} children={<EmailSettingsTab />} />, <TabsContent value={"logs"} className={"mt-4"} children={<EmailLogsTab />} />, <TabsContent value={"stats"} className={"mt-4"} children={<EmailStatsTab />} />, <TabsContent value={"preview"} className={"mt-4"} children={<EmailPreviewTab />} />]} />]} />} />;
}
export default EmailManagement;
