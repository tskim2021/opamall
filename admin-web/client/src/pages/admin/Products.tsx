// November production behavior recovered into buildable source.
import { Tag } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { Sparkles } from "lucide-react";
import { Star } from "lucide-react";
import { Flame } from "lucide-react";
import { DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { SquarePen } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { GripVertical } from "lucide-react";
import { Package } from "lucide-react";
import { ArrowUpDown } from "lucide-react";
import { TriangleAlert } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { CircleX } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
const BADGES = [{
    key: "isHit",
    label: "히트",
    color: "bg-red-100 text-red-700 border-red-200",
    icon: <Flame className={"h-2.5 w-2.5"} />
  }, {
    key: "isRecommended",
    label: "추천",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    icon: <Star className={"h-2.5 w-2.5"} />
  }, {
    key: "isNew",
    label: "신상품",
    color: "bg-green-100 text-green-700 border-green-200",
    icon: <Sparkles className={"h-2.5 w-2.5"} />
  }, {
    key: "isPopular",
    label: "인기",
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    icon: <TrendingUp className={"h-2.5 w-2.5"} />
  }, {
    key: "isDiscount",
    label: "할인",
    color: "bg-orange-100 text-orange-700 border-orange-200",
    icon: <Tag className={"h-2.5 w-2.5"} />
  }],
  gs = [{
    key: "all",
    label: "전체",
    colorNum: "text-gray-800",
    colorRing: "ring-gray-400",
    colorBg: "bg-white"
  }, {
    key: "isHit",
    label: "히트",
    colorNum: "text-red-600",
    colorRing: "ring-red-400",
    colorBg: "bg-white"
  }, {
    key: "isRecommended",
    label: "추천",
    colorNum: "text-blue-600",
    colorRing: "ring-blue-400",
    colorBg: "bg-white"
  }, {
    key: "isNew",
    label: "신상품",
    colorNum: "text-green-600",
    colorRing: "ring-green-400",
    colorBg: "bg-white"
  }, {
    key: "isPopular",
    label: "인기",
    colorNum: "text-yellow-600",
    colorRing: "ring-yellow-400",
    colorBg: "bg-white"
  }, {
    key: "isDiscount",
    label: "할인",
    colorNum: "text-orange-600",
    colorRing: "ring-orange-400",
    colorBg: "bg-white"
  }, {
    key: "lowStock",
    label: "재고부족",
    colorNum: "text-rose-600",
    colorRing: "ring-rose-400",
    colorBg: "bg-white"
  }];
function AdminProducts() {
  const {
      user: le,
      loading: he
    } = useAuth(),
    [, ie] = useLocation(),
    [M, g] = React.useState(1),
    [Pe, B] = React.useState(!1),
    [L, be] = React.useState(null),
    [ne, ye] = React.useState(""),
    [de, je] = React.useState(null),
    [categoryBoxCode, setCategoryBoxCode] = React.useState(null),
    [U, fe] = React.useState(""),
    [V, Ne] = React.useState(""),
    [o, H] = React.useState({
      isHit: !1,
      isRecommended: !1,
      isNew: !1,
      isPopular: !1,
      isDiscount: !1
    }),
    [I, Q] = React.useState(!1),
    [i, h] = React.useState(new Set()),
    [we, G] = React.useState({}),
    [C, z] = React.useState(null),
    [ke, F] = React.useState(null),
    [f, q] = React.useState(null),
    [D, oe] = React.useState({}),
    [a, x] = React.useState({
      name: "",
      nameJa: "",
      categoryId: 1,
      price: "",
      originalPrice: "",
      description: "",
      descriptionJa: "",
      imageUrl: "",
      isTimeSale: !1,
      isMonthlySale: !1,
      inStock: !0
    }),
    {
      data: K,
      isLoading: ve
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!le
    }),
    {
      data: P,
      refetch: O
    } = trpc.admin.productStats.useQuery(void 0, {
      enabled: K === !0
    }),
    {
      data: categoryCounts
    } = trpc.admin.categories.useQuery(void 0, {
      enabled: K === !0
    }),
    {
      data: A,
      isLoading: Se,
      refetch: b
    } = trpc.admin.products.list.useQuery({
      page: M,
      limit: 100,
      search: ne || void 0,
      categoryId: categoryBoxCode ? null : de,
      categoryCode: categoryBoxCode || void 0,
      priceMin: U !== "" ? parseFloat(U) : void 0,
      priceMax: V !== "" ? parseFloat(V) : void 0,
      isHit: o.isHit || void 0,
      isRecommended: o.isRecommended || void 0,
      isNew: o.isNew || void 0,
      isPopular: o.isPopular || void 0,
      isDiscount: o.isDiscount || void 0,
      isLowStock: I || void 0
    }, {
      enabled: K === !0
    }),
    {
      data: R
    } = trpc.category.list.useQuery(),
    categoryLabel = s => ({
      1: "미용·스킨케어·여드름",
      2: "탈모·AGA 치료",
      3: "남성 케어·발기부전 치료",
      4: "건강 관리",
      5: "다이어트",
      6: "스마트 드러그",
      7: "성병·감염증·항생제",
      8: "저용량 피임약·사후피임약",
      9: "수면·정신건강 관리",
      10: "여성 케어",
      11: "구충제",
      12: "아나볼릭 스테로이드"
    })[s.id] || s.nameJa || s.name,
    X = trpc.admin.createProduct.useMutation({
      onSuccess: () => {
        toast.success("상품이 생성되었습니다"), B(!1), me(), b(), O();
      },
      onError: s => toast.error(s.message)
    }),
    $ = trpc.admin.updateProduct.useMutation({
      onSuccess: () => {
        toast.success("상품이 업데이트되었습니다"), B(!1), be(null), me(), b(), O();
      },
      onError: s => toast.error(s.message)
    }),
    J = trpc.admin.updateProduct.useMutation({
      onSuccess: () => {
        b(), O();
      },
      onError: s => {
        toast.error(`저장 실패: ${s.message}`), G({}), b();
      }
    }),
    y = trpc.admin.bulkUpdateProductStatus.useMutation({
      onSuccess: s => {
        toast.success(`${s.count}개 상품이 업데이트되었습니다`), b(), O(), h(new Set()), G({});
      },
      onError: s => toast.error(s.message)
    }),
    N = trpc.admin.updateProductSortOrders.useMutation({
      onSuccess: () => {
        toast.success("순서가 저장되었습니다"), b(), q(null);
      },
      onError: s => toast.error(`순서 저장 실패: ${s.message}`)
    }),
    xe = trpc.admin.deleteProduct.useMutation({
      onSuccess: () => {
        toast.success("상품이 삭제되었습니다"), b(), O();
      },
      onError: s => toast.error(s.message)
    }),
    me = () => x({
      name: "",
      nameJa: "",
      categoryId: 1,
      price: "",
      originalPrice: "",
      description: "",
      descriptionJa: "",
      imageUrl: "",
      isTimeSale: !1,
      isMonthlySale: !1,
      inStock: !0
    }),
    Ce = () => {
      if (!a.name || !a.nameJa || !a.price) {
        toast.error("필수 항목을 입력해주세요");
        return;
      }
      const s = {
        ...a,
        price: parseFloat(a.price) || 0,
        originalPrice: a.originalPrice ? parseFloat(a.originalPrice) : void 0
      };
      L ? $.mutate({
        id: L.id,
        ...s
      }) : X.mutate(s);
    },
    De = s => {
      confirm("이 상품을 삭제하시겠습니까?") && xe.mutate({
        id: s
      });
    },
    _ = (s, t, c) => {
      G(m => ({
        ...m,
        [s]: {
          ...m[s],
          [t]: c
        }
      })), t === "isActive" ? J.mutate({
        id: s,
        isActive: c
      }) : t === "isSoldOut" ? J.mutate({
        id: s,
        stock: c ? 0 : 9999
      }) : J.mutate({
        id: s,
        isVisible: c
      });
    },
    Oe = (s, t, c) => {
      J.mutate({
        id: s,
        [t]: !c
      });
    },
    Ae = (s, t) => {
      if (i.size === 0) {
        toast.error("변경할 상품을 선택해주세요");
        return;
      }
      y.mutate({
        ids: Array.from(i),
        [s]: t
      });
    },
    T = (s, t) => {
      if (i.size === 0) {
        toast.error("변경할 상품을 선택해주세요");
        return;
      }
      y.mutate({
        ids: Array.from(i),
        isActive: s,
        isSoldOut: t
      });
    },
    Me = () => {
      if (i.size === 0) {
        toast.error("삭제할 상품을 선택해주세요");
        return;
      }
      confirm(`${i.size}개의 상품을 삭제하시겠습니까?`) && (i.forEach(s => xe.mutate({
        id: s
      })), h(new Set()));
    },
    Be = s => {
      if (i.size === 0) {
        toast.error("변경할 상품을 선택해주세요");
        return;
      }
      i.forEach(t => $.mutate({
        id: t,
        categoryId: s
      })), h(new Set()), toast.success("카테고리가 변경되었습니다");
    },
    Ie = s => {
      const t = new Set(i);
      t.has(s) ? t.delete(s) : t.add(s), h(t);
    },
    ze = () => {
      i.size === w.length ? h(new Set()) : h(new Set(w.map(s => s.id)));
    },
    W = (A?.products || []).slice().sort((s, t) => (s.sortOrder ?? 0) - (t.sortOrder ?? 0)),
    w = f ? f.map(s => W.find(t => t.id === s)).filter(Boolean) : W,
    Fe = (s, t) => {
      z(t), s.dataTransfer.effectAllowed = "move";
    },
    Re = (s, t) => {
      s.preventDefault(), s.dataTransfer.dropEffect = "move", F(t);
    },
    $e = (s, t) => {
      if (s.preventDefault(), C === null || C === t) {
        z(null), F(null);
        return;
      }
      const c = f || W.map(Y => Y.id),
        m = c.indexOf(C),
        k = c.indexOf(t),
        v = [...c];
      v.splice(m, 1), v.splice(k, 0, C), q(v), z(null), F(null);
    },
    Je = () => {
      z(null), F(null);
    },
    Te = () => {
      f && N.mutate({
        orders: f.map((s, t) => ({
          id: s,
          sortOrder: t
        }))
      });
    },
    Ee = (s, t) => {
      const c = parseInt(t);
      isNaN(c) || oe(m => ({
        ...m,
        [s]: c
      }));
    },
    Le = () => {
      const t = Array.from(i).filter(c => D[c] !== void 0).map(c => ({
        id: c,
        sortOrder: D[c]
      }));
      if (t.length === 0) {
        toast.error("선택한 상품의 순위를 입력해주세요");
        return;
      }
      N.mutate({
        orders: t
      }, {
        onSuccess: () => {
          oe({}), h(new Set());
        }
      });
    },
    Ue = s => {
      H({
        isHit: !1,
        isRecommended: !1,
        isNew: !1,
        isPopular: !1,
        isDiscount: !1
      }), Q(!1), g(1), s === "lowStock" ? Q(!0) : s !== "all" && H(t => ({
        ...t,
        [s]: !0
      }));
    },
    Ve = {
      all: P?.total ?? 0,
      isHit: P?.hit ?? 0,
      isRecommended: P?.recommended ?? 0,
      isNew: P?.newProducts ?? 0,
      isPopular: P?.popular ?? 0,
      isDiscount: P?.discount ?? 0,
      lowStock: P?.lowStock ?? 0
    },
    He = s => s === "all" ? !o.isHit && !o.isRecommended && !o.isNew && !o.isPopular && !o.isDiscount && !I : s === "lowStock" ? I : o[s];
  return he || ve ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-10 w-10 border-b-2 border-pink-600"} />} />} /> : !le || !K ? <AdminLayout children={<div className={"text-center py-12"} children={[<h1 className={"text-xl font-bold text-gray-800"} children={"접근 권한이 없습니다"} />, <Link href={"/"} className={"text-pink-600 hover:underline"} children={"홈페이지로 돌아가기"} />]} />} /> : <AdminLayout children={<div className={"space-y-4"} children={[<div className={"border-b border-gray-200 pb-4 flex items-center justify-between"} children={[<div children={[<h1 className={"text-lg font-bold text-gray-800"} children={"상품 관리"} />, <p className={"text-xs text-gray-500 mt-0.5"} children={"상품 등록·수정·순서 변경 및 뱃지를 관리하세요"} />]} />, <Button onClick={() => ie("/admin/products/new")} className={"bg-pink-600 hover:bg-pink-700 h-8 text-xs flex items-center gap-1.5"} children={[<Plus className={"h-3.5 w-3.5"} />, " 상품 등록"]} />]} />, <div className={"grid grid-cols-7 gap-2"} children={gs.map(s => {
    const t = He(s.key);
    return <button onClick={() => Ue(s.key)} className={`bg-white border rounded-lg px-3 py-3 text-center transition-all select-none ${t ? "border-pink-400 ring-1 ring-pink-300" : "border-gray-200 hover:border-gray-300"}`} children={[<div className={`text-xl font-bold ${s.colorNum}`} children={Ve[s.key]} />, <div className={"text-[10px] text-gray-500 mt-0.5"} children={s.label} />]} key={s.key} />;
  })} />, <section aria-label={"카테고리별 상품 수"} children={[<p className={"text-xs text-gray-500 mb-2"} children={"카테고리별 상품 수 · 선택한 박스를 다시 클릭하면 전체 표시"} />, <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: "8px"
  }} children={(categoryCounts || []).map(s => <button type={"button"} aria-pressed={categoryBoxCode === String(s.id)} onClick={() => {
    setCategoryBoxCode(categoryBoxCode === String(s.id) ? null : String(s.id)), je(null), g(1), h(new Set()), q(null);
  }} className={`bg-white border rounded-lg px-3 py-3 text-center transition-all ${categoryBoxCode === String(s.id) ? "border-pink-400 ring-1 ring-pink-300" : "border-gray-200 hover:border-gray-300"}`} children={[<div className={"text-xl font-bold text-gray-800"} children={Number(s.productCount) || 0} />, <div className={"text-[10px] text-gray-500 mt-0.5"} children={s.name} />]} key={s.id} />)} />]} />, <div className={"bg-white border border-gray-200 rounded-lg overflow-hidden"} children={[<div className={"px-4 py-3 border-b border-gray-100 flex items-center gap-2 flex-wrap bg-gray-50"} children={[<Input placeholder={"상품명으로 검색..."} value={ne} onChange={s => {
    ye(s.target.value), g(1);
  }} className={"h-7 text-xs w-44"} />, <Select value={categoryBoxCode ? "all" : de?.toString() || "all"} onValueChange={s => {
    setCategoryBoxCode(null), je(s === "all" ? null : parseInt(s) || null), g(1), h(new Set()), q(null);
  }} children={[<SelectTrigger className={"h-7 w-32 text-xs"} children={<SelectValue placeholder={"카테고리"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"모든 카테고리"} />, R?.map(s => <SelectItem value={s.id.toString()} children={categoryLabel(s)} key={s.id} />)]} />]} />, <div className={"flex items-center gap-1"} children={[<Input placeholder={"최소가"} type={"number"} value={U} onChange={s => {
    fe(s.target.value), g(1);
  }} className={"h-7 w-20 text-xs"} />, <span className={"text-gray-400 text-xs"} children={"~"} />, <Input placeholder={"최대가"} type={"number"} value={V} onChange={s => {
    Ne(s.target.value), g(1);
  }} className={"h-7 w-20 text-xs"} />]} />, <div className={"flex items-center gap-2 ml-1"} children={[BADGES.map(s => <label className={"flex items-center gap-1 cursor-pointer whitespace-nowrap"} children={[<input type={"checkbox"} checked={o[s.key]} onChange={t => {
    H(c => ({
      ...c,
      [s.key]: t.target.checked
    })), g(1);
  }} className={"rounded w-3 h-3"} />, <span className={"text-[10px] text-gray-600"} children={s.label} />]} key={s.key} />), <label className={"flex items-center gap-1 cursor-pointer whitespace-nowrap"} children={[<input type={"checkbox"} checked={I} onChange={s => {
    Q(s.target.checked), g(1);
  }} className={"rounded w-3 h-3"} />, <span className={"text-[10px] text-gray-600"} children={"재고부족"} />]} />]} />]} />, f && <div className={"px-4 py-2 border-b border-yellow-200 bg-yellow-50 flex items-center gap-2"} children={[<span className={"text-xs text-yellow-700"} children={"순서가 변경되었습니다."} />, <Button size={"sm"} className={"h-6 text-[10px] bg-yellow-500 hover:bg-yellow-600 px-2"} onClick={Te} disabled={N.isPending} children={N.isPending ? "저장 중..." : "순서 저장"} />, <Button size={"sm"} variant={"outline"} className={"h-6 text-[10px] px-2"} onClick={() => q(null)} children={"취소"} />]} />, i.size > 0 && <div className={"px-4 py-2 border-b border-blue-100 bg-blue-50 flex items-center gap-2 flex-wrap"} children={[<span className={"text-xs font-medium text-blue-700"} children={[i.size, "개 선택"]} />, <div className={"flex flex-wrap gap-1.5"} children={[<Button size={"sm"} variant={"outline"} onClick={() => T(!0, void 0)} disabled={y.isPending} className={"h-6 text-[10px] px-2 bg-green-50 border-green-300 text-green-700"} children={[<CircleCheckBig className={"h-3 w-3 mr-0.5"} />, "판매 활성"]} />, <Button size={"sm"} variant={"outline"} onClick={() => T(!1, void 0)} disabled={y.isPending} className={"h-6 text-[10px] px-2 bg-gray-50 border-gray-300 text-gray-700"} children={[<CircleX className={"h-3 w-3 mr-0.5"} />, "판매 비활성"]} />, <Button size={"sm"} variant={"outline"} onClick={() => T(void 0, !1)} disabled={y.isPending} className={"h-6 text-[10px] px-2 bg-blue-50 border-blue-300 text-blue-700"} children={[<ShoppingBag className={"h-3 w-3 mr-0.5"} />, "재고있음"]} />, <Button size={"sm"} variant={"outline"} onClick={() => T(void 0, !0)} disabled={y.isPending} className={"h-6 text-[10px] px-2 bg-orange-50 border-orange-300 text-orange-700"} children={[<TriangleAlert className={"h-3 w-3 mr-0.5"} />, "품절"]} />, BADGES.map(s => <Button size={"sm"} variant={"outline"} onClick={() => Ae(s.key, !0)} disabled={y.isPending} className={`h-6 text-[10px] px-2 border ${s.color}`} children={[s.label, " ON"]} key={s.key} />), <Select onValueChange={s => Be(parseInt(s) || 0)} children={[<SelectTrigger className={"h-6 w-28 text-[10px]"} children={<SelectValue placeholder={"카테고리 변경"} />} />, <SelectContent children={R?.map(s => <SelectItem value={s.id.toString()} children={categoryLabel(s)} key={s.id} />)} />]} />, <Button variant={"destructive"} size={"sm"} onClick={Me} className={"h-6 text-[10px] px-2"} children={"일괄 삭제"} />, <Button size={"sm"} variant={"outline"} onClick={Le} disabled={N.isPending} className={"h-6 text-[10px] px-2 bg-purple-50 border-purple-300 text-purple-700"} children={[<ArrowUpDown className={"h-3 w-3 mr-0.5"} />, N.isPending ? "저장 중..." : "선택 상품 순위 저장"]} />]} />]} />, <table className={"w-full"} children={[<thead children={<tr className={"border-b border-gray-100 bg-gray-50"} children={[<th className={"w-6 px-2 py-2.5"} />, <th className={"w-8 px-2 py-2.5"} children={<input type={"checkbox"} checked={i.size === w.length && w.length > 0} onChange={ze} className={"rounded w-3.5 h-3.5"} />} />, <th className={"w-10 px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={"ID"} />, <th className={"px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={"상품명"} />, <th className={"px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={"카테고리"} />, <th className={"w-28 px-3 py-2.5 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={"가격"} />, <th className={"w-10 px-2 py-2.5 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"} children={"재고"} />, <th className={"w-14 px-2 py-2.5 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"} children={"판매"} />, <th className={"w-14 px-2 py-2.5 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"} children={"품절"} />, <th className={"w-14 px-2 py-2.5 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"} children={"노출"} />, <th className={"w-36 px-2 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"} children={"뱃지"} />, <th className={"w-14 px-3 py-2.5 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={"순서"} />, <th className={"w-16 px-3 py-2.5 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={"작업"} />]} />} />, <tbody className={"divide-y divide-gray-50"} children={Se ? <tr children={<td colSpan={12} className={"px-3 py-8 text-center text-xs text-gray-400"} children={"로딩 중..."} />} /> : w.length === 0 ? <tr children={<td colSpan={12} className={"px-3 py-12 text-center"} children={[<Package className={"w-10 h-10 mx-auto mb-2 text-gray-300"} />, <p className={"text-xs text-gray-400"} children={"상품이 없습니다"} />]} />} /> : w.map(s => {
    const t = we[s.id] || {},
      c = t.isActive !== void 0 ? t.isActive : s.isActive !== !1,
      m = t.isSoldOut !== void 0 ? t.isSoldOut : s.stock === 0,
      k = t.isVisible !== void 0 ? t.isVisible : s.isVisible !== !1,
      v = s.trackInventory && s.minTierStock != null && s.minTierStock <= 5,
      Y = C === s.id,
      Qe = ke === s.id;
    return <tr draggable={!0} onDragStart={r => Fe(r, s.id)} onDragOver={r => Re(r, s.id)} onDrop={r => $e(r, s.id)} onDragEnd={Je} className={`hover:bg-gray-50 transition-colors ${v ? "bg-rose-50/50" : ""} ${Y ? "opacity-40" : ""} ${Qe ? "border-t-2 border-blue-400" : ""}`} children={[<td className={"px-2 py-2.5 cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500"} children={<GripVertical className={"h-3.5 w-3.5"} />} />, <td className={"px-2 py-2.5"} children={<input type={"checkbox"} checked={i.has(s.id)} onChange={() => Ie(s.id)} className={"rounded w-3.5 h-3.5"} />} />, <td className={"px-3 py-2.5 text-[10px] text-gray-400 font-mono"} children={<a href={`/admin/products/${s.id}`} title={"상품 상세 수정"} className={"hover:underline focus-visible:underline"} children={s.id} />} />, <td className={"px-3 py-2.5 max-w-0 w-full"} children={<div className={"flex items-center gap-2.5"} children={[s.imageUrl ? <img src={s.imageUrl} alt={s.nameJa} className={"w-20 h-20 object-contain rounded border border-gray-100 shrink-0 bg-gray-50"} /> : <div className={"w-20 h-20 bg-gray-100 rounded border border-gray-100 flex items-center justify-center shrink-0"} children={<Package className={"h-4 w-4 text-gray-300"} />} />, <a href={`/admin/products/${s.id}`} title={"상품 상세 수정"} className={"block min-w-0 hover:underline focus-visible:underline"} children={[<p className={"text-[11px] font-medium text-gray-800 truncate"} children={s.nameJa} />, <p className={"text-[9px] text-gray-400 truncate"} children={s.name} />]} />]} />} />, <td className={"px-3 py-2.5"} children={(() => {
      let r = [];
      try {
        const j = s.categoryIds ? JSON.parse(s.categoryIds) : [];
        r = Array.from(new Set([s.categoryId, ...j].filter(Boolean)));
      } catch {
        r = [s.categoryId].filter(Boolean);
      }
      const S = r.map(j => R?.find(Z => Z.id === j)).filter(Boolean);
      return S.length > 0 ? <div className={"flex flex-col gap-0.5 items-start"} children={S.map((j, Z) => <span style={{
        fontSize: "10px"
      }} className={`inline-flex items-center px-1.5 py-0.5 rounded font-medium border whitespace-nowrap w-fit ${Z === 0 ? "bg-pink-50 text-pink-700 border-pink-200" : "bg-purple-50 text-purple-700 border-purple-200"}`} children={categoryLabel(j)} key={j.id} />)} /> : <span className={"text-[10px] text-gray-300"} children={"-"} />;
    })()} />, <td className={"px-3 py-2.5 text-right whitespace-nowrap"} children={[<span className={"text-[11px] font-semibold text-gray-800"} children={formatPrice(isNaN(parseFloat(s.price)) ? 0 : parseFloat(s.price))} />, s.originalPrice && parseFloat(s.originalPrice) > parseFloat(s.price) && <p className={"text-[9px] text-gray-400 line-through"} children={formatPrice(parseFloat(s.originalPrice))} />]} />, <td className={"px-2 py-2.5 text-center"} children={v ? <span style={{
      fontSize: "10px"
    }} className={"inline-block px-1.5 py-0.5 bg-rose-100 text-rose-700 rounded font-medium whitespace-nowrap"} children={"부족"} /> : <span className={"text-[10px] text-gray-300"} children={"-"} />} />, <td className={"px-2 py-2.5 text-center"} children={<div className={"flex justify-center"} children={<button onClick={() => _(s.id, "isActive", !c)} className={`w-8 h-4 rounded-full transition-colors relative flex-shrink-0 ${c ? "bg-green-500" : "bg-gray-200"}`} title={c ? "판매 중" : "판매 중지"} children={<span style={{
      width: "12px",
      height: "12px",
      top: "2px",
      left: c ? "18px" : "2px",
      position: "absolute",
      backgroundColor: "white",
      borderRadius: "50%",
      boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
      transition: "left 0.2s"
    }} />} />} />} />, <td className={"px-2 py-2.5 text-center"} children={<div className={"flex justify-center"} children={<button onClick={() => _(s.id, "isSoldOut", !m)} className={`w-8 h-4 rounded-full transition-colors relative flex-shrink-0 ${m ? "bg-orange-500" : "bg-gray-200"}`} title={m ? "품절" : "재고있음"} children={<span style={{
      width: "12px",
      height: "12px",
      top: "2px",
      left: m ? "18px" : "2px",
      position: "absolute",
      backgroundColor: "white",
      borderRadius: "50%",
      boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
      transition: "left 0.2s"
    }} />} />} />} />, <td className={"px-2 py-2.5 text-center"} children={<div className={"flex justify-center"} children={<button onClick={() => _(s.id, "isVisible", !k)} className={`w-8 h-4 rounded-full transition-colors relative flex-shrink-0 ${k ? "bg-blue-500" : "bg-gray-200"}`} title={k ? "노출 중" : "비노출"} children={<span style={{
      width: "12px",
      height: "12px",
      top: "2px",
      left: k ? "18px" : "2px",
      position: "absolute",
      backgroundColor: "white",
      borderRadius: "50%",
      boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
      transition: "left 0.2s"
    }} />} />} />} />, <td className={"px-3 py-2.5"} children={<div className={"flex flex-row gap-0.5 flex-nowrap"} children={BADGES.map(r => {
      const S = s[r.key];
      return <button onClick={() => Oe(s.id, r.key, S)} style={{
        fontSize: "10px"
      }} className={`inline-flex items-center px-1.5 py-0.5 rounded font-medium border transition-all whitespace-nowrap ${S ? r.color : "bg-gray-50 text-gray-300 border-gray-200 hover:bg-gray-100"}`} title={`${r.label} ${S ? "OFF" : "ON"}`} children={r.label} key={r.key} />;
    })} />} />, <td className={"px-3 py-2.5 text-center"} children={<input type={"number"} defaultValue={D[s.id] !== void 0 ? D[s.id] : s.sortOrder ?? 0} onChange={r => Ee(s.id, r.target.value)} className={`w-14 text-[10px] text-center border rounded px-1 py-0.5 focus:outline-none transition-colors ${D[s.id] !== void 0 && i.has(s.id) ? "border-purple-400 bg-purple-50 text-purple-700" : "border-gray-200 focus:border-pink-400"}`} title={"숫자 입력 후 체크박스 선택 → 선택 상품 순위 저장"} key={`sort-${s.id}-${s.sortOrder}`} />} />, <td className={"px-3 py-2.5 text-center"} children={<div className={"flex items-center justify-center gap-1"} children={[<button onClick={() => ie(`/admin/products/${s.id}`)} className={"p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"} title={"수정"} children={<SquarePen className={"h-3.5 w-3.5"} />} />, <button onClick={() => De(s.id)} className={"p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"} title={"삭제"} children={<Trash2 className={"h-3.5 w-3.5"} />} />]} />} />]} key={s.id} />;
  })} />]} />, A && (A.total || 0) > 100 && <div className={"px-4 py-3 border-t border-gray-100 flex items-center justify-center gap-2"} children={[<Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => g(s => Math.max(1, s - 1))} disabled={M === 1} children={"이전"} />, <span className={"text-xs text-gray-500"} children={[M, " / ", Math.ceil((A?.total || 0) / 100) || 1]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => g(s => s + 1)} disabled={M >= Math.ceil((A?.total || 0) / 100)} children={"다음"} />]} />]} />, <Dialog open={Pe} onOpenChange={B} children={<DialogContent className={"max-w-2xl max-h-[90vh] overflow-y-auto"} children={[<DialogHeader children={<DialogTitle className={"text-base"} children={L ? "상품 수정" : "새로운 상품 등록"} />} />, <div className={"grid grid-cols-2 gap-3"} children={[<div children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"상품명 (영어) *"} />, <Input value={a.name} onChange={s => x({
    ...a,
    name: s.target.value
  })} placeholder={"Product Name"} className={"h-8 text-xs"} />]} />, <div children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"상품명 (일본어) *"} />, <Input value={a.nameJa} onChange={s => x({
    ...a,
    nameJa: s.target.value
  })} placeholder={"商品名"} className={"h-8 text-xs"} />]} />, <div children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"카테고리 *"} />, <Select value={a.categoryId ? a.categoryId.toString() : "1"} onValueChange={s => x({
    ...a,
    categoryId: parseInt(s) || 1
  })} children={[<SelectTrigger className={"h-8 text-xs"} children={<SelectValue />} />, <SelectContent children={R?.map(s => <SelectItem value={s.id.toString()} children={categoryLabel(s)} key={s.id} />)} />]} />]} />, <div children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"가격 *"} />, <Input value={a.price} onChange={s => x({
    ...a,
    price: s.target.value
  })} placeholder={"1000"} type={"number"} className={"h-8 text-xs"} />]} />, <div children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"원가격 (할인 전)"} />, <Input value={a.originalPrice} onChange={s => x({
    ...a,
    originalPrice: s.target.value
  })} placeholder={"1500"} type={"number"} className={"h-8 text-xs"} />]} />, <div children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"이미지 URL"} />, <Input value={a.imageUrl} onChange={s => x({
    ...a,
    imageUrl: s.target.value
  })} placeholder={"https://..."} className={"h-8 text-xs"} />]} />, <div className={"col-span-2"} children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"설명 (영어)"} />, <Textarea value={a.description} onChange={s => x({
    ...a,
    description: s.target.value
  })} placeholder={"Product description..."} rows={2} className={"text-xs"} />]} />, <div className={"col-span-2"} children={[<label className={"block text-xs font-medium text-gray-700 mb-1"} children={"설명 (일본어)"} />, <Textarea value={a.descriptionJa} onChange={s => x({
    ...a,
    descriptionJa: s.target.value
  })} placeholder={"商品の説明..."} rows={2} className={"text-xs"} />]} />, <div className={"col-span-2 flex gap-4 flex-wrap"} children={[<label className={"flex items-center gap-2"} children={[<input type={"checkbox"} checked={a.isTimeSale} onChange={s => x({
    ...a,
    isTimeSale: s.target.checked
  })} className={"rounded"} />, <span className={"text-xs"} children={"타임세일"} />]} />, <label className={"flex items-center gap-2"} children={[<input type={"checkbox"} checked={a.isMonthlySale} onChange={s => x({
    ...a,
    isMonthlySale: s.target.checked
  })} className={"rounded"} />, <span className={"text-xs"} children={"월간세일"} />]} />, <label className={"flex items-center gap-2"} children={[<input type={"checkbox"} checked={a.inStock} onChange={s => x({
    ...a,
    inStock: s.target.checked
  })} className={"rounded"} />, <span className={"text-xs"} children={"재고 있음"} />]} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => B(!1)} className={"h-8 text-xs"} children={"취소"} />, <Button onClick={Ce} disabled={X.isPending || $.isPending} className={"bg-pink-600 hover:bg-pink-700 h-8 text-xs"} children={X.isPending || $.isPending ? "저장 중..." : "저장"} />]} />]} />} />]} />} />;
}
export default AdminProducts;
