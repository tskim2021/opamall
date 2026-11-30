// November production behavior recovered into buildable source.
import { X } from "lucide-react";
import { Save } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function EmailTemplateManagement() {
  const [o, v] = React.useState([]),
    [l, c] = React.useState(null),
    [t, s] = React.useState({
      templateKey: "",
      templateName: "",
      subject: "",
      bodyText: "",
      isActive: !0
    }),
    [x, g] = React.useState(!1),
    {
      data: r,
      isLoading: b,
      refetch: u
    } = trpc.notification.emailTemplates.list.useQuery(),
    C = trpc.notification.emailTemplates.upsert.useMutation(),
    w = trpc.notification.emailTemplates.delete.useMutation();
  React.useEffect(() => {
    r && v(r);
  }, [r]);
  const K = a => {
      c(a), s(a);
    },
    h = () => {
      c(null), s({
        templateKey: "",
        templateName: "",
        subject: "",
        bodyText: "",
        isActive: !0
      });
    },
    A = async () => {
      if (!t.templateKey.trim() || !t.templateName.trim() || !t.subject.trim() || !t.bodyText.trim()) {
        toast.error("모든 필드를 입력해주세요.");
        return;
      }
      g(!0);
      try {
        await C.mutateAsync({
          templateKey: t.templateKey,
          templateName: t.templateName,
          subject: t.subject,
          bodyText: t.bodyText,
          isActive: t.isActive,
          description: t.description
        }), toast.success("템플릿이 저장되었습니다."), await u(), c(null);
      } catch (a) {
        toast.error("저장에 실패했습니다."), console.error(a);
      } finally {
        g(!1);
      }
    },
    S = async a => {
      if (confirm("이 템플릿을 삭제하시겠습니까?")) try {
        await w.mutateAsync({
          templateKey: a
        }), toast.success("템플릿이 삭제되었습니다."), await u(), c(null);
      } catch (k) {
        toast.error("삭제에 실패했습니다."), console.error(k);
      }
    };
  return b ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<LoaderCircle className={"w-6 h-6 animate-spin"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={[<h1 className={"text-3xl font-bold"} children={"메일 템플릿 관리"} />, <Button onClick={h} className={"gap-2"} children={[<Plus className={"w-4 h-4"} />, "새 템플릿"]} />]} />, <div className={"grid grid-cols-1 lg:grid-cols-3 gap-6"} children={[<Card className={"lg:col-span-1"} children={[<CardHeader children={<CardTitle className={"text-lg"} children={"템플릿 목록"} />} />, <CardContent className={"space-y-2"} children={o.length === 0 ? <p className={"text-sm text-muted-foreground"} children={"템플릿이 없습니다."} /> : o.map(a => <button onClick={() => K(a)} className={`w-full text-left p-3 rounded-lg border transition-colors ${l?.templateKey === a.templateKey ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted border-border"}`} children={[<div className={"font-medium text-sm"} children={a.templateName} />, <div className={"text-xs text-muted-foreground"} children={a.templateKey} />]} key={a.templateKey} />)} />]} />, <Card className={"lg:col-span-2"} children={[<CardHeader children={<CardTitle className={"text-lg"} children={l ? "템플릿 수정" : "새 템플릿 생성"} />} />, <CardContent className={"space-y-4"} children={l || t.templateKey ? <jsxRuntime.Fragment children={[<div className={"space-y-2"} children={[<label className={"text-sm font-medium"} children={"템플릿 키"} />, <Input value={t.templateKey} onChange={a => s({
    ...t,
    templateKey: a.target.value
  })} placeholder={"retry_payment"} disabled={!!l} className={"text-xs"} />, <p className={"text-xs text-muted-foreground"} children={"시스템에서 사용되는 고유 식별자입니다. 변경할 수 없습니다."} />]} />, <div className={"space-y-2"} children={[<label className={"text-sm font-medium"} children={"템플릿 이름 (한글)"} />, <Input value={t.templateName} onChange={a => s({
    ...t,
    templateName: a.target.value
  })} placeholder={"결제 재시도"} className={"text-xs"} />]} />, <div className={"space-y-2"} children={[<label className={"text-sm font-medium"} children={"메일 제목"} />, <Input value={t.subject} onChange={a => s({
    ...t,
    subject: a.target.value
  })} placeholder={"【お支払い再手続き】Coco Kusuri"} className={"text-xs"} />, <p className={"text-xs text-muted-foreground"} children={["변수 사용 가능: ", "{", "customerName", "}", ", ", "{", "orderAmount", "}", " 등"]} />]} />, <div className={"space-y-2"} children={[<label className={"text-sm font-medium"} children={"메일 본문"} />, <Textarea value={t.bodyText} onChange={a => s({
    ...t,
    bodyText: a.target.value
  })} placeholder={"메일 본문 텍스트를 입력하세요..."} rows={8} className={"text-xs resize-none"} />, <p className={"text-xs text-muted-foreground"} children={"순수 텍스트만 입력하세요. HTML 태그는 자동으로 제거됩니다."} />]} />, <div className={"space-y-2"} children={[<label className={"text-sm font-medium"} children={"설명"} />, <Textarea value={t.description || ""} onChange={a => s({
    ...t,
    description: a.target.value
  })} placeholder={"이 템플릿의 용도와 사용 가능한 변수를 설명하세요."} rows={3} className={"text-xs resize-none"} />]} />, <div className={"flex items-center gap-2 pt-2"} children={[<input type={"checkbox"} id={"isActive"} checked={t.isActive} onChange={a => s({
    ...t,
    isActive: a.target.checked
  })} className={"w-4 h-4"} />, <label htmlFor={"isActive"} className={"text-sm font-medium cursor-pointer"} children={"활성화"} />]} />, <div className={"flex gap-2 pt-4"} children={[<Button onClick={A} disabled={x} className={"gap-2 flex-1"} children={[x ? <LoaderCircle className={"w-4 h-4 animate-spin"} /> : <Save className={"w-4 h-4"} />, "저장"]} />, l && <Button onClick={() => S(l.templateKey)} variant={"destructive"} className={"gap-2"} children={[<X className={"w-4 h-4"} />, "삭제"]} />, <Button onClick={h} variant={"outline"} children={"취소"} />]} />]} /> : <p className={"text-sm text-muted-foreground text-center py-8"} children={"왼쪽에서 템플릿을 선택하거나 새 템플릿을 생성하세요."} />} />]} />]} />]} />} />;
}
export default EmailTemplateManagement;
