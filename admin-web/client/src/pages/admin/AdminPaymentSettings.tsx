// November production behavior recovered into buildable source.
import { Building2 } from "lucide-react";
import { DollarSign } from "lucide-react";
import { Hash } from "lucide-react";
import { Globe } from "lucide-react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { EyeOff } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { CircleAlert } from "lucide-react";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { CardDescription } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import { CircleX } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { CreditCard } from "lucide-react";
import { RefreshCw } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
const PROVIDERS = {
    paypal: {
      name: "PayPal",
      nameKo: "페이팔",
      description: "PayPal 계정 / 신용카드 결제 (글로벌). Sandbox 테스트 지원.",
      icon: <svg viewBox={"0 0 24 24"} className={"w-5 h-5"} fill={"currentColor"} children={<path d={"M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788l.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"} />} />,
      color: "text-[#003087] bg-blue-50 border-blue-200",
      fields: [{
        key: "publicKey",
        label: "Client ID",
        placeholder: "AXxxxxxx...",
        required: !0
      }, {
        key: "secretKey",
        label: "Client Secret",
        placeholder: "Client Secret",
        required: !0,
        secret: !0
      }],
      defaultCurrencies: ["USD", "EUR", "JPY", "KRW"],
      docsUrl: "https://developer.paypal.com/dashboard/applications"
    },
    cookiepay: {
      name: "CookiePay (Pay2Pay Global)",
      nameKo: "쿠키페이",
      description: "한국 PG 결제. 카드, 가상계좌, 휴대폰 소액 결제 지원. (Pay2Pay Global)",
      icon: <span className={"text-base"} children={"🍪"} />,
      color: "text-yellow-700 bg-yellow-50 border-yellow-300",
      isManual: !1,
      fields: [{
        key: "publicKey",
        label: "연동 ID (API ID)",
        placeholder: "쿠키페이 관리자에서 발급된 API ID",
        required: !0
      }, {
        key: "secretKey",
        label: "시크릿 키 (Secret Key)",
        placeholder: "쿠키페이 관리자에서 발급된 시크릿 키",
        required: !0,
        secret: !0
      }],
      defaultCurrencies: ["KRW"],
      docsUrl: "https://www.cookiepayments.com/docs/manual"
    },
    stripe: {
      name: "Stripe",
      nameKo: "스트라이프",
      description: "글로벌 카드 결제 플랫폼. Visa, Mastercard, JCB 등 지원.",
      icon: <CreditCard className={"w-5 h-5"} />,
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
      fields: [{
        key: "publicKey",
        label: "Publishable Key (공개 키)",
        placeholder: "pk_test_...",
        required: !0
      }, {
        key: "secretKey",
        label: "Secret Key (비밀 키)",
        placeholder: "sk_test_...",
        required: !0,
        secret: !0
      }, {
        key: "webhookSecret",
        label: "Webhook Secret",
        placeholder: "whsec_...",
        secret: !0
      }],
      defaultCurrencies: ["KRW", "JPY", "USD", "EUR"],
      docsUrl: "https://dashboard.stripe.com/apikeys"
    },
    airwallex: {
      name: "Airwallex",
      nameKo: "에어월렉스",
      description: "크로스보더 결제 플랫폼. 다국가 통화 지원.",
      icon: <Globe className={"w-5 h-5"} />,
      color: "text-blue-600 bg-blue-50 border-blue-200",
      fields: [{
        key: "publicKey",
        label: "Client ID",
        required: !0
      }, {
        key: "secretKey",
        label: "API Key",
        required: !0,
        secret: !0
      }, {
        key: "webhookSecret",
        label: "Webhook Secret",
        secret: !0
      }],
      defaultCurrencies: ["KRW", "JPY", "USD", "EUR", "CNY"],
      docsUrl: "https://www.airwallex.com/docs/api"
    },
    "2checkout": {
      name: "2Checkout (Verifone)",
      nameKo: "2체크아웃",
      description: "디지털 커머스 결제 플랫폼.",
      icon: <Hash className={"w-5 h-5"} />,
      color: "text-orange-600 bg-orange-50 border-orange-200",
      fields: [{
        key: "publicKey",
        label: "Merchant Code (머천트 코드)",
        required: !0
      }, {
        key: "secretKey",
        label: "Secret Key (비밀 키)",
        required: !0,
        secret: !0
      }, {
        key: "webhookSecret",
        label: "IPN Secret",
        secret: !0
      }, {
        key: "extraConfig",
        extraKey: "sellerId",
        label: "Seller ID",
        required: !0
      }],
      defaultCurrencies: ["USD", "EUR", "JPY"],
      docsUrl: "https://knowledgecenter.2checkout.com"
    },
    payoneer: {
      name: "Payoneer",
      nameKo: "페이오니아",
      description: "글로벌 송금 서비스. 수동 결제 확인 방식.",
      icon: <DollarSign className={"w-5 h-5"} />,
      color: "text-red-600 bg-red-50 border-red-200",
      isManual: !0,
      fields: [{
        key: "extraConfig",
        extraKey: "payoneerEmail",
        label: "Payoneer 이메일",
        placeholder: "your@payoneer.com",
        required: !0
      }, {
        key: "extraConfig",
        extraKey: "accountName",
        label: "계정 이름"
      }, {
        key: "extraConfig",
        extraKey: "instructions",
        label: "결제 안내 메시지",
        multiline: !0,
        placeholder: "고객에게 표시될 결제 안내 메시지를 입력하세요."
      }],
      defaultCurrencies: ["USD", "EUR", "KRW", "JPY"]
    },
    bank_transfer: {
      name: "Bank Transfer",
      nameKo: "무통장 송금",
      description: "계좌이체 / 무통장 입금. 수동 결제 확인 방식.",
      icon: <Building2 className={"w-5 h-5"} />,
      color: "text-green-600 bg-green-50 border-green-200",
      isManual: !0,
      fields: [{
        key: "extraConfig",
        extraKey: "bankName",
        label: "은행명",
        placeholder: "예: 신한은행",
        required: !0
      }, {
        key: "extraConfig",
        extraKey: "accountNumber",
        label: "계좌번호",
        placeholder: "예: 110-123-456789",
        required: !0
      }, {
        key: "extraConfig",
        extraKey: "accountHolder",
        label: "예금주",
        placeholder: "예: 주식회사 야쿠리",
        required: !0
      }, {
        key: "extraConfig",
        extraKey: "branchName",
        label: "지점명",
        placeholder: "예: 강남지점"
      }, {
        key: "extraConfig",
        extraKey: "swiftCode",
        label: "SWIFT 코드 (해외 송금용)",
        placeholder: "예: SHBKKRSE"
      }, {
        key: "extraConfig",
        extraKey: "paymentDeadlineDays",
        label: "입금 기한 (일수)",
        placeholder: "예: 3 (주문 후 3일 이내 입금 요망)"
      }, {
        key: "extraConfig",
        extraKey: "instructions",
        label: "입금 안내 메시지",
        multiline: !0,
        placeholder: "고객에게 표시될 입금 안내 메시지를 입력하세요."
      }],
      defaultCurrencies: ["KRW", "JPY"]
    }
  },
  A = ["stripe", "airwallex", "2checkout", "payoneer", "paypal", "bank_transfer", "cookiepay"],
  c = () => ({
    publicKey: "",
    secretKey: "",
    webhookSecret: "",
    mode: "test",
    displayName: "",
    extraConfig: {}
  });
