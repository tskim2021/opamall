// November production behavior recovered into buildable source.
import { AlertDialogAction } from "@/components/ui/alert-dialog";
import { AlertDialogCancel } from "@/components/ui/alert-dialog";
import { AlertDialogFooter } from "@/components/ui/alert-dialog";
import { AlertDialogDescription } from "@/components/ui/alert-dialog";
import { AlertDialogTitle } from "@/components/ui/alert-dialog";
import { AlertDialogHeader } from "@/components/ui/alert-dialog";
import { AlertDialogContent } from "@/components/ui/alert-dialog";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogDescription } from "@/components/ui/dialog";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { Calendar } from "lucide-react";
import { Star } from "lucide-react";
import { CircleX } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CardContent } from "@/components/ui/card";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { Tabs } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function StarRating({
  rating: a
}) {
  return <span className={"flex items-center gap-0.5"} children={[1, 2, 3, 4, 5].map(r => <Star className={`w-3 h-3 ${r <= a ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} key={r} />)} />;
}
function StatusBadge({
  status: a
}) {
  return a === "approved" ? <Badge className={"bg-green-100 text-green-700 text-xs"} children={"승인"} /> : a === "rejected" ? <Badge className={"bg-red-100 text-red-700 text-xs"} children={"거절"} /> : <Badge className={"bg-yellow-100 text-yellow-700 text-xs"} children={"대기"} />;
}
function AdminReviews() {
  const [a, r] = React.useState("all"),
    [u, v] = React.useState(null),
    [D, A] = React.useState(null),
    [h, x] = React.useState(null),
    [w, j] = React.useState(""),
    S = trpc.review.adminCounts.useQuery(),
    N = trpc.review.adminList.useQuery(a === "all" ? {} : {
      status: a
    }),
    c = trpc.useUtils(),
    o = trpc.review.adminUpdateStatus.useMutation({
      onSuccess: (s, m) => {
        m.status === "approved" ? toast.success("리뷰 승인 완료 - 리뷰가 공개됩니다.") : toast.success("리뷰 거절 완료 - 리뷰가 비공개 처리됩니다."), c.review.adminList.invalidate(), c.review.adminCounts.invalidate();
      },
      onError: s => toast.error(s.message)
    }),
    k = trpc.review.adminDelete.useMutation({
      onSuccess: () => {
        toast.success("리뷰 삭제 완료"), v(null), c.review.adminList.invalidate(), c.review.adminCounts.invalidate();
      },
      onError: s => toast.error(s.message)
    }),
    T = trpc.review.setBest.useMutation({
      onSuccess: () => {
        toast.success("베스트 리뷰 변경 완료"), c.review.adminList.invalidate();
      }
    }),
    b = trpc.review.adminUpdateCreatedAt.useMutation({
      onSuccess: () => {
        toast.success("리뷰 작성 날짜 변경 완료"), x(null), j(""), c.review.adminList.invalidate();
      },
      onError: s => toast.error(s.message)
    }),
    n = S.data,
    y = N.data ?? [];
  return <AdminLayout children={[<div className={"p-4 space-y-4"} children={[<div children={[<h1 className={"text-xl font-bold text-gray-900"} children={"리뷰 관리"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"고객 리뷰를 검토하고 승인/거절할 수 있습니다."} />]} />, <div className={"grid grid-cols-4 gap-3"} children={[{
    label: "전체",
    value: n?.total ?? 0,
    color: "text-gray-700"
  }, {
    label: "대기",
    value: n?.pending ?? 0,
    color: "text-yellow-600"
  }, {
    label: "승인",
    value: n?.approved ?? 0,
    color: "text-green-600"
  }, {
    label: "거절",
    value: n?.rejected ?? 0,
    color: "text-red-600"
  }].map(s => <Card className={"p-3"} children={[<p className={"text-xs text-gray-500"} children={s.label} />, <p className={`text-2xl font-bold ${s.color}`} children={s.value} />]} key={s.label} />)} />, <Tabs value={a} onValueChange={s => r(s)} children={<TabsList className={"h-8"} children={[<TabsTrigger value={"all"} className={"text-xs px-3"} children={"전체"} />, <TabsTrigger value={"pending"} className={"text-xs px-3"} children={["대기 ", n?.pending ? <span className={"ml-1 bg-yellow-500 text-white rounded-full px-1.5 text-[10px]"} children={n.pending} /> : null]} />, <TabsTrigger value={"approved"} className={"text-xs px-3"} children={"승인"} />, <TabsTrigger value={"rejected"} className={"text-xs px-3"} children={"거절"} />]} />} />, N.isLoading ? <div className={"text-center py-10 text-gray-400 text-sm"} children={"로딩 중..."} /> : y.length === 0 ? <div className={"text-center py-10 text-gray-400 text-sm"} children={"리뷰가 없습니다."} /> : <div className={"space-y-2"} children={y.map(s => {
    const m = Array.isArray(s.images) ? s.images : (() => {
        try {
          return s.images ? JSON.parse(s.images) : [];
        } catch {
          return [];
        }
      })(),
      R = D === s.id;
    return <Card className={"overflow-hidden"} children={<CardContent className={"p-3"} children={<div className={"flex items-start gap-3"} children={[s.productImageUrl && <img src={s.productImageUrl} alt={""} className={"w-12 h-12 object-contain rounded border flex-shrink-0 bg-gray-50"} />, <div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 flex-wrap"} children={[<StatusBadge status={s.status} />, s.isBest && <Badge className={"bg-pink-100 text-pink-700 text-xs"} children={"베스트"} />, <StarRating rating={s.rating} />, <span className={"text-xs text-gray-500"} children={new Date(s.createdAt).toLocaleDateString("ko-KR")} />]} />, <p className={"text-xs text-gray-500 mt-0.5 truncate"} children={[s.productNameJa || s.productName || "상품 없음", " · ", s.userName]} />, s.title && <p className={"text-sm font-medium text-gray-800 mt-1"} children={s.title} />, <p className={`text-xs text-gray-600 mt-0.5 ${R ? "" : "line-clamp-2"}`} children={s.content} />, (s.content?.length ?? 0) > 100 && <button className={"text-xs text-blue-500 mt-0.5"} onClick={() => A(R ? null : s.id)} children={R ? "접기" : "더 보기"} />, m.length > 0 && <div className={"flex gap-1 mt-1"} children={m.map((B, I) => <img src={B} alt={""} className={"w-10 h-10 object-cover rounded border"} key={I} />)} />]} />, <div className={"flex flex-col gap-1 flex-shrink-0"} children={[s.status !== "approved" && <Button size={"sm"} variant={"outline"} className={"h-7 text-xs text-green-600 border-green-200 hover:bg-green-50"} onClick={() => o.mutate({
      reviewId: s.id,
      status: "approved"
    })} disabled={o.isPending} children={[<CircleCheckBig className={"w-3 h-3 mr-1"} />, " 승인"]} />, s.status !== "rejected" && <Button size={"sm"} variant={"outline"} className={"h-7 text-xs text-red-600 border-red-200 hover:bg-red-50"} onClick={() => o.mutate({
      reviewId: s.id,
      status: "rejected"
    })} disabled={o.isPending} children={[<CircleX className={"w-3 h-3 mr-1"} />, " 거절"]} />, <Button size={"sm"} variant={"outline"} className={`h-7 text-xs ${s.isBest ? "text-pink-600 border-pink-200" : "text-gray-500"}`} onClick={() => T.mutate({
      reviewId: s.id,
      isBest: !s.isBest
    })} children={[<Star className={"w-3 h-3 mr-1"} />, " ", s.isBest ? "베스트 해제" : "베스트"]} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs text-gray-500 hover:text-blue-600"} onClick={() => {
      x({
        id: s.id,
        currentDate: new Date(s.createdAt)
      }), j(new Date(s.createdAt).toISOString().split("T")[0]);
    }} children={[<Calendar className={"w-3 h-3 mr-1"} />, " 날짜 변경"]} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs text-gray-500 hover:text-red-600"} onClick={() => v(s.id)} children={[<Trash2 className={"w-3 h-3 mr-1"} />, " 삭제"]} />]} />]} />} />} key={s.id} />;
  })} />]} />, <Dialog open={h !== null} onOpenChange={() => x(null)} children={<DialogContent children={[<DialogHeader children={[<DialogTitle children={"리뷰 작성 날짜 변경"} />, <DialogDescription children={"리뷰의 작성 날짜를 변경합니다."} />]} />, <div className={"space-y-4 py-4"} children={<div className={"space-y-2"} children={[<Label htmlFor={"review-date"} children={"작성 날짜"} />, <Input id={"review-date"} type={"date"} value={w} onChange={s => j(s.target.value)} />]} />} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => x(null)} children={"취소"} />, <Button onClick={() => {
    h && w && b.mutate({
      reviewId: h.id,
      createdAt: new Date(w)
    });
  }} disabled={b.isPending} children={"변경"} />]} />]} />} />, <AlertDialog open={u !== null} onOpenChange={() => v(null)} children={<AlertDialogContent children={[<AlertDialogHeader children={[<AlertDialogTitle children={"리뷰를 삭제하시겠습니까?"} />, <AlertDialogDescription children={"이 작업은 되돌릴 수 없습니다."} />]} />, <AlertDialogFooter children={[<AlertDialogCancel children={"취소"} />, <AlertDialogAction className={"bg-red-600 hover:bg-red-700"} onClick={() => u && k.mutate({
    reviewId: u
  })} children={"삭제"} />]} />]} />} />]} />;
}
export default AdminReviews;
