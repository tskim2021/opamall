// November production behavior recovered into buildable source.
import { Trash2 } from "lucide-react";
import { Pen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import React from "react";
function AdminAnnouncementsTab() {
  const [u, y] = React.useState([]),
    [D, x] = React.useState(!1),
    [g, O] = React.useState(null),
    [i, o] = React.useState({
      titleJa: "",
      contentJa: "",
      isActive: !0,
      sortOrder: 0
    }),
    {
      data: T,
      refetch: w
    } = trpc.announcements.adminGetAll.useQuery(),
    n = trpc.announcements.adminCreate.useMutation({
      onSuccess: () => {
        o({
          titleJa: "",
          contentJa: "",
          isActive: !0,
          sortOrder: 0
        }), w();
      }
    }),
    r = trpc.announcements.adminUpdate.useMutation({
      onSuccess: () => {
        O(null), o({
          titleJa: "",
          contentJa: "",
          isActive: !0,
          sortOrder: 0
        }), w();
      }
    }),
    k = trpc.announcements.adminDelete.useMutation({
      onSuccess: () => {
        w();
      }
    }),
    S = async () => {
      if (!i.titleJa.trim() || !i.contentJa.trim()) {
        alert("제목과 내용을 입력해주세요.");
        return;
      }
      g ? await r.mutateAsync({
        id: g,
        titleJa: i.titleJa,
        contentJa: i.contentJa,
        isActive: i.isActive,
        sortOrder: i.sortOrder
      }) : await n.mutateAsync({
        titleJa: i.titleJa,
        contentJa: i.contentJa,
        isActive: i.isActive,
        sortOrder: i.sortOrder
      });
    },
    m = a => {
      O(a.id), o({
        titleJa: a.titleJa,
        contentJa: a.contentJa,
        isActive: a.isActive,
        sortOrder: a.sortOrder
      });
    },
    I = async a => {
      confirm("이 공지사항을 삭제하시겠습니까?") && (await k.mutateAsync({
        id: a
      }));
    },
    c = () => {
      O(null), o({
        titleJa: "",
        contentJa: "",
        isActive: !0,
        sortOrder: 0
      });
    };
  return <div className={"space-y-6"} children={[<div className={"bg-white p-6 rounded-lg border border-border"} children={[<h3 className={"text-lg font-semibold mb-4"} children={g ? "공지사항 편집" : "새 공지사항 추가"} />, <div className={"space-y-4"} children={[<div children={[<label className={"block text-sm font-medium mb-2"} children={"제목"} />, <Input value={i.titleJa} onChange={a => o({
    ...i,
    titleJa: a.target.value
  })} placeholder={"공지사항 제목 입력"} />]} />, <div children={[<label className={"block text-sm font-medium mb-2"} children={"내용"} />, <Textarea value={i.contentJa} onChange={a => o({
    ...i,
    contentJa: a.target.value
  })} placeholder={"공지사항 내용 입력"} rows={5} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium mb-2"} children={"정렬 순서"} />, <Input type={"number"} value={i.sortOrder} onChange={a => o({
    ...i,
    sortOrder: parseInt(a.target.value) || 0
  })} />]} />, <div children={[<label className={"block text-sm font-medium mb-2"} children={"상태"} />, <select value={i.isActive ? "active" : "inactive"} onChange={a => o({
    ...i,
    isActive: a.target.value === "active"
  })} className={"w-full px-3 py-2 border border-border rounded-md"} children={[<option value={"active"} children={"공개"} />, <option value={"inactive"} children={"비공개"} />]} />]} />]} />, <div className={"flex gap-2"} children={[<Button onClick={S} disabled={n.isPending || r.isPending} className={"bg-primary hover:bg-primary/90"} children={g ? "업데이트" : "추가"} />, g && <Button onClick={c} variant={"outline"} children={"취소"} />]} />]} />]} />, <div className={"bg-white p-6 rounded-lg border border-border"} children={[<h3 className={"text-lg font-semibold mb-4"} children={"공지사항 목록"} />, T && T.length > 0 ? <div className={"space-y-3"} children={T.map(a => <div className={"flex items-start justify-between p-4 border border-border rounded-lg hover:bg-gray-50"} children={[<div className={"flex-1"} children={[<div className={"flex items-center gap-2 mb-2"} children={[<h4 className={"font-medium"} children={a.titleJa} />, <span className={`text-xs px-2 py-1 rounded ${a.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`} children={a.isActive ? "공개" : "비공개"} />]} />, <p className={"text-sm text-gray-600 line-clamp-2"} children={a.contentJa} />, <p className={"text-xs text-gray-500 mt-2"} children={["작성일: ", new Date(a.createdAt).toLocaleDateString("ja-JP")]} />]} />, <div className={"flex gap-2 ml-4"} children={[<Button size={"sm"} variant={"outline"} onClick={() => m(a)} children={<Pen className={"w-4 h-4"} />} />, <Button size={"sm"} variant={"outline"} onClick={() => I(a.id)} disabled={k.isPending} children={<Trash2 className={"w-4 h-4"} />} />]} />]} key={a.id} />)} /> : <p className={"text-gray-500 text-center py-8"} children={"공지사항이 아직 없습니다"} />]} />]} />;
}
export default AdminAnnouncementsTab;
