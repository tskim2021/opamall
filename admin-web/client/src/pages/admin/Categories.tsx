// November production behavior recovered into buildable source.
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { SquarePen } from "lucide-react";
import { GripVertical } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { Save } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
function AdminCategories() {
  const {
      user: O,
      loading: I
    } = useAuth(),
    [M, o] = React.useState(!1),
    [j, k] = React.useState(null),
    [t, c] = React.useState({
      name: "",
      nameJa: "",
      slug: "",
      description: "",
      descriptionJa: ""
    }),
    [g, h] = React.useState(null),
    [P, C] = React.useState(null),
    [x, f] = React.useState(null),
    {
      data: J,
      isLoading: A
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!O
    }),
    {
      data: T,
      isLoading: $,
      refetch: p
    } = trpc.admin.categories.useQuery(void 0, {
      enabled: J === !0
    }),
    b = trpc.admin.createCategory.useMutation({
      onSuccess: () => {
        toast.success("카테고리가 생성되었습니다"), o(!1), y(), p();
      },
      onError: a => toast.error(a.message)
    }),
    N = trpc.admin.updateCategory.useMutation({
      onSuccess: () => {
        toast.success("카테고리가 업데이트되었습니다"), o(!1), y(), p();
      },
      onError: a => toast.error(a.message)
    }),
    z = trpc.admin.deleteCategory.useMutation({
      onSuccess: () => {
        toast.success("카테고리가 삭제되었습니다"), p();
      },
      onError: a => toast.error(a.message)
    }),
    v = trpc.admin.updateCategorySortOrders.useMutation({
      onSuccess: () => {
        toast.success("노출 순서가 저장되었습니다"), p(), f(null);
      },
      onError: a => toast.error(`순서 저장 실패: ${a.message}`)
    }),
    B = trpc.admin.updateCategory.useMutation({
      onSuccess: () => p(),
      onError: a => toast.error(`저장 실패: ${a.message}`)
    }),
    y = () => {
      c({
        name: "",
        nameJa: "",
        slug: "",
        description: "",
        descriptionJa: ""
      }), k(null);
    },
    L = () => {
      if (!t.name || !t.nameJa || !t.slug) {
        toast.error("필수 항목을 입력해주세요");
        return;
      }
      j ? N.mutate({
        id: j.id,
        ...t
      }) : b.mutate(t);
    },
    F = a => {
      k(a), c({
        name: a.name,
        nameJa: a.nameJa,
        slug: a.slug || "",
        description: a.description || "",
        descriptionJa: a.descriptionJa || ""
      }), o(!0);
    },
    q = a => {
      confirm("이 카테고리를 삭제하시겠습니까?") && z.mutate({
        id: a
      });
    },
    w = (T || []).slice().sort((a, s) => (a.sortOrder ?? 0) - (s.sortOrder ?? 0)),
    E = x ? x.map(a => w.find(s => s.id === a)).filter(Boolean) : w,
    G = (a, s) => {
      h(s), a.dataTransfer.effectAllowed = "move";
    },
    H = (a, s) => {
      a.preventDefault(), a.dataTransfer.dropEffect = "move", C(s);
    },
    Q = (a, s) => {
      if (a.preventDefault(), g === null || g === s) {
        h(null), C(null);
        return;
      }
      const i = x || w.map(W => W.id),
        n = i.indexOf(g),
        U = i.indexOf(s),
        D = [...i];
      D.splice(n, 1), D.splice(U, 0, g), f(D), h(null), C(null);
    },
    V = () => {
      h(null), C(null);
    },
    R = () => {
      if (!x) return;
      const a = x.map((s, i) => ({
        id: s,
        sortOrder: i
      }));
      v.mutate({
        orders: a
      });
    },
    K = (a, s) => {
      const i = parseInt(s);
      isNaN(i) || B.mutate({
        id: a,
        sortOrder: i
      });
    };
  return I || A ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : !O || !J ? <AdminLayout children={<div className={"text-center py-12"} children={<h2 className={"text-xl font-bold text-gray-800 mb-4"} children={"접근 권한이 없습니다"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={[<h2 className={"text-xl font-bold"} children={"카테고리 관리"} />, <Button onClick={() => {
    y(), o(!0);
  }} className={"bg-pink-600 hover:bg-pink-700 flex items-center gap-2"} children={[<Plus size={16} />, "새 카테고리 등록"]} />]} />, <Card children={[<CardHeader children={<div className={"flex items-center justify-between"} children={[<CardTitle children={"카테고리 목록"} />, <p className={"text-xs text-muted-foreground"} children={"순위 숫자가 작을수록 상위 노출 · 드래그로 순서 변경 가능"} />]} />} />, x && <div className={"mx-6 mb-3 flex items-center gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded-lg"} children={[<span className={"text-xs text-yellow-700"} children={"순서가 변경되었습니다. 저장하시겠습니까?"} />, <Button size={"sm"} className={"h-7 text-xs bg-yellow-500 hover:bg-yellow-600"} onClick={R} disabled={v.isPending} children={[<Save className={"h-3 w-3 mr-1"} />, v.isPending ? "저장 중..." : "순서 저장"]} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs"} onClick={() => f(null)} children={"취소"} />]} />, <CardContent children={<table className={"w-full"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"w-8 px-2 py-2 text-left text-xs font-medium text-gray-700"} />, <th className={"w-16 px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"순위"} />, <th className={"w-12 px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"ID"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"카테고리명 (일본어)"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"카테고리명 (한국어)"} />, <th className={"w-20 px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"상품 수"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"설명"} />, <th className={"w-28 px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"작업"} />]} />} />, <tbody className={"divide-y divide-gray-200"} children={$ ? <tr children={<td colSpan={8} className={"px-3 py-4 text-center text-xs text-gray-500"} children={"로딩 중..."} />} /> : E.length === 0 ? <tr children={<td colSpan={8} className={"px-3 py-4 text-center text-xs text-gray-500"} children={"카테고리가 없습니다"} />} /> : E.map(a => {
    const s = g === a.id,
      i = P === a.id;
    return <tr draggable={!0} onDragStart={n => G(n, a.id)} onDragOver={n => H(n, a.id)} onDrop={n => Q(n, a.id)} onDragEnd={V} className={`hover:bg-gray-50 transition-all ${s ? "opacity-40" : ""} ${i ? "border-t-2 border-blue-400" : ""}`} children={[<td className={"px-2 py-2 cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500"} children={<GripVertical className={"h-4 w-4"} />} />, <td className={"px-3 py-2 text-center"} children={<input type={"number"} defaultValue={a.sortOrder ?? 0} onBlur={n => K(a.id, n.target.value)} className={"w-14 text-xs text-center border border-gray-200 rounded px-1 py-0.5 focus:outline-none focus:border-blue-400"} title={"숫자가 작을수록 상위 노출 (0이 기본)"} key={`${a.id}-${a.sortOrder}`} />} />, <td className={"px-3 py-2 text-xs font-medium text-gray-900"} children={a.id} />, <td className={"px-3 py-2 text-xs text-gray-800 font-medium"} children={[a.icon && <span className={"mr-1"} children={a.icon} />, a.nameJa]} />, <td className={"px-3 py-2 text-xs text-gray-600"} children={a.name} />, <td className={"px-3 py-2 text-xs text-center"} children={<span className={"inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700"} children={[a.productCount ?? 0, "개"]} />} />, <td className={"px-3 py-2 text-xs text-gray-600 truncate max-w-xs"} children={a.descriptionJa || "-"} />, <td className={"px-3 py-2"} children={<div className={"flex items-center gap-1"} children={[<Button variant={"outline"} size={"sm"} onClick={() => F(a)} children={<SquarePen className={"h-3.5 w-3.5"} />} />, <Button variant={"outline"} size={"sm"} onClick={() => q(a.id)} className={"text-red-600 hover:text-red-700"} children={<Trash2 className={"h-3.5 w-3.5"} />} />]} />} />]} key={a.id} />;
  })} />]} />} />]} />, <Dialog open={M} onOpenChange={o} children={<DialogContent className={"max-w-2xl"} children={[<DialogHeader children={<DialogTitle children={j ? "카테고리 수정" : "신규 카테고리 생성"} />} />, <div className={"space-y-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"카테고리명 (일본어) *"} />, <Input value={t.nameJa} onChange={a => c({
    ...t,
    nameJa: a.target.value
  })} placeholder={"예: 멘탈케어·수면"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"카테고리명 (한국어) *"} />, <Input value={t.name} onChange={a => c({
    ...t,
    name: a.target.value
  })} placeholder={"예: 수면·정신건강 관리"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"슬러그 *"} />, <Input value={t.slug} onChange={a => c({
    ...t,
    slug: a.target.value
  })} placeholder={"예: mental-care-sleep"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"설명 (일본어)"} />, <Input value={t.descriptionJa} onChange={a => c({
    ...t,
    descriptionJa: a.target.value
  })} placeholder={"카테고리 설명"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"설명 (영어)"} />, <Input value={t.description} onChange={a => c({
    ...t,
    description: a.target.value
  })} placeholder={"Category description"} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => o(!1)} children={"취소"} />, <Button onClick={L} disabled={b.isPending || N.isPending} className={"bg-pink-600 hover:bg-pink-700"} children={b.isPending || N.isPending ? "저장 중..." : "저장"} />]} />]} />} />]} />} />;
}
export default AdminCategories;
