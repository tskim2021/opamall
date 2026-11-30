// November production behavior recovered into buildable source.
import { Trash2 } from "lucide-react";
import { Pen } from "lucide-react";
import { X } from "lucide-react";
import { Upload } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
function AdminEvents() {
  const {
      user: u,
      loading: w
    } = useAuth(),
    [D, x] = React.useState(!1),
    [i, h] = React.useState(null),
    [b, E] = React.useState(!1),
    [m, r] = React.useState(null),
    [s, a] = React.useState({
      titleJa: "",
      descriptionJa: "",
      imageUrl: "",
      startDate: "",
      endDate: "",
      isActive: !0,
      sortOrder: 0
    }),
    {
      data: g = [],
      isLoading: J,
      refetch: p
    } = trpc.events.adminGetAll.useQuery(),
    A = trpc.events.adminCreate.useMutation({
      onSuccess: () => {
        console.log("이벤트가 생성되었습니다."), d(), p();
      },
      onError: t => {
        console.error("오류:", t.message);
      }
    }),
    U = trpc.events.adminUpdate.useMutation({
      onSuccess: () => {
        console.log("이벤트가 업데이트되었습니다."), d(), p();
      },
      onError: t => {
        console.error("오류:", t.message);
      }
    }),
    S = trpc.events.adminDelete.useMutation({
      onSuccess: () => {
        console.log("이벤트가 삭제되었습니다."), p();
      },
      onError: t => {
        console.error("오류:", t.message);
      }
    }),
    d = () => {
      a({
        titleJa: "",
        descriptionJa: "",
        imageUrl: "",
        startDate: "",
        endDate: "",
        isActive: !0,
        sortOrder: 0
      }), h(null), x(!1), r(null);
    },
    k = async t => {
      if (t.preventDefault(), !s.titleJa || !s.descriptionJa || !s.imageUrl || !s.startDate || !s.endDate) {
        console.error("모든 필드를 입력해주세요.");
        return;
      }
      i ? await U.mutateAsync({
        id: i,
        titleJa: s.titleJa,
        descriptionJa: s.descriptionJa,
        imageUrl: s.imageUrl,
        startDate: new Date(s.startDate),
        endDate: new Date(s.endDate),
        isActive: s.isActive,
        sortOrder: s.sortOrder
      }) : await A.mutateAsync({
        titleJa: s.titleJa,
        descriptionJa: s.descriptionJa,
        imageUrl: s.imageUrl,
        startDate: new Date(s.startDate),
        endDate: new Date(s.endDate),
        isActive: s.isActive,
        sortOrder: s.sortOrder
      });
    },
    C = t => {
      a({
        titleJa: t.titleJa,
        descriptionJa: t.descriptionJa,
        imageUrl: t.imageUrl,
        startDate: new Date(t.startDate).toISOString().split("T")[0],
        endDate: new Date(t.endDate).toISOString().split("T")[0],
        isActive: t.isActive,
        sortOrder: t.sortOrder
      }), r(t.imageUrl), h(t.id), x(!0);
    },
    O = async t => {
      confirm("정말로 삭제하시겠습니까?") && (await S.mutateAsync({
        id: t
      }));
    },
    I = async t => {
      const o = t.target.files?.[0];
      if (o) {
        E(!0);
        try {
          const j = new FileReader();
          j.onload = async M => {
            const y = M.target?.result;
            if (y instanceof ArrayBuffer) try {
              const N = await trpc.admin.uploadEventImage.useMutation().mutateAsync({
                file: Buffer.from(y),
                fileName: o.name,
                contentType: o.type
              });
              a({
                ...s,
                imageUrl: N.url
              }), r(N.url);
            } catch (f) {
              console.error("Upload error:", f.message);
            }
          }, j.readAsArrayBuffer(o);
        } finally {
          E(!1);
        }
      }
    };
  return w ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : !u || u.role !== "admin" ? <AdminLayout children={<div className={"text-center py-12"} children={<h1 className={"text-2xl font-bold text-gray-800 mb-4"} children={"접근 권한이 없습니다"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex justify-between items-center"} children={[<h2 className={"text-xl font-bold"} children={"이벤트 관리"} />, <button onClick={() => {
    d(), x(!0);
  }} className={"flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"} children={[<Plus className={"h-4 w-4"} />, "신규 작성"]} />]} />, D && <div className={"bg-white p-6 rounded-lg border border-gray-200"} children={[<h3 className={"text-xl font-semibold mb-4"} children={i ? "이벤트 편집" : "신규 이벤트 생성"} />, <form onSubmit={k} className={"space-y-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"제목 (일본어)"} />, <Input type={"text"} value={s.titleJa} onChange={t => a({
    ...s,
    titleJa: t.target.value
  })} placeholder={"이벤트 제목"} required={!0} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"설명 (일본어)"} />, <Textarea value={s.descriptionJa} onChange={t => a({
    ...s,
    descriptionJa: t.target.value
  })} placeholder={"이벤트 설명"} rows={4} required={!0} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"이미지"} />, <div className={"space-y-3"} children={[<div className={"flex items-center gap-2"} children={[<input type={"file"} accept={"image/*"} onChange={I} disabled={b} className={"hidden"} id={"image-upload"} />, <label htmlFor={"image-upload"} className={"flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-50"} children={[<Upload className={"h-4 w-4"} />, b ? "업로드 중..." : "이미지 업로드"]} />]} />, m && <div className={"relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden"} children={[<img src={m} alt={"Preview"} className={"w-full h-full object-cover"} />, <button type={"button"} onClick={() => {
    r(null), a({
      ...s,
      imageUrl: ""
    });
  }} className={"absolute top-2 right-2 p-1 bg-red-600 text-white rounded hover:bg-red-700"} children={<X className={"h-4 w-4"} />} />]} />, !m && <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"또는 이미지 URL"} />, <Input type={"url"} value={s.imageUrl} onChange={t => a({
    ...s,
    imageUrl: t.target.value
  })} placeholder={"https://example.com/image.jpg"} />]} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"시작일"} />, <Input type={"date"} value={s.startDate} onChange={t => a({
    ...s,
    startDate: t.target.value
  })} required={!0} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"종료일"} />, <Input type={"date"} value={s.endDate} onChange={t => a({
    ...s,
    endDate: t.target.value
  })} required={!0} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"정렬 순서"} />, <Input type={"number"} value={s.sortOrder} onChange={t => a({
    ...s,
    sortOrder: parseInt(t.target.value)
  })} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"상태"} />, <select value={s.isActive ? "active" : "inactive"} onChange={t => a({
    ...s,
    isActive: t.target.value === "active"
  })} className={"w-full px-3 py-2 border border-gray-300 rounded-lg"} children={[<option value={"active"} children={"활성"} />, <option value={"inactive"} children={"비활성"} />]} />]} />]} />, <div className={"flex gap-2 pt-4"} children={[<button type={"submit"} className={"flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"} children={i ? "업데이트" : "생성"} />, <button type={"button"} onClick={d} className={"flex-1 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"} children={"취소"} />]} />]} />]} />, <div className={"bg-white rounded-lg border border-gray-200"} children={<div className={"overflow-x-auto"} children={<table className={"w-full"} children={[<thead className={"bg-gray-50 border-b"} children={<tr children={[<th className={"px-6 py-3 text-left text-sm font-semibold text-gray-700"} children={"제목"} />, <th className={"px-6 py-3 text-left text-sm font-semibold text-gray-700"} children={"상태"} />, <th className={"px-6 py-3 text-left text-sm font-semibold text-gray-700"} children={"시작일"} />, <th className={"px-6 py-3 text-left text-sm font-semibold text-gray-700"} children={"종료일"} />, <th className={"px-6 py-3 text-left text-sm font-semibold text-gray-700"} children={"조회수"} />, <th className={"px-6 py-3 text-center text-sm font-semibold text-gray-700"} children={"작업"} />]} />} />, <tbody children={J ? <tr children={<td colSpan={6} className={"px-6 py-8 text-center text-gray-500"} children={"로딩 중..."} />} /> : g && g.length > 0 ? g.map(t => <tr className={"border-b hover:bg-gray-50"} children={[<td className={"px-3 py-2 text-xs text-gray-800"} children={<div className={"font-semibold"} children={t.titleJa} />} />, <td className={"px-3 py-2 text-xs"} children={<span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${t.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`} children={t.isActive ? "활성" : "비활성"} />} />, <td className={"px-3 py-2 text-xs text-gray-600"} children={new Date(t.startDate).toLocaleDateString("ja-JP")} />, <td className={"px-3 py-2 text-xs text-gray-600"} children={new Date(t.endDate).toLocaleDateString("ja-JP")} />, <td className={"px-3 py-2 text-xs text-gray-600"} children={t.viewCount} />, <td className={"px-6 py-4 text-center"} children={<div className={"flex justify-center gap-2"} children={[<button onClick={() => C(t)} className={"p-2 text-blue-600 hover:bg-blue-50 rounded"} title={"편집"} children={<Pen className={"h-4 w-4"} />} />, <button onClick={() => O(t.id)} className={"p-2 text-red-600 hover:bg-red-50 rounded"} title={"삭제"} children={<Trash2 className={"h-4 w-4"} />} />]} />} />]} key={t.id} />) : <tr children={<td colSpan={6} className={"px-6 py-8 text-center text-gray-500"} children={"이벤트가 없습니다"} />} />} />]} />} />} />]} />} />;
}
export default AdminEvents;
