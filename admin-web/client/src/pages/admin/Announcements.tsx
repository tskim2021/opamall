// November production behavior recovered into buildable source.
import { Trash2 } from "lucide-react";
import { Pen } from "lucide-react";
import { Clock } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { Pin } from "lucide-react";
import { RichTextEditor } from "@/components/RichTextEditor";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
const f = [{
  value: "notice",
  label: "お知らせ",
  labelKo: "공지",
  color: "bg-blue-100 text-blue-800"
}, {
  value: "important",
  label: "重要",
  labelKo: "중요",
  color: "bg-red-100 text-red-800"
}, {
  value: "sale",
  label: "期間限定",
  labelKo: "세일",
  color: "bg-yellow-100 text-yellow-800"
}, {
  value: "maintenance",
  label: "メンテナンス",
  labelKo: "점검",
  color: "bg-gray-200 text-gray-700"
}, {
  value: "event",
  label: "イベント",
  labelKo: "이벤트",
  color: "bg-purple-100 text-purple-800"
}];
function CategoryBadge({
  category: l
}) {
  const x = f.find(i => i.value === l) ?? f[0];
  return <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${x.color}`} children={x.label} />;
}
function AdminAnnouncements() {
  const {
      user: l,
      loading: x
    } = useAuth(),
    [i, A] = React.useState(!1),
    [r, N] = React.useState(null),
    [s, a] = React.useState({
      titleJa: "",
      contentJa: "",
      isActive: !0,
      isPinned: !1,
      isExpanded: !1,
      category: "notice",
      expiresAt: "",
      sortOrder: 0,
      createdAt: "",
      viewCount: 0
    }),
    {
      data: c,
      isLoading: C,
      refetch: o
    } = trpc.announcements.adminGetAll.useQuery(void 0, {
      enabled: !!l && l.role === "admin"
    }),
    b = trpc.announcements.adminCreate.useMutation({
      onSuccess: () => {
        p(), o();
      },
      onError: t => {
        console.error("오류:", t.message);
      }
    }),
    g = trpc.announcements.adminUpdate.useMutation({
      onSuccess: () => {
        p(), o();
      },
      onError: t => {
        console.error("오류:", t.message);
      }
    }),
    P = trpc.announcements.adminDelete.useMutation({
      onSuccess: () => {
        o();
      },
      onError: t => {
        console.error("오류:", t.message);
      }
    }),
    E = trpc.announcements.adminTogglePin.useMutation({
      onSuccess: () => {
        o();
      },
      onError: t => {
        console.error("오류:", t.message);
      }
    }),
    p = () => {
      a({
        titleJa: "",
        contentJa: "",
        isActive: !0,
        isPinned: !1,
        isExpanded: !1,
        category: "notice",
        expiresAt: "",
        sortOrder: 0,
        createdAt: "",
        viewCount: 0
      }), N(null), A(!1);
    },
    S = async t => {
      if (t.preventDefault(), !s.titleJa || !s.contentJa) {
        alert("제목과 내용을 입력해주세요.");
        return;
      }
      const n = {
        titleJa: s.titleJa,
        contentJa: s.contentJa,
        isActive: s.isActive,
        isPinned: s.isPinned,
        isExpanded: s.isExpanded,
        category: s.category,
        expiresAt: s.expiresAt || void 0,
        sortOrder: s.sortOrder,
        createdAt: s.createdAt || void 0,
        viewCount: s.viewCount
      };
      r ? await g.mutateAsync({
        id: r,
        ...n
      }) : await b.mutateAsync(n);
    };
  useLocation(), React.useEffect(() => {
    if (!c || c.length === 0) return;
    const n = new URLSearchParams(window.location.search).get("edit");
    if (n) {
      const u = c.find(K => K.id === parseInt(n));
      u && v(u);
    }
  }, [c]);
  const v = t => {
      const n = t.expiresAt ? new Date(t.expiresAt).toISOString().slice(0, 16) : "",
        u = t.createdAt ? new Date(t.createdAt).toISOString().slice(0, 16) : "";
      a({
        titleJa: t.titleJa,
        contentJa: t.contentJa,
        isActive: t.isActive,
        isPinned: t.isPinned ?? !1,
        isExpanded: t.isExpanded ?? !1,
        category: t.category ?? "notice",
        expiresAt: n,
        sortOrder: t.sortOrder ?? 0,
        createdAt: u,
        viewCount: t.viewCount ?? 0
      }), N(t.id), A(!0), window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    },
    J = async t => {
      confirm("정말 삭제하시겠습니까?") && (await P.mutateAsync({
        id: t
      }));
    },
    D = async t => {
      await E.mutateAsync({
        id: t
      });
    },
    O = async (t, n) => {
      await g.mutateAsync({
        id: t,
        isExpanded: !n
      }), o();
    },
    I = t => t ? new Date(t) < new Date() : !1;
  return x ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : !l || l.role !== "admin" ? <AdminLayout children={<div className={"text-center py-12"} children={<h2 className={"text-xl font-bold text-gray-800 mb-4"} children={"접근 권한이 없습니다"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex justify-between items-center"} children={[<h2 className={"text-xl font-bold text-gray-800"} children={"공지사항 관리"} />, <Button onClick={() => {
    i ? p() : A(!0);
  }} className={"bg-pink-600 hover:bg-pink-700"} children={[<Plus className={"h-4 w-4 mr-2"} />, i ? "취소" : "새 공지사항"]} />]} />, i && <div className={"bg-white rounded-lg border border-border p-6"} children={[<h3 className={"text-lg font-bold text-gray-800 mb-4"} children={r ? "공지사항 수정" : "새 공지사항 작성"} />, <form onSubmit={S} className={"space-y-4"} children={[<div children={[<label className={"block text-sm font-semibold text-gray-700 mb-2"} children={"제목 (일본어) *"} />, <Input type={"text"} value={s.titleJa} onChange={t => a({
    ...s,
    titleJa: t.target.value
  })} placeholder={"タイトルを入力してください"} className={"border-gray-300"} />]} />, <div children={[<label className={"block text-sm font-semibold text-gray-700 mb-2"} children={"내용 (일본어) *"} />, <RichTextEditor value={s.contentJa} onChange={t => a({
    ...s,
    contentJa: t
  })} placeholder={"内容を入力してください"} folder={"announcements"} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-semibold text-gray-700 mb-2"} children={"카테고리"} />, <select value={s.category} onChange={t => a({
    ...s,
    category: t.target.value
  })} className={"w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"} children={f.map(t => <option value={t.value} children={[t.label, " (", t.labelKo, ")"]} key={t.value} />)} />, <div className={"mt-2"} children={[<CategoryBadge category={s.category} />, <span className={"text-xs text-gray-400 ml-2"} children={"미리보기"} />]} />]} />, <div children={[<label className={"block text-sm font-semibold text-gray-700 mb-2"} children={["자동 만료일시 ", <span className={"text-gray-400 font-normal"} children={"(선택, 이 날짜 이후 자동 비활성화)"} />]} />, <Input type={"datetime-local"} value={s.expiresAt} onChange={t => a({
    ...s,
    expiresAt: t.target.value
  })} className={"border-gray-300"} />, s.expiresAt && <p className={"text-xs text-orange-500 mt-1"} children={[new Date(s.expiresAt).toLocaleString("ko-KR"), " 이후 자동 만료"]} />]} />]} />, <div className={"grid grid-cols-3 gap-4"} children={[<div children={[<label className={"block text-sm font-semibold text-gray-700 mb-2"} children={["정렬 순서 ", <span className={"text-gray-400 font-normal"} children={"(숫자가 클수록 상단 표시)"} />]} />, <Input type={"number"} value={s.sortOrder} onChange={t => a({
    ...s,
    sortOrder: parseInt(t.target.value) || 0
  })} className={"border-gray-300 w-32"} min={0} />]} />, r && <jsxRuntime.Fragment children={[<div children={[<label className={"block text-sm font-semibold text-gray-700 mb-2"} children={["작성일 수정 ", <span className={"text-gray-400 font-normal"} children={"(수정 시에만 표시)"} />]} />, <Input type={"datetime-local"} value={s.createdAt} onChange={t => a({
    ...s,
    createdAt: t.target.value
  })} className={"border-gray-300"} />, s.createdAt && <p className={"text-xs text-blue-500 mt-1"} children={[new Date(s.createdAt).toLocaleString("ko-KR"), " 으로 변경"]} />]} />, <div children={[<label className={"block text-sm font-semibold text-gray-700 mb-2"} children={["조회수 ", <span className={"text-gray-400 font-normal"} children={"(수정 시에만 표시)"} />]} />, <Input type={"number"} value={s.viewCount} onChange={t => a({
    ...s,
    viewCount: parseInt(t.target.value) || 0
  })} className={"border-gray-300 w-32"} min={0} />]} />]} />]} />, <div className={"flex flex-wrap items-center gap-6 pt-2 border-t border-gray-100"} children={[<label className={"flex items-center gap-2 cursor-pointer"} children={[<input type={"checkbox"} checked={s.isActive} onChange={t => a({
    ...s,
    isActive: t.target.checked
  })} className={"w-4 h-4 rounded border-gray-300 accent-pink-600"} />, <span className={"text-sm font-semibold text-gray-700"} children={"활성화"} />]} />, <label className={"flex items-center gap-2 cursor-pointer"} children={[<input type={"checkbox"} checked={s.isPinned} onChange={t => a({
    ...s,
    isPinned: t.target.checked
  })} className={"w-4 h-4 rounded border-gray-300 accent-pink-600"} />, <span className={"text-sm font-semibold text-gray-700"} children={"핀 고정 (상단 고정)"} />]} />, <label className={"flex items-center gap-2 cursor-pointer"} children={[<input type={"checkbox"} checked={s.isExpanded} onChange={t => a({
    ...s,
    isExpanded: t.target.checked
  })} className={"w-4 h-4 rounded border-gray-300 accent-pink-600"} />, <span className={"text-sm font-semibold text-gray-700"} children={"기본 펼침 (아코디언 열린 상태)"} />]} />]} />, <div className={"flex gap-2 pt-2"} children={[<Button type={"submit"} disabled={b.isPending || g.isPending} className={"bg-pink-600 hover:bg-pink-700"} children={b.isPending || g.isPending ? "처리 중..." : r ? "수정" : "작성"} />, <Button type={"button"} onClick={p} variant={"outline"} children={"취소"} />]} />]} />]} />, <div className={"bg-white rounded-lg border border-border overflow-hidden"} children={<div className={"overflow-x-auto"} children={<table className={"w-full"} children={[<thead className={"bg-gray-50 border-b"} children={<tr children={[<th className={"px-4 py-3 text-left text-sm font-semibold text-gray-700"} children={"제목"} />, <th className={"px-4 py-3 text-left text-sm font-semibold text-gray-700"} children={"카테고리"} />, <th className={"px-4 py-3 text-left text-sm font-semibold text-gray-700"} children={"상태"} />, <th className={"px-4 py-3 text-left text-sm font-semibold text-gray-700"} children={"기본 펼침"} />, <th className={"px-4 py-3 text-left text-sm font-semibold text-gray-700"} children={"만료일"} />, <th className={"px-4 py-3 text-left text-sm font-semibold text-gray-700"} children={"조회수"} />, <th className={"px-4 py-3 text-left text-sm font-semibold text-gray-700"} children={"작성일"} />, <th className={"px-4 py-3 text-center text-sm font-semibold text-gray-700"} children={"작업"} />]} />} />, <tbody children={C ? <tr children={<td colSpan={8} className={"px-6 py-8 text-center text-gray-500"} children={"로딩 중..."} />} /> : c && c.length > 0 ? c.map(t => {
    const n = I(t.expiresAt);
    return <tr className={`border-b hover:bg-gray-50 ${n ? "opacity-60" : ""}`} children={[<td className={"px-4 py-2 text-xs text-gray-800 max-w-xs"} children={<div className={"flex items-center gap-1.5"} children={[t.isPinned && <Pin className={"w-3 h-3 text-yellow-500 shrink-0"} />, <span className={"font-semibold truncate"} children={t.titleJa} />]} />} />, <td className={"px-4 py-2 text-xs"} children={<CategoryBadge category={t.category ?? "notice"} />} />, <td className={"px-4 py-2 text-xs"} children={<span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${n ? "bg-orange-100 text-orange-700" : t.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}`} children={n ? "만료됨" : t.isActive ? "활성화" : "비활성화"} />} />, <td className={"px-4 py-2 text-xs"} children={<button onClick={() => O(t.id, t.isExpanded ?? !1)} className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${t.isExpanded ? "bg-blue-100 text-blue-700 hover:bg-blue-200" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`} children={t.isExpanded ? <jsxRuntime.Fragment children={[<ChevronDown className={"w-3 h-3"} />, " 펼침"]} /> : <jsxRuntime.Fragment children={[<ChevronRight className={"w-3 h-3"} />, " 닫힘"]} />} />} />, <td className={"px-4 py-2 text-xs text-gray-500"} children={t.expiresAt ? <span className={`flex items-center gap-1 ${n ? "text-orange-500" : "text-gray-500"}`} children={[<Clock className={"w-3 h-3"} />, new Date(t.expiresAt).toLocaleDateString("ko-KR")]} /> : <span className={"text-gray-300"} children={"—"} />} />, <td className={"px-4 py-2 text-xs text-gray-600"} children={t.viewCount} />, <td className={"px-4 py-2 text-xs text-gray-600"} children={new Date(t.createdAt).toLocaleDateString("ko-KR")} />, <td className={"px-4 py-2 text-center"} children={<div className={"flex justify-center gap-1"} children={[<button onClick={() => D(t.id)} className={`p-1.5 rounded ${t.isPinned ? "text-yellow-600 hover:bg-yellow-50" : "text-gray-400 hover:bg-gray-50"}`} title={t.isPinned ? "핀 해제" : "핀 고정"} children={<Pin className={"h-4 w-4"} />} />, <button onClick={() => v(t)} className={"p-1.5 text-blue-600 hover:bg-blue-50 rounded"} title={"수정"} children={<Pen className={"h-4 w-4"} />} />, <button onClick={() => J(t.id)} className={"p-1.5 text-red-600 hover:bg-red-50 rounded"} title={"삭제"} children={<Trash2 className={"h-4 w-4"} />} />]} />} />]} key={t.id} />;
  }) : <tr children={<td colSpan={8} className={"px-6 py-8 text-center text-gray-500"} children={"공지사항이 없습니다"} />} />} />]} />} />} />]} />} />;
}
export default AdminAnnouncements;
