// November production behavior recovered into buildable source.
import { ChevronDown } from "lucide-react";
import { ChevronUp } from "lucide-react";
import { Trash2 } from "lucide-react";
import { Pen } from "lucide-react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function AdminCategoriesTab() {
  const [u, y] = React.useState(!1),
    [D, x] = React.useState(null),
    [g, O] = React.useState(null),
    [i, o] = React.useState({
      name: "",
      nameJa: "",
      slug: "",
      description: "",
      descriptionJa: "",
      imageUrl: "",
      sortOrder: 0
    }),
    T = trpc.admin.categories.useQuery(),
    w = trpc.admin.createCategory.useMutation(),
    n = trpc.admin.updateCategory.useMutation(),
    r = trpc.admin.deleteCategory.useMutation(),
    k = async a => {
      a.preventDefault();
      try {
        D ? (await n.mutateAsync({
          id: D,
          ...i
        }), toast.success("카테고리가 업데이트되었습니다.")) : (await w.mutateAsync(i), toast.success("카테고리가 생성되었습니다.")), o({
          name: "",
          nameJa: "",
          slug: "",
          description: "",
          descriptionJa: "",
          imageUrl: "",
          sortOrder: 0
        }), x(null), y(!1), T.refetch();
      } catch {
        toast.error("오류가 발생했습니다.");
      }
    },
    S = a => {
      o({
        name: a.name || "",
        nameJa: a.nameJa || "",
        slug: a.slug || "",
        description: a.description || "",
        descriptionJa: a.descriptionJa || "",
        imageUrl: a.imageUrl || "",
        sortOrder: a.sortOrder || 0
      }), x(a.id), y(!0);
    },
    m = async a => {
      if (confirm("이 카테고리를 삭제하시겠습니까?")) try {
        await r.mutateAsync({
          id: a
        }), toast.success("카테고리가 삭제되었습니다."), T.refetch();
      } catch {
        toast.error("삭제 중 오류가 발생했습니다.");
      }
    },
    I = () => {
      o({
        name: "",
        nameJa: "",
        slug: "",
        description: "",
        descriptionJa: "",
        imageUrl: "",
        sortOrder: 0
      }), x(null), y(!1);
    };
  if (T.isLoading) return <div className={"p-6 text-center"} children={"로딩 중..."} />;
  const c = T.data || [];
  return <div className={"space-y-6"} children={[<div className={"grid grid-cols-1 md:grid-cols-3 gap-4"} children={<Card children={[<CardHeader className={"pb-2"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"전체 카테고리"} />} />, <CardContent children={<p className={"text-2xl font-bold text-blue-600"} children={c.length} />} />]} />} />, u && <Card className={"border-blue-200 bg-blue-50"} children={[<CardHeader children={<CardTitle className={"flex justify-between items-center"} children={[D ? "카테고리 수정" : "새 카테고리 추가", <button onClick={I} className={"text-gray-500 hover:text-gray-700"} children={<X className={"w-5 h-5"} />} />]} />} />, <CardContent children={<form onSubmit={k} className={"space-y-4"} children={[<div className={"grid grid-cols-1 md:grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"카테고리명 (한국어)"} />, <Input value={i.name} onChange={a => o({
    ...i,
    name: a.target.value
  })} placeholder={"예: 헤어케어"} required={!0} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"카테고리명 (일본어)"} />, <Input value={i.nameJa} onChange={a => o({
    ...i,
    nameJa: a.target.value
  })} placeholder={"예: 헤어케어"} required={!0} />]} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"Slug (URL용)"} />, <Input value={i.slug} onChange={a => o({
    ...i,
    slug: a.target.value
  })} placeholder={"hair-care"} required={!0} />]} />, <div className={"grid grid-cols-1 md:grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"설명 (한국어)"} />, <Textarea value={i.description} onChange={a => o({
    ...i,
    description: a.target.value
  })} placeholder={"카테고리 설명"} rows={3} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"설명 (일본어)"} />, <Textarea value={i.descriptionJa} onChange={a => o({
    ...i,
    descriptionJa: a.target.value
  })} placeholder={"카테고리 설명"} rows={3} />]} />]} />, <div className={"grid grid-cols-1 md:grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"이미지 URL"} />, <Input value={i.imageUrl} onChange={a => o({
    ...i,
    imageUrl: a.target.value
  })} placeholder={"https://..."} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"정렬 순서"} />, <Input type={"number"} value={i.sortOrder} onChange={a => o({
    ...i,
    sortOrder: parseInt(a.target.value)
  })} />]} />]} />, <div className={"flex gap-2 justify-end"} children={[<Button type={"button"} variant={"outline"} onClick={I} children={"취소"} />, <Button type={"submit"} disabled={w.isPending || n.isPending} children={D ? "업데이트" : "추가"} />]} />]} />} />]} />, !u && <Button onClick={() => y(!0)} className={"bg-blue-600 hover:bg-blue-700"} children={[<Plus className={"w-4 h-4 mr-2"} />, "새 카테고리 추가"]} />, <div className={"space-y-2"} children={c.length === 0 ? <p className={"text-center text-gray-500 py-8"} children={"카테고리가 없습니다."} /> : c.map(a => <Card className={"hover:shadow-md transition"} children={[<div className={"p-4 cursor-pointer"} onClick={() => O(g === a.id ? null : a.id)} children={<div className={"flex items-center justify-between"} children={[<div className={"flex-1"} children={[<h3 className={"font-semibold text-gray-800"} children={a.name} />, <p className={"text-sm text-gray-600"} children={a.nameJa} />]} />, <div className={"flex items-center gap-2"} children={[<Button size={"sm"} variant={"outline"} onClick={A => {
    A.stopPropagation(), S(a);
  }} children={<Pen className={"w-4 h-4"} />} />, <Button size={"sm"} variant={"outline"} onClick={A => {
    A.stopPropagation(), m(a.id);
  }} className={"text-red-600 hover:text-red-700"} children={<Trash2 className={"w-4 h-4"} />} />, g === a.id ? <ChevronUp className={"w-5 h-5 text-gray-400"} /> : <ChevronDown className={"w-5 h-5 text-gray-400"} />]} />]} />} />, g === a.id && <div className={"border-t bg-gray-50 p-4 space-y-3"} children={[<div children={[<p className={"text-xs font-semibold text-gray-600 mb-1"} children={"Slug"} />, <p className={"text-sm text-gray-800"} children={a.slug} />]} />, a.description && <div children={[<p className={"text-xs font-semibold text-gray-600 mb-1"} children={"설명 (한국어)"} />, <p className={"text-sm text-gray-800"} children={a.description} />]} />, a.descriptionJa && <div children={[<p className={"text-xs font-semibold text-gray-600 mb-1"} children={"설명 (일본어)"} />, <p className={"text-sm text-gray-800"} children={a.descriptionJa} />]} />, a.imageUrl && <div children={[<p className={"text-xs font-semibold text-gray-600 mb-1"} children={"이미지"} />, <img src={a.imageUrl} alt={a.name} className={"w-32 h-32 object-cover rounded"} />]} />, <div children={[<p className={"text-xs font-semibold text-gray-600 mb-1"} children={"정렬 순서"} />, <p className={"text-sm text-gray-800"} children={a.sortOrder} />]} />]} />]} key={a.id} />)} />]} />;
}
export default AdminCategoriesTab;
