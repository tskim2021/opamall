// November production behavior recovered into buildable source.
import { DialogFooter } from "@/components/ui/dialog";
import { Info } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import AdminLayout from "@/components/AdminLayout";
import { Textarea } from "@/components/ui/textarea";
import { CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import { ChartColumn } from "lucide-react";
import { Clock } from "lucide-react";
import { Eye } from "lucide-react";
import { Send } from "lucide-react";
import { Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Mail } from "lucide-react";
import { Plus } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { CircleAlert } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
const sa = {
    all: "전체 회원",
    marketing: "마케팅 수신 동의자",
    newsletter: "뉴스레터 구독자",
    active: "최근 30일 구매 회원",
    inactive: "90일 이상 미구매 회원 (휴면)",
    vip: "VIP 등급 회원",
    custom: "직접 입력"
  },
  la = {
    draft: {
      label: "초안",
      variant: "secondary"
    },
    scheduled: {
      label: "예약됨",
      variant: "outline"
    },
    sending: {
      label: "발송 중",
      variant: "default"
    },
    sent: {
      label: "발송 완료",
      variant: "default"
    },
    failed: {
      label: "실패",
      variant: "destructive"
    },
    cancelled: {
      label: "취소됨",
      variant: "secondary"
    }
  },
  ta = `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><meta name="viewport"content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;font-family:'Segoe UI',sans-serif;background:#f3f4f6;">
 <table width="100%"cellpadding="0"cellspacing="0"style="background:#f3f4f6;padding:40px 20px;">
 <tr><td align="center">
 <table width="600"cellpadding="0"cellspacing="0"style="background:white;border-radius:16px;overflow:hidden;box-:0 4px 20px rgba(0,0,0,0.08);">
 <!-- 헤더 -->
 <tr>
 <td style="background:linear-gradient(135deg,#dc2626,#b91c1c);padding:40px 30px;text-align:center;">
 <div style="color:white;font-size:22px;font-weight:800;">💊 ококくすり</div>
 <h1 style="margin:16px 0 0;color:white;font-size:24px;font-weight:700;">제목을 입력하세요</h1>
 </td>
 </tr>
 <!-- 본문 -->
 <tr>
 <td style="padding:40px 30px;">
 <p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.7;">
 안녕하세요, <strong>ококくすり</strong>입니다.
 </p>
 <p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.7;">
 이곳에 메일 내용을 작성하세요.
 </p>
 <!-- CTA 버튼 -->
 <div style="text-align:center;margin:32px 0;">
 <a href="https://cocokusuri.com"style="display:inline-block;background:#dc2626;color:white;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:700;font-size:15px;">
 쇼핑하러 가기
 </a>
 </div>
 </td>
 </tr>
 <!-- 푸터 -->
 <tr>
 <td style="background:#1f2937;padding:24px 30px;text-align:center;">
 <p style="margin:0;color:#9ca3af;font-size:12px;line-height:1.7;">
 © 2025 ококくすり · <a href="https://cocokusuri.com/mypage/email-preferences"style="color:#f87171;text-decoration:none;">수신 거부</a>
 </p>
 </td>
 </tr>
 </table>
 </td></tr>
 </table>
</body>
</html>`,
  D = {
    name: "",
    subject: "",
    previewText: "",
    senderName: "ококくすり",
    senderEmail: "noreply@cocokusuri.com",
    targetSegment: "marketing",
    customEmails: "",
    contentType: "html",
    htmlContent: ta,
    textContent: "",
    scheduledAt: "",
    notes: ""
  };
function BulkEmail() {
  const [m, h] = React.useState("list"),
    [k, ia] = React.useState(null),
    [l, i] = React.useState(D),
    [F, ca] = React.useState(""),
    [na, f] = React.useState(!1),
    [$, da] = React.useState(null),
    [ma, Q] = React.useState(!1),
    [C, ra] = React.useState("all"),
    [y, w] = React.useState(""),
    [V, S] = React.useState(!1),
    r = trpc.useUtils(),
    T = trpc.bulkEmail.validateApiKey.useQuery(void 0, {
      retry: !1
    }),
    O = trpc.bulkEmail.getApiKey.useQuery(void 0, {
      retry: !1
    }),
    b = trpc.bulkEmail.listCampaigns.useQuery({
      limit: 50,
      offset: 0,
      status: C === "all" ? void 0 : C || void 0
    }),
    R = trpc.bulkEmail.previewRecipientCount.useQuery({
      segment: l.targetSegment,
      customEmails: l.customEmails || void 0
    }, {
      enabled: m === "create" || m === "edit"
    });
  trpc.bulkEmail.getCampaign.useQuery({
    id: k
  }, {
    enabled: k !== null && m === "edit"
  });
  const A = trpc.bulkEmail.createCampaign.useMutation({
      onSuccess: () => {
        toast.success("캠페인이 저장되었습니다."), r.bulkEmail.listCampaigns.invalidate(), h("list"), i(D);
      },
      onError: e => toast.error(`저장 실패: ${e.message}`)
    }),
    I = trpc.bulkEmail.updateCampaign.useMutation({
      onSuccess: () => {
        toast.success("캠페인이 수정되었습니다."), r.bulkEmail.listCampaigns.invalidate(), h("list");
      },
      onError: e => toast.error(`수정 실패: ${e.message}`)
    }),
    oa = trpc.bulkEmail.deleteCampaign.useMutation({
      onSuccess: () => {
        toast.success("캠페인이 삭제되었습니다."), r.bulkEmail.listCampaigns.invalidate();
      },
      onError: e => toast.error(`삭제 실패: ${e.message}`)
    }),
    P = trpc.bulkEmail.sendTest.useMutation({
      onSuccess: () => toast.success("테스트 메일 발송 완료"),
      onError: e => toast.error(`테스트 발송 실패: ${e.message}`)
    }),
    M = trpc.bulkEmail.sendCampaign.useMutation({
      onSuccess: e => {
        toast.success(`발송 완료: ${e.sentCount}명 성공, ${e.failedCount}명 실패`), r.bulkEmail.listCampaigns.invalidate(), f(!1);
      },
      onError: e => {
        toast.error(`발송 실패: ${e.message}`), f(!1);
      }
    }),
    L = trpc.bulkEmail.saveApiKey.useMutation({
      onSuccess: () => {
        toast.success("Brevo API 키가 저장되었습니다."), w(""), S(!1), r.bulkEmail.validateApiKey.invalidate(), r.bulkEmail.getApiKey.invalidate();
      },
      onError: e => toast.error(`API 키 저장 실패: ${e.message}`)
    }),
    xa = trpc.bulkEmail.syncCampaignStats.useMutation({
      onSuccess: () => {
        toast.success("통계가 동기화되었습니다."), r.bulkEmail.listCampaigns.invalidate();
      },
      onError: e => toast.error(`동기화 실패: ${e.message}`)
    }),
    ua = e => {
      ia(e), h("edit");
      const s = b.data?.campaigns.find(x => x.id === e);
      s && i({
        name: s.name,
        subject: s.subject,
        previewText: s.previewText || "",
        senderName: s.senderName,
        senderEmail: s.senderEmail,
        targetSegment: s.targetSegment,
        customEmails: s.customEmails || "",
        contentType: s.contentType,
        htmlContent: s.htmlContent || ta,
        textContent: s.textContent || "",
        scheduledAt: s.scheduledAt ? new Date(s.scheduledAt).toISOString().slice(0, 16) : "",
        notes: s.notes || ""
      });
    },
    pa = (e = !0) => {
      if (!l.name || !l.subject) {
        toast.error("캠페인 이름과 제목은 필수입니다.");
        return;
      }
      const s = {
        ...l,
        targetSegment: l.targetSegment,
        scheduledAt: l.scheduledAt || void 0,
        customEmails: l.customEmails || void 0,
        htmlContent: l.htmlContent || void 0,
        textContent: l.textContent || void 0,
        notes: l.notes || void 0,
        previewText: l.previewText || void 0
      };
      m === "edit" && k ? I.mutate({
        id: k,
        ...s
      }) : A.mutate(s);
    },
    ga = e => {
      da(e), f(!0);
    },
    ha = e => {
      const s = F.split(/[\n,;]/).map(x => x.trim()).filter(x => x.includes("@"));
      if (s.length === 0) {
        toast.error("테스트 이메일 주소를 입력하세요.");
        return;
      }
      P.mutate({
        campaignId: e,
        testEmails: s.slice(0, 5)
      });
    },
    E = T.data?.valid,
    ka = () => <div className={`rounded-lg border p-4 ${E ? "border-green-200 bg-green-50" : "border-amber-200 bg-amber-50"}`} children={[<div className={"flex items-start justify-between gap-4"} children={[<div className={"flex gap-3 items-start flex-1"} children={[E ? <CircleCheckBig className={"h-5 w-5 text-green-600 mt-0.5 shrink-0"} /> : <CircleAlert className={"h-5 w-5 text-amber-500 mt-0.5 shrink-0"} />, <div className={"flex-1"} children={E ? <div className={"text-sm text-green-800"} children={[<p className={"font-semibold"} children={"Brevo 연결됨"} />, <p children={["계정: ", <strong children={T.data?.email} />, " (", T.data?.plan, " 플랜)"]} />, O.data?.masked && <p className={"text-xs mt-1 font-mono text-green-700"} children={["키: ", O.data.masked]} />]} /> : <div className={"text-sm text-amber-800"} children={[<p className={"font-semibold mb-1"} children={"Brevo API 키를 설정해 주세요"} />, <p className={"text-xs mb-2"} children={[<a href={"https://app.brevo.com"} target={"_blank"} rel={"noopener noreferrer"} className={"underline inline-flex items-center gap-1"} children={["app.brevo.com ", <ExternalLink className={"h-3 w-3"} />]} />, "", '→ 프로필 → SMTP & API → API Keys →"키 생성"']} />]} />} />]} />, <Button size={"sm"} variant={"outline"} onClick={() => S(!V)} className={"shrink-0"} children={[<Key className={"h-3.5 w-3.5 mr-1"} />, E ? "API 키 변경" : "API 키 입력"]} />]} />, V && <div className={"mt-3 pt-3 border-t border-amber-200 flex gap-2"} children={[<Input type={"password"} placeholder={"xkeysib-... 형식의 Brevo API 키를 입력하세요"} value={y} onChange={e => w(e.target.value)} className={"flex-1 font-mono text-sm"} />, <Button size={"sm"} onClick={() => L.mutate({
      apiKey: y
    })} disabled={!y.trim() || L.isPending} children={L.isPending ? "저장 중..." : "저장"} />, <Button size={"sm"} variant={"ghost"} onClick={() => {
      S(!1), w("");
    }} children={"취소"} />]} />]} />,
    Ea = () => <div className={"space-y-6"} children={[<ka />, <div className={"flex items-center justify-between gap-4"} children={[<div className={"flex items-center gap-2"} children={[<Select value={C} onValueChange={ra} children={[<SelectTrigger className={"w-36"} children={<SelectValue placeholder={"전체 상태"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체 상태"} />, <SelectItem value={"draft"} children={"초안"} />, <SelectItem value={"scheduled"} children={"예약됨"} />, <SelectItem value={"sent"} children={"발송 완료"} />, <SelectItem value={"failed"} children={"실패"} />]} />]} />, <Button variant={"outline"} size={"sm"} onClick={() => r.bulkEmail.listCampaigns.invalidate()} children={[<RefreshCw className={"h-4 w-4 mr-1"} />, " 새로고침"]} />]} />, <Button onClick={() => {
      i(D), h("create");
    }} children={[<Plus className={"h-4 w-4 mr-1"} />, " 새 캠페인"]} />]} />, b.isLoading ? <div className={"text-center py-12 text-muted-foreground"} children={"불러오는 중..."} /> : b.data?.campaigns.length === 0 ? <div className={"text-center py-16 text-muted-foreground"} children={[<Mail className={"h-12 w-12 mx-auto mb-3 opacity-30"} />, <p className={"font-medium"} children={"캠페인이 없습니다."} />, <p className={"text-sm mt-1"} children={"새 캠페인을 만들어 대량 메일을 발송하세요."} />]} /> : <div className={"space-y-3"} children={b.data?.campaigns.map(e => {
      const s = la[e.status] || la.draft,
        x = e.sentCount > 0 ? (e.openCount / e.sentCount * 100).toFixed(1) : "0.0";
      return <Card className={""} children={<CardContent className={"p-4"} children={<div className={"flex items-start justify-between gap-4"} children={[<div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 mb-1"} children={[<Badge variant={s.variant} children={s.label} />, <span className={"text-xs text-muted-foreground"} children={sa[e.targetSegment]} />]} />, <h3 className={"font-semibold text-sm truncate"} children={e.name} />, <p className={"text-xs text-muted-foreground truncate mt-0.5"} children={e.subject} />, e.status === "sent" && <div className={"flex gap-4 mt-2 text-xs text-muted-foreground"} children={[<span className={"flex items-center gap-1"} children={[<Users className={"h-3 w-3"} />, e.recipientCount.toLocaleString(), "명"]} />, <span className={"flex items-center gap-1"} children={[<Send className={"h-3 w-3"} />, e.sentCount.toLocaleString(), "건 발송"]} />, <span className={"flex items-center gap-1"} children={[<Eye className={"h-3 w-3"} />, x, "% 열람"]} />]} />, e.scheduledAt && e.status === "scheduled" && <p className={"text-xs text-amber-600 mt-1 flex items-center gap-1"} children={[<Clock className={"h-3 w-3"} />, new Date(e.scheduledAt).toLocaleString("ko-KR"), " 예약"]} />]} />, <div className={"flex items-center gap-1 shrink-0"} children={[e.status === "draft" || e.status === "scheduled" ? <jsxRuntime.Fragment children={[<Button size={"sm"} variant={"outline"} onClick={() => ua(e.id)} children={"편집"} />, <Button size={"sm"} onClick={() => ga(e.id)} disabled={!E} children={[<Send className={"h-3 w-3 mr-1"} />, "발송"]} />]} /> : e.status === "sent" && e.brevoCampaignId ? <Button size={"sm"} variant={"outline"} onClick={() => xa.mutate({
        campaignId: e.id
      })} children={[<ChartColumn className={"h-3 w-3 mr-1"} />, "통계 동기화"]} /> : null, <Button size={"sm"} variant={"ghost"} className={"text-destructive hover:text-destructive"} onClick={() => oa.mutate({
        id: e.id
      })} children={<Trash2 className={"h-3 w-3"} />} />]} />]} />} />} key={e.id} />;
    })} />]} />,
    ja = () => <div className={"space-y-6"} children={[<div className={"flex items-center gap-2"} children={[<Button variant={"ghost"} size={"sm"} onClick={() => h("list")} children={"← 목록으로"} />, <h2 className={"font-semibold"} children={m === "create" ? "새 캠페인" : "캠페인 편집"} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-base"} children={"기본 정보"} />} />, <CardContent className={"space-y-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label children={"캠페인 이름 (내부용) *"} />, <Input value={l.name} onChange={e => i(s => ({
      ...s,
      name: e.target.value
    }))} placeholder={"예: 5월 신상품 안내"} className={"mt-1"} />]} />, <div children={[<Label children={"메일 제목 *"} />, <Input value={l.subject} onChange={e => i(s => ({
      ...s,
      subject: e.target.value
    }))} placeholder={"예: 🌸 5월 신상품이 도착했습니다!"} className={"mt-1"} />]} />]} />, <div children={[<Label children={"미리보기 텍스트 (받은편지함 제목 아래 표시)"} />, <Input value={l.previewText} onChange={e => i(s => ({
      ...s,
      previewText: e.target.value
    }))} placeholder={"예: 지금 바로 확인해보세요 →"} className={"mt-1"} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label children={"발신자 이름"} />, <Input value={l.senderName} onChange={e => i(s => ({
      ...s,
      senderName: e.target.value
    }))} className={"mt-1"} />]} />, <div children={[<Label children={"발신자 이메일"} />, <Input value={l.senderEmail} onChange={e => i(s => ({
      ...s,
      senderEmail: e.target.value
    }))} className={"mt-1"} />]} />]} />]} />]} />, <Card children={[<CardHeader className={"pb-3"} children={[<CardTitle className={"text-base"} children={"수신자 설정"} />, <CardDescription children={"이메일 수신 동의 여부가 자동으로 필터링됩니다."} />]} />, <CardContent className={"space-y-4"} children={[<div className={"flex items-end gap-4"} children={[<div className={"flex-1"} children={[<Label children={"수신자 세그먼트"} />, <Select value={l.targetSegment} onValueChange={e => i(s => ({
      ...s,
      targetSegment: e
    }))} children={[<SelectTrigger className={"mt-1"} children={<SelectValue />} />, <SelectContent children={Object.entries(sa).map(([e, s]) => <SelectItem value={e} children={s} key={e} />)} />]} />]} />, <div className={"flex items-center gap-2 pb-1 text-sm text-muted-foreground"} children={[<Users className={"h-4 w-4"} />, R.isLoading ? "계산 중..." : `약 ${R.data?.count?.toLocaleString() ?? 0}명`]} />]} />, l.targetSegment === "custom" && <div children={[<Label children={"이메일 목록 (줄바꿈, 쉼표, 세미콜론으로 구분)"} />, <Textarea value={l.customEmails} onChange={e => i(s => ({
      ...s,
      customEmails: e.target.value
    }))} placeholder={`user1@example.com
user2@example.com`} rows={5} className={"mt-1 font-mono text-sm"} />]} />]} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-base"} children={"메일 내용"} />} />, <CardContent className={"space-y-4"} children={[<div className={"flex gap-2"} children={[<Button size={"sm"} variant={l.contentType === "html" ? "default" : "outline"} onClick={() => i(e => ({
      ...e,
      contentType: "html"
    }))} children={"HTML"} />, <Button size={"sm"} variant={l.contentType === "text" ? "default" : "outline"} onClick={() => i(e => ({
      ...e,
      contentType: "text"
    }))} children={"텍스트"} />, l.contentType === "html" && <Button size={"sm"} variant={"outline"} onClick={() => Q(!0)} children={[<Eye className={"h-3 w-3 mr-1"} />, "미리보기"]} />]} />, l.contentType === "html" ? <Textarea value={l.htmlContent} onChange={e => i(s => ({
      ...s,
      htmlContent: e.target.value
    }))} rows={18} className={"font-mono text-xs"} placeholder={"HTML 코드를 입력하세요..."} /> : <Textarea value={l.textContent} onChange={e => i(s => ({
      ...s,
      textContent: e.target.value
    }))} rows={12} placeholder={"텍스트 내용을 입력하세요..."} />]} />]} />, <Card children={[<CardHeader className={"pb-3"} children={[<CardTitle className={"text-base"} children={"예약 발송 (선택)"} />, <CardDescription children={"비워두면 즉시 발송됩니다."} />]} />, <CardContent children={<Input type={"datetime-local"} value={l.scheduledAt} onChange={e => i(s => ({
      ...s,
      scheduledAt: e.target.value
    }))} />} />]} />, m === "edit" && k && <Card children={[<CardHeader className={"pb-3"} children={[<CardTitle className={"text-base"} children={"테스트 발송"} />, <CardDescription children={"실제 발송 전 테스트 이메일로 확인하세요. (최대 5개)"} />]} />, <CardContent children={<div className={"flex gap-2"} children={[<Input value={F} onChange={e => ca(e.target.value)} placeholder={"test@example.com, test2@example.com"} className={"flex-1"} />, <Button variant={"outline"} onClick={() => ha(k)} disabled={P.isPending || !E} children={P.isPending ? "발송 중..." : "테스트 발송"} />]} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-base"} children={"메모 (내부용)"} />} />, <CardContent children={<Textarea value={l.notes} onChange={e => i(s => ({
      ...s,
      notes: e.target.value
    }))} rows={3} placeholder={"캠페인 관련 메모를 입력하세요..."} />} />]} />, <div className={"flex gap-2 justify-end"} children={[<Button variant={"outline"} onClick={() => h("list")} children={"취소"} />, <Button onClick={() => pa()} disabled={A.isPending || I.isPending} children={A.isPending || I.isPending ? "저장 중..." : "저장"} />]} />]} />;
  return <AdminLayout children={<div className={"p-6 max-w-4xl mx-auto"} children={[<div className={"mb-6"} children={[<h1 className={"text-2xl font-bold flex items-center gap-2"} children={[<Mail className={"h-6 w-6 text-primary"} />, "대량 메일 발송"]} />, <p className={"text-muted-foreground text-sm mt-1"} children={"Brevo API를 통해 고객 세그먼트별 대량 마케팅 메일을 발송합니다."} />]} />, m === "list" && <Ea />, (m === "create" || m === "edit") && <ja />, <Dialog open={na} onOpenChange={f} children={<DialogContent children={[<DialogHeader children={<DialogTitle children={"캠페인 발송 확인"} />} />, <div className={"py-2 text-sm text-muted-foreground space-y-2"} children={[<p children={"선택한 캠페인을 지금 발송하시겠습니까?"} />, <div className={"rounded-lg bg-amber-50 border border-amber-200 p-3 flex gap-2 text-amber-800 text-xs"} children={[<Info className={"h-4 w-4 shrink-0 mt-0.5"} />, <span children={"발송 후에는 취소할 수 없습니다. 수신자 수와 내용을 다시 한번 확인하세요."} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => f(!1)} children={"취소"} />, <Button onClick={() => $ && M.mutate({
    campaignId: $
  })} disabled={M.isPending} children={M.isPending ? <jsxRuntime.Fragment children={[<RefreshCw className={"h-4 w-4 mr-1 animate-spin"} />, "발송 중..."]} /> : <jsxRuntime.Fragment children={[<Send className={"h-4 w-4 mr-1"} />, "발송하기"]} />} />]} />]} />} />, <Dialog open={ma} onOpenChange={Q} children={<DialogContent className={"max-w-3xl max-h-[80vh] overflow-y-auto"} children={[<DialogHeader children={<DialogTitle children={"HTML 미리보기"} />} />, <div className={"border rounded-lg overflow-hidden"} children={<iframe srcDoc={l.htmlContent} className={"w-full h-[500px]"} title={"이메일 미리보기"} sandbox={"allow-same-origin"} />} />]} />} />]} />} />;
}
export default BulkEmail;
