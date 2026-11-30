// November production behavior recovered into buildable source.
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { RotateCcw } from "lucide-react";
import { Link } from "wouter";
import { User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { UserX } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function WithdrawnCustomers() {
  const [g, p] = React.useState(""),
    [u, w] = React.useState(""),
    [i, n] = React.useState(1),
    b = 50,
    [m, d] = React.useState(null),
    [N, c] = React.useState(!1),
    [j, l] = React.useState(!1),
    f = trpc.useUtils(),
    x = trpc.admin.restoreUser.useMutation({
      onSuccess: () => {
        c(!1), d(null), l(!1), f.admin.withdrawnUsers.invalidate(), toast.success("탈퇴가 복원되었습니다.");
      },
      onError: a => toast.error(a.message || "복원에 실패했습니다.")
    }),
    {
      data: e,
      isLoading: v
    } = trpc.admin.withdrawnUsers.useQuery({
      page: i,
      limit: b,
      search: g || void 0
    }),
    t = e?.users.find(a => a.id === m),
    k = a => {
      a.preventDefault(), p(u), n(1);
    },
    o = e ? Math.ceil(e.total / b) : 1;
  return <AdminLayout children={[<div className={"space-y-4"} children={[<div className={"flex items-center justify-between border-b border-gray-200 pb-4"} children={<div className={"flex items-center gap-2"} children={[<UserX className={"w-4 h-4 text-red-500"} />, <h1 className={"text-sm font-bold text-gray-800"} children={"탈퇴 회원 관리"} />, e && <span className={"px-2 py-0.5 bg-red-50 text-red-600 border border-red-100 rounded text-xs font-medium"} children={["총 ", e.total, "명"]} />]} />} />, <form onSubmit={k} className={"flex gap-2"} children={[<div className={"relative flex-1 max-w-sm"} children={[<Search className={"absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"} />, <Input className={"pl-8 h-8 text-xs"} placeholder={"이메일, 이름, 연락처 검색..."} value={u} onChange={a => w(a.target.value)} />]} />, <button type={"submit"} className={"px-3 py-1.5 text-xs font-medium text-white bg-gray-700 hover:bg-gray-800 rounded-md transition-colors"} children={"검색"} />, g && <button type={"button"} onClick={() => {
    p(""), w(""), n(1);
  }} className={"px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"} children={"초기화"} />]} />, <div className={"bg-white border border-gray-200 rounded-lg overflow-hidden"} children={v ? <div className={"flex items-center justify-center py-16"} children={<div className={"animate-spin rounded-full h-6 w-6 border-2 border-red-400 border-t-transparent"} />} /> : !e || e.users.length === 0 ? <div className={"text-center py-16"} children={[<UserX className={"w-10 h-10 mx-auto mb-3 text-gray-200"} />, <p className={"text-sm text-gray-400"} children={"탈퇴 회원이 없습니다"} />]} /> : <table className={"w-full text-xs"} children={[<thead children={<tr className={"border-b border-gray-100 bg-gray-50"} children={["ID", "이름", "이메일", "연락처", "탈퇴 사유", "탈퇴일", "가입일", "관리"].map(a => <th className={"text-left py-2.5 px-4 text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={a} key={a} />)} />} />, <tbody children={e.users.map(a => <tr className={"border-b border-gray-50 hover:bg-red-50/30 transition-colors"} children={[<td className={"py-3 px-4 font-mono text-gray-500"} children={["#", a.id]} />, <td className={"py-3 px-4"} children={<div className={"flex items-center gap-2"} children={[<div className={"w-7 h-7 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0"} children={<User className={"w-3.5 h-3.5 text-red-400"} />} />, <div children={[<p className={"font-medium text-gray-700"} children={a.lastNameKanji && a.firstNameKanji ? `${a.lastNameKanji} ${a.firstNameKanji}` : a.nameKanji || "-"} />, (a.lastNameKatakana || a.firstNameKatakana) && <p className={"text-[10px] text-gray-400"} children={[a.lastNameKatakana, " ", a.firstNameKatakana]} />]} />]} />} />, <td className={"py-3 px-4 text-gray-600"} children={a.email} />, <td className={"py-3 px-4 text-gray-600"} children={a.phone || "-"} />, <td className={"py-3 px-4"} children={a.withdrawReason ? <span className={"px-1.5 py-0.5 bg-orange-50 text-orange-700 border border-orange-100 rounded text-[10px]"} children={a.withdrawReason} /> : <span className={"text-gray-400"} children={"-"} />} />, <td className={"py-3 px-4"} children={a.withdrawnAt ? <span className={"text-red-600 font-medium"} children={new Date(a.withdrawnAt).toLocaleDateString("ko-KR")} /> : "-"} />, <td className={"py-3 px-4 text-gray-500"} children={a.createdAt ? new Date(a.createdAt).toLocaleDateString("ko-KR") : "-"} />, <td className={"py-3 px-4"} children={<div className={"flex gap-1.5"} children={[<Link href={`/admin/customers/${a.id}`} children={<button className={"px-2 py-1 text-[10px] font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"} children={"상세"} />} />, <button className={"flex items-center gap-1 px-2 py-1 text-[10px] font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition-colors"} onClick={() => {
    d(a.id), c(!0);
  }} children={[<RotateCcw className={"w-3 h-3"} />, " 복원"]} />]} />} />]} key={a.id} />)} />]} />} />, o > 1 && <div className={"flex items-center justify-center gap-1"} children={[<button onClick={() => n(a => Math.max(1, a - 1))} disabled={i === 1} className={"px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-40 transition-colors"} children={"이전"} />, Array.from({
    length: Math.min(o, 10)
  }, (a, K) => K + 1).map(a => <button onClick={() => n(a)} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${a === i ? "bg-red-600 text-white" : "text-gray-600 bg-white border border-gray-200 hover:bg-gray-50"}`} children={a} key={a} />), <button onClick={() => n(a => Math.min(o, a + 1))} disabled={i === o} className={"px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-40 transition-colors"} children={"다음"} />]} />]} />, <Dialog open={N} onOpenChange={a => {
    c(a), a || (d(null), l(!1));
  }} children={<DialogContent children={[<DialogHeader children={<DialogTitle children={"탈퇴 회원 복원"} />} />, <div className={"space-y-4"} children={[<div className={"p-4 bg-blue-50 border border-blue-200 rounded-lg"} children={[<p className={"text-sm font-semibold text-blue-700 mb-1"} children={"탈퇴 복원 확인"} />, <p className={"text-xs text-blue-600"} children={"이 회원의 탈퇴를 취소하고 정상 회원으로 복원합니다. 실수로 복원하지 않도록 아래 체크박스를 확인해 주세요."} />]} />, t && <div className={"bg-gray-50 rounded-lg p-3 text-xs text-gray-600 space-y-1"} children={[<p className={"font-medium"} children={"대상 회원:"} />, <p children={[t.lastNameKanji && t.firstNameKanji ? `${t.lastNameKanji} ${t.firstNameKanji}` : t.nameKanji || "-", " ", "(", t.email, ")"]} />, t.withdrawReason && <p children={["탈퇴 사유: ", <span className={"text-red-600"} children={t.withdrawReason} />]} />]} />, <label className={"flex items-center gap-2 cursor-pointer select-none"} children={[<input type={"checkbox"} checked={j} onChange={a => l(a.target.checked)} className={"w-4 h-4 rounded border-gray-300 accent-blue-600"} />, <span className={"text-xs text-gray-700 font-medium"} children={"위 내용을 확인했습니다. 탈퇴를 복원합니다."} />]} />, <div className={"flex gap-2 justify-end"} children={[<Button variant={"outline"} size={"sm"} onClick={() => {
    c(!1), d(null), l(!1);
  }} children={"취소"} />, <Button size={"sm"} className={"bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40"} onClick={() => m && x.mutate({
    userId: m
  })} disabled={!j || x.isPending} children={x.isPending ? "복원 중..." : "탈퇴 복원"} />]} />]} />]} />} />]} />;
}
export default WithdrawnCustomers;
