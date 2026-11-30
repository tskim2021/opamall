// November production behavior recovered into buildable source.
import { DialogFooter } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Crown } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
const y = {
  name: "",
  nameKo: "",
  minAmount: 0,
  discountRate: "0",
  pointRate: "1",
  color: "#6B7280",
  icon: "Star",
  sortOrder: 0,
  periodMonths: 6,
  isActive: !0
};
function MembershipTiers() {
  const [v, n] = React.useState(!1),
    [o, M] = React.useState(null),
    [a, t] = React.useState(y),
    [j, g] = React.useState(!1),
    {
      data: l,
      isLoading: f,
      refetch: b
    } = trpc.membership.tiers.list.useQuery(),
    T = trpc.membership.tiers.create.useMutation({
      onSuccess: async () => {
        await b(), toast.success("\uB4F1\uAE09\uC774 \uC0DD\uC131\uB418\uC5C8\uC2B5\uB2C8\uB2E4."), n(!1);
      },
      onError: s => toast.error(s.message)
    }),
    u = trpc.membership.tiers.update.useMutation({
      onSuccess: async () => {
        await b(), toast.success("\uB4F1\uAE09\uC774 \uC218\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4."), n(!1);
      },
      onError: s => toast.error(s.message)
    }),
    C = trpc.membership.tiers.delete.useMutation({
      onSuccess: async () => {
        await b(), toast.success("\uB4F1\uAE09\uC774 \uC0AD\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      },
      onError: s => toast.error(s.message)
    }),
    A = trpc.membership.tiers.recalculateAll.useMutation({
      onSuccess: s => {
        toast.success(`\uC804\uCCB4 \uD68C\uC6D0 \uB4F1\uAE09 \uC7AC\uC0B0\uC815 \uC644\uB8CC (${s.updated}\uBA85 \uC5C5\uB370\uC774\uD2B8)`), g(!1);
      },
      onError: s => {
        toast.error(s.message), g(!1);
      }
    }),
    w = () => {
      M(null), t(y), n(!0);
    },
    R = s => {
      M(s.id), t({
        name: s.name,
        nameKo: s.nameKo,
        minAmount: s.minAmount,
        discountRate: s.discountRate,
        pointRate: s.pointRate,
        color: s.color,
        icon: s.icon || "Star",
        sortOrder: s.sortOrder,
        periodMonths: s.periodMonths,
        isActive: s.isActive
      }), n(!0);
    },
    S = () => {
      o ? u.mutate({
        id: o,
        ...a
      }) : T.mutate(a);
    },
    k = s => {
      confirm("\uC815\uB9D0 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") && C.mutate({
        id: s
      });
    },
    O = () => {
      confirm("\uC804\uCCB4 \uD68C\uC6D0\uC758 \uB4F1\uAE09\uC744 \uC7AC\uC0B0\uC815\uD569\uB2C8\uB2E4. \uC9C4\uD589\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") && (g(!0), A.mutate());
    },
    z = l?.filter(s => s.isActive).length || 0,
    E = l?.filter(s => !s.isActive).length || 0,
    K = l?.length || 0,
    I = l?.reduce((s, P) => Math.max(s, parseFloat(P.discountRate) || 0), 0) || 0;
  return <AdminLayout children={<div className={"space-y-6"} children={[<div className={"flex items-center justify-between"} children={[<h2 className={"text-xl font-bold"} children={"\uD68C\uC6D0 \uB4F1\uAE09 \uC124\uC815"} />, <div className={"flex gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={O} disabled={j} className={"h-8 text-xs"} children={[<RefreshCw className={`w-3.5 h-3.5 mr-1 ${j ? "animate-spin" : ""}`} />, "\uC804\uCCB4 \uB4F1\uAE09 \uC7AC\uC0B0\uC815"]} />, <Button size={"sm"} onClick={w} className={"h-8 text-xs"} children={[<Plus className={"w-3.5 h-3.5 mr-1"} />, "\uB4F1\uAE09 \uCD94\uAC00"]} />]} />]} />, <div className={"grid grid-cols-6 gap-2"} children={[<Card className={"bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-blue-600"} children={K} />, <div className={"text-xs text-gray-600 mt-1"} children={"\uC804\uCCB4 \uB4F1\uAE09"} />]} />} />, <Card className={"bg-gradient-to-br from-green-50 to-green-100 border-green-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-green-600"} children={z} />, <div className={"text-xs text-gray-600 mt-1"} children={"\uD65C\uC131 \uB4F1\uAE09"} />]} />} />, <Card className={"bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-orange-600"} children={E} />, <div className={"text-xs text-gray-600 mt-1"} children={"\uBE44\uD65C\uC131 \uB4F1\uAE09"} />]} />} />, <Card className={"bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-purple-600"} children={[I, "%"]} />, <div className={"text-xs text-gray-600 mt-1"} children={"\uCD5C\uB300 \uD560\uC778\uC728"} />]} />} />]} />, <Card className={"border-blue-200 bg-blue-50/50"} children={<CardContent className={"p-3"} children={<p className={"text-xs text-blue-800"} children={[<strong children={"\uB4F1\uAE09 \uC0B0\uC815 \uAE30\uC900:"} />, " \uCD5C\uADFC \uC124\uC815\uB41C \uAE30\uAC04(\uAE30\uBCF8 6\uAC1C\uC6D4) \uB3D9\uC548\uC758 \uB204\uC801 \uAD6C\uB9E4 \uAE08\uC561\uC744 \uAE30\uC900\uC73C\uB85C \uC790\uB3D9 \uC0B0\uC815\uB429\uB2C8\uB2E4. \uAD00\uB9AC\uC790\uAC00 \uC218\uB3D9\uC73C\uB85C \uB4F1\uAE09\uC744 \uBCC0\uACBD\uD560 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4."]} />} />} />, <Card children={[<CardHeader children={<CardTitle children={"\uB4F1\uAE09 \uBAA9\uB85D"} />} />, <CardContent children={f ? <div className={"text-center py-8 text-xs text-gray-500"} children={"\uB85C\uB529 \uC911..."} /> : !l || l.length === 0 ? <div className={"text-center py-8 text-xs text-gray-500"} children={[<Crown className={"w-8 h-8 mx-auto mb-2 text-gray-300"} />, <p children={"\uB4F1\uB85D\uB41C \uB4F1\uAE09\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."} />, <p className={"text-xs mt-1"} children={"\uB4F1\uAE09\uC744 \uCD94\uAC00\uD558\uC5EC \uD68C\uC6D0 \uB4F1\uAE09 \uC2DC\uC2A4\uD15C\uC744 \uC2DC\uC791\uD558\uC138\uC694."} />]} /> : <table className={"w-full"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"\uC21C\uC11C"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"\uB4F1\uAE09\uBA85"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"\uD55C\uAD6D\uC5B4\uBA85"} />, <th className={"px-3 py-2 text-right text-xs font-medium text-gray-700"} children={"\uCD5C\uC18C \uAE08\uC561"} />, <th className={"px-3 py-2 text-right text-xs font-medium text-gray-700"} children={"\uD560\uC778\uC728"} />, <th className={"px-3 py-2 text-right text-xs font-medium text-gray-700"} children={"\uC801\uB9BD\uB960 (%)"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"\uC0B0\uC815\uAE30\uAC04"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"\uC0C1\uD0DC"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"\uC0C9\uC0C1"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"\uC791\uC5C5"} />]} />} />, <tbody className={"divide-y divide-gray-200"} children={l.map(s => <tr className={"hover:bg-gray-50 transition-colors"} children={[<td className={"px-3 py-2 text-xs text-gray-600"} children={s.sortOrder} />, <td className={"px-3 py-2"} children={<div className={"flex items-center gap-2"} children={[<Crown className={"w-3.5 h-3.5"} style={{
    color: s.color
  }} />, <span className={"text-xs font-medium text-gray-900"} children={s.name} />]} />} />, <td className={"px-3 py-2 text-xs text-gray-600"} children={s.nameKo} />, <td className={"px-3 py-2 text-xs text-gray-900 text-right font-medium"} children={["\xA5", s.minAmount.toLocaleString()]} />, <td className={"px-3 py-2 text-xs text-right"} children={<span className={"text-blue-600 font-medium"} children={[s.discountRate, "%"]} />} />, <td className={"px-3 py-2 text-xs text-right"} children={<span className={"text-green-600 font-medium"} children={[s.pointRate, "%"]} />} />, <td className={"px-3 py-2 text-xs text-gray-600 text-center"} children={[s.periodMonths, "\uAC1C\uC6D4"]} />, <td className={"px-3 py-2 text-center"} children={<Badge variant={s.isActive ? "default" : "secondary"} className={"text-[10px] py-0"} children={s.isActive ? "\uD65C\uC131" : "\uBE44\uD65C\uC131"} />} />, <td className={"px-3 py-2 text-center"} children={<div className={"w-5 h-5 rounded-full mx-auto border border-gray-200"} style={{
    backgroundColor: s.color
  }} />} />, <td className={"px-3 py-2 text-center"} children={<div className={"flex items-center justify-center gap-0.5"} children={[<Button size={"sm"} variant={"ghost"} className={"h-7 w-7 p-0"} onClick={() => R(s)} children={<Pencil className={"w-3.5 h-3.5 text-gray-500"} />} />, <Button size={"sm"} variant={"ghost"} className={"h-7 w-7 p-0"} onClick={() => k(s.id)} children={<Trash2 className={"w-3.5 h-3.5 text-red-500"} />} />]} />} />]} key={s.id} />)} />]} />} />]} />, <Dialog open={v} onOpenChange={n} children={<DialogContent className={"max-w-lg"} children={[<DialogHeader children={<DialogTitle className={"text-base"} children={o ? "\uB4F1\uAE09 \uC218\uC815" : "\uC0C8 \uB4F1\uAE09 \uCD94\uAC00"} />} />, <div className={"grid gap-4 py-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label className={"text-xs"} children={"\uB4F1\uAE09\uBA85 (\uC601\uBB38)"} />, <Input className={"h-8 text-xs mt-1"} value={a.name} onChange={s => t({
    ...a,
    name: s.target.value
  })} placeholder={"BRONZE"} />]} />, <div children={[<Label className={"text-xs"} children={"\uB4F1\uAE09\uBA85 (\uD55C\uAD6D\uC5B4)"} />, <Input className={"h-8 text-xs mt-1"} value={a.nameKo} onChange={s => t({
    ...a,
    nameKo: s.target.value
  })} placeholder={"\uBE0C\uB860\uC988"} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label className={"text-xs"} children={"\uCD5C\uC18C \uAD6C\uB9E4 \uAE08\uC561 (\xA5)"} />, <Input className={"h-8 text-xs mt-1"} type={"number"} value={a.minAmount} onChange={s => t({
    ...a,
    minAmount: parseInt(s.target.value) || 0
  })} />]} />, <div children={[<Label className={"text-xs"} children={"\uC0B0\uC815 \uAE30\uAC04 (\uAC1C\uC6D4)"} />, <Input className={"h-8 text-xs mt-1"} type={"number"} min={1} max={24} value={a.periodMonths} onChange={s => t({
    ...a,
    periodMonths: parseInt(s.target.value) || 6
  })} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label className={"text-xs"} children={"\uD560\uC778\uC728 (%)"} />, <Input className={"h-8 text-xs mt-1"} value={a.discountRate} onChange={s => t({
    ...a,
    discountRate: s.target.value
  })} placeholder={"5"} />]} />, <div children={[<Label className={"text-xs"} children={"\uC801\uB9BD\uB960 (%)"} />, <Input className={"h-8 text-xs mt-1"} value={a.pointRate} onChange={s => t({
    ...a,
    pointRate: s.target.value
  })} placeholder={"3"} />]} />]} />, <div className={"grid grid-cols-3 gap-4"} children={[<div children={[<Label className={"text-xs"} children={"\uC0C9\uC0C1"} />, <Input className={"h-8 mt-1"} type={"color"} value={a.color} onChange={s => t({
    ...a,
    color: s.target.value
  })} />]} />, <div children={[<Label className={"text-xs"} children={"\uC815\uB82C \uC21C\uC11C"} />, <Input className={"h-8 text-xs mt-1"} type={"number"} value={a.sortOrder} onChange={s => t({
    ...a,
    sortOrder: parseInt(s.target.value) || 0
  })} />]} />, <div className={"flex items-end gap-2"} children={<div children={[<Label className={"text-xs"} children={"\uD65C\uC131"} />, <div className={"mt-2"} children={<Switch checked={a.isActive} onCheckedChange={s => t({
    ...a,
    isActive: s
  })} />} />]} />} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} size={"sm"} onClick={() => n(!1)} className={"text-xs"} children={"\uCDE8\uC18C"} />, <Button size={"sm"} onClick={S} disabled={T.isPending || u.isPending} className={"text-xs"} children={o ? "\uC218\uC815" : "\uC0DD\uC131"} />]} />]} />} />]} />} />;
}
export default MembershipTiers;
