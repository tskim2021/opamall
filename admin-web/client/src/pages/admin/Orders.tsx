// November production behavior recovered into buildable source.
import TrackingTimelineModal from "@/components/TrackingTimelineModal";
import { DialogDescription } from "@/components/ui/dialog";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { DialogFooter } from "@/components/ui/dialog";
import { CircleX } from "lucide-react";
import { FileSpreadsheet } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { ArrowUpDown } from "lucide-react";
import { Eye } from "lucide-react";
import { TooltipContent } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { TooltipTrigger } from "@/components/ui/tooltip";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Square } from "lucide-react";
import { SquareCheckBig } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import { Mail } from "lucide-react";
import { TriangleAlert } from "lucide-react";
import { Package } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { X as CloseIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Truck } from "lucide-react";
import { Upload } from "lucide-react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import React from "react";
const ye = {
    pending: "입금전",
    paid: "결제완료",
    confirmed: "상품준비중",
    shipped: "배송중",
    delivered: "배송완료",
    completed: "주문완료",
    cancelled: "취소",
    partially_cancelled: "일부취소"
  },
  es = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-green-100 text-green-800",
    confirmed: "bg-blue-100 text-blue-800",
    shipped: "bg-indigo-100 text-indigo-800",
    delivered: "bg-gray-100 text-gray-700",
    completed: "bg-teal-100 text-teal-800",
    cancelled: "bg-red-100 text-red-800",
    partially_cancelled: "bg-orange-100 text-orange-800"
  };