function AdminPaymentSettings() {
  const [y, j] = React.useState("stripe"),
    [p, h] = React.useState({
      stripe: c(),
      airwallex: c(),
      "2checkout": c(),
      payoneer: c(),
      paypal: c(),
      bank_transfer: c(),
      cookiepay: c()
    }),
    [_, $] = React.useState({}),
    [B, u] = React.useState(null),
    {
      data: m,
      isLoading: W,
      refetch: f
    } = trpc.paymentSettings.adminList.useQuery(),
    F = trpc.paymentSettings.adminSave.useMutation({
      onSuccess: () => {
        toast.success("결제 설정이 저장되었습니다."), f(), u(null);
      },
      onError: t => {
        toast.error(t.message || "저장에 실패했습니다."), u(null);
      }
    }),
    N = trpc.paymentSettings.adminToggle.useMutation({
      onSuccess: (t, a) => {
        toast.success(`${PROVIDERS[a.provider].nameKo} 결제 수단이 ${a.isActive ? "활성화" : "비활성화"}되었습니다.`), f();
      },
      onError: t => {
        toast.error(t.message || "오류가 발생했습니다.");
      }
    });
  React.useEffect(() => {
    if (!m) return;
    const t = {
      ...p
    };
    m.forEach(a => {
      const i = a.provider,
        n = a.extraConfig || {};
      t[i] = {
        publicKey: a.publicKey || "",
        secretKey: a.secretKey || "",
        webhookSecret: a.webhookSecret || "",
        mode: a.mode,
        displayName: a.displayName || "",
        extraConfig: n
      };
    }), h(t);
  }, [m]);
  const k = t => m?.find(a => a.provider === t),
    o = (t, a, i) => {
      h(n => ({
        ...n,
        [t]: {
          ...n[t],
          [a]: i
        }
      }));
    },
    w = (t, a, i) => {
      h(n => ({
        ...n,
        [t]: {
          ...n[t],
          extraConfig: {
            ...n[t].extraConfig,
            [a]: i
          }
        }
      }));
    },
    J = t => {
      const a = p[t];
      u(t), F.mutate({
        provider: t,
        displayName: a.displayName || void 0,
        publicKey: a.publicKey || void 0,
        secretKey: a.secretKey || void 0,
        webhookSecret: a.webhookSecret || void 0,
        extraConfig: Object.keys(a.extraConfig).length > 0 ? a.extraConfig : void 0,
        mode: a.mode
      });
    },
    L = (t, a) => {
      N.mutate({
        provider: t,
        isActive: a
      });
    },
    V = t => {
      $(a => ({
        ...a,
        [t]: !a[t]
      }));
    };
  return W ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<RefreshCw className={"w-6 h-6 animate-spin text-gray-400"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={<div children={[<h2 className={"text-xl font-bold flex items-center gap-2"} children={[<CreditCard className={"w-5 h-5 text-pink-600"} />, "결제 수단 설정"]} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"결제 수단을 활성화하고 API 키를 설정하세요. 활성화된 수단만 결제 페이지에 표시됩니다."} />]} />} />, <div className={"grid grid-cols-6 gap-3 mb-6"} children={A.map(t => {
    const a = k(t),
      i = PROVIDERS[t],
      n = a?.isActive === 1;
    return <button onClick={() => j(t)} className={`p-3 rounded-xl border-2 text-left transition-all ${y === t ? "border-pink-400 bg-pink-50" : "border-gray-200 bg-white hover:border-gray-300"}`} children={[<div className={`inline-flex items-center justify-center w-8 h-8 rounded-lg mb-2 ${i.color}`} children={i.icon} />, <div className={"text-xs font-semibold text-gray-800 truncate"} children={i.nameKo} />, <div className={"flex items-center gap-1 mt-1"} children={[n ? <CircleCheck className={"w-3 h-3 text-green-500"} /> : <CircleX className={"w-3 h-3 text-gray-300"} />, <span className={`text-[10px] ${n ? "text-green-600" : "text-gray-400"}`} children={n ? "활성" : "비활성"} />, i.isManual && <span className={"text-[10px] text-amber-500 ml-1"} children={"수동"} />]} />]} key={t} />;
  })} />, <Tabs value={y} onValueChange={t => j(t)} children={[<TabsList className={"mb-4 hidden"} children={A.map(t => <TabsTrigger value={t} children={PROVIDERS[t].nameKo} key={t} />)} />, A.map(t => {
    const a = PROVIDERS[t],
      i = k(t),
      n = p[t],
      C = i?.isActive === 1,
      K = B === t;
    return <TabsContent value={t} children={<Card children={[<CardHeader className={"pb-4"} children={<div className={"flex items-start justify-between"} children={[<div className={"flex items-center gap-3"} children={[<div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border ${a.color}`} children={a.icon} />, <div children={[<CardTitle className={"text-lg"} children={a.name} />, <CardDescription children={a.description} />]} />]} />, <div className={"flex items-center gap-3"} children={[a.isManual && <Badge variant={"outline"} className={"text-amber-600 border-amber-300 bg-amber-50"} children={"수동 결제"} />, <div className={"flex items-center gap-2"} children={[<span className={"text-sm text-gray-600"} children={C ? "활성화됨" : "비활성화됨"} />, <Switch checked={C} onCheckedChange={s => L(t, s)} disabled={N.isPending} />]} />]} />]} />} />, <CardContent className={"space-y-5"} children={[!a.isManual && <div className={"flex items-center gap-4 p-3 bg-gray-50 rounded-lg"} children={[<div className={"flex-1"} children={[<Label className={"text-sm font-medium"} children={"운영 모드"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"테스트 모드에서는 실제 결제가 이루어지지 않습니다."} />]} />, <Select value={n.mode} onValueChange={s => o(t, "mode", s)} children={[<SelectTrigger className={"w-32"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"test"} children={<span className={"flex items-center gap-1.5"} children={[<CircleAlert className={"w-3.5 h-3.5 text-amber-500"} />, "테스트"]} />} />, <SelectItem value={"live"} children={<span className={"flex items-center gap-1.5"} children={[<CircleCheck className={"w-3.5 h-3.5 text-green-500"} />, "라이브"]} />} />]} />]} />]} />, <div className={"space-y-1.5"} children={[<Label htmlFor={`${t}-displayName`} className={"text-sm font-medium"} children={["표시 이름 ", <span className={"text-gray-400 font-normal"} children={"(선택)"} />]} />, <Input id={`${t}-displayName`} value={n.displayName} onChange={s => o(t, "displayName", s.target.value)} placeholder={`예: ${a.nameKo}`} className={"max-w-sm"} />, <p className={"text-xs text-gray-400"} children={"결제 페이지에 표시될 이름입니다."} />]} />, <div className={"space-y-4"} children={<div className={"border-t pt-4"} children={[<h3 className={"text-sm font-semibold text-gray-700 mb-3 flex items-center gap-1.5"} children={[<Info className={"w-4 h-4 text-gray-400"} />, "API 설정", a.docsUrl && <a href={a.docsUrl} target={"_blank"} rel={"noopener noreferrer"} className={"text-xs text-blue-500 hover:underline ml-1"} children={"(공식 문서)"} />]} />, <div className={"grid gap-4"} children={a.fields.map(s => {
      const l = `${t}-${s.key}-${s.extraKey || ""}`,
        S = s.secret,
        v = _[l],
        I = s.key === "extraConfig" && s.extraKey ? n.extraConfig[s.extraKey] || "" : n[s.key] || "";
      return <div className={"space-y-1.5"} children={[<Label htmlFor={l} className={"text-sm font-medium"} children={[s.label, s.required && <span className={"text-red-500 ml-1"} children={"*"} />]} />, s.multiline ? <Textarea id={l} value={I} onChange={r => {
        s.key === "extraConfig" && s.extraKey ? w(t, s.extraKey, r.target.value) : o(t, s.key, r.target.value);
      }} placeholder={s.placeholder} rows={3} className={"resize-none"} /> : <div className={"relative"} children={[<Input id={l} type={S && !v ? "password" : "text"} value={I} onChange={r => {
        s.key === "extraConfig" && s.extraKey ? w(t, s.extraKey, r.target.value) : o(t, s.key, r.target.value);
      }} placeholder={s.placeholder} className={S ? "pr-10 font-mono text-sm" : "font-mono text-sm"} />, S && <button type={"button"} onClick={() => V(l)} className={"absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"} children={v ? <EyeOff className={"w-4 h-4"} /> : <Eye className={"w-4 h-4"} />} />]} />]} key={l} />;
    })} />]} />} />, <div className={"flex items-center justify-between pt-4 border-t"} children={[<div className={"text-xs text-gray-400"} children={i?.updatedAt ? `마지막 수정: ${new Date(i.updatedAt).toLocaleString("ko-KR")}` : "아직 저장된 설정이 없습니다."} />, <Button onClick={() => J(t)} disabled={K} className={"bg-pink-600 hover:bg-pink-700 text-white"} children={K ? <jsxRuntime.Fragment children={[<RefreshCw className={"w-4 h-4 mr-2 animate-spin"} />, "저장 중..."]} /> : <jsxRuntime.Fragment children={[<Save className={"w-4 h-4 mr-2"} />, "설정 저장"]} />} />]} />]} />]} />} key={t} />;
  })]} />, y === "cookiepay" && <div className={"mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex gap-3"} children={[<span className={"text-xl flex-shrink-0"} children={"🍪"} />, <div className={"text-sm text-yellow-800"} children={[<p className={"font-semibold mb-2"} children={"쿠키페이 (Pay2Pay Global) 연동 방법"} />, <ol className={"space-y-1.5 text-xs list-decimal list-inside"} children={[<li children={[<a href={"https://www.pay2payglobal.com"} target={"_blank"} rel={"noopener noreferrer"} className={"text-blue-600 hover:underline font-medium"} children={"pay2payglobal.com"} />, " 에서 회원가입 후 상점 신청을 완료하세요."]} />, <li children={["승인 후 관리자 페이지 → 연동관리 메뉴에서 ", <strong children={"API ID"} />, "와 ", <strong children={"Secret Key"} />, "를 발급받으세요."]} />, <li children={"위에서 발급받은 API ID와 Secret Key를 입력하고 저장하세요."} />, <li children={"연동 테스트 후 활성화 토글을 켜세요."} />]} />, <div className={"mt-2 flex gap-2"} children={[<a href={"https://www.cookiepayments.com/docs/manual"} target={"_blank"} rel={"noopener noreferrer"} className={"inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"} children={"📖 공식 연동 메뉴얼 보기"} />, <span className={"text-gray-300"} children={"│"} />, <a href={"https://www.pay2payglobal.com/info/api"} target={"_blank"} rel={"noopener noreferrer"} className={"inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"} children={"🔗 API 안내 페이지"} />]} />]} />]} />, <div className={"mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl flex gap-3"} children={[<Info className={"w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5"} />, <div className={"text-sm text-blue-700"} children={[<p className={"font-semibold mb-1"} children={"결제 설정 안내"} />, <ul className={"space-y-1 text-xs"} children={[<li children={"• 활성화된 결제 수단만 결제 페이지에 표시됩니다."} />, <li children={"• 비밀 키(Secret Key)는 저장 후 마지막 4자리만 표시됩니다."} />, <li children={"• 무통장 송금 / Payoneer는 수동 결제 확인이 필요합니다."} />, <li children={"• 라이브 모드로 전환하기 전에 테스트 모드에서 충분히 테스트하세요."} />, <li children={"• 쿠키페이는 한국 PG사로 신용카드, 직불카드, 휴대폰 소액 결제를 지원합니다."} />]} />]} />]} />]} />} />;
}
export default AdminPaymentSettings;
