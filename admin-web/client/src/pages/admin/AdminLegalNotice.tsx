// November production behavior recovered into buildable source.
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { CardContent } from "@/components/ui/card";
import { CardDescription } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import React from "react";
import { trpc } from "@/lib/trpc";
import { TabsContent } from "@/components/ui/tabs";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
const F = {
  tokushoho: {
    title: "특정상거래법에 기반한 표기",
    description: "특정상거래법에 기반한 표기 내용을 편집합니다",
    defaultTitle: "특정상거래법에 기반한 표기"
  },
  privacy_policy: {
    title: "개인정보처리방침",
    description: "개인정보처리방침 내용을 편집합니다",
    defaultTitle: "개인정보처리방침"
  },
  terms_of_service: {
    title: "이용약관",
    description: "이용약관 내용을 편집합니다",
    defaultTitle: "이용약관"
  },
  first_time_customer: {
    title: "처음 오신 고객님께",
    description: "회사 소개/안내 페이지 내용을 편집합니다",
    defaultTitle: "처음 방문하시는 고객님께"
  }
};
function LegalEditor({
  legalKey: t
}) {
  const d = F[t],
    {
      data: s,
      isLoading: j
    } = trpc.legalNotice.get.useQuery({
      key: t
    }),
    A = trpc.useUtils(),
    [o, p] = React.useState(""),
    [r, u] = React.useState(""),
    [N, h] = React.useState(!0);
  React.useEffect(() => {
    s && (p(s.titleJa), u(s.contentJa), h(s.isPublished === 1));
  }, [s]);
  const m = trpc.legalNotice.adminUpsert.useMutation({
      onSuccess: () => {
        A.legalNotice.get.invalidate({
          key: t
        }), toast.success("저장되었습니다");
      },
      onError: a => {
        toast.error(`저장에 실패했습니다: ${a.message}`);
      }
    }),
    f = () => {
      if (!o.trim() || !r.trim()) {
        toast.error("제목과 내용을 입력해주세요");
        return;
      }
      m.mutate({
        key: t,
        titleJa: o,
        contentJa: r,
        isPublished: N ? 1 : 0
      });
    };
  return j ? <div className={"flex items-center justify-center py-12"} children={<LoaderCircle className={"w-8 h-8 animate-spin text-primary"} />} /> : <Card children={[<CardHeader children={[<CardTitle children={d.title} />, <CardDescription children={d.description} />]} />, <CardContent className={"space-y-4"} children={[<div children={[<label className={"text-sm font-medium mb-2 block"} children={"제목 (일본어)"} />, <Input value={o} onChange={a => p(a.target.value)} placeholder={d.defaultTitle} />]} />, <div children={[<label className={"text-sm font-medium mb-2 block"} children={"내용 (일본어)"} />, <Textarea value={r} onChange={a => u(a.target.value)} placeholder={"내용을 입력해주세요"} rows={20} className={"font-mono text-sm"} />, <p className={"text-xs text-muted-foreground mt-2"} children={"줄바꿈은 자동으로 반영됩니다."} />]} />, <div className={"flex items-center gap-2"} children={[<input type={"checkbox"} id={`published-${t}`} checked={N} onChange={a => h(a.target.checked)} className={"w-4 h-4"} />, <label htmlFor={`published-${t}`} className={"text-sm"} children={"공개"} />]} />, <Button onClick={f} disabled={m.isPending} className={"w-full"} children={m.isPending ? <jsxRuntime.Fragment children={[<LoaderCircle className={"w-4 h-4 mr-2 animate-spin"} />, "저장 중..."]} /> : <jsxRuntime.Fragment children={[<Save className={"w-4 h-4 mr-2"} />, "저장"]} />} />]} />]} />;
}
function AdminLegalNotice() {
  return <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={<div children={[<h2 className={"text-xl font-bold"} children={"법적 문서 관리"} />, <p className={"text-xs text-muted-foreground mt-0.5"} children={"특정상거래법 표기, 개인정보처리방침, 이용약관, 첫음 오신 고객님께 페이지를 관리합니다."} />]} />} />, <Tabs defaultValue={"tokushoho"} className={"w-full"} children={[<TabsList className={"grid w-full grid-cols-4"} children={[<TabsTrigger value={"tokushoho"} children={"특정상거래법"} />, <TabsTrigger value={"privacy_policy"} children={"개인정보처리방침"} />, <TabsTrigger value={"terms_of_service"} children={"이용약관"} />, <TabsTrigger value={"first_time_customer"} children={"처음 오신 고객님께"} />]} />, <TabsContent value={"tokushoho"} className={"mt-6"} children={<LegalEditor legalKey={"tokushoho"} />} />, <TabsContent value={"privacy_policy"} className={"mt-6"} children={<LegalEditor legalKey={"privacy_policy"} />} />, <TabsContent value={"terms_of_service"} className={"mt-6"} children={<LegalEditor legalKey={"terms_of_service"} />} />, <TabsContent value={"first_time_customer"} className={"mt-6"} children={<LegalEditor legalKey={"first_time_customer"} />} />]} />]} />} />;
}
export default AdminLegalNotice;