function AdminOrders() {
  const [customerFilterId, setCustomerFilterId] = React.useState(() => typeof window < "u" && new URLSearchParams(window.location.search).get("customerId") || "");
  const {
      user: ss,
      loading: fs
    } = useAuth(),
    [ia, L] = useLocation(),
    as = typeof window < "u" && new URLSearchParams(window.location.search).get("search") || "",
    [C, O] = React.useState(1),
    [E] = React.useState(20),
    [b, be] = React.useState(customerFilterId ? ["all"] : ["paid"]),
    [fe, ce] = React.useState(!1),
    [ne, ts] = React.useState(() => as),
    [rs, cs] = React.useState(() => as),
    [U, B] = React.useState(""),
    [R, J] = React.useState(""),
    [_, ve] = React.useState("date"),
    [ke, ie] = React.useState("desc"),
    [G, le] = React.useState(!1),
    [K, vs] = React.useState("all"),
    [I, H] = React.useState(!1),
    [T, we] = React.useState(!1),
    [ns, ks] = React.useState(""),
    [de, Se] = React.useState(1),
    [q, ws] = React.useState(null),
    [g, oe] = React.useState(new Set()),
    [Ss, xe] = React.useState(!1),
    [Cs, me] = React.useState(!1),
    [is, ls] = React.useState(""),
    [h, P] = React.useState(new Set()),
    [Is, pe] = React.useState(!1),
    [ge, ds] = React.useState(""),
    [Ps, Ce] = React.useState(!1),
    [D, Ds] = React.useState(null),
    [f, he] = React.useState(null),
    [$s, Ie] = React.useState(!1),
    [A, os] = React.useState([]),
    [v, Pe] = React.useState(null),
    [xs, ms] = React.useState(""),
    {
      data: $,
      isLoading: zs
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!ss
    }),
    De = trpc.admin.sendCustomsInquiryEmails.useMutation({
      onSuccess: s => {
        me(!1), ls(""), toast.success(`세관조회 안내 이메일 발송 완료: 성공 ${s.successCount}건${s.failCount > 0 ? `, 실패 ${s.failCount}건` : ""}`);
      },
      onError: s => toast.error(s.message)
    }),
    $e = trpc.admin.sendDelayedShipmentEmails.useMutation({
      onSuccess: s => {
        xe(!1), oe(new Set()), toast.success(`이메일 발송 완료: 성공 ${s.successCount}건${s.failCount > 0 ? `, 실패 ${s.failCount}건` : ""}`);
      },
      onError: s => toast.error(s.message)
    }),
    {
      data: x,
      isLoading: Ws,
      refetch: Ls
    } = trpc.admin.delayedOrders.useQuery(void 0, {
      enabled: $ === !0,
      staleTime: 1e3 * 60 * 5
    }),
    {
      data: u,
      isLoading: Ts
    } = trpc.admin.cartList.useQuery({
      page: de,
      limit: 30,
      search: ns
    }, {
      enabled: $ === !0 && T
    }),
    {
      data: ze,
      isLoading: As
    } = trpc.admin.cartDetail.useQuery({
      userId: q
    }, {
      enabled: $ === !0 && q !== null
    }),
    {
      data: We
    } = trpc.admin.lastTrackingSyncTime.useQuery(void 0, {
      enabled: $ === !0,
      staleTime: 1e3 * 60 * 5
    }),
    Ms = React.useMemo(() => ({
      page: C,
      limit: E,
      customerId: customerFilterId || void 0,
      status: G || b.length === 0 || b.includes("all") ? void 0 : b.join(","),
      search: ne || void 0,
      dateFrom: U || void 0,
      dateTo: R || void 0,
      sortBy: _ === "date" ? void 0 : _,
      sortOrder: ke,
      bankTransferPending: G || void 0,
      paymentMethod: K !== "all" ? K : void 0
    }), [C, E, b, ne, U, R, _, ke, G, K, customerFilterId]),
    {
      data: X,
      refetch: Le
    } = trpc.admin.orderStatusCounts.useQuery(customerFilterId ? {
      customerId: customerFilterId
    } : void 0, {
      enabled: $ === !0
    }),
    {
      data: ps,
      isLoading: Fs,
      refetch: M
    } = trpc.admin.orders.useQuery(Ms, {
      enabled: $ === !0
    }),
    gs = trpc.admin.updateOrderStatus.useMutation({
      onSuccess: () => {
        toast.success("주문 상태가 변경되었습니다"), M(), Le();
      },
      onError: s => toast.error(s.message)
    }),
    z = trpc.admin.bulkUpdateStatus.useMutation({
      onSuccess: s => {
        const a = s?.success ?? 0,
          t = s?.failed ?? 0;
        toast.success(`${a}건 상태 변경 완료${t > 0 ? `, ${t}건 실패` : ""}`), P(new Set()), pe(!1), ds(""), M(), Le();
      },
      onError: s => toast.error(s.message)
    }),
    Te = trpc.admin.bulkConfirmBankTransfer.useMutation({
      onSuccess: s => {
        Ds(s), Ce(!0), s.success > 0 ? (toast.success(`${s.success}건 입금 확인 완료${s.skipped > 0 ? `, ${s.skipped}건 스킵` : ""}`), P(new Set()), M(), Le()) : toast.warning(`처리된 건이 없습니다. (${s.skipped}건 스킵)`);
      },
      onError: s => toast.error(s.message)
    }),
    [N, k] = React.useState({}),
    [hs, us] = React.useState(!1),
    [la, Es] = React.useState(null),
    [da, oa] = React.useState(""),
    [xa, ma] = React.useState("Japan Post"),
    ue = trpc.admin.updateItemTracking.useMutation({
      onSuccess: () => {
        toast.success("송장번호가 저장되었습니다."), Es(null), M();
      },
      onError: s => toast.error(s.message)
    }),
    Us = async () => {
      const s = Object.entries(N).filter(([, r]) => r.trackingNumber.trim());
      if (s.length === 0) {
        toast.info("입력된 송장번호가 없습니다.");
        return;
      }
      us(!0);
      let a = 0,
        t = 0;
      for (const [r, c] of s) {
        const o = Number(r),
          l = y.find(i => i.id === o);
        if (!l) continue;
        const m = l.itemsWithImages?.[0]?.id || l.itemsWithImages?.[0]?.id || l.items?.[0]?.id || l.items?.[0]?.orderItemId || 0;
        try {
          await ue.mutateAsync({
            orderId: o,
            orderItemId: m,
            trackingNumber: c.trackingNumber.trim(),
            carrier: c.carrier
          }), a++;
        } catch {
          t++;
        }
      }
      us(!1), k({}), toast.success(`송장 저장 완료: 성공 ${a}건${t > 0 ? `, 실패 ${t}건` : ""}`), M();
    },
    Ae = trpc.admin.exportOrders.useMutation({
      onSuccess: s => {
        if (s.count === 0) {
          toast.info("내보낼 주문이 없습니다.");
          return;
        }
        const a = ["주문번호", "상태", "주문일시", "고객명", "이메일", "전화번호", "총액", "배송비", "포인트사용", "포인트적립", "배송성명", "우편번호", "배송주소", "배송전화", "추적번호", "운송사", "결제방법", "상품내역", "상품수", "관리자메모"],
          t = s.data.map(i => [i.orderNumber, ye[i.status] || i.status, i.createdAt ? new Date(i.createdAt).toLocaleString("ko-KR") : "", i.userName, i.userEmail, i.userPhone, i.totalAmount, i.shippingFee, i.pointsUsed, i.pointsEarned, i.shippingName, i.shippingPostalCode, i.shippingAddress, i.shippingPhone, i.trackingNumber, i.carrier, i.paymentMethod, i.itemSummary, i.itemCount, i.adminNotes]),
          r = "\uFEFF" + [a, ...t].map(i => i.map(w => `"${String(w || "").replace(/"/g, '""')}"`).join(",")).join(`
`),
          c = new Blob([r], {
            type: "text/csv;charset=utf-8;"
          }),
          o = URL.createObjectURL(c),
          l = document.createElement("a");
        l.href = o;
        const m = new Date().toISOString().slice(0, 10);
        l.download = `orders_export_${m}.csv`, l.click(), URL.revokeObjectURL(o), toast.success(`${s.count}건 주문 데이터를 내보냈습니다.`);
      },
      onError: s => toast.error(s.message)
    }),
    Bs = () => {
      Ae.mutate({
        status: b.length === 0 ? void 0 : b.join(","),
        search: ne || void 0,
        dateFrom: U || void 0,
        dateTo: R || void 0,
        format: "csv"
      });
    },
    Me = trpc.admin.bulkUpdateTracking.useMutation({
      onSuccess: s => {
        Pe(s.results), toast.success(`${s.success}건 성공, ${s.failed}건 실패`), M();
      },
      onError: s => toast.error(s.message)
    }),
    Rs = s => {
      const a = s.target.files?.[0];
      if (!a) return;
      ms(a.name), Pe(null);
      const t = new FileReader();
      t.onload = r => {
        const o = (r.target?.result).split(`
`).filter(m => m.trim()),
          l = [];
        for (let m = 1; m < o.length; m++) {
          const i = o[m].split(",").map(w => w.trim().replace(/^"|"$/g, ""));
          i.length >= 2 && i[0] && i[1] && l.push({
            orderNumber: i[0],
            trackingNumber: i[1],
            carrier: i[2] || "Japan Post"
          });
        }
        os(l);
      }, t.readAsText(a), s.target.value = "";
    },
    Js = () => {
      const s = "orderNumber,trackingNumber,carrier",
        a = "ORD-20260101-XXXXX,JP1234567890,Japan Post",
        t = new Blob([s + `
` + a + `
`], {
          type: "text/csv"
        }),
        r = URL.createObjectURL(t),
        c = document.createElement("a");
      c.href = r, c.download = "tracking_template.csv", c.click(), URL.revokeObjectURL(r);
    },
    y = ps?.orders || [],
    V = ps?.total || 0,
    Fe = Math.ceil(V / E) || 1,
    [je, _s] = React.useState(!0),
    js = React.useMemo(() => {
      if (!je) return null;
      const s = new Map(),
        a = [];
      for (const r of y) {
        const c = r.cartGroupId;
        c ? (s.has(c) || s.set(c, []), s.get(c).push(r)) : a.push(r);
      }
      const t = [];
      for (const [r, c] of Array.from(s)) if (c.length <= 1) a.push(...c);else {
        t.push({
          type: "group-header",
          cartGroupId: r,
          groupOrders: c
        });
        for (const o of c) t.push({
          type: "order",
          order: o,
          inGroup: !0
        });
      }
      for (const r of a) t.push({
        type: "order",
        order: r,
        inGroup: !1
      });
      return t;
    }, [y, je]),
    Ee = () => {
      ts(rs), O(1);
    },
    Gs = () => {
      cs(""), ce(!1), le(!1), ts(""), be(["paid"]), B(""), J(""), ve("date"), ie("desc"), O(1);
    },
    Os = s => {
      P(a => {
        const t = new Set(a);
        return t.has(s) ? t.delete(s) : t.add(s), t;
      });
    },
    Ks = () => {
      h.size === y.length ? P(new Set()) : P(new Set(y.map(s => s.id)));
    },
    Ue = s => {
      _ === s ? ie(a => a === "asc" ? "desc" : "asc") : (ve(s), ie("desc")), O(1);
    };
  return fs || zs ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : !ss || !$ ? <AdminLayout children={<div className={"text-center py-12"} children={[<h1 className={"text-2xl font-bold text-gray-800 mb-4"} children={"접근 권한이 없습니다"} />, <Link href={"/"} className={"text-pink-600 hover:underline"} children={"홈페이지로 돌아가기"} />]} />} /> : <AdminLayout children={[<div className={"space-y-6"} children={[customerFilterId && <div className={"flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800"} children={[<span children={"선택한 고객의 주문 · 회원번호 #" + customerFilterId} />, <button type={"button"} className={"font-medium underline hover:text-blue-600"} onClick={() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("customerId");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    setCustomerFilterId("");
    O(1);
  }} children={"고객 필터 해제"} />]} />, <div className={"flex items-center justify-between"} children={[<h2 className={"text-xl font-bold text-gray-900"} children={"주문 관리"} />, <div className={"flex items-center gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={Bs} disabled={Ae.isPending} className={"border-blue-300 text-blue-700 hover:bg-blue-50"} children={[<Download className={"h-4 w-4 mr-1"} />, Ae.isPending ? "내보내는 중..." : "주문 내보내기"]} />, <Button variant={"outline"} size={"sm"} onClick={() => {
    Ie(!0), os([]), Pe(null), ms("");
  }} className={"border-green-300 text-green-700 hover:bg-green-50"} children={[<Upload className={"h-4 w-4 mr-1"} />, "CSV 일괄 등록"]} />, <span className={"text-sm text-gray-500"} children={["총 ", V, "건"]} />, h.size > 0 && <span className={"text-sm text-pink-600 font-medium"} children={["(", h.size, "건 선택)"]} />]} />]} />, We && <div className={"flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-700"} children={[<Truck className={"h-4 w-4 flex-shrink-0"} />, <span children={["배송 정보 마지막 자동 업데이트:", We.lastSyncAt ? new Date(We.lastSyncAt).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }) : "업데이트 이력 없음"]} />, <span className={"text-blue-400 text-xs"} children={"(매일 한국시간 자정 자동 실행)"} />]} />, <div className={"bg-white rounded-lg border border-border"} children={[<div className={"px-4 pt-4 pb-3 border-b border-gray-100"} children={<div className={"flex items-center gap-3"} children={[<div className={"flex-1 relative"} children={[<Search className={"absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"} />, <Input value={rs} onChange={s => cs(s.target.value)} onKeyDown={s => s.key === "Enter" && Ee()} placeholder={"주문번호, 장바구니번호(#0000000), 수취인명, 전화번호 검색..."} className={"pl-10"} />]} />, <Button onClick={Ee} className={"bg-pink-600 hover:bg-pink-700"} children={[<Search className={"h-4 w-4 mr-1"} />, "검색"]} />]} />} />, <div className={"divide-y divide-gray-100"} children={[<div className={"flex items-center px-4 py-3 gap-4"} children={[<span className={"w-24 shrink-0 text-sm font-medium text-gray-600"} children={"주문일자"} />, <div className={"flex items-center gap-2"} children={[<Input type={"date"} value={U} onChange={s => {
    B(s.target.value), O(1);
  }} className={"h-8 text-sm w-36"} />, <span className={"text-gray-400 text-sm"} children={"~"} />, <Input type={"date"} value={R} onChange={s => {
    J(s.target.value), O(1);
  }} className={"h-8 text-sm w-36"} />, [{
    label: "오늘",
    days: 0
  }, {
    label: "7일",
    days: 7
  }, {
    label: "14일",
    days: 14
  }, {
    label: "1개월",
    days: 30
  }, {
    label: "3개월",
    days: 90
  }, {
    label: "전체",
    days: -1
  }].map(({
    label: s,
    days: a
  }) => <button onClick={() => {
    const t = new Date(),
      r = t.toISOString().slice(0, 10);
    if (a === -1) B(""), J("");else if (a === 0) B(r), J(r);else {
      const c = new Date(t);
      c.setDate(t.getDate() - a), B(c.toISOString().slice(0, 10)), J(r);
    }
    O(1);
  }} className={"px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-100 text-gray-600 whitespace-nowrap"} children={s} key={s} />)]} />]} />, <div className={"flex items-center px-4 py-3 gap-4"} children={[<span className={"w-24 shrink-0 text-sm font-medium text-gray-600"} children={"입금/주문상태"} />, <div className={"flex items-center gap-4 flex-wrap"} children={[<label className={"flex items-center gap-1.5 cursor-pointer"} children={[<input type={"radio"} name={"orderStatus"} value={"all"} checked={fe && !G} onChange={() => {
    ce(!0), le(!1), be([]), O(1);
  }} className={"accent-pink-600"} />, <span className={"text-sm text-gray-700"} children={"전체"} />, X && <span className={"text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded-full font-medium"} children={X.all ?? 0} />]} />, [{
    value: "pending",
    label: "입금전"
  }, {
    value: "paid",
    label: "결제완료"
  }, {
    value: "confirmed",
    label: "상품준비중"
  }, {
    value: "shipped",
    label: "배송중"
  }, {
    value: "delivered",
    label: "배송완료"
  }, {
    value: "cancelled",
    label: "전체취소"
  }].map(s => <label className={"flex items-center gap-1.5 cursor-pointer"} children={[<input type={"radio"} name={"orderStatus"} value={s.value} checked={!fe && !G && !I && b.length === 1 && b[0] === s.value} onChange={a => {
    const t = a.target.value;
    ce(!1), le(!1), H(!1), be([t]), O(1);
  }} className={"accent-pink-600"} />, <span className={"text-sm text-gray-700"} children={s.label} />, X && <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${(X[s.value] ?? 0) > 0 ? "bg-pink-100 text-pink-700" : "bg-gray-100 text-gray-400"}`} children={X[s.value] ?? 0} />]} key={s.value} />), <button onClick={() => {
    H(!0), ce(!1), le(!1), O(1);
  }} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${I ? "bg-red-100 text-red-700 border-red-300" : "bg-white text-gray-600 border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-300"}`} children={[<Truck className={"w-3 h-3"} />, "배송지연", x && x.length > 0 && <span className={"inline-flex items-center justify-center h-4 min-w-[16px] px-1 text-[9px] font-bold bg-red-500 text-white rounded-full"} children={x.length} />]} />]} />]} />, <div className={"flex items-center px-4 py-3 gap-4"} children={[<span className={"w-24 shrink-0 text-sm font-medium text-gray-600"} children={"결제수단"} />, <div className={"flex items-center gap-4"} children={[{
    value: "all",
    label: "전체"
  }, {
    value: "stripe",
    label: "카드결제"
  }, {
    value: "bank_transfer",
    label: "무통장 입금"
  }].map(({
    value: s,
    label: a
  }) => <label className={"flex items-center gap-1.5 cursor-pointer"} children={[<input type={"radio"} name={"paymentMethod"} checked={K === s} onChange={() => {
    vs(s), O(1);
  }} className={"accent-pink-600"} />, <span className={"text-sm text-gray-700"} children={a} />]} key={s} />)} />]} />, <div className={"flex items-center justify-between px-4 py-3"} children={[<div className={"flex items-center gap-4"} children={[<span className={"w-24 shrink-0 text-sm font-medium text-gray-600"} children={"정렬"} />, <div className={"flex items-center gap-3"} children={[[{
    value: "date",
    label: "주문일"
  }, {
    value: "amount",
    label: "금액"
  }, {
    value: "status",
    label: "상태"
  }].map(({
    value: s,
    label: a
  }) => <label className={"flex items-center gap-1.5 cursor-pointer"} children={[<input type={"radio"} name={"sortBy"} checked={_ === s} onChange={() => {
    ve(s), O(1);
  }} className={"accent-pink-600"} />, <span className={"text-sm text-gray-700"} children={a} />]} key={s} />), <label className={"flex items-center gap-1.5 cursor-pointer"} children={[<input type={"checkbox"} checked={ke === "asc"} onChange={s => {
    ie(s.target.checked ? "asc" : "desc"), O(1);
  }} className={"accent-pink-600"} />, <span className={"text-sm text-gray-700"} children={"오름차순"} />]} />]} />]} />, <div className={"flex items-center gap-2"} children={[<Button onClick={Ee} className={"bg-blue-600 hover:bg-blue-700 px-8"} children={[<Search className={"h-4 w-4 mr-1"} />, "검색"]} />, (ne || !fe || U || R || K !== "all") && <Button variant={"outline"} size={"sm"} onClick={Gs} children={[<CloseIcon className={"h-4 w-4 mr-1"} />, "초기화"]} />]} />]} />]} />]} />, <div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<button onClick={() => {
    H(!1), we(!1);
  }} className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${!I && !T ? "border-pink-600 text-pink-700 bg-pink-50" : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"}`} children={"전체 주문"} />, <button onClick={() => {
    H(!0), we(!1);
  }} className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${I ? "border-red-500 text-red-700 bg-red-50" : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"}`} children={[<Truck className={"h-4 w-4"} />, "배송 지연", x && x.length > 0 && <span className={"inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 text-[10px] font-bold bg-red-500 text-white rounded-full"} children={x.length} />]} />, <button onClick={() => {
    we(!0), H(!1);
  }} className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${T ? "border-blue-500 text-blue-700 bg-blue-50" : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"}`} children={[<ShoppingCart className={"h-4 w-4"} />, "장바구니", u && u.total > 0 && <span className={"inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 text-[10px] font-bold bg-blue-500 text-white rounded-full"} children={u.total} />]} />]} />, !I && !T && <button onClick={() => _s(s => !s)} className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${je ? "border-pink-400 text-pink-700 bg-pink-50 hover:bg-pink-100" : "border-gray-300 text-gray-500 bg-white hover:bg-gray-50"}`} children={[<Package className={"h-3.5 w-3.5"} />, je ? "장바구니 묶음 ON" : "장바구니 묶음 OFF"]} />]} />, I && <jsxRuntime.Fragment children={<div className={"bg-white rounded-lg border border-border overflow-hidden"} children={[<div className={"px-4 py-3 bg-red-50 border-b border-red-100 flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<Truck className={"h-4 w-4 text-red-500"} />, <span className={"text-sm font-semibold text-red-700"} children={"배송 지연 주문 (발송 후 14일 이상 경과)"} />, x && <span className={"text-xs text-red-500"} children={[x.length, "건"]} />, g.size > 0 && <span className={"text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium"} children={[g.size, "건 선택"]} />]} />, <div className={"flex items-center gap-2"} children={[x && x.length > 0 && <jsxRuntime.Fragment children={[x.some(s => s.trackingHasAlert && s.trackingAlertType === "customs") && <Button size={"sm"} className={"h-7 text-xs bg-amber-500 hover:bg-amber-600 text-white"} onClick={() => me(!0)} children={[<TriangleAlert className={"h-3 w-3 mr-1"} />, g.size > 0 && x.filter(s => g.has(s.id) && s.trackingHasAlert).length > 0 ? `세관조회 ${x.filter(s => g.has(s.id) && s.trackingHasAlert).length}건 안내` : "세관조회 안내 이메일"]} />, <Button size={"sm"} className={"h-7 text-xs bg-orange-500 hover:bg-orange-600 text-white"} onClick={() => xe(!0)} children={[<Mail className={"h-3 w-3 mr-1"} />, g.size > 0 ? `${g.size}건 이메일 발송` : "전체 이메일 발송"]} />]} />, <Button variant={"outline"} size={"sm"} onClick={() => Ls()} className={"border-red-300 text-red-600 hover:bg-red-50 h-7 text-xs"} children={"새로고침"} />]} />]} />, <table className={"w-full"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-3 py-3 w-8"} children={<input type={"checkbox"} className={"rounded cursor-pointer"} checked={x ? g.size === x.length && x.length > 0 : !1} onChange={s => {
    s.target.checked && x ? oe(new Set(x.map(a => a.id))) : oe(new Set());
  }} />} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"주문번호"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"수취인 / 연락처"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"주문 상품"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"주문금액"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"상태"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} style={{
    width: "160px"
  }} children={"송장입력"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"작업"} />]} />} />, <tbody className={"divide-y divide-gray-100"} children={Ws ? <tr children={<td colSpan={9} className={"px-4 py-12 text-center text-gray-400"} children={[<div className={"animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto mb-2"} />, "로딩 중..."]} />} /> : !x || x.length === 0 ? <tr children={<td colSpan={9} className={"px-4 py-12 text-center text-gray-400"} children={[<CircleCheckBig className={"h-8 w-8 mx-auto mb-2 text-green-400"} />, <p className={"text-sm"} children={"배송 지연 주문이 없습니다."} />, <p className={"text-xs text-gray-300 mt-1"} children={"발송 후 14일 이내 배송 중인 주문만 있습니다."} />]} />} /> : x.map(s => <tr className={`hover:bg-red-50 cursor-pointer ${g.has(s.id) ? "bg-orange-50" : ""}`} onClick={() => L(`/admin/orders/${s.id}`)} children={[<td className={"px-2 py-1.5"} onClick={a => a.stopPropagation()} children={<button onClick={() => {
    const a = new Set(g);
    a.has(s.id) ? a.delete(s.id) : a.add(s.id), oe(a);
  }} className={"text-gray-400 hover:text-gray-600"} children={g.has(s.id) ? <SquareCheckBig className={"h-4 w-4 text-gray-500"} /> : <Square className={"h-4 w-4"} />} />} />, <td className={"px-2 py-1.5"} children={<div className={"flex items-center gap-2"} children={[<div children={[<p className={"text-sm font-medium text-gray-900"} children={s.orderNumber} />, s.cartGroupId && s.cartGroupId !== s.orderNumber && <p className={"text-[10px]"} style={{
    color: "#6d90b8"
  }} children={s.cartGroupId} />, <p className={"text-xs text-gray-400"} style={{
    fontSize: "11px"
  }} children={new Date(s.createdAt).toLocaleString("ko-KR")} />]} />, s.daysDelayed > 0 && <TooltipProvider children={<Tooltip children={[<TooltipTrigger children={<Badge variant={"destructive"} className={"text-[10px] px-1.5 py-0.5"} children={[s.daysDelayed, "일 경과"]} />} />, <TooltipContent children={<p children={["발송 후 ", s.daysDelayed, "일이 경과했습니다"]} />} />]} />} />]} />} />, <td className={"px-2 py-1.5"} style={{
    minWidth: "110px"
  }} children={[<p className={"text-sm text-gray-900 whitespace-nowrap"} children={s.shippingName} />, <p className={"text-xs text-gray-400 whitespace-nowrap"} style={{
    fontSize: "11px"
  }} children={s.shippingPhone ? s.shippingPhone.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3") : ""} />]} />, <td className={"px-2 py-1.5"} children={s.itemsWithImages && s.itemsWithImages.length > 0 ? <div className={"flex items-center gap-2"} children={[(() => {
    const a = s.itemsWithImages[0];
    return <div className={"w-10 h-10 rounded border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0"} title={`${a.productName} x${a.quantity}`} children={a.imageUrl ? <img src={a.imageUrl} alt={a.productName} className={"w-full h-full object-contain bg-gray-50"} /> : <Package className={"h-4 w-4 text-gray-300"} />} />;
  })(), <div className={"flex-1 min-w-0"} children={[<p className={"text-xs text-gray-800 font-medium line-clamp-2"} children={s.itemsWithImages[0]?.productName || s.itemsSummary || "-"} />, s.itemsWithImages[0] && <p className={"text-[10px] text-gray-400 whitespace-nowrap"} style={{
    fontSize: "11px"
  }} children={["수량: ", s.itemsWithImages[0].quantity, "개", s.itemsWithImages[0].unitPrice && <jsxRuntime.Fragment children={[" · ", "단가: ¥", Number(s.itemsWithImages[0].unitPrice).toLocaleString()]} />, s.itemsWithImages[0].subtotal && <jsxRuntime.Fragment children={[" · ", "소계: ", <strong children={["¥", Number(s.itemsWithImages[0].subtotal).toLocaleString()]} />]} />]} />]} />]} /> : <p className={"text-xs text-gray-600"} children={s.itemsSummary || "-"} />} />, <td className={"px-2 py-1.5"} children={<div className={"space-y-0.5 text-right"} children={[<div className={"flex items-center justify-end gap-1 h-4"} children={Number(s.couponDiscount || 0) + Number(s.pointsUsed || 0) > 0 && <span className={"text-xs text-purple-600 whitespace-nowrap"} style={{
    fontSize: "12px"
  }} children={["-", (Number(s.couponDiscount || 0) + Number(s.pointsUsed || 0)).toLocaleString()]} />} />, <div className={"flex items-center justify-end gap-1"} children={<span className={"text-sm text-gray-900 whitespace-nowrap"} style={{
    fontSize: "12px",
    fontWeight: "600"
  }} children={Number(s.totalAmount || 0).toLocaleString()} />} />]} />} />, <td className={"px-2 py-1.5"} children={<div className={"flex flex-col gap-0.5"} children={[s.trackingHasAlert && <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-orange-100 text-orange-700 border border-orange-200 whitespace-nowrap"} style={{
    fontSize: "11px",
    fontWeight: "500"
  }} children={[<TriangleAlert className={"w-2.5 h-2.5 flex-shrink-0"} />, s.trackingAlertType === "customs" ? "세관조회" : "배송문제"]} />, <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full whitespace-nowrap ${es[s.status]}`} style={{
    fontSize: "11px"
  }} children={ye[s.status]} />]} />} />, <td className={"px-2 py-1.5"} onClick={a => a.stopPropagation()} style={{
    width: "160px"
  }} children={<div className={"flex flex-col gap-1"} children={[<div className={"flex items-center gap-1"} children={[<input className={"text-[10px] font-mono border border-gray-200 rounded px-1 py-0.5 placeholder-gray-300 focus:border-blue-400 focus:outline-none bg-gray-50"} style={{
    width: "120px",
    minWidth: 0
  }} placeholder={"송장번호"} value={N[s.id]?.trackingNumber ?? (s.shipment?.trackingNumber || "")} maxLength={30} onChange={a => k(t => ({
    ...t,
    [s.id]: {
      carrier: t[s.id]?.carrier || s.shipment?.carrier || "Japan Post",
      trackingNumber: a.target.value.slice(0, 30)
    }
  }))} onKeyDown={a => {
    if (a.key === "Enter") {
      const t = N[s.id],
        r = t?.trackingNumber?.trim() || s.shipment?.trackingNumber?.trim();
      if (r) {
        const c = s.itemsWithImages?.[0]?.id || s.items?.[0]?.id || 0;
        ue.mutate({
          orderId: s.id,
          orderItemId: c,
          trackingNumber: r,
          carrier: t?.carrier || s.shipment?.carrier || "Japan Post"
        }), k(o => {
          const l = {
            ...o
          };
          return delete l[s.id], l;
        });
      }
    }
  }} onClick={a => {
    s.shipment?.trackingNumber && !N[s.id]?.trackingNumber && a.target.select();
  }} />, s.shipment?.trackingNumber && <button className={"flex-shrink-0 p-0.5 rounded hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 transition-colors"} title={"배송 타임라인 보기"} onClick={a => {
    a.stopPropagation(), he({
      open: !0,
      orderId: s.id,
      trackingNumber: s.shipment.trackingNumber || "",
      carrier: s.shipment.carrier || "Japan Post",
      status: s.status,
      productName: s.itemsWithImages?.[0]?.productName || s.itemsSummary || "",
      shippingName: s.shippingName || ""
    });
  }} children={<Truck className={"h-3 w-3"} style={{
    width: "15px",
    height: "15px"
  }} />} />]} />, s.shipment && <div className={"w-full h-1 bg-gray-200 rounded-full overflow-hidden"} children={<div className={`h-full rounded-full transition-all ${s.shipment.status === "delivered" ? "bg-green-500" : "bg-blue-500"}`} style={{
    width: `${s.shipment.status === "delivered" ? 100 : s.shipment.status === "out_for_delivery" ? 80 : s.shipment.status === "in_transit" ? 60 : s.shipment.status === "picked_up" ? 40 : 20}%`
  }} />} />]} />} />, <td className={"px-2 py-1.5"} onClick={a => a.stopPropagation()} children={<button className={"p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors"} title={"상세 보기"} onClick={a => {
    a.stopPropagation(), L(`/admin/orders/${s.id}`);
  }} children={<Eye className={"h-4 w-4"} />} />} />]} key={s.id} />)} />]} />]} />} />, T && <div className={"bg-white rounded-lg border border-border overflow-hidden"} children={[<div className={"px-4 py-3 bg-blue-50 border-b border-blue-100 flex items-center gap-2"} children={[<ShoppingCart className={"h-4 w-4 text-blue-500"} />, <span className={"text-sm font-semibold text-blue-700"} children={"장바구니 목록"} />, u && <span className={"text-xs text-blue-500"} children={["전체 ", u.total, "명"]} />]} />, <div className={"px-4 py-3 border-b border-border"} children={<div className={"flex items-center gap-2"} children={<Input placeholder={"회원명/이메일/연락처 검색"} value={ns} onChange={s => {
    ks(s.target.value), Se(1);
  }} className={"max-w-xs h-8 text-sm"} />} />} />, Ts ? <div className={"flex items-center justify-center py-12"} children={<div className={"animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"} />} /> : !u || u.items.length === 0 ? <div className={"flex flex-col items-center justify-center py-12 text-gray-400"} children={[<ShoppingCart className={"h-8 w-8 mb-2"} />, <p className={"text-sm"} children={"장바구니에 상품을 담은 회원이 없습니다."} />]} /> : <table className={"w-full text-sm"} children={[<thead className={"bg-gray-50 text-xs text-gray-500 uppercase"} children={<tr children={[<th className={"px-4 py-2 text-left"} children={"회원"} />, <th className={"px-4 py-2 text-left"} children={"이메일"} />, <th className={"px-4 py-2 text-center"} children={"상품 종류"} />, <th className={"px-4 py-2 text-center"} children={"수량 합계"} />, <th className={"px-4 py-2 text-left"} children={"마지막 업데이트"} />, <th className={"px-4 py-2 text-center"} children={"상세"} />]} />} />, <tbody className={"divide-y divide-gray-100"} children={[u.items.map(s => <tr className={"hover:bg-gray-50"} children={[<td className={"px-4 py-3 font-medium text-gray-900"} children={s.name || "-"} />, <td className={"px-4 py-3 text-gray-600"} children={s.email || "-"} />, <td className={"px-4 py-3 text-center"} children={<span className={"inline-flex items-center justify-center h-6 min-w-[24px] px-1.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full"} children={s.itemCount} />} />, <td className={"px-4 py-3 text-center text-gray-700"} children={s.totalQuantity} />, <td className={"px-4 py-3 text-gray-500 text-xs"} children={s.lastUpdated ? new Date(s.lastUpdated).toLocaleString("ko-KR") : "-"} />, <td className={"px-4 py-3 text-center"} children={<button onClick={() => ws(s.userId === q ? null : s.userId)} className={"text-xs text-blue-600 hover:underline"} children={q === s.userId ? "닫기" : "보기"} />} />]} key={s.userId} />), u.items.map(s => q === s.userId ? <tr children={<td colSpan={6} className={"bg-blue-50 px-4 py-3"} children={As ? <div className={"flex items-center gap-2 text-xs text-blue-500"} children={[<div className={"animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"} />, "로딩 중..."]} /> : ze && ze.items.length > 0 ? <div className={"space-y-2"} children={[<p className={"text-xs font-semibold text-blue-700 mb-2"} children={"장바구니 상품 목록"} />, <div className={"grid grid-cols-1 gap-2"} children={ze.items.map(a => <div className={"flex items-center gap-3 bg-white rounded p-2 border border-blue-100"} children={[a.productImage && <img src={a.productImage} alt={a.productName || ""} className={"w-10 h-10 object-contain rounded bg-gray-50"} />, <div className={"flex-1 min-w-0"} children={[<p className={"text-xs font-medium text-gray-900 truncate"} children={a.productName || a.productNameKo || "-"} />, <p className={"text-xs text-gray-500"} children={["수량: ", a.quantity, " | 가격: ", a.productPrice ? a.productPrice.toLocaleString() + "円" : "-"]} />]} />]} key={a.id} />)} />]} /> : <p className={"text-xs text-gray-400"} children={"상세 정보가 없습니다."} />} />} key={`detail-${s.userId}`} /> : null)]} />]} />, u && u.total > 30 && <div className={"flex items-center justify-between px-4 py-3 border-t border-border"} children={[<span className={"text-xs text-gray-500"} children={["전체 ", u.total, "명"]} />, <div className={"flex items-center gap-1"} children={[<button onClick={() => Se(s => Math.max(1, s - 1))} disabled={de === 1} className={"px-2 py-1 text-xs border rounded disabled:opacity-40"} children={"←"} />, <span className={"text-xs px-2"} children={[de, " / ", Math.ceil(u.total / 30)]} />, <button onClick={() => Se(s => Math.min(Math.ceil(u.total / 30), s + 1))} disabled={de >= Math.ceil(u.total / 30)} className={"px-2 py-1 text-xs border rounded disabled:opacity-40"} children={"→"} />]} />]} />]} />, !I && !T && <jsxRuntime.Fragment children={[h.size > 0 && <div className={"bg-pink-50 border border-pink-200 rounded-lg p-3 flex items-center justify-between"} children={[<span className={"text-sm text-pink-700 font-medium"} children={[h.size, "건 선택됨"]} />, <div className={"flex items-center gap-2"} children={[<Button size={"sm"} variant={"outline"} className={"border-green-400 text-green-700 hover:bg-green-50 font-medium"} onClick={() => {
    Te.mutate({
      orderIds: Array.from(h)
    });
  }} disabled={Te.isPending} children={Te.isPending ? "처리 중..." : "일괄 입금확인"} />, <Button size={"sm"} variant={"outline"} className={"border-blue-300 text-blue-700 hover:bg-blue-50"} onClick={() => {
    z.mutate({
      orderIds: Array.from(h),
      status: "confirmed"
    });
  }} disabled={z.isPending} children={"선택 항목 일괄 확인"} />, <Button size={"sm"} variant={"outline"} className={"border-indigo-300 text-indigo-700 hover:bg-indigo-50"} onClick={() => {
    z.mutate({
      orderIds: Array.from(h),
      status: "shipped"
    });
  }} disabled={z.isPending} children={"선택 항목 일괄 발송"} />, <Button size={"sm"} variant={"outline"} className={"border-pink-300 text-pink-600 hover:bg-pink-100"} onClick={() => pe(!0)} children={"기타 상태 변경"} />, <Button size={"sm"} variant={"ghost"} onClick={() => P(new Set())} children={"선택 해제"} />]} />]} />, Object.values(N).some(s => s.trackingNumber.trim()) && <div className={"bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between"} children={[<span className={"text-sm text-blue-700 font-medium"} children={[Object.values(N).filter(s => s.trackingNumber.trim()).length, "건의 송장번호가 입력되었습니다. 일괄 저장하시겠습니까?"]} />, <div className={"flex items-center gap-2"} children={[<Button size={"sm"} className={"bg-blue-600 hover:bg-blue-700 text-white"} onClick={Us} disabled={hs} children={hs ? "저장 중..." : "송장 일괄 저장"} />, <Button size={"sm"} variant={"ghost"} onClick={() => k({})} children={"입력 취소"} />]} />]} />, <div className={"bg-white rounded-lg border border-border overflow-hidden"} children={<table className={"w-full"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-3 py-3 text-left w-10"} children={<button onClick={Ks} className={"text-gray-400 hover:text-gray-600"} children={h.size === y.length && y.length > 0 ? <SquareCheckBig className={"h-4 w-4"} /> : <Square className={"h-4 w-4"} />} />} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={<button onClick={() => Ue("date")} className={"flex items-center gap-1 hover:text-gray-700"} children={["주문번호", <ArrowUpDown className={"h-3 w-3"} />]} />} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase whitespace-nowrap"} style={{
    minWidth: "110px"
  }} children={"수취인 / 연락처"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"주문 상품"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase min-w-[130px]"} children={<button onClick={() => Ue("amount")} className={"flex items-center gap-1 hover:text-gray-700"} children={["주문금액", <ArrowUpDown className={"h-3 w-3"} />]} />} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase whitespace-nowrap"} style={{
    width: "60px",
    minWidth: "60px"
  }} children={<button onClick={() => Ue("status")} className={"flex items-center gap-1 hover:text-gray-700"} children={["상태", <ArrowUpDown className={"h-3 w-3"} />]} />} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} style={{
    width: "160px"
  }} children={"송장입력"} />, <th className={"px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase"} children={"작업"} />]} />} />, <tbody className={"divide-y divide-gray-100"} children={Fs ? <tr children={<td colSpan={9} className={"px-4 py-12 text-center text-gray-400"} children={[<div className={"animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600 mx-auto mb-2"} />, "로딩 중..."]} />} /> : y.length === 0 ? <tr children={<td colSpan={9} className={"px-4 py-12 text-center text-gray-400"} children={[<Package className={"h-8 w-8 mx-auto mb-2"} />, "주문이 없습니다"]} />} /> : js !== null ? js.map(s => {
    if (s.type === "group-header") {
      const t = s.groupOrders.reduce((r, c) => r + Number(c.totalAmount || 0), 0);
      return <tr className={"border-t border-pink-100"} style={{
        backgroundColor: "#eff6ff"
      }} children={[<td className={"px-2 py-2"} style={{
        backgroundColor: "#eff6ff"
      }} onClick={r => r.stopPropagation()} children={<button onClick={() => {
        const r = s.groupOrders.map(c => c.id);
        P(c => {
          const o = new Set(c);
          return r.every(m => o.has(m)) ? r.forEach(m => o.delete(m)) : r.forEach(m => o.add(m)), o;
        });
      }} className={"text-gray-400 hover:text-gray-600"} children={s.groupOrders.every(r => h.has(r.id)) ? <SquareCheckBig className={"h-4 w-4 text-gray-500"} /> : <Square className={"h-4 w-4"} />} />} />, <td colSpan={10} className={"px-2 py-2"} style={{
        backgroundColor: "#eff6ff"
      }} children={<div className={"flex items-center justify-between gap-2"} children={[<div className={"flex items-center gap-3 flex-wrap"} children={[<span className={"inline-flex items-center gap-1 text-[11px] text-gray-700 font-semibold"} children={[<Package className={"h-3 w-3"} />, s.cartGroupId]} />, <span className={"text-[11px] text-gray-500"} children={[s.groupOrders.length, "개 묶음"]} />, <span className={"text-[11px] text-gray-700 font-medium"} children={["합계금액: ¥", t.toLocaleString()]} />, s.groupOrders.every(r => r.status === "pending") && <button onClick={r => {
        r.stopPropagation(), window.confirm(`이 묶음 주문(${s.groupOrders.length}건)을 입금확인 처리하시겠습니까?`) && s.groupOrders.forEach(c => {
          gs.mutate({
            orderId: c.id,
            status: "paid"
          });
        });
      }} disabled={gs.isPending} className={"inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded border border-green-500 text-green-700 bg-green-50 hover:bg-green-100 active:bg-green-200 transition-colors disabled:opacity-50 whitespace-nowrap"} style={{
        fontSize: "11px"
      }} children={"✓ 입금확인"} />]} />, <div className={"flex items-center gap-2 flex-shrink-0 text-[11px] text-gray-500"} children={[s.groupOrders[0].userEmail && <span style={{
        fontWeight: "400",
        color: "oklch(0.551 0.027 264.364)"
      }} children={s.groupOrders[0].userEmail} />, s.groupOrders[0].userName && <jsxRuntime.Fragment children={[<span className={"text-gray-300"} children={"|"} />, <span children={s.groupOrders[0].userName} />]} />, s.groupOrders[0].shippingPostalCode && <jsxRuntime.Fragment children={[<span className={"text-gray-300"} children={"|"} />, <span children={["〒", s.groupOrders[0].shippingPostalCode]} />]} />, s.groupOrders[0].shippingAddress && <jsxRuntime.Fragment children={[<span className={"text-gray-300"} children={"|"} />, <span className={"max-w-xs truncate"} children={s.groupOrders[0].shippingAddress} />]} />]} />]} />} />]} key={`group-${s.cartGroupId}`} />;
    }
    const a = s.order;
    return <tr className={`hover:bg-gray-50 cursor-pointer ${s.inGroup ? "border-l-2 border-gray-200" : ""}`} onClick={() => L(`/admin/orders/${a.id}`)} children={[<td className={"px-2 py-1.5"} onClick={t => t.stopPropagation()} children={<button onClick={() => Os(a.id)} className={"text-gray-400 hover:text-gray-600"} children={h.has(a.id) ? <SquareCheckBig className={"h-4 w-4 text-gray-500"} /> : <Square className={"h-4 w-4"} />} />} />, <td className={"px-2 py-1.5"} children={<div className={"flex items-center gap-2"} children={[<div children={[<p className={"text-sm font-medium text-gray-900"} children={a.orderNumber} />, a.cartGroupId && a.cartGroupId !== a.orderNumber && <p className={"text-[10px] text-gray-300"} style={{
      color: "#6d90b8"
    }} children={a.cartGroupId} />, <p className={"text-xs text-gray-400"} style={{
      fontSize: "11px"
    }} children={new Date(a.createdAt).toLocaleString("ko-KR")} />]} />, a.daysDelayed && a.daysDelayed > 14 && <TooltipProvider children={<Tooltip children={[<TooltipTrigger children={<Badge variant={"destructive"} className={"text-[10px] px-1.5 py-0.5"} children={[a.daysDelayed, "일 경과"]} />} />, <TooltipContent children={<p children={["발송 후 ", a.daysDelayed, "일이 경과했습니다"]} />} />]} />} />]} />} />, <td className={"px-2 py-1.5"} style={{
      minWidth: "110px"
    }} children={[<p className={"text-sm text-gray-900 whitespace-nowrap"} children={a.shippingName} />, <p className={"text-xs text-gray-400 whitespace-nowrap"} style={{
      fontSize: "11px"
    }} children={a.shippingPhone ? a.shippingPhone.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3") : ""} />]} />, <td className={"px-2 py-1.5"} children={a.itemsWithImages && a.itemsWithImages.length > 0 ? <div className={"flex items-center gap-2"} children={[(() => {
      const t = a.itemsWithImages[0];
      return <div className={"w-10 h-10 rounded border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0"} title={`${t.productName} x${t.quantity}`} children={t.imageUrl ? <img src={t.imageUrl} alt={t.productName} className={"w-full h-full object-contain bg-gray-50"} /> : <Package className={"h-4 w-4 text-gray-300"} />} />;
    })(), <div className={"flex-1 min-w-0"} children={[<p className={"text-xs text-gray-800 font-medium line-clamp-2"} title={a.itemsWithImages[0]?.productName || ""} children={a.itemsWithImages[0]?.productName || a.itemsSummary || "-"} />, a.itemsWithImages[0] && <p className={"text-[10px] text-gray-400 whitespace-nowrap"} style={{
      fontSize: "11px"
    }} children={["수량: ", a.itemsWithImages[0].quantity, "개", a.itemsWithImages[0].unitPrice && <jsxRuntime.Fragment children={[" · ", "단가: ¥", Number(a.itemsWithImages[0].unitPrice).toLocaleString()]} />, a.itemsWithImages[0].subtotal && <jsxRuntime.Fragment children={[" · ", "소계: ", <strong children={["¥", Number(a.itemsWithImages[0].subtotal).toLocaleString()]} />]} />]} />]} />]} /> : <p className={"text-xs text-gray-600"} children={a.itemsSummary || "-"} />} />, <td className={"px-2 py-1.5"} children={(() => {
      const t = (a.itemsWithImages || []).reduce((Be, Hs) => Be + Number(Hs.subtotal || 0), 0),
        r = Number(a.shippingFee || 0),
        c = Number(a.couponDiscount || 0),
        o = Number(a.pointsUsed || 0),
        l = t > 0 ? t + r : Number(a.totalAmount || 0),
        m = Number(a.totalAmount || 0),
        i = Math.max(0, l - c - o),
        w = t > 0 && Math.abs(i - m) > 1 && a.status !== "cancelled" && a.status !== "partially_cancelled",
        Oe = c + o;
      return <div className={"space-y-0.5 text-right"} children={[<div className={"flex items-center justify-end gap-1 h-4"} children={Oe > 0 && <span className={"text-xs text-purple-600 whitespace-nowrap"} style={{
        fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
        fontSize: "12px"
      }} children={["-", Oe.toLocaleString()]} />} />, <div className={"flex items-center justify-end gap-1"} children={[<span className={"text-sm text-gray-900 whitespace-nowrap"} style={{
        fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
        fontSize: "12px",
        fontWeight: "600"
      }} children={m.toLocaleString()} />, w && <span title={`금액 불일치: 계산값 ${i.toLocaleString()} vs DB ${m.toLocaleString()}`} className={"cursor-help flex-shrink-0"} children={<TriangleAlert className={"w-3 h-3 text-amber-500"} />} />]} />]} />;
    })()} />, <td className={"px-2 py-1.5"} children={<div className={"flex flex-col gap-0.5"} children={[a.trackingHasAlert && <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-orange-100 text-orange-700 border border-orange-200 whitespace-nowrap"} style={{
      fontSize: "11px",
      fontWeight: "500"
    }} children={[<TriangleAlert className={"w-2.5 h-2.5 flex-shrink-0"} />, a.trackingAlertType === "customs" ? "세관조회" : "배송문제"]} />, <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full whitespace-nowrap ${es[a.status]}`} style={{
      fontSize: "11px"
    }} children={ye[a.status]} />]} />} />, <td className={"px-2 py-1.5"} onClick={t => t.stopPropagation()} style={{
      width: "160px"
    }} children={<div className={"flex flex-col gap-1"} children={[<div className={"flex items-center gap-1"} children={[<input className={"text-[10px] font-mono border border-gray-200 rounded px-1 py-0.5 placeholder-gray-300 focus:border-blue-400 focus:outline-none bg-gray-50"} style={{
      width: "120px",
      minWidth: 0
    }} placeholder={"송장번호"} value={N[a.id]?.trackingNumber ?? (a.shipment?.trackingNumber || "")} maxLength={30} onChange={t => k(r => ({
      ...r,
      [a.id]: {
        carrier: r[a.id]?.carrier || a.shipment?.carrier || "Japan Post",
        trackingNumber: t.target.value.slice(0, 30)
      }
    }))} onKeyDown={t => {
      if (t.key === "Enter") {
        const r = N[a.id],
          c = r?.trackingNumber?.trim() || a.shipment?.trackingNumber?.trim();
        if (c) {
          const o = a.itemsWithImages?.[0]?.id || a.items?.[0]?.id || a.items?.[0]?.orderItemId || 0;
          ue.mutate({
            orderId: a.id,
            orderItemId: o,
            trackingNumber: c,
            carrier: r?.carrier || a.shipment?.carrier || "Japan Post"
          }), k(l => {
            const m = {
              ...l
            };
            return delete m[a.id], m;
          });
        }
      }
    }} onClick={t => {
      a.shipment?.trackingNumber && !N[a.id]?.trackingNumber && t.target.select();
    }} />, a.shipment?.trackingNumber && <button className={"flex-shrink-0 p-0.5 rounded hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 transition-colors"} title={"배송 타임라인 보기"} onClick={t => {
      t.stopPropagation(), he({
        open: !0,
        orderId: a.id,
        trackingNumber: a.shipment.trackingNumber || "",
        carrier: a.shipment.carrier || "Japan Post",
        status: a.status,
        productName: a.itemsWithImages?.[0]?.productName || a.itemsSummary || "",
        shippingName: a.shippingName || ""
      });
    }} children={<Truck className={"h-3 w-3"} style={{
      width: "15px",
      height: "15px"
    }} />} />]} />, a.shipment && <div className={"w-full h-1 bg-gray-200 rounded-full overflow-hidden"} children={<div className={`h-full rounded-full transition-all ${a.shipment.status === "delivered" ? "bg-green-500" : "bg-blue-500"}`} style={{
      width: `${a.shipment.status === "delivered" ? 100 : a.shipment.status === "out_for_delivery" ? 80 : a.shipment.status === "in_transit" ? 60 : a.shipment.status === "picked_up" ? 40 : 20}%`
    }} />} />]} />} />, <td className={"px-2 py-1.5"} onClick={t => t.stopPropagation()} children={<button className={"p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors"} title={"상세 보기"} onClick={t => {
      t.stopPropagation(), L(`/admin/orders/${a.id}`);
    }} children={<Eye className={"h-4 w-4"} />} />} />]} key={a.id} />;
  }) : y.map(s => <tr className={"hover:bg-gray-50 cursor-pointer "} onClick={() => L(`/admin/orders/${s.id}`)} children={[<td className={"px-2 py-1.5"} onClick={a => a.stopPropagation()} children={<button onClick={() => Os(s.id)} className={"text-gray-400 hover:text-gray-600"} children={h.has(s.id) ? <SquareCheckBig className={"h-4 w-4 text-gray-500"} /> : <Square className={"h-4 w-4"} />} />} />, <td className={"px-2 py-1.5"} children={<div className={"flex items-center gap-2"} children={[<div children={[<p className={"text-sm font-medium text-gray-900"} children={s.orderNumber} />, s.cartGroupId && s.cartGroupId !== s.orderNumber && <p className={"text-[10px] text-gray-300"} style={{
    color: "#6d90b8"
  }} children={s.cartGroupId} />, <p className={"text-xs text-gray-400"} style={{
    fontSize: "11px"
  }} children={new Date(s.createdAt).toLocaleString("ko-KR")} />]} />, s.daysDelayed && s.daysDelayed > 14 && <TooltipProvider children={<Tooltip children={[<TooltipTrigger children={<Badge variant={"destructive"} className={"text-[10px] px-1.5 py-0.5"} children={[s.daysDelayed, "일 경과"]} />} />, <TooltipContent children={<p children={["발송 후 ", s.daysDelayed, "일이 경과했습니다"]} />} />]} />} />]} />} />, <td className={"px-2 py-1.5"} style={{
    minWidth: "110px"
  }} children={[<p className={"text-sm text-gray-900 whitespace-nowrap"} children={s.shippingName} />, <p className={"text-xs text-gray-400 whitespace-nowrap"} style={{
    fontSize: "11px"
  }} children={s.shippingPhone ? s.shippingPhone.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3") : ""} />]} />, <td className={"px-2 py-1.5"} children={s.itemsWithImages && s.itemsWithImages.length > 0 ? <div className={"flex items-center gap-2"} children={[(() => {
    const a = s.itemsWithImages[0];
    return <div className={"w-10 h-10 rounded border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0"} title={`${a.productName} x${a.quantity}`} children={a.imageUrl ? <img src={a.imageUrl} alt={a.productName} className={"w-full h-full object-contain bg-gray-50"} /> : <Package className={"h-4 w-4 text-gray-300"} />} />;
  })(), <div className={"flex-1 min-w-0"} children={[<p className={"text-xs text-gray-800 font-medium line-clamp-2"} title={s.itemsWithImages[0]?.productName || ""} children={s.itemsWithImages[0]?.productName || s.itemsSummary || "-"} />, s.itemsWithImages[0] && <p className={"text-[10px] text-gray-400 whitespace-nowrap"} style={{
    fontSize: "11px"
  }} children={["수량: ", s.itemsWithImages[0].quantity, "개", s.itemsWithImages[0].unitPrice && <jsxRuntime.Fragment children={[" · ", "단가: ¥", Number(s.itemsWithImages[0].unitPrice).toLocaleString()]} />, s.itemsWithImages[0].subtotal && <jsxRuntime.Fragment children={[" · ", "소계: ", <strong children={["¥", Number(s.itemsWithImages[0].subtotal).toLocaleString()]} />]} />]} />]} />]} /> : <p className={"text-xs text-gray-600"} children={s.itemsSummary || "-"} />} />, <td className={"px-2 py-1.5"} children={(() => {
    const a = (s.itemsWithImages || []).reduce((Oe, Be) => Oe + Number(Be.subtotal || 0), 0),
      t = Number(s.shippingFee || 0),
      r = Number(s.couponDiscount || 0),
      c = Number(s.pointsUsed || 0),
      o = a > 0 ? a + t : Number(s.totalAmount || 0),
      l = Number(s.totalAmount || 0),
      m = Math.max(0, o - r - c),
      i = a > 0 && Math.abs(m - l) > 1 && s.status !== "cancelled" && s.status !== "partially_cancelled",
      w = r + c;
    return <div className={"space-y-0.5 text-right"} children={[<div className={"flex items-center justify-end gap-1 h-4"} children={w > 0 && <span className={"text-xs text-purple-600 whitespace-nowrap"} style={{
      fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
      fontSize: "12px"
    }} children={["-", w.toLocaleString()]} />} />, <div className={"flex items-center justify-end gap-1"} children={[<span className={"text-sm text-gray-900 whitespace-nowrap"} style={{
      fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
      fontSize: "12px",
      fontWeight: "600"
    }} children={l.toLocaleString()} />, i && <span title={`금액 불일치: 계산값 ${m.toLocaleString()} vs DB ${l.toLocaleString()}`} className={"cursor-help flex-shrink-0"} children={<TriangleAlert className={"w-3 h-3 text-amber-500"} />} />]} />]} />;
  })()} />, <td className={"px-2 py-1.5"} children={<div className={"flex flex-col gap-0.5"} children={[s.trackingHasAlert && <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-orange-100 text-orange-700 border border-orange-200 whitespace-nowrap"} style={{
    fontSize: "11px",
    fontWeight: "500"
  }} children={[<TriangleAlert className={"w-2.5 h-2.5 flex-shrink-0"} />, s.trackingAlertType === "customs" ? "세관조회" : "배송문제"]} />, <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full whitespace-nowrap ${es[s.status]}`} style={{
    fontSize: "11px"
  }} children={ye[s.status]} />]} />} />, <td className={"px-2 py-1.5"} onClick={a => a.stopPropagation()} style={{
    width: "160px"
  }} children={<div className={"flex flex-col gap-1"} children={[<div className={"flex items-center gap-1"} children={[<input className={"text-[10px] font-mono border border-gray-200 rounded px-1 py-0.5 placeholder-gray-300 focus:border-blue-400 focus:outline-none bg-gray-50"} style={{
    width: "120px",
    minWidth: 0
  }} placeholder={"송장번호"} value={N[s.id]?.trackingNumber ?? (s.shipment?.trackingNumber || "")} maxLength={30} onChange={a => k(t => ({
    ...t,
    [s.id]: {
      carrier: t[s.id]?.carrier || s.shipment?.carrier || "Japan Post",
      trackingNumber: a.target.value.slice(0, 30)
    }
  }))} onKeyDown={a => {
    if (a.key === "Enter") {
      const t = N[s.id],
        r = t?.trackingNumber?.trim() || s.shipment?.trackingNumber?.trim();
      if (r) {
        const c = s.itemsWithImages?.[0]?.id || s.items?.[0]?.id || s.items?.[0]?.orderItemId || 0;
        ue.mutate({
          orderId: s.id,
          orderItemId: c,
          trackingNumber: r,
          carrier: t?.carrier || s.shipment?.carrier || "Japan Post"
        }), k(o => {
          const l = {
            ...o
          };
          return delete l[s.id], l;
        });
      }
    }
  }} onClick={a => {
    s.shipment?.trackingNumber && !N[s.id]?.trackingNumber && a.target.select();
  }} />, s.shipment?.trackingNumber && <button className={"flex-shrink-0 p-0.5 rounded hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 transition-colors"} title={"배송 타임라인 보기"} onClick={a => {
    a.stopPropagation(), he({
      open: !0,
      orderId: s.id,
      trackingNumber: s.shipment.trackingNumber || "",
      carrier: s.shipment.carrier || "Japan Post",
      status: s.status,
      productName: s.itemsWithImages?.[0]?.productName || s.itemsSummary || "",
      shippingName: s.shippingName || ""
    });
  }} children={<Truck className={"h-3 w-3"} style={{
    width: "15px",
    height: "15px"
  }} />} />]} />, s.shipment && <div className={"w-full h-1 bg-gray-200 rounded-full overflow-hidden"} children={<div className={`h-full rounded-full transition-all ${s.shipment.status === "delivered" ? "bg-green-500" : "bg-blue-500"}`} style={{
    width: `${s.shipment.status === "delivered" ? 100 : s.shipment.status === "out_for_delivery" ? 80 : s.shipment.status === "in_transit" ? 60 : s.shipment.status === "picked_up" ? 40 : 20}%`
  }} />} />]} />} />, <td className={"px-2 py-1.5"} onClick={a => a.stopPropagation()} children={<button className={"p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors"} title={"상세 보기"} onClick={a => {
    a.stopPropagation(), L(`/admin/orders/${s.id}`);
  }} children={<Eye className={"h-4 w-4"} />} />} />]} key={s.id} />)} />]} />} />, <div className={"flex items-center justify-between"} children={[<p className={"text-sm text-gray-500"} children={V > 0 ? `${(C - 1) * E + 1}-${Math.min(C * E, V)} / ${V}건` : "0건"} />, <div className={"flex items-center gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => O(s => Math.max(1, s - 1))} disabled={C === 1} children={[<ChevronLeft className={"h-4 w-4"} />, "이전"]} />, <span className={"text-sm text-gray-600 px-2"} children={[C, " / ", Fe]} />, <Button variant={"outline"} size={"sm"} onClick={() => O(s => Math.min(Fe, s + 1))} disabled={C >= Fe} children={["다음", <ChevronRight className={"h-4 w-4"} />]} />]} />]} />]} />]} />, <Dialog open={$s} onOpenChange={Ie} children={<DialogContent className={"max-w-2xl max-h-[80vh] overflow-y-auto"} children={[<DialogHeader children={<DialogTitle className={"flex items-center gap-2"} children={[<FileSpreadsheet className={"h-5 w-5 text-green-600"} />, "CSV 일괄 추적번호 등록"]} />} />, <div className={"space-y-4"} children={[<p className={"text-sm text-gray-600"} children={'CSV 파일을 업로드하여 여러 주문의 추적번호를 한 번에 등록합니다. 주문 상태가 입금전/결제완료/상품준비중인 경우 자동으로"배송중"으로 변경됩니다.'} />, <div className={"flex items-center gap-3"} children={[<label className={"flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"} children={[<Upload className={"h-4 w-4 text-green-600"} />, <span className={"text-sm font-medium text-green-700"} children={"CSV 파일 선택"} />, <input type={"file"} accept={".csv"} onChange={Rs} className={"hidden"} />]} />, <Button variant={"outline"} size={"sm"} onClick={Js} children={[<Download className={"h-4 w-4 mr-1"} />, "템플릿 다운로드"]} />, xs && <span className={"text-sm text-gray-500"} children={xs} />]} />, <div className={"text-xs text-gray-400 bg-gray-50 p-3 rounded-lg font-mono"} children={[<p className={"font-semibold text-gray-600 mb-1"} children={"CSV 형식:"} />, <p children={"orderNumber,trackingNumber,carrier"} />, <p children={"ORD-20260101-XXXXX,JP1234567890,Japan Post"} />]} />, A.length > 0 && !v && <div className={"border rounded-lg overflow-hidden"} children={[<div className={"bg-gray-50 px-3 py-2 text-sm font-medium text-gray-700"} children={["미리보기 (", A.length, "건)"]} />, <div className={"max-h-48 overflow-y-auto"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50 sticky top-0"} children={<tr children={[<th className={"px-3 py-1.5 text-left text-xs text-gray-500"} children={"주문번호"} />, <th className={"px-3 py-1.5 text-left text-xs text-gray-500"} children={"추적번호"} />, <th className={"px-3 py-1.5 text-left text-xs text-gray-500"} children={"운송사"} />]} />} />, <tbody className={"divide-y"} children={A.map((s, a) => <tr children={[<td className={"px-3 py-1.5 font-mono text-xs"} children={s.orderNumber} />, <td className={"px-3 py-1.5 font-mono text-xs"} children={s.trackingNumber} />, <td className={"px-3 py-1.5 text-xs"} children={s.carrier} />]} key={a} />)} />]} />} />]} />, v && <div className={"border rounded-lg overflow-hidden"} children={[<div className={"bg-gray-50 px-3 py-2 text-sm font-medium text-gray-700 flex items-center justify-between"} children={[<span children={"처리 결과"} />, <span className={"text-xs"} children={[<span className={"text-green-600"} children={[v.filter(s => s.success).length, "건 성공"]} />, v.filter(s => !s.success).length > 0 && <span className={"text-red-600 ml-2"} children={[v.filter(s => !s.success).length, "건 실패"]} />]} />]} />, <div className={"max-h-48 overflow-y-auto"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50 sticky top-0"} children={<tr children={[<th className={"px-3 py-1.5 text-left text-xs text-gray-500"} children={"주문번호"} />, <th className={"px-3 py-1.5 text-left text-xs text-gray-500"} children={"결과"} />, <th className={"px-3 py-1.5 text-left text-xs text-gray-500"} children={"메시지"} />]} />} />, <tbody className={"divide-y"} children={v.map((s, a) => <tr className={s.success ? "" : "bg-red-50"} children={[<td className={"px-3 py-1.5 font-mono text-xs"} children={s.orderNumber} />, <td className={"px-3 py-1.5"} children={s.success ? <CircleCheckBig className={"h-4 w-4 text-green-500"} /> : <CircleX className={"h-4 w-4 text-red-500"} />} />, <td className={"px-3 py-1.5 text-xs text-gray-600"} children={s.message} />]} key={a} />)} />]} />} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => Ie(!1)} children={v ? "닫기" : "취소"} />, A.length > 0 && !v && <Button className={"bg-green-600 hover:bg-green-700"} onClick={() => Me.mutate({
    entries: A
  })} disabled={Me.isPending} children={Me.isPending ? "처리 중..." : `${A.length}건 일괄 등록`} />]} />]} />} />, <Dialog open={Is} onOpenChange={pe} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={<DialogTitle children={["일괄 상태 변경 (", h.size, "건)"]} />} />, <div className={"space-y-4"} children={[<p className={"text-sm text-gray-600"} children={["선택한 ", h.size, "건의 주문 상태를 일괄 변경합니다."]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"새 상태"} />, <Select value={ge} onValueChange={ds} children={[<SelectTrigger children={<SelectValue placeholder={"상태 선택"} />} />, <SelectContent children={[<SelectItem value={"pending"} children={"입금전"} />, <SelectItem value={"confirmed"} children={"상품 준비중"} />, <SelectItem value={"shipped"} children={"배송중"} />, <SelectItem value={"delivered"} children={"배송완료"} />, <SelectItem value={"cancelled"} children={"취소"} />]} />]} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => pe(!1)} children={"취소"} />, <Button className={"bg-pink-600 hover:bg-pink-700"} onClick={() => {
    if (!ge) {
      toast.error("상태를 선택해주세요");
      return;
    }
    z.mutate({
      orderIds: Array.from(h),
      status: ge
    });
  }} disabled={z.isPending || !ge} children={z.isPending ? "변경 중..." : "일괄 변경"} />]} />]} />} />, <Dialog open={Ss} onOpenChange={xe} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={[<DialogTitle className={"flex items-center gap-2"} children={[<Mail className={"h-5 w-5 text-orange-500"} />, "배송지연 안내 이메일 발송"]} />, <DialogDescription children={g.size > 0 ? `선택한 ${g.size}건의 주문에 배송지연 안내 이메일을 발송합니다.` : `배송지연 주문 전체 ${x?.length || 0}건에 안내 이메일을 발송합니다.`} />]} />, <div className={"bg-orange-50 border border-orange-200 rounded-md p-3 text-sm text-orange-800"} children={[<p className={"font-medium mb-1"} children={"이메일 내용:"} />, <ul className={"list-disc list-inside space-y-1 text-xs"} children={[<li children={"배송 지연 안내 및 양해 메시지"} />, <li children={"주문번호, 발송일, 지연일수 포함"} />, <li children={"송장번호 및 추적 링크 (송장번호 있는 경우)"} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => xe(!1)} children={"취소"} />, <Button className={"bg-orange-500 hover:bg-orange-600 text-white"} onClick={() => {
    const s = g.size > 0 ? Array.from(g) : x?.map(a => a.id) || [];
    $e.mutate({
      orderIds: s
    });
  }} disabled={$e.isPending} children={$e.isPending ? <jsxRuntime.Fragment children={[<span className={"animate-spin mr-1"} children={"⏳"} />, " 발송 중..."]} /> : <jsxRuntime.Fragment children={[<Mail className={"h-4 w-4 mr-1"} />, " 이메일 발송"]} />} />]} />]} />} />, <Dialog open={Cs} onOpenChange={me} children={<DialogContent className={"max-w-lg"} children={[<DialogHeader children={[<DialogTitle className={"flex items-center gap-2"} children={[<TriangleAlert className={"h-5 w-5 text-amber-500"} />, "세관조회 안내 이메일 발송"]} />, <DialogDescription children={(() => {
    const s = x?.filter(t => t.trackingHasAlert) || [];
    return `세관조회 문제 발생 주문 ${(g.size > 0 ? s.filter(t => g.has(t.id)) : s).length}건에 고객 안내 이메일을 발송합니다.`;
  })()} />]} />, <div className={"space-y-3"} children={[<div className={"bg-amber-50 border border-amber-200 rounded-md p-3 text-sm text-amber-800"} children={[<p className={"font-medium mb-1"} children={"이메일 내용 (일본어):"} />, <ul className={"list-disc list-inside space-y-1 text-xs"} children={[<li children={"세관조회(税関照会) 발생 안내"} />, <li children={"세관조회 의미 및 고객 대응 방법 안내"} />, <li children={"주문번호, 송장번호, 추적 링크 포함"} />, <li children={"고객센터 연락처 안내"} />]} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"관리자 추가 메시지 (선택사항)"} />, <textarea className={"w-full border border-gray-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400"} rows={3} placeholder={"고객에게 전달할 추가 메시지를 입력하세요. (예: 현재 세관에서 연락이 올 것으로 예상됩니다.)"} value={is} onChange={s => ls(s.target.value)} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => me(!1)} children={"취소"} />, <Button className={"bg-amber-500 hover:bg-amber-600 text-white"} onClick={() => {
    const s = x?.filter(t => t.trackingHasAlert) || [],
      a = g.size > 0 ? s.filter(t => g.has(t.id)).map(t => t.id) : s.map(t => t.id);
    if (a.length === 0) {
      toast.error("세관조회 문제 발생 주문이 없습니다.");
      return;
    }
    De.mutate({
      orderIds: a,
      customMessage: is || void 0
    });
  }} disabled={De.isPending} children={De.isPending ? <jsxRuntime.Fragment children={[<span className={"animate-spin mr-1"} children={"⏳"} />, " 발송 중..."]} /> : <jsxRuntime.Fragment children={[<TriangleAlert className={"h-4 w-4 mr-1"} />, " 세관조회 안내 이메일 발송"]} />} />]} />]} />} />, <Dialog open={Ps} onOpenChange={Ce} children={<DialogContent className={"max-w-lg"} children={[<DialogHeader children={[<DialogTitle className={"flex items-center gap-2"} children={[<span className={"text-green-600"} children={"✓"} />, " 일괄 입금확인 결과"]} />, <DialogDescription children={D && <span children={["성공 ", <strong className={"text-green-600"} children={[D.success, "건"]} />, D.skipped > 0 && <jsxRuntime.Fragment children={[", 스킵 ", <strong className={"text-yellow-600"} children={[D.skipped, "건"]} />]} />]} />} />]} />, D && D.results.length > 0 && <div className={"max-h-64 overflow-y-auto border rounded-md"} children={<table className={"w-full text-sm"} children={[<thead className={"bg-gray-50 sticky top-0"} children={<tr children={[<th className={"text-left px-3 py-2 font-medium"} children={"주문번호"} />, <th className={"text-center px-3 py-2 font-medium"} children={"결과"} />, <th className={"text-left px-3 py-2 font-medium"} children={"사유"} />]} />} />, <tbody children={D.results.map(s => <tr className={"border-t"} children={[<td className={"px-3 py-2 font-mono text-xs"} children={s.orderNumber} />, <td className={"px-3 py-2 text-center"} children={s.success ? <span className={"text-green-600 font-medium"} children={"확인 완료"} /> : <span className={"text-yellow-600 font-medium"} children={"스킵"} />} />, <td className={"px-3 py-2 text-gray-500 text-xs"} children={s.reason || "-"} />]} key={s.orderId} />)} />]} />} />, <DialogFooter children={<Button onClick={() => Ce(!1)} children={"닫기"} />} />]} />} />, f && <TrackingTimelineModal open={f.open} onClose={() => he(null)} trackingNumber={f.trackingNumber} orderStatus={f.status} productName={f.productName} orderId={f.orderId} carrier={f.carrier} shippingName={f.shippingName} />]} />;
}
export default AdminOrders;
