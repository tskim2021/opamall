// November production behavior recovered into buildable source.
import AdminOrdersTab from "@/components/AdminOrdersTab";
import { Pen } from "lucide-react";
import { X as CloseIcon } from "lucide-react";
import { Trash2 } from "lucide-react";
import ImageUploader from "@/components/ImageUploader";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminBannersTab from "@/components/AdminBannersTab";
import AdminCategoriesTab from "@/components/AdminCategoriesTab";
import AdminAnnouncementsTab from "@/components/AdminAnnouncementsTab";
import { formatPrice } from "@shared/utils/formatPrice";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import * as jsxRuntime from "react/jsx-runtime";
import { Settings } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { Package } from "lucide-react";
import { ChartColumn } from "lucide-react";
import { LayoutDashboard } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
function AdminDashboard() {
  useAuth();
  const [u, y] = React.useState("dashboard"),
    [D, x] = React.useState(!1),
    [g, O] = React.useState(null),
    [i, o] = React.useState(null),
    [T, w] = React.useState(null),
    [n, r] = React.useState({
      name: "",
      nameJa: "",
      categoryId: 1,
      price: "",
      originalPrice: "",
      description: "",
      descriptionJa: "",
      imageUrl: "",
      imageUrls: [],
      isTimeSale: !1,
      isMonthlySale: !1,
      activeIngredient: "",
      activeIngredientJa: "",
      volume: "",
      brand: "",
      brandJa: "",
      shippingFrom: "",
      deliveryDays: "10-14",
      usageMethod: "",
      usageMethodJa: "",
      sideEffects: "",
      sideEffectsJa: "",
      precautions: "",
      precautionsJa: "",
      contraindications: "",
      contraindicationsJa: "",
      setPricing: [],
      pointsPercent: 1,
      discountTiers: []
    }),
    {
      data: k
    } = trpc.admin.orders.useQuery({
      page: 1,
      limit: 100
    }),
    {
      data: S,
      refetch: m
    } = trpc.admin.products.list.useQuery({
      page: 1,
      limit: 100
    }),
    {
      data: I
    } = trpc.admin.users.useQuery({
      page: 1,
      limit: 100
    }),
    c = trpc.useUtils(),
    a = k?.orders || k || [],
    A = S?.products || [],
    P = I?.users || [],
    L = a.reduce((e, d) => e + (d.totalAmount || 0), 0),
    z = Array.isArray(a) ? a.length : 0,
    t = P.length,
    p = A.length,
    q = trpc.admin.createProduct.useMutation({
      onSuccess: () => {
        toast.success("商品を作成しました"), x(!1), m?.(), c.admin.products.list.invalidate();
      },
      onError: e => {
        toast.error(e.message || "商品の作成に失敗しました");
      }
    }),
    X = trpc.admin.updateProduct.useMutation({
      onSuccess: () => {
        toast.success("商品を更新しました"), x(!1), O(null), m?.(), c.admin.products.list.invalidate();
      },
      onError: e => {
        toast.error(e.message || "商品の更新に失敗しました");
      }
    }),
    Y = trpc.admin.deleteProduct.useMutation({
      onSuccess: () => {
        toast.success("商品を削除しました"), m?.(), c.admin.products.list.invalidate();
      },
      onError: e => {
        toast.error(e.message || "商品の削除に失敗しました");
      }
    }),
    Z = () => {
      r({
        name: "",
        nameJa: "",
        categoryId: 1,
        price: "",
        originalPrice: "",
        description: "",
        descriptionJa: "",
        imageUrl: "",
        imageUrls: [],
        isTimeSale: !1,
        isMonthlySale: !1,
        activeIngredient: "",
        activeIngredientJa: "",
        volume: "",
        brand: "",
        brandJa: "",
        shippingFrom: "",
        deliveryDays: "10-14",
        usageMethod: "",
        usageMethodJa: "",
        sideEffects: "",
        sideEffectsJa: "",
        precautions: "",
        precautionsJa: "",
        contraindications: "",
        contraindicationsJa: "",
        setPricing: [],
        pointsPercent: 1,
        discountTiers: []
      });
    },
    ss = e => {
      e.preventDefault();
      const d = {
        ...n,
        price: String(n.price),
        originalPrice: n.originalPrice ? String(n.originalPrice) : void 0,
        imageUrls: n.imageUrls.length > 0 ? JSON.stringify(n.imageUrls) : void 0,
        setPricing: n.setPricing.length > 0 ? JSON.stringify(n.setPricing) : void 0
      };
      g ? X.mutate({
        productId: g,
        ...d
      }) : q.mutate(d);
    },
    es = [{
      id: "dashboard",
      label: "ダッシュボード",
      icon: LayoutDashboard
    }, {
      id: "announcements",
      label: "公知事項 管理",
      icon: ChartColumn
    }, {
      id: "categories",
      label: "카테고리 관리",
      icon: Package
    }, {
      id: "banners",
      label: "배너 관리",
      icon: ChartColumn
    }, {
      id: "products",
      label: "상품 관리",
      icon: Package
    }, {
      id: "orders",
      label: "주문 관리",
      icon: ShoppingCart
    }, {
      id: "analytics",
      label: "分析",
      icon: ChartColumn
    }, {
      id: "settings",
      label: "설정",
      icon: Settings
    }];
  return <div className={"flex h-screen bg-gray-100"} children={[<div className={"w-64 bg-white shadow-lg"} children={[<div className={"p-6 border-b"} children={[<h1 className={"text-xl font-bold text-pink-600"} children={"ココくすり"} />, <p className={"text-xs text-gray-600 mt-1"} children={"医薬品・健康商品"} />, <p className={"text-sm text-gray-600 mt-2"} children={"管理画面"} />]} />, <nav className={"p-4 space-y-2"} children={es.map(e => {
    const d = e.icon;
    return <button onClick={() => y(e.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${u === e.id ? "bg-pink-600 text-white" : "text-gray-700 hover:bg-gray-100"}`} children={[<d size={20} />, <span children={e.label} />]} key={e.id} />;
  })} />]} />, <div className={"flex-1 overflow-auto"} children={<div className={"p-8"} children={[u === "dashboard" && <div className={"space-y-6"} children={[<h2 className={"text-3xl font-bold"} children={"ダッシュボード"} />, <div className={"grid grid-cols-4 gap-6"} children={[<Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"総売上"} />} />, <CardContent children={<p className={"text-3xl font-bold"} children={formatPrice(L)} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"注文数"} />} />, <CardContent children={<p className={"text-3xl font-bold"} children={z} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"顧客数"} />} />, <CardContent children={<p className={"text-3xl font-bold"} children={t} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"商品数"} />} />, <CardContent children={<p className={"text-3xl font-bold"} children={p} />} />]} />]} />, <Card children={[<CardHeader children={<CardTitle children={"最近の注文"} />} />, <CardContent children={<div className={"overflow-x-auto"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-4 py-2 text-left font-semibold"} children={"注文ID"} />, <th className={"px-4 py-2 text-left font-semibold"} children={"顧客"} />, <th className={"px-4 py-2 text-left font-semibold"} children={"金額"} />, <th className={"px-4 py-2 text-left font-semibold"} children={"ステータス"} />]} />} />, <tbody children={a.slice(0, 5).map(e => <tr className={"border-b hover:bg-gray-50"} children={[<td className={"px-4 py-3 font-medium"} children={["#", e.id]} />, <td className={"px-4 py-3"} children={e.customerName || "N/A"} />, <td className={"px-4 py-3"} children={formatPrice(e.totalAmount ?? 0)} />, <td className={"px-4 py-3"} children={<span className={"px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"} children={e.status || "pending"} />} />]} key={e.id} />)} />]} />} />} />]} />]} />, u === "announcements" && <AdminAnnouncementsTab />, u === "categories" && <AdminCategoriesTab />, u === "banners" && <AdminBannersTab />, u === "products" && <div className={"space-y-6"} children={[<div className={"flex justify-between items-center"} children={[<h2 className={"text-3xl font-bold"} children={"商品管理"} />, <Button onClick={() => {
    D ? (x(!1), O(null)) : (x(!0), Z());
  }} className={"gap-2 bg-pink-600 hover:bg-pink-700"} children={[<Plus className={"w-4 h-4"} />, D ? "취소" : "商品を追加"]} />]} />, D && <div className={"border rounded-lg p-6 bg-gray-50 max-h-[80vh] overflow-y-auto"} children={[<h3 className={"text-xl font-bold mb-4"} children={g ? "商品を編集" : "新規商品を追加"} />, <form onSubmit={ss} className={"space-y-6"} children={[<div className={"space-y-4"} children={[<h4 className={"font-semibold text-lg"} children={"基本情報"} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"text-sm font-medium mb-1 block"} children={"商品名（英語）"} />, <Input value={n.name} onChange={e => r({
    ...n,
    name: e.target.value
  })} required={!0} />]} />, <div children={[<label className={"text-sm font-medium mb-1 block"} children={"商品名（日本語）"} />, <Input value={n.nameJa} onChange={e => r({
    ...n,
    nameJa: e.target.value
  })} required={!0} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"text-sm font-medium mb-1 block"} children={"カテゴリID"} />, <Input type={"number"} value={n.categoryId} onChange={e => r({
    ...n,
    categoryId: parseInt(e.target.value)
  })} required={!0} />]} />, <div children={[<label className={"text-sm font-medium mb-1 block"} children={"価格（¥）"} />, <Input type={"number"} value={n.price} onChange={e => r({
    ...n,
    price: e.target.value
  })} required={!0} />]} />]} />, <div children={[<label className={"text-sm font-medium mb-1 block"} children={"説明（英語）"} />, <Textarea value={n.description} onChange={e => r({
    ...n,
    description: e.target.value
  })} rows={3} />]} />, <div children={[<label className={"text-sm font-medium mb-1 block"} children={"説明（日本語）"} />, <Textarea value={n.descriptionJa} onChange={e => r({
    ...n,
    descriptionJa: e.target.value
  })} rows={3} />]} />]} />, <div className={"space-y-4"} children={[<h4 className={"font-semibold text-lg"} children={"セット価格オプション"} />, <p className={"text-xs text-gray-600"} children={"保存済みのセット価格オプションを編集できます。新しいオプションを追加するには下のボタンをクリックしてください。"} />, <div className={"space-y-3"} children={[<div className={"overflow-x-auto"} children={<table className={"w-full text-sm border"} children={[<thead className={"bg-gray-100"} children={<tr children={[<th className={"px-3 py-2 text-left"} children={"セット数"} />, <th className={"px-3 py-2 text-left"} children={"一箱あたり"} />, <th className={"px-3 py-2 text-left"} children={"販売価格"} />, <th className={"px-3 py-2 text-left"} children={"割引率（%）"} />, <th className={"px-3 py-2 text-left"} children={"チェック"} />, <th className={"px-3 py-2 text-left"} children={"操作"} />]} />} />, <tbody children={n.setPricing && n.setPricing.length > 0 ? n.setPricing.map((e, d) => <tr className={"border-t"} children={[<td className={"px-3 py-2"} children={<Input type={"number"} value={e.quantity} onChange={l => {
    const j = [...n.setPricing];
    j[d].quantity = parseInt(l.target.value) || 0, r({
      ...n,
      setPricing: j
    });
  }} className={"w-20"} />} />, <td className={"px-3 py-2"} children={<Input type={"number"} value={e.pricePerUnit} onChange={l => {
    const j = [...n.setPricing],
      M = parseFloat(l.target.value) || 0;
    j[d].pricePerUnit = M, j[d].totalPrice = M * e.quantity, r({
      ...n,
      setPricing: j
    });
  }} className={"w-24"} />} />, <td className={"px-3 py-2 font-semibold"} children={formatPrice(e.totalPrice)} />, <td className={"px-3 py-2"} children={<Input type={"number"} value={e.discountPercent} onChange={l => {
    const j = [...n.setPricing];
    j[d].discountPercent = parseInt(l.target.value) || 0, r({
      ...n,
      setPricing: j
    });
  }} className={"w-20"} />} />, <td className={"px-3 py-2"} children={<input type={"checkbox"} checked={d === 0} disabled={!0} className={"w-4 h-4"} />} />, <td className={"px-3 py-2"} children={<Button type={"button"} size={"sm"} variant={"destructive"} onClick={() => {
    const l = n.setPricing.filter((j, M) => M !== d);
    r({
      ...n,
      setPricing: l
    });
  }} children={"削除"} />} />]} key={d} />) : <tr children={<td colSpan={6} className={"px-3 py-4 text-center text-gray-500"} children={"セット価格オプションがありません。下のボタンをクリックして追加してください。"} />} />} />]} />} />, <Button type={"button"} variant={"outline"} onClick={() => {
    const e = [...n.setPricing, {
      quantity: 1,
      pricePerUnit: 0,
      totalPrice: 0,
      discountPercent: 0
    }];
    r({
      ...n,
      setPricing: e
    });
  }} children={"+ セット価格を追加"} />]} />]} />, <div className={"space-y-4"} children={[<h4 className={"font-semibold text-lg"} children={"割引ティア設定"} />, <div className={"space-y-3"} children={[<div className={"overflow-x-auto"} children={<table className={"w-full text-sm border"} children={[<thead className={"bg-gray-100"} children={<tr children={[<th className={"px-3 py-2 text-left"} children={"最小数量"} />, <th className={"px-3 py-2 text-left"} children={"最大数量"} />, <th className={"px-3 py-2 text-left"} children={"割引率（%）"} />, <th className={"px-3 py-2 text-left"} children={"操作"} />]} />} />, <tbody children={n.discountTiers.map((e, d) => <tr className={"border-t"} children={[<td className={"px-3 py-2"} children={<Input type={"number"} value={e.minQty} onChange={l => {
    const j = [...n.discountTiers];
    j[d].minQty = parseInt(l.target.value) || 0, r({
      ...n,
      discountTiers: j
    });
  }} className={"w-20"} />} />, <td className={"px-3 py-2"} children={<Input type={"number"} value={e.maxQty} onChange={l => {
    const j = [...n.discountTiers];
    j[d].maxQty = parseInt(l.target.value) || 0, r({
      ...n,
      discountTiers: j
    });
  }} className={"w-20"} />} />, <td className={"px-3 py-2"} children={<Input type={"number"} value={e.discountPercent} onChange={l => {
    const j = [...n.discountTiers];
    j[d].discountPercent = parseInt(l.target.value) || 0, r({
      ...n,
      discountTiers: j
    });
  }} className={"w-20"} />} />, <td className={"px-3 py-2"} children={<Button type={"button"} size={"sm"} variant={"destructive"} onClick={() => {
    const l = n.discountTiers.filter((j, M) => M !== d);
    r({
      ...n,
      discountTiers: l
    });
  }} children={"削除"} />} />]} key={d} />)} />]} />} />, <Button type={"button"} variant={"outline"} onClick={() => {
    const e = [...n.discountTiers, {
      minQty: 1,
      maxQty: 5,
      discountPercent: 0
    }];
    r({
      ...n,
      discountTiers: e
    });
  }} children={"+ 割引ティアを追加"} />]} />]} />, <div className={"space-y-4"} children={[<h4 className={"font-semibold text-lg"} children={"画像"} />, <ImageUploader onImagesSelected={e => {
    r({
      ...n,
      imageUrls: e,
      imageUrl: e[0] || ""
    });
  }} />, n.imageUrls.length > 0 && <div className={"space-y-3"} children={[<h5 className={"font-semibold text-sm"} children={"アップロード済み画像 (ドラッグで順序変更可能)"} />, <div className={"grid grid-cols-4 gap-3"} children={n.imageUrls.map((e, d) => <div className={"relative group cursor-move"} draggable={!0} onDragStart={() => w(d)} onDragOver={l => l.preventDefault()} onDrop={() => {
    if (T !== null && T !== d) {
      const l = [...n.imageUrls];
      [l[T], l[d]] = [l[d], l[T]], r({
        ...n,
        imageUrls: l,
        imageUrl: l[0] || ""
      }), w(null);
    }
  }} onDragEnd={() => w(null)} children={[<img src={e} alt={`Product image ${d + 1}`} className={"w-full h-24 object-cover rounded border border-gray-200 cursor-pointer hover:opacity-75 transition-opacity"} onClick={() => o(e)} />, d === 0 && <div className={"absolute top-1 left-1 bg-pink-600 text-white text-xs px-2 py-1 rounded"} children={"メイン"} />, <button type={"button"} onClick={() => {
    const l = n.imageUrls.filter((j, M) => M !== d);
    r({
      ...n,
      imageUrls: l,
      imageUrl: l[0] || ""
    });
  }} className={"absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"} children={<Trash2 size={14} />} />]} key={d} />)} />]} />]} />, i && <div className={"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"} onClick={() => o(null)} children={<div className={"bg-white rounded-lg p-4 max-w-2xl max-h-[80vh] overflow-auto"} onClick={e => e.stopPropagation()} children={[<div className={"flex justify-between items-center mb-4"} children={[<h3 className={"text-lg font-semibold"} children={"画像プレビュー"} />, <button onClick={() => o(null)} className={"text-gray-500 hover:text-gray-700"} children={<CloseIcon size={24} />} />]} />, <img src={i} alt={"Preview"} className={"w-full max-h-[60vh] object-contain"} />]} />} />, <div className={"flex gap-4"} children={[<Button type={"submit"} className={"bg-pink-600 hover:bg-pink-700"} children={g ? "업데이트" : "作成"} />, <Button type={"button"} variant={"outline"} onClick={() => {
    x(!1), O(null);
  }} children={"キャンセル"} />]} />]} />]} />, <Card children={[<CardHeader children={<CardTitle children={"商品一覧"} />} />, <CardContent children={<div className={"overflow-x-auto"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-4 py-2 text-left font-semibold"} children={"画像"} />, <th className={"px-4 py-2 text-left font-semibold"} children={"商品名"} />, <th className={"px-4 py-2 text-left font-semibold"} children={"価格"} />, <th className={"px-4 py-2 text-left font-semibold"} children={"操作"} />]} />} />, <tbody children={A.map(e => <tr className={"border-b hover:bg-gray-50"} children={[<td className={"px-4 py-3"} children={e.imageUrls ? <div className={"flex gap-2 flex-wrap"} children={JSON.parse(e.imageUrls).map((d, l) => <div className={"relative group"} children={[<img src={d} alt={`Product image ${l + 1}`} className={"w-12 h-12 object-cover rounded border border-gray-200 cursor-pointer hover:opacity-75 transition-opacity"} title={`Image ${l + 1}`} />, l === 0 && <div className={"absolute top-0 left-0 bg-pink-600 text-white text-xs px-1 py-0.5 rounded-bl"} children={"M"} />]} key={l} />)} /> : <span className={"text-gray-400 text-sm"} children={"-"} />} />, <td className={"px-4 py-3 font-medium"} children={e.nameJa} />, <td className={"px-4 py-3"} children={formatPrice(e.price ?? 0)} />, <td className={"px-4 py-3 flex gap-2"} children={[<Button size={"sm"} variant={"outline"} className={"gap-1"} onClick={() => {
    O(e.id), r({
      name: e.name || "",
      nameJa: e.nameJa || "",
      categoryId: e.categoryId || 1,
      price: String(e.price || ""),
      originalPrice: String(e.originalPrice || ""),
      description: e.description || "",
      descriptionJa: e.descriptionJa || "",
      imageUrl: e.imageUrl || "",
      imageUrls: e.imageUrls ? JSON.parse(e.imageUrls) : [],
      isTimeSale: e.isTimeSale || !1,
      isMonthlySale: e.isMonthlySale || !1,
      activeIngredient: e.activeIngredient || "",
      activeIngredientJa: e.activeIngredientJa || "",
      volume: e.volume || "",
      brand: e.brand || "",
      brandJa: e.brandJa || "",
      shippingFrom: e.shippingFrom || "",
      deliveryDays: e.deliveryDays || "10-14",
      usageMethod: e.usageMethod || "",
      usageMethodJa: e.usageMethodJa || "",
      sideEffects: e.sideEffects || "",
      sideEffectsJa: e.sideEffectsJa || "",
      precautions: e.precautions || "",
      precautionsJa: e.precautionsJa || "",
      contraindications: e.contraindications || "",
      contraindicationsJa: e.contraindicationsJa || "",
      setPricing: e.setPricing ? JSON.parse(e.setPricing) : [],
      pointsPercent: e.pointsPercent || 1,
      discountTiers: e.discountTiers ? JSON.parse(e.discountTiers) : []
    }), x(!0);
  }} children={[<Pen size={16} />, " 編集"]} />, <Button size={"sm"} variant={"destructive"} onClick={() => Y.mutate({
    id: e.id
  })} className={"gap-1"} children={[<Trash2 size={16} />, " 削除"]} />]} />]} key={e.id} />)} />]} />} />} />]} />]} />, u === "orders" && <div className={"space-y-6"} children={[<h2 className={"text-3xl font-bold"} children={"注文管理"} />, <AdminOrdersTab />]} />, u === "analytics" && <div className={"space-y-6"} children={[<h2 className={"text-3xl font-bold"} children={"分析"} />, <Card children={<CardContent className={"p-6"} children={<p className={"text-gray-600"} children={"分析機能は準備中です"} />} />} />]} />, u === "settings" && <div className={"space-y-6"} children={[<h2 className={"text-3xl font-bold"} children={"設定"} />, <Card children={<CardContent className={"p-6"} children={<p className={"text-gray-600"} children={"設定機能は準備中です"} />} />} />]} />]} />} />]} />;
}
export default AdminDashboard;
