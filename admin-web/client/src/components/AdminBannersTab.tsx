// November production behavior recovered into buildable source.
import { Trash2 } from "lucide-react";
import { Pen } from "lucide-react";
import { EyeOff } from "lucide-react";
import { Eye } from "lucide-react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";
import { Image } from "lucide-react";
import { X } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { toast } from "sonner";
import React from "react";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
const te = [{
  type: "main",
  label: "메인 슬라이더 배너",
  desc: "홈 상단 슬라이더에 표시됩니다.",
  ratio: "권장 비율: 4:1 (예: 1200×300px)"
}, {
  type: "sidebar_top",
  label: "사이드바 상단 배너",
  desc: "왼쪽 카테고리 목록 위에 표시됩니다.",
  ratio: "권장 비율: 1:1 또는 4:3 (예: 240×180px)"
}, {
  type: "sidebar_bottom",
  label: "사이드바 하단 배너",
  desc: "왼쪽 LINE 배너 아래에 표시됩니다.",
  ratio: "권장 비율: 1:1 또는 4:3 (예: 240×180px)"
}];
function BannerSection({
  bannerType: r,
  label: h,
  desc: o,
  ratio: u,
  allBanners: g,
  onRefresh: c
}) {
  const [D, N] = React.useState(!1),
    [A, C] = React.useState(null),
    [S, f] = React.useState(!1),
    [I, p] = React.useState(""),
    B = React.useRef(null),
    [t, l] = React.useState({
      title: "",
      titleJa: "",
      imageUrl: "",
      linkUrl: "",
      isActive: !0,
      sortOrder: 0,
      bannerType: r,
      startDate: "",
      endDate: ""
    }),
    P = trpc.admin.createBanner.useMutation(),
    v = trpc.admin.updateBanner.useMutation(),
    R = trpc.admin.deleteBanner.useMutation(),
    L = trpc.admin.uploadBannerImage.useMutation(),
    j = g.filter(s => (s.bannerType || "main") === r),
    z = async s => {
      const n = s.target.files?.[0];
      if (n) {
        if (n.size > 5 * 1024 * 1024) {
          toast.error("이미지 파일은 5MB 이하여야 합니다.");
          return;
        }
        f(!0);
        try {
          const M = new FileReader();
          M.onload = async K => {
            const O = K.target?.result;
            p(O);
            try {
              const k = await L.mutateAsync({
                file: O,
                fileName: n.name,
                contentType: n.type
              });
              l(Q => ({
                ...Q,
                imageUrl: k.url
              })), toast.success("이미지가 업로드되었습니다.");
            } catch (k) {
              toast.error("이미지 업로드 실패: " + k.message), p("");
            } finally {
              f(!1);
            }
          }, M.readAsDataURL(n);
        } catch {
          f(!1), toast.error("이미지 파일을 읽을 수 없습니다.");
        }
      }
    },
    $ = async s => {
      if (s.preventDefault(), !t.imageUrl) {
        toast.error("배너 이미지를 업로드해주세요.");
        return;
      }
      if (!t.title) {
        toast.error("배너 제목을 입력해주세요.");
        return;
      }
      try {
        A ? (await v.mutateAsync({
          id: A,
          ...t
        }), toast.success("배너가 업데이트되었습니다.")) : (await P.mutateAsync(t), toast.success("배너가 추가되었습니다.")), y(), c();
      } catch (n) {
        toast.error("오류가 발생했습니다: " + n.message);
      }
    },
    E = s => {
      if (!s) return "";
      const n = new Date(s);
      return isNaN(n.getTime()) ? "" : n.toISOString().slice(0, 16);
    },
    _ = s => {
      l({
        title: s.title || "",
        titleJa: s.titleJa || "",
        imageUrl: s.imageUrl || "",
        linkUrl: s.linkUrl || "",
        isActive: !!s.isActive,
        sortOrder: s.sortOrder || 0,
        bannerType: r,
        startDate: E(s.startDate),
        endDate: E(s.endDate)
      }), p(s.imageUrl || ""), C(s.id), N(!0), window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    },
    q = async s => {
      if (confirm("이 배너를 삭제하시겠습니까?")) try {
        await R.mutateAsync({
          id: s
        }), toast.success("배너가 삭제되었습니다."), c();
      } catch (n) {
        toast.error("삭제 중 오류: " + n.message);
      }
    },
    G = async s => {
      try {
        await v.mutateAsync({
          id: s.id,
          isActive: !s.isActive
        }), toast.success(s.isActive ? "배너를 비활성화했습니다." : "배너를 활성화했습니다."), c();
      } catch (n) {
        toast.error("상태 변경 오류: " + n.message);
      }
    },
    y = () => {
      l({
        title: "",
        titleJa: "",
        imageUrl: "",
        linkUrl: "",
        isActive: !0,
        sortOrder: 0,
        bannerType: r,
        startDate: "",
        endDate: ""
      }), p(""), C(null), N(!1), B.current && (B.current.value = "");
    },
    w = r !== "main",
    H = w ? {
      aspectRatio: "4/3"
    } : {
      aspectRatio: "4/1"
    };
  return <div className={"border rounded-xl p-5 bg-white space-y-4"} children={[<div className={"flex items-start justify-between"} children={[<div children={[<h3 className={"font-bold text-base text-gray-800"} children={h} />, <p className={"text-xs text-gray-500 mt-0.5"} children={[o, " ", <span className={"text-blue-500"} children={u} />]} />]} />, <span className={"text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium"} children={[j.filter(s => s.isActive).length, " / ", j.length, " 활성"]} />]} />, D && <Card className={"border-blue-200 bg-blue-50/50"} children={[<CardHeader children={<CardTitle className={"flex justify-between items-center text-sm"} children={[<span children={A ? "배너 수정" : "새 배너 추가"} />, <button onClick={y} className={"text-gray-400 hover:text-gray-600"} children={<X className={"w-4 h-4"} />} />]} />} />, <CardContent children={<form onSubmit={$} className={"space-y-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-2"} children={["배너 이미지 ", <span className={"text-red-500"} children={"*"} />, <span className={"text-gray-400 font-normal ml-1"} children={["(", u, ", 최대 5MB)"]} />]} />, <div className={"border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-400 transition-colors bg-white"} onClick={() => B.current?.click()} children={I || t.imageUrl ? <div className={"relative"} children={[<img src={I || t.imageUrl} alt={"배너 미리보기"} className={"w-full rounded object-cover mx-auto"} style={{
    ...H,
    maxWidth: w ? "240px" : "100%"
  }} />, <div className={"absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded"} children={<span className={"text-white text-sm font-medium"} children={"클릭하여 변경"} />} />]} /> : <div className={"py-6"} children={[<Image className={"w-10 h-10 text-gray-300 mx-auto mb-2"} />, <p className={"text-sm text-gray-500"} children={"클릭하여 이미지 선택"} />, <p className={"text-xs text-gray-400 mt-1"} children={"JPG, PNG, WebP 지원"} />]} />} />, <input ref={B} type={"file"} accept={"image/*"} className={"hidden"} onChange={z} />, S && <p className={"text-sm text-blue-500 mt-1 flex items-center gap-1"} children={[<Upload className={"w-3 h-3 animate-bounce"} />, "업로드 중..."]} />, <div className={"mt-2"} children={<Input value={t.imageUrl} onChange={s => {
    l({
      ...t,
      imageUrl: s.target.value
    }), p(s.target.value);
  }} placeholder={"또는 이미지 URL 직접 입력"} className={"text-xs"} />} />]} />, <div className={"grid grid-cols-1 md:grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={["배너 제목 ", <span className={"text-red-500"} children={"*"} />]} />, <Input value={t.title} onChange={s => l({
    ...t,
    title: s.target.value
  })} placeholder={"배너 식별용 제목"} required={!0} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"배너 제목 (일본어)"} />, <Input value={t.titleJa} onChange={s => l({
    ...t,
    titleJa: s.target.value
  })} placeholder={"例: バナータイトル"} />]} />]} />, <div className={"grid grid-cols-1 md:grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"클릭 링크 URL"} />, <Input value={t.linkUrl} onChange={s => l({
    ...t,
    linkUrl: s.target.value
  })} placeholder={"/search?sort=discount"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"정렬 순서"} />, <Input type={"number"} value={t.sortOrder} onChange={s => l({
    ...t,
    sortOrder: parseInt(s.target.value) || 0
  })} />]} />]} />, <div className={"grid grid-cols-1 md:grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={["노출 시작일 ", <span className={"text-gray-400 font-normal"} children={"(비워두면 즉시 표시)"} />]} />, <Input type={"datetime-local"} value={t.startDate} onChange={s => l({
    ...t,
    startDate: s.target.value
  })} className={"text-sm"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={["노출 종료일 ", <span className={"text-gray-400 font-normal"} children={"(비워두면 무기한)"} />]} />, <Input type={"datetime-local"} value={t.endDate} onChange={s => l({
    ...t,
    endDate: s.target.value
  })} className={"text-sm"} />]} />]} />, <div className={"flex items-center gap-2"} children={[<input type={"checkbox"} id={`isActive-${r}`} checked={t.isActive} onChange={s => l({
    ...t,
    isActive: s.target.checked
  })} className={"w-4 h-4 accent-blue-600"} />, <label htmlFor={`isActive-${r}`} className={"text-sm text-gray-700"} children={"배너 활성화 (체크 시 사이트에 표시)"} />]} />, <div className={"flex gap-2 justify-end pt-2"} children={[<Button type={"button"} variant={"outline"} onClick={y} children={"취소"} />, <Button type={"submit"} disabled={P.isPending || v.isPending || S} className={"bg-blue-600 hover:bg-blue-700"} children={A ? "업데이트" : "배너 추가"} />]} />]} />} />]} />, !D && <Button onClick={() => N(!0)} size={"sm"} className={"bg-blue-600 hover:bg-blue-700"} children={[<Plus className={"w-4 h-4 mr-1"} />, "새 배너 추가"]} />, <div className={"space-y-2"} children={j.length === 0 ? <div className={"text-center py-8 text-gray-400 border border-dashed rounded-lg"} children={[<Image className={"w-8 h-8 mx-auto mb-2 opacity-30"} />, <p className={"text-sm"} children={"등록된 배너가 없습니다."} />]} /> : j.map(s => <Card className={"overflow-hidden"} children={<div className={"flex items-stretch"} children={[<div className={`flex-shrink-0 bg-gray-100 ${w ? "w-24" : "w-40 md:w-56"}`} children={s.imageUrl ? <img src={s.imageUrl} alt={s.title} className={"w-full h-full object-cover"} style={{
    minHeight: "64px"
  }} /> : <div className={"w-full h-full flex items-center justify-center min-h-[64px]"} children={<Image className={"w-6 h-6 text-gray-300"} />} />} />, <div className={"flex-1 p-3 flex flex-col justify-between"} children={[<div className={"flex items-start justify-between gap-2"} children={[<div children={[<h4 className={"font-semibold text-gray-800 text-sm"} children={s.title} />, s.titleJa && <p className={"text-xs text-gray-500"} children={s.titleJa} />, s.linkUrl && <p className={"text-xs text-blue-500 mt-0.5 truncate max-w-[200px]"} children={["→ ", s.linkUrl]} />, (s.startDate || s.endDate) && <p className={"text-xs text-orange-500 mt-0.5"} children={["기간: ", s.startDate ? new Date(s.startDate).toLocaleDateString("ko-KR") : "즉시", " ~ ", s.endDate ? new Date(s.endDate).toLocaleDateString("ko-KR") : "무기한"]} />]} />, <div className={"flex items-center gap-1 flex-shrink-0"} children={[<span className={"text-xs text-gray-400"} children={["순서: ", s.sortOrder]} />, <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${s.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`} children={[s.isActive ? <Eye className={"w-3 h-3"} /> : <EyeOff className={"w-3 h-3"} />, s.isActive ? "활성" : "비활성"]} />]} />]} />, <div className={"flex items-center gap-2 mt-2"} children={[<Button size={"sm"} variant={"outline"} onClick={() => G(s)} className={"text-xs h-7 px-2"} children={s.isActive ? <jsxRuntime.Fragment children={[<EyeOff className={"w-3 h-3 mr-1"} />, "비활성화"]} /> : <jsxRuntime.Fragment children={[<Eye className={"w-3 h-3 mr-1"} />, "활성화"]} />} />, <Button size={"sm"} variant={"outline"} onClick={() => _(s)} className={"text-xs h-7 px-2"} children={[<Pen className={"w-3 h-3 mr-1"} />, "수정"]} />, <Button size={"sm"} variant={"outline"} onClick={() => q(s.id)} className={"text-xs h-7 px-2 text-red-500 hover:text-red-700 hover:border-red-300"} disabled={R.isPending} children={[<Trash2 className={"w-3 h-3 mr-1"} />, "삭제"]} />]} />]} />]} />} key={s.id} />)} />]} />;
}
function AdminBannersTab() {
  const r = trpc.useUtils(),
    h = trpc.admin.banners.useQuery(),
    o = h.data || [],
    u = () => r.admin.banners.invalidate();
  if (h.isLoading) return <div className={"p-6 text-center text-gray-500"} children={"로딩 중..."} />;
  const g = o.filter(c => c.isActive).length;
  return <div className={"space-y-6"} children={[<div className={"grid grid-cols-3 gap-4"} children={[<Card children={<CardContent className={"pt-4"} children={[<p className={"text-sm text-gray-500"} children={"전체 배너"} />, <p className={"text-2xl font-bold text-blue-600"} children={o.length} />]} />} />, <Card children={<CardContent className={"pt-4"} children={[<p className={"text-sm text-gray-500"} children={"활성 배너"} />, <p className={"text-2xl font-bold text-green-600"} children={g} />]} />} />, <Card children={<CardContent className={"pt-4"} children={[<p className={"text-sm text-gray-500"} children={"비활성 배너"} />, <p className={"text-2xl font-bold text-gray-400"} children={o.length - g} />]} />} />]} />, te.map(c => <BannerSection bannerType={c.type} label={c.label} desc={c.desc} ratio={c.ratio} allBanners={o} onRefresh={u} key={c.type} />)]} />;
}
export default AdminBannersTab;
