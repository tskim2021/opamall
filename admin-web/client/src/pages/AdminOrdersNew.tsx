// November production behavior recovered into buildable source.
import { DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DialogDescription } from "@/components/ui/dialog";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Scissors } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { Mail } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { PopoverContent } from "@/components/ui/popover";
import { Columns2 } from "lucide-react";
import { PopoverTrigger } from "@/components/ui/popover";
import { Popover } from "@/components/ui/popover";
import { Download } from "lucide-react";
import { SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import { Truck } from "lucide-react";
import { Package } from "lucide-react";
import { Clock } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import { TriangleAlert } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import * as ReactNS from "react";
import React from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
const K = {
    pending: {
      label: "입금전",
      color: "bg-yellow-100 text-yellow-800 border-yellow-300"
    },
    paid: {
      label: "결제완료",
      color: "bg-green-100 text-green-800 border-green-300"
    },
    confirmed: {
      label: "상품준비중",
      color: "bg-blue-100 text-blue-800 border-blue-300"
    },
    shipped: {
      label: "배송중",
      color: "bg-indigo-100 text-indigo-800 border-indigo-300"
    },
    delivered: {
      label: "배송완료",
      color: "bg-gray-100 text-gray-700 border-gray-300"
    },
    cancelled: {
      label: "취소",
      color: "bg-red-100 text-red-800 border-red-300"
    },
    partially_cancelled: {
      label: "일부취소",
      color: "bg-orange-100 text-orange-800 border-orange-300"
    },
    completed: {
      label: "주문완료",
      color: "bg-teal-100 text-teal-800 border-teal-300"
    }
  },
  Oa = [{
    id: "all",
    label: "전체",
    statuses: "pending,paid,confirmed,shipped,delivered,cancelled"
  }, {
    id: "pending",
    label: "입금전",
    statuses: "pending"
  }, {
    id: "paid",
    label: "결제완료",
    statuses: "paid"
  }, {
    id: "confirmed",
    label: "상품준비중",
    statuses: "confirmed"
  }, {
    id: "shipping",
    label: "배송중",
    statuses: "shipped"
  }, {
    id: "delivered",
    label: "배송완료",
    statuses: "delivered"
  }, {
    id: "cancelled",
    label: "취소",
    statuses: "cancelled"
  }],
  os = {
    "Japan Post": n => `https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=${n}&locale=ja`,
    Yamato: n => `https://toi.kuronekoyamato.co.jp/cgi-bin/tneko?number=${n}`,
    Sagawa: n => `https://k2k.sagawa-exp.co.jp/p/web/okurijosearch.do?okurijoNo=${n}`,
    DHL: n => `https://www.dhl.com/jp-ja/home/tracking.html?tracking-id=${n}`,
    FedEx: n => `https://www.fedex.com/fedextrack/?trknbr=${n}`,
    EMS: n => `https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=${n}&locale=ja`,
    CJ대한통운: n => `https://www.cjlogistics.com/ko/tool/parcel/tracking?gnbInvcNo=${n}`,
    우체국택배: n => `https://service.epost.go.kr/trace.RetrieveEmsRigiTraceList.comm?POST_CODE=${n}`
  },
  je = [{
    key: "status",
    label: "배송상태",
    defaultWidth: 100,
    sticky: !0
  }, {
    key: "orderDate",
    label: "주문일시",
    defaultWidth: 130,
    sticky: !1
  }, {
    key: "orderNumber",
    label: "주문번호",
    defaultWidth: 140,
    sticky: !0
  }, {
    key: "tracking",
    label: "송장번호",
    defaultWidth: 130,
    sticky: !1
  }, {
    key: "productName",
    label: "상품명",
    defaultWidth: 220,
    sticky: !1
  }, {
    key: "productNameEn",
    label: "관리용 영문 상품명",
    defaultWidth: 260,
    sticky: !1
  }, {
    key: "qty",
    label: "수량",
    defaultWidth: 60,
    sticky: !1
  }, {
    key: "unitPrice",
    label: "단가",
    defaultWidth: 80,
    sticky: !1
  }, {
    key: "subtotal",
    label: "상품금액",
    defaultWidth: 90,
    sticky: !1
  }, {
    key: "sellerOption",
    label: "상품코드",
    defaultWidth: 130,
    sticky: !1
  }, {
    key: "customer",
    label: "수취인",
    defaultWidth: 150,
    sticky: !1
  }, {
    key: "phone",
    label: "연락처",
    defaultWidth: 120,
    sticky: !1
  }, {
    key: "address",
    label: "배송주소",
    defaultWidth: 250,
    sticky: !1
  }, {
    key: "postalCode",
    label: "우편번호",
    defaultWidth: 90,
    sticky: !1
  }, {
    key: "totalAmount",
    label: "총금액",
    defaultWidth: 90,
    sticky: !1
  }, {
    key: "discountAmount",
    label: "할인금액",
    defaultWidth: 80,
    sticky: !1
  }, {
    key: "pointsUsed",
    label: "포인트사용",
    defaultWidth: 80,
    sticky: !1
  }, {
    key: "finalAmount",
    label: "최종결제금액",
    defaultWidth: 100,
    sticky: !1
  }, {
    key: "paymentMethod",
    label: "결제수단",
    defaultWidth: 100,
    sticky: !1
  }, {
    key: "userEmail",
    label: "주문자이메일",
    defaultWidth: 160,
    sticky: !1
  }, {
    key: "adminNote",
    label: "관리자메모",
    defaultWidth: 180,
    sticky: !1
  }, {
    key: "deliveredAt",
    label: "배송완료일시",
    defaultWidth: 130,
    sticky: !1,
    tabOnly: "delivered"
  }];
function ya(n) {
  const [u, g] = React.useState(n),
    N = React.useRef(null),
    o = React.useCallback((w, j) => {
      j.preventDefault(), N.current = {
        key: w,
        startX: j.clientX,
        startWidth: u[w]
      };
      const O = k => {
          if (!N.current) return;
          const v = k.clientX - N.current.startX,
            L = Math.max(50, N.current.startWidth + v);
          g(D => ({
            ...D,
            [N.current.key]: L
          }));
        },
        M = () => {
          N.current = null, window.removeEventListener("mousemove", O), window.removeEventListener("mouseup", M);
        };
      window.addEventListener("mousemove", O), window.addEventListener("mouseup", M);
    }, [u]);
  return {
    widths: u,
    onMouseDown: o
  };
}
function AdminOrdersNew() {
  const {
      user: n
    } = useAuth(),
    [, u] = useLocation();
  React.useEffect(() => {
    n && n.role !== "admin" && u("/");
  }, [n, u]);
  const [g, N] = React.useState("paid"),
    [o, w] = React.useState(new Set()),
    [j, O] = React.useState(() => {
      try {
        const s = localStorage.getItem("adminOrdersHiddenColumns");
        return s ? new Set(JSON.parse(s)) : new Set();
      } catch {
        return new Set();
      }
    }),
    M = s => {
      O(r => {
        const t = new Set(r);
        return t.has(s) ? t.delete(s) : t.add(s), localStorage.setItem("adminOrdersHiddenColumns", JSON.stringify(Array.from(t))), t;
      });
    },
    k = je.filter(s => !(j.has(s.key) || s.tabOnly && s.tabOnly !== g)),
    [v, L] = React.useState(""),
    [D, A] = React.useState(""),
    [U, Ae] = React.useState(""),
    [H, xs] = React.useState(""),
    [Oe, qe] = React.useState("all"),
    [q, rt] = React.useState("all"),
    [ms, ct] = React.useState(null),
    [ps, gs] = React.useState(null),
    nt = Object.fromEntries(je.map(s => [s.key, s.defaultWidth])),
    {
      widths: te,
      onMouseDown: dt
    } = ya(nt),
    it = Oa.find(s => s.id === g),
    ye = Oe !== "all" ? Oe : it.statuses,
    [_, ae] = React.useState(1),
    F = 100,
    hs = ReactNS.useRef(g),
    Ns = ReactNS.useRef(v);
  ReactNS.useEffect(() => {
    (hs.current !== g || Ns.current !== v) && (ae(1), hs.current = g, Ns.current = v);
  }, [g, v]);
  const {
      data: us,
      isLoading: lt,
      refetch: ws
    } = trpc.admin.orders.useQuery({
      page: _,
      limit: F,
      status: ye,
      search: v || void 0,
      dateFrom: U || void 0,
      dateTo: H || void 0,
      paymentMethod: q !== "all" ? q : void 0
    }, {
      enabled: !!n && n.role === "admin"
    }),
    {
      data: Q
    } = trpc.admin.orderTabCounts.useQuery(void 0, {
      enabled: !!n && n.role === "admin"
    }),
    [bs, Ve] = ReactNS.useState(!1),
    [R, fe] = ReactNS.useState(new Set()),
    [ot, ve] = ReactNS.useState(!1),
    {
      data: re,
      refetch: xt
    } = trpc.admin.shipmentDelayedOrders.useQuery(void 0, {
      enabled: !!n && n.role === "admin"
    }),
    [js, ke] = ReactNS.useState(!1),
    [mt, He] = ReactNS.useState(!1),
    [pt, Be] = ReactNS.useState(null),
    [gt, Se] = ReactNS.useState(""),
    [ht, Qe] = ReactNS.useState(""),
    Xe = trpc.admin.sendDelayedShipmentEmails.useMutation({
      onSuccess: s => {
        ve(!1), fe(new Set()), toast.success(`이메일 발송 완료: 성공 ${s.successCount}건${s.failCount > 0 ? `, 실패 ${s.failCount}건` : ""}`);
      },
      onError: s => toast.error(s.message)
    }),
    {
      data: P,
      isLoading: Nt,
      refetch: ut
    } = trpc.admin.delayedOrders.useQuery(void 0, {
      enabled: !!n && n.role === "admin"
    }),
    S = us?.orders || [],
    T = us?.total || 0,
    [wt, Ce] = React.useState(null),
    [Ye, As] = React.useState(""),
    De = trpc.admin.updateAdminNotes.useMutation({
      onMutate: async ({
        orderId: s,
        notes: r
      }) => {
        await $.admin.orders.cancel();
        const t = $.admin.orders.getData({
          page: _,
          limit: F,
          status: ye,
          search: v || void 0,
          dateFrom: U || void 0,
          dateTo: H || void 0,
          paymentMethod: q !== "all" ? q : void 0
        });
        return t && $.admin.orders.setData({
          page: _,
          limit: F,
          status: ye,
          search: v || void 0,
          dateFrom: U || void 0,
          dateTo: H || void 0,
          paymentMethod: q !== "all" ? q : void 0
        }, {
          ...t,
          orders: t.orders.map(c => c.id === s ? {
            ...c,
            adminNotes: r
          } : c)
        }), {
          prev: t
        };
      },
      onError: (s, r, t) => {
        t?.prev && $.admin.orders.setData({
          page: _,
          limit: F,
          status: ye,
          search: v || void 0,
          dateFrom: U || void 0,
          dateTo: H || void 0,
          paymentMethod: q !== "all" ? q : void 0
        }, t.prev), toast.error("메모 저장 실패");
      },
      onSuccess: () => {
        toast.success("메모가 저장되었습니다."), Ce(null);
      }
    }),
    [Os, Pe] = React.useState(!1),
    [$e, bt] = React.useState(null),
    [ys, fs] = React.useState(new Set()),
    [vs, Ie] = React.useState(""),
    [ka, Sa] = React.useState(!1),
    ze = trpc.admin.cancelItems.useMutation({
      onSuccess: s => {
        toast.success(`부분 취소 완료. 주문 상태: ${K[s.newStatus]?.label || s.newStatus}`), $.admin.orders.invalidate(), Pe(!1), fs(new Set()), Ie("");
      },
      onError: s => toast.error(s.message)
    }),
    ks = trpc.admin.restoreItem.useMutation({
      onSuccess: () => {
        toast.success("상품 취소가 복원되었습니다."), $.admin.orders.invalidate();
      },
      onError: s => toast.error(s.message)
    }),
    [jt, Le] = React.useState(!1),
    [Ss, At] = React.useState("Japan Post"),
    [Ee, Me] = React.useState(""),
    [Cs, Ds] = React.useState(!1),
    [Ot, pe] = React.useState(null),
    [Ge, Ps] = React.useState({}),
    $ = trpc.useUtils(),
    Ze = trpc.admin.updateItemTracking.useMutation({
      onSuccess: () => {
        toast.success("송장번호가 저장되었습니다."), $.admin.orders.invalidate(), pe(null);
      },
      onError: s => toast.error(s.message)
    }),
    [yt, Fe] = React.useState(!1),
    [es, ft] = React.useState("confirmed"),
    [ss, $s] = React.useState(!1),
    W = () => {
      const s = new Set();
      return Array.from(o).forEach(r => {
        const t = r.split("-")[0];
        /^\d+$/.test(t) && s.add(t);
      }), Array.from(s);
    },
    Is = trpc.admin.bulkUpdateStatus.useMutation({
      onSuccess: (s, r) => {
        const t = K[r.status]?.label || r.status;
        s.failed > 0 ? toast.warning(`${s.success}개 성공, ${s.failed}개 실패`) : toast.success(`${s.success}개 주문 상태가 ${t}(으)로 변경되었습니다.`), $.admin.orders.invalidate(), $.admin.orderTabCounts.invalidate(), s.failed === 0 && (Fe(!1), w(new Set()));
      },
      onError: s => toast.error(s.message)
    }),
    vt = async () => {
      const s = W();
      if (s.length === 0) {
        toast.warning("선택된 주문이 없습니다.");
        return;
      }
      $s(!0);
      try {
        await Is.mutateAsync({
          orderIds: s,
          status: es
        });
      } finally {
        $s(!1);
      }
    },
    [kt, Re] = React.useState(!1),
    [ts, zs] = React.useState(!1),
    [St, as] = React.useState(!1),
    [ge, Ct] = React.useState(null),
    Ls = trpc.admin.bulkConfirmBankTransfer.useMutation({
      onSuccess: s => {
        Ct(s), as(!0), s.success > 0 ? (toast.success(`${s.success}건 입금 확인 완료${s.skipped > 0 ? `, ${s.skipped}건 스킵` : ""}`), w(new Set()), $.admin.orders.invalidate(), $.admin.orderTabCounts.invalidate()) : toast.warning(`처리된 건이 없습니다. (${s.skipped}건 스킵)`);
      },
      onError: s => toast.error(s.message)
    }),
    rs = () => {
      const s = W();
      return s.length > 0 ? s.filter(r => {
        const t = S.find(c => c.id === r);
        return t?.paymentMethod === "bank_transfer" && !t?.bankTransferConfirmedAt;
      }) : S.filter(r => r.paymentMethod === "bank_transfer" && !r.bankTransferConfirmedAt).map(r => r.id);
    },
    V = () => Array.from(new Set(Array.from(o, s => s.split("-")[0]))).filter(s => S.some(r => String(r.id) === s && r.status === "paid")),
    Dt = async () => {
      const s = V();
      if (s.length === 0) {
        toast.warning("상품준비중으로 변경할 결제완료 주문이 없습니다.");
        return;
      }
      zs(!0);
      try {
        (await Is.mutateAsync({
          orderIds: s,
          status: "confirmed"
        })).failed === 0 && Re(!1);
      } catch {} finally {
        zs(!1);
      }
    },
    Pt = trpc.admin.updateOrderStatus.useMutation({
      onSuccess: () => {
        toast.success("배송 상태가 업데이트되었습니다."), ws();
      },
      onError: s => toast.error(s.message)
    }),
    cs = S.flatMap(s => (s.itemsWithImages?.length > 0 ? s.itemsWithImages : [null]).map((r, t) => `${s.id}-${t}`)),
    Es = cs.length > 0 && o.size === cs.length,
    $t = () => {
      w(Es ? new Set() : new Set(cs));
    },
    It = s => {
      w(r => {
        const t = new Set(r);
        return t.has(s) ? t.delete(s) : t.add(s), t;
      });
    },
    ce = () => {
      const s = [];
      return S.forEach(r => {
        (r.itemsWithImages?.length > 0 ? r.itemsWithImages : [null]).forEach((t, c) => {
          const d = `${r.id}-${c}`;
          o.has(d) && s.push({
            orderId: r.id,
            orderItemId: t?.id || t?.orderItemId || 0,
            orderNumber: r.orderNumber
          });
        });
      }), s;
    },
    Ms = async () => {
      if (!Ee.trim()) {
        toast.warning("송장번호를 입력해주세요.");
        return;
      }
      const s = ce();
      if (s.length === 0) {
        toast.warning("선택된 상품이 없습니다.");
        return;
      }
      Ds(!0);
      let r = 0,
        t = 0;
      for (const c of s) try {
        await Ze.mutateAsync({
          orderId: c.orderId,
          orderItemId: c.orderItemId,
          trackingNumber: Ee.trim(),
          carrier: Ss
        }), r++;
      } catch {
        t++;
      }
      Ds(!1), Le(!1), Me(""), $.admin.orders.invalidate(), t === 0 ? toast.success(`${r}개 상품에 송장번호가 적용되었습니다.`) : toast.warning(`${r}개 성공, ${t}개 실패`);
    },
    ns = (s = !1) => {
      const r = new Set(Array.from(o).map(i => parseInt(i.split("-")[0], 10))),
        t = s ? S.filter(i => r.has(i.id)) : S,
        c = ["배송상태", "주문번호", "택배사", "송장번호", "발송일", "발송예정일", "상품명", "관리용 영문 상품명", "수량", "단가", "상품금액", "상품코드", "수취인", "연락처", "배송주소", "우편번호", "총금액", "할인금액", "포인트사용", "최종결제금액", "배송완료일시", "주문일시"],
        d = [];
      t.forEach(i => {
        (i.itemsWithImages?.length > 0 ? i.itemsWithImages : [null]).forEach((y, C) => {
          d.push([C === 0 ? K[i.status]?.label || i.status : "", C === 0 ? i.orderNumber : "", C === 0 && i.shipment?.carrier || "", C === 0 && i.shipment?.trackingNumber || "", C === 0 && i.shipment?.shippedAt ? new Date(i.shipment.shippedAt).toLocaleDateString("ko-KR") : "", C === 0 && i.shipment?.estimatedDeliveryDate ? new Date(i.shipment.estimatedDeliveryDate).toLocaleDateString("ko-KR") : "", y ? y.productNameJa || y.productName || "" : i.itemsSummary || "", y?.productNameEn || "", y ? String(y.quantity) : "", y && y.unitPrice ? Number(y.unitPrice).toLocaleString() : "", y && y.subtotal ? Number(y.subtotal).toLocaleString() : "", y && y.productId || "", C === 0 && (i.shippingNameKanji || i.shippingNameKana || i.shippingName || i.userName) || "", C === 0 && i.shippingPhone || "", C === 0 && i.shippingAddress || "", C === 0 && i.shippingPostalCode || "", C === 0 ? (i.itemsWithImages || []).reduce((We, ds) => We + Number(ds.subtotal || 0), 0).toLocaleString() : "", C === 0 ? (() => {
            const We = (i.itemsWithImages || []).reduce((ds, Et) => ds + Number(Et.discountAmount || 0), 0) + Number(i.couponDiscount || 0);
            return We > 0 ? We.toLocaleString() + (i.couponCode ? ` [${i.couponCode}]` : "") : "-";
          })() : "", C === 0 ? Number(i.pointsUsed || 0).toLocaleString() : "", C === 0 ? Number(i.totalAmount || 0).toLocaleString() : "", C === 0 && i.deliveredAt ? new Date(i.deliveredAt).toLocaleString("ko-KR") : "", C === 0 ? new Date(i.createdAt).toLocaleString("ko-KR") : ""]);
        });
      });
      const a = [c, ...d].map(i => i.map(y => `"${String(y).replace(/"/g, '""')}"`).join(",")).join(`
`),
        x = "\uFEFF",
        b = new Blob([x + a], {
          type: "text/csv;charset=utf-8;"
        }),
        m = URL.createObjectURL(b),
        I = document.createElement("a");
      I.href = m, I.download = `orders_${new Date().toISOString().slice(0, 10)}.csv`, I.click(), URL.revokeObjectURL(m), toast.success("엑셀 다운로드가 완료되었습니다.");
    },
    zt = (s, r) => {
      if (!S) return;
      const t = o.size > 0 ? S.filter(a => (a.itemsWithImages?.length > 0 ? a.itemsWithImages : [null]).some((x, b) => o.has(`${a.id}-${b}`))) : S,
        c = [];
      t.forEach(a => {
        (a.itemsWithImages?.length > 0 ? a.itemsWithImages : [null]).forEach((x, b) => {
          let m = "";
          switch (s) {
            case "status":
              m = b === 0 ? K[a.status]?.label || a.status : "";
              break;
            case "orderNumber":
              m = b === 0 && a.orderNumber || "";
              break;
            case "cart":
              m = b === 0 ? a.cartGroupId || String(a.id) : "";
              break;
            case "carrier":
              m = b === 0 && a.shipment?.carrier || "";
              break;
            case "tracking":
              m = b === 0 && a.shipment?.trackingNumber || "";
              break;
            case "shippedAt":
              m = b === 0 && a.shipment?.shippedAt ? new Date(a.shipment.shippedAt).toLocaleDateString("ko-KR") : "";
              break;
            case "estimatedAt":
              m = b === 0 && a.shipment?.estimatedDeliveryDate ? new Date(a.shipment.estimatedDeliveryDate).toLocaleDateString("ko-KR") : "";
              break;
            case "productName":
              m = x ? x.productNameJa || x.productName || "" : a.itemsSummary || "";
              break;
            case "productNameEn":
              m = x?.productNameEn || "";
              break;
            case "qty":
              m = x ? String(x.quantity) : "";
              break;
            case "unitPrice":
              m = x && x.unitPrice ? Number(x.unitPrice).toLocaleString() : "";
              break;
            case "subtotal":
              m = x && x.subtotal ? Number(x.subtotal).toLocaleString() : "";
              break;
            case "optionInfo":
              m = x && x.tierName || "";
              break;
            case "sellerOption":
              m = x && x.productId || "";
              break;
            case "customer":
              m = b === 0 && (a.shippingNameKanji || a.shippingNameKana || a.shippingName || a.userName) || "";
              break;
            case "customerKana":
              m = b === 0 && a.shippingNameKana || "";
              break;
            case "phone":
              m = b === 0 && a.shippingPhone || "";
              break;
            case "address":
              m = b === 0 && a.shippingAddress || "";
              break;
            case "postalCode":
              m = b === 0 && a.shippingPostalCode || "";
              break;
            case "totalAmount":
              m = b === 0 ? (a.itemsWithImages || []).reduce((I, i) => I + Number(i.subtotal || 0), 0).toLocaleString() : "";
              break;
            case "discountAmount":
              m = b === 0 ? (() => {
                const I = (a.itemsWithImages || []).reduce((i, y) => i + Number(y.discountAmount || 0), 0) + Number(a.couponDiscount || 0);
                return I > 0 ? I.toLocaleString() : "-";
              })() : "";
              break;
            case "pointsUsed":
              m = b === 0 ? Number(a.pointsUsed || 0).toLocaleString() : "";
              break;
            case "finalAmount":
              m = b === 0 ? Number(a.totalAmount || 0).toLocaleString() : "";
              break;
            case "paymentMethod":
              m = b === 0 ? a.paymentMethod === "stripe" ? "카드결제" : a.paymentMethod === "bank_transfer" ? a.bankTransferConfirmedAt ? "무통장(확인완료)" : "무통장(미확인)" : a.paymentMethod === "cookiepay" ? "쿠키페이" : a.paymentMethod === "payoneer" ? "Payoneer" : a.paymentMethod || "-" : "";
              break;
            case "userEmail":
              m = b === 0 ? a.userEmail || "-" : "";
              break;
            case "adminNote":
              m = b === 0 && a.adminNotes || "";
              break;
            case "deliveredAt":
              m = b === 0 && a.deliveredAt ? new Date(a.deliveredAt).toLocaleString("ko-KR") : "";
              break;
            case "orderDate":
              m = b === 0 ? new Date(a.createdAt).toLocaleString("ko-KR") : "";
              break;
            default:
              m = "";
          }
          c.push(m);
        });
      });
      const d = c.join(`
`);
      navigator.clipboard.writeText(d).then(() => {
        const a = c.filter(x => x !== "").length;
        toast.success(`"최종결제금액" 열 복사됨 (${a}개 행)`.replace('"최종결제금액"', `"${r}"`)), gs(s), setTimeout(() => gs(null), 3e3);
      }).catch(() => {
        toast.error("클립보드 복사에 실패했습니다.");
      });
    },
    Lt = (s, r, t, c) => {
      switch (r) {
        case "status":
          return <Select value={s.status} onValueChange={d => Pt.mutate({
            orderId: s.id,
            status: d
          })} children={[<SelectTrigger className={"text-[11px] border-0 bg-transparent px-0 py-[3px] w-full min-h-0 h-auto leading-none"} children={<span className={`px-1.5 py-0.5 rounded text-[10px] border font-medium leading-none ${K[s.status]?.color || "bg-gray-100"}`} children={K[s.status]?.label || s.status} />} />, <SelectContent children={Object.entries(K).map(([d, a]) => <SelectItem value={d} children={a.label} key={d} />)} />]} />;
        case "orderNumber":
          return <button className={"text-blue-600 hover:underline text-[11px] font-mono text-left leading-tight"} onClick={() => ct(ms === s.id ? null : s.id)} children={s.orderNumber} />;
        case "cart":
          return <span className={"text-[11px] text-gray-500 font-mono"} children={s.cartGroupId || "-"} />;
        case "carrier":
          return <span className={"text-[11px]"} children={(t?.shipment || s.shipment)?.carrier || "-"} />;
        case "tracking":
          {
            const d = t?.id || t?.orderItemId || 0,
              a = `${s.id}-${d}`,
              x = Ot === a,
              b = t?.shipment || s.shipment,
              m = b?.trackingNumber || "";
            if (x) return <input autoFocus={!0} className={"text-[11px] font-mono border border-blue-400 rounded px-1.5 py-[3px] w-full h-full outline-none box-border block"} style={{
              marginTop: "-0.5px"
            }} value={Ge[a] ?? m} onChange={i => Ps(y => ({
              ...y,
              [a]: i.target.value
            }))} onKeyDown={i => {
              if (i.key === "Enter") {
                const y = (Ge[a] ?? m).trim();
                y ? Ze.mutate({
                  orderId: s.id,
                  orderItemId: d,
                  trackingNumber: y,
                  carrier: b?.carrier || "Japan Post"
                }) : pe(null);
              }
              i.key === "Escape" && pe(null);
            }} onBlur={() => {
              const i = (Ge[a] ?? m).trim();
              i && i !== m ? Ze.mutate({
                orderId: s.id,
                orderItemId: d,
                trackingNumber: i,
                carrier: b?.carrier || "Japan Post"
              }) : pe(null);
            }} />;
            const I = m && (t?.shipment || s.shipment)?.carrier ? os[(t?.shipment || s.shipment)?.carrier ?? ""]?.(m) : null;
            return <span className={"flex items-center gap-0.5 w-full group"} children={[<span className={"text-[11px] font-mono cursor-pointer hover:bg-blue-50 hover:text-blue-700 px-1.5 py-[3px] rounded flex-1 truncate"} title={"클릭하여 송장번호 편집"} onClick={() => {
              pe(a), Ps(i => ({
                ...i,
                [a]: m
              }));
            }} children={m || <span className={"text-gray-300 italic"} children={"입력"} />} />, I && <a href={I} target={"_blank"} rel={"noopener noreferrer"} title={"배송 추적 링크 열기"} className={"opacity-0 group-hover:opacity-100 text-blue-500 hover:text-blue-700 flex-shrink-0 p-0.5 rounded hover:bg-blue-50 transition-opacity"} onClick={i => i.stopPropagation()} children={<ExternalLink className={"w-3 h-3"} />} />]} />;
          }
        case "shippedAt":
          {
            const d = t?.shipment || s.shipment;
            return <span className={"text-[11px]"} children={d?.shippedAt ? new Date(d.shippedAt).toLocaleDateString("ja-JP", {
              month: "2-digit",
              day: "2-digit"
            }) : "-"} />;
          }
        case "estimatedAt":
          {
            const d = t?.shipment || s.shipment;
            return <span className={"text-[11px]"} children={d?.estimatedDeliveryDate ? new Date(d.estimatedDeliveryDate).toLocaleDateString("ja-JP", {
              month: "2-digit",
              day: "2-digit"
            }) : "-"} />;
          }
        case "productName":
          return <span className={"text-[11px] truncate block leading-tight"} children={t ? t.productNameJa || t.productName || "-" : s.itemsSummary || "-"} />;
        case "productNameEn":
          return <span className={"text-[11px] text-gray-600 truncate block leading-tight"} title={t?.productNameEn || "관리용 영문 상품명 미등록"} children={t?.productNameEn || "-"} />;
        case "qty":
          return <span className={"text-[11px] text-center block"} children={t ? t.quantity : "-"} />;
        case "unitPrice":
          return <span className={"text-[11px] text-right block"} children={t?.unitPrice ? Number(t.unitPrice).toLocaleString() : "-"} />;
        case "subtotal":
          return <span className={"text-[11px] text-right block font-medium"} children={t?.subtotal ? Number(t.subtotal).toLocaleString() : "-"} />;
        case "optionInfo":
          return <span className={"text-[11px] text-gray-500"} children={t?.tierName || "-"} />;
        case "sellerOption":
          return <span className={"text-[11px] text-gray-400"} children={t?.productId || "-"} />;
        case "customer":
          return <span className={"text-[11px]"} children={s.shippingNameKanji || s.shippingNameKana || s.shippingName || s.userName || "-"} />;
        case "customerKana":
          return <span className={"text-[11px] text-gray-500"} children={s.shippingNameKana || "-"} />;
        case "phone":
          return <span className={"text-[11px]"} children={s.shippingPhone || "-"} />;
        case "address":
          return <span className={"text-[11px] truncate block leading-tight"} children={s.shippingAddress || "-"} />;
        case "postalCode":
          return <span className={"text-[11px] whitespace-nowrap"} children={s.shippingPostalCode || "-"} />;
        case "totalAmount":
          return <span className={"text-[11px] font-medium text-right block"} children={Number(t?.subtotal || 0).toLocaleString()} />;
        case "discountAmount":
          {
            const d = Number(t?.discountAmount || 0) + (c === 0 ? Number(s?.couponDiscount || 0) : 0),
              a = c === 0;
            return <div className={"text-right"} children={[<span className={"text-[11px] block"} children={d > 0 ? d.toLocaleString() : "-"} />, a && s.couponCode && <span className={"text-[10px] text-blue-500 font-mono bg-blue-50 px-1 rounded"} children={s.couponCode} />]} />;
          }
        case "pointsUsed":
          return c !== 0 && c !== void 0 ? <span /> : <span className={"text-[11px] text-right block"} children={Number(s.pointsUsed || 0).toLocaleString()} />;
        case "finalAmount":
          {
            if (c !== 0 && c !== void 0) return <span />;
            const d = (s.itemsWithImages || []).reduce((b, m) => b + Number(m.subtotal || 0), 0) + Number(s.shippingFee || 0) - Number(s.couponDiscount || 0) - Number(s.pointsUsed || 0),
              a = Number(s.totalAmount || 0),
              x = Math.abs(d - a) > 1 && s.status !== "cancelled" && s.status !== "partially_cancelled";
            return <span className={"flex items-center justify-end gap-0.5"} children={[<span className={"text-[11px] font-bold text-blue-700"} children={a.toLocaleString()} />, x && <span title={`금액 불일치: 계산값 ${d.toLocaleString()} vs DB ${a.toLocaleString()}`} className={"cursor-help"} children={<TriangleAlert className={"w-3 h-3 text-amber-500 flex-shrink-0"} />} />]} />;
          }
        case "paymentMethod":
          {
            if (c !== 0 && c !== void 0) return <span />;
            const d = s.paymentMethod,
              a = d === "bank_transfer",
              x = a && !s.bankTransferConfirmedAt;
            return <span className={"flex flex-col gap-0.5 items-start"} children={[d === "stripe" && <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium bg-blue-100 text-blue-700"} children={"카드결제"} />, a && <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium ${x ? "bg-red-100 text-red-700 animate-pulse" : "bg-green-100 text-green-700"}`} children={x ? "⚠️ 무통장미확인" : "✅ 무통장확인"} />, !d && <span className={"text-[10px] text-gray-400"} children={"-"} />]} />;
          }
        case "userEmail":
          return c !== 0 && c !== void 0 ? <span /> : <span className={"text-[11px] text-gray-500 truncate max-w-[150px] block"} title={s.userEmail || ""} children={s.userEmail || "-"} />;
        case "adminNote":
          return c !== 0 && c !== void 0 ? <span /> : wt === s.id ? <div className={"flex flex-col gap-1 py-0.5"} onClick={d => d.stopPropagation()} children={[<textarea autoFocus={!0} className={"text-[11px] border border-amber-400 rounded px-1.5 py-1 w-full resize-none bg-amber-50 focus:outline-none focus:ring-1 focus:ring-amber-400"} rows={3} value={Ye} onChange={d => As(d.target.value)} onKeyDown={d => {
            d.key === "Escape" && Ce(null), d.key === "Enter" && (d.ctrlKey || d.metaKey) && De.mutate({
              orderId: s.id,
              notes: Ye
            });
          }} placeholder={"메모 입력... (Ctrl+Enter 저장, Esc 취소)"} />, <div className={"flex gap-1"} children={[<button className={"text-[10px] bg-amber-500 text-white rounded px-2 py-0.5 hover:bg-amber-600 disabled:opacity-50"} disabled={De.isPending} onClick={() => De.mutate({
            orderId: s.id,
            notes: Ye
          })} children={De.isPending ? "저장중..." : "저장"} />, <button className={"text-[10px] bg-gray-200 text-gray-600 rounded px-2 py-0.5 hover:bg-gray-300"} onClick={() => Ce(null)} children={"취소"} />]} />]} /> : <span className={"text-[11px] text-amber-700 truncate max-w-[170px] block cursor-pointer hover:bg-amber-50 rounded px-1 py-0.5 group"} title={`클릭하여 메모 편집: ${s.adminNotes || ""}`} onClick={d => {
            d.stopPropagation(), Ce(s.id), As(s.adminNotes || "");
          }} children={s.adminNotes ? <span className={"flex items-center gap-0.5"} children={[<span className={"text-amber-500"} children={"📝"} />, <span className={"truncate"} children={s.adminNotes} />]} /> : <span className={"text-gray-300 italic group-hover:text-amber-400"} children={"메모 추가"} />} />;
        case "deliveredAt":
          return <span className={"text-[11px]"} children={s.deliveredAt ? new Date(s.deliveredAt).toLocaleString("ja-JP", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
          }) : "-"} />;
        case "orderDate":
          return <span className={"text-[11px]"} children={new Date(s.createdAt).toLocaleString("ja-JP", {
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
          })} />;
        default:
          return null;
      }
    },
    Fs = s => {
      let r = 40;
      for (let t = 0; t < s; t++) je[t].sticky && (r += te[je[t].key]);
      return r;
    };
  return <div className={"flex h-[calc(100vh-32px)] bg-gray-100 min-w-[1280px] overflow-hidden"} children={[<AdminSidebar />, <div className={"flex flex-col bg-gray-50 overflow-hidden flex-1 min-w-0"} children={[<div className={"bg-white border-b border-gray-200 px-6 py-2.5 flex items-center gap-2 text-sm flex-shrink-0"} children={[<a href={"/admin"} className={"text-gray-400 hover:text-gray-600 transition-colors"} children={"관리자"} />, <span className={"text-gray-300"} children={"/"} />, <a href={"/admin/orders"} className={"text-gray-400 hover:text-gray-600 transition-colors"} children={"주문 관리"} />, <span className={"text-gray-300"} children={"/"} />, <span className={"text-gray-700 font-medium"} children={"주문목록 대량"} />]} />, <div className={"bg-yellow-50 border-b border-yellow-200 px-6 py-3 flex items-center gap-8 flex-shrink-0"} children={[[{
    label: "입금전",
    count: Q?.pending || 0,
    color: "text-yellow-700",
    icon: <Clock className={"w-3 h-3"} />,
    status: "pending"
  }, {
    label: "결제완료",
    count: Q?.paid || 0,
    color: "text-green-700",
    icon: <Package className={"w-3 h-3"} />,
    status: "paid"
  }, {
    label: "상품준비중",
    count: Q?.confirmed || 0,
    color: "text-blue-600",
    icon: <Package className={"w-3 h-3"} />,
    status: "confirmed"
  }, {
    label: "배송중",
    count: Q?.shipped || 0,
    color: "text-indigo-600",
    icon: <Truck className={"w-3 h-3"} />,
    status: "shipping"
  }, {
    label: "배송완료",
    count: Q?.delivered || 0,
    color: "text-gray-600",
    icon: <CircleCheckBig className={"w-3 h-3"} />,
    status: "delivered"
  }, {
    label: "취소",
    count: (Q?.cancelled || 0) + (Q?.partially_cancelled || 0),
    color: "text-red-600",
    icon: <CircleX className={"w-3 h-3"} />,
    status: "cancelled",
    highlight2: !0
  }, {
    label: "발송지연",
    count: re?.length || 0,
    color: "text-orange-600",
    icon: <TriangleAlert className={"w-3 h-3"} />,
    status: "shipment_delay",
    highlightOrange: !0
  }, {
    label: "배송완료지연",
    count: P?.length || 0,
    color: "text-red-700",
    icon: <Truck className={"w-3 h-3"} />,
    status: "delivery_delay",
    highlightRed: !0
  }].map(s => <div className={"flex items-center gap-2"} children={[<span className={"text-xs text-gray-600 whitespace-nowrap"} children={s.label} />, <button className={`min-w-[32px] px-2 py-0.5 rounded text-sm font-bold border cursor-pointer ${s.highlightRed ? "bg-red-100 text-red-700 border-red-300" : s.highlightOrange ? "bg-orange-100 text-orange-700 border-orange-300" : s.highlight2 ? "bg-red-100 text-red-700 border-red-300" : "bg-white border-gray-300 " + s.color}`} onClick={() => {
    s.status === "shipment_delay" ? (ke(!0), Ve(!1)) : s.status === "delivery_delay" ? (Ve(!0), ke(!1)) : (N(s.status), qe("all"), Ve(!1), ke(!1));
  }} children={s.count} />]} key={s.status} />), <div className={"ml-auto flex items-center gap-2"} children={<Button variant={"outline"} size={"sm"} className={"gap-1 text-xs h-7"} onClick={() => ws()} children={[<RefreshCw className={"w-3 h-3"} />, " 새로고침"]} />} />]} />, <div className={"bg-white border-b px-6 py-2 flex items-center gap-3 flex-shrink-0"} children={[<div className={"flex items-center gap-2"} children={[<span className={"text-xs text-gray-600 whitespace-nowrap"} children={"주문일"} />, <Input type={"date"} value={U} onChange={s => Ae(s.target.value)} className={"h-7 text-xs w-32"} />, <span className={"text-xs"} children={"~"} />, <Input type={"date"} value={H} onChange={s => xs(s.target.value)} className={"h-7 text-xs w-32"} />]} />, <div className={"flex items-center gap-2 flex-1"} children={[<Input placeholder={"주문번호, 수취인, 연락처 검색"} value={D} onChange={s => A(s.target.value)} onKeyDown={s => s.key === "Enter" && L(D)} className={"h-7 text-xs max-w-xs"} />, <Button size={"sm"} className={"h-7 text-xs gap-1"} onClick={() => L(D)} children={[<Search className={"w-3 h-3"} />, " 조회"]} />, (v || U || H || Oe !== "all") && <Button variant={"outline"} size={"sm"} className={"h-7 text-xs gap-1"} onClick={() => {
    L(""), A(""), Ae(""), xs(""), qe("all");
  }} children={[<X className={"w-3 h-3"} />, " 초기화"]} />]} />, <div className={"ml-auto flex items-center gap-2"} children={[<Select value={Oe} onValueChange={qe} children={[<SelectTrigger className={"h-7 text-xs w-28"} children={<SelectValue placeholder={"전체"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"전체"} />, Object.entries(K).map(([s, r]) => <SelectItem value={s} children={r.label} key={s} />)]} />]} />, <Select value={q} onValueChange={rt} children={[<SelectTrigger className={"h-7 text-xs w-32"} children={<SelectValue placeholder={"결제수단"} />} />, <SelectContent children={[<SelectItem value={"all"} children={"결제수단 전체"} />, <SelectItem value={"stripe"} children={"카드 (Stripe)"} />, <SelectItem value={"bank_transfer"} children={"무통장 입금"} />]} />]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs gap-1"} onClick={() => ns(!1)} children={[<Download className={"w-3 h-3"} />, " 전체주문 엑셀다운"]} />, <Popover children={[<PopoverTrigger asChild={!0} children={<Button variant={"outline"} size={"sm"} className={"h-7 text-xs gap-1"} children={[<Columns2 className={"w-3 h-3"} />, " 열 설정", j.size > 0 && <span className={"ml-0.5 bg-blue-500 text-white rounded-full text-[9px] w-4 h-4 flex items-center justify-center"} children={j.size} />]} />} />, <PopoverContent align={"end"} className={"w-52 p-2"} children={[<div className={"text-xs font-semibold text-gray-700 mb-2 pb-1 border-b"} children={"열 표시/숨기기"} />, <div className={"space-y-1 max-h-72 overflow-y-auto"} children={je.map(s => <label className={`flex items-center gap-2 px-1 py-0.5 rounded hover:bg-gray-50 cursor-pointer ${s.sticky ? "opacity-50 cursor-not-allowed" : ""}`} children={[<Checkbox id={`col-${s.key}`} checked={!j.has(s.key)} onCheckedChange={() => {
    s.sticky || M(s.key);
  }} disabled={s.sticky} className={"w-3.5 h-3.5"} />, <span className={"text-xs text-gray-700"} children={s.label} />, s.sticky && <span className={"text-[9px] text-gray-400 ml-auto"} children={"고정"} />]} key={s.key} />)} />, j.size > 0 && <button className={"mt-2 w-full text-xs text-blue-600 hover:underline text-center"} onClick={() => {
    O(new Set()), localStorage.removeItem("adminOrdersHiddenColumns");
  }} children={"모든 열 표시"} />]} />]} />]} />]} />, bs && <div className={"flex-1 overflow-auto"} children={[<div className={"px-4 py-3 bg-red-50 border-b border-red-100 flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<Truck className={"h-4 w-4 text-red-500"} />, <span className={"text-sm font-semibold text-red-700"} children={"발송 후 14일 이상 경과한 배송중 주문"} />, P && <span className={"text-xs text-red-500"} children={[P.length, "건"]} />, R.size > 0 && <span className={"text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium"} children={[R.size, "건 선택"]} />]} />, <div className={"flex items-center gap-2"} children={[P && P.length > 0 && <Button size={"sm"} className={"h-7 text-xs bg-orange-500 hover:bg-orange-600 text-white"} onClick={() => ve(!0)} children={[<Mail className={"h-3 w-3 mr-1"} />, R.size > 0 ? `${R.size}건 이메일 발송` : "전체 이메일 발송"]} />, <Button variant={"outline"} size={"sm"} onClick={() => ut()} className={"border-red-300 text-red-600 hover:bg-red-50 h-7 text-xs"} children={[<RefreshCw className={"h-3 w-3 mr-1"} />, "새로고침"]} />]} />]} />, <table className={"w-full text-xs"} children={[<thead className={"bg-gray-50 sticky top-0"} children={<tr children={[<th className={"px-3 py-2 w-8"} children={<input type={"checkbox"} className={"rounded cursor-pointer"} checked={P ? R.size === P.length && P.length > 0 : !1} onChange={s => {
    s.target.checked && P ? fe(new Set(P.map(r => r.id))) : fe(new Set());
  }} />} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"주문번호"} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"주문자"} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"수취인"} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"금액"} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"발송일"} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"지연 일수"} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"송장번호"} />, <th className={"px-3 py-2 text-left font-medium text-gray-600"} children={"작업"} />]} />} />, <tbody className={"divide-y divide-gray-100"} children={Nt ? <tr children={<td colSpan={9} className={"px-4 py-12 text-center text-gray-400"} children={[<div className={"animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto mb-2"} />, "로딩 중..."]} />} /> : !P || P.length === 0 ? <tr children={<td colSpan={9} className={"px-4 py-12 text-center text-gray-400"} children={[<CircleCheckBig className={"h-8 w-8 mx-auto mb-2 text-green-400"} />, <p className={"text-sm"} children={"배송 지연 주문이 없습니다."} />, <p className={"text-xs text-gray-300 mt-1"} children={"발송 후 14일 이내 배송 중인 주문만 있습니다."} />]} />} /> : P.map(s => <tr className={`hover:bg-red-50 cursor-pointer ${R.has(s.id) ? "bg-orange-50" : ""}`} onClick={() => u(`/admin/orders/${s.id}`)} children={[<td className={"px-3 py-2 w-8"} onClick={r => r.stopPropagation()} children={<input type={"checkbox"} className={"rounded cursor-pointer"} checked={R.has(s.id)} onChange={r => {
    const t = new Set(R);
    r.target.checked ? t.add(s.id) : t.delete(s.id), fe(t);
  }} />} />, <td className={"px-3 py-2"} children={[<p className={"font-mono text-gray-900"} children={s.orderNumber} />, <p className={"text-gray-400"} children={s.createdAt ? new Date(s.createdAt).toLocaleDateString("ko-KR") : "-"} />]} />, <td className={"px-3 py-2"} children={[<p className={"text-gray-900"} children={s.userName || "-"} />, <p className={"text-gray-400"} children={s.userEmail || ""} />]} />, <td className={"px-3 py-2"} children={[<p className={"text-gray-900"} children={s.shippingName} />, <p className={"text-gray-400"} children={s.shippingPhone || ""} />]} />, <td className={"px-3 py-2"} children={<p className={"font-semibold text-gray-900"} children={formatPrice(parseFloat(s.totalAmount))} />} />, <td className={"px-3 py-2"} children={<p className={"text-gray-600"} children={s.shippedAt ? new Date(s.shippedAt).toLocaleDateString("ko-KR") : "-"} />} />, <td className={"px-3 py-2"} children={<span className={`inline-flex items-center gap-1 px-2 py-0.5 font-bold rounded-full ${s.daysDelayed >= 30 ? "bg-red-100 text-red-700" : s.daysDelayed >= 21 ? "bg-orange-100 text-orange-700" : "bg-yellow-100 text-yellow-700"}`} children={[s.daysDelayed, "일 지연"]} />} />, <td className={"px-3 py-2"} onClick={r => r.stopPropagation()} children={s.shipment ? <div className={"flex items-center gap-1"} children={[<span className={"font-mono text-gray-600"} children={s.shipment.trackingNumber} />, s.shipment.carrier && os[s.shipment.carrier] && <a href={os[s.shipment.carrier](s.shipment.trackingNumber)} target={"_blank"} rel={"noopener noreferrer"} className={"text-blue-500 hover:text-blue-700"} title={"배송 추적"} children={<ExternalLink className={"h-3 w-3"} />} />]} /> : <span className={"text-gray-300 italic"} children={"미입력"} />} />, <td className={"px-3 py-2"} onClick={r => r.stopPropagation()} children={<div className={"flex items-center gap-1"} children={[<Button variant={"outline"} size={"sm"} className={"h-6 text-xs"} onClick={() => u(`/admin/orders/${s.id}`)} children={"상세"} />, <Button size={"sm"} className={"h-6 text-xs bg-red-500 hover:bg-red-600 text-white"} title={"고객에게 배송완료지연 안내 이메일 발송"} onClick={() => {
    Be(s.id), Qe(s.orderNumber), Se(`発送後${s.daysDelayed}日が経過しましたが、まだ配達が完了していません。受取人不在・通関手続き等の理由が考えられます。ご不便をおかけし申し訳ございません。`), He(!0);
  }} children={[<Mail className={"h-3 w-3 mr-1"} />, "알림"]} />]} />} />]} key={s.id} />)} />]} />]} />, js && <div className={"flex-1 overflow-auto"} children={[<div className={"px-4 py-3 bg-orange-50 border-b border-orange-100 flex items-center justify-between"} children={[<div className={"flex items-center gap-2"} children={[<TriangleAlert className={"h-4 w-4 text-orange-500"} />, <span className={"text-sm font-semibold text-orange-700"} children={"상품준비중 상태로 기준일 이상 경과한 주문"} />, re && <span className={"text-xs text-orange-500"} children={[re.length, "건"]} />]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs gap-1"} onClick={() => {
    ke(!1), xt();
  }} children={[<X className={"w-3 h-3"} />, " 닫기"]} />]} />, !re || re.length === 0 ? <div className={"flex flex-col items-center justify-center py-16 text-gray-400"} children={[<Package className={"w-10 h-10 mb-3 text-gray-300"} />, <p className={"text-sm"} children={"발송지연 주문이 없습니다."} />]} /> : <table className={"w-full text-xs border-collapse"} children={[<thead className={"bg-orange-50 sticky top-0"} children={<tr children={[<th className={"border border-orange-200 px-3 py-2 text-left"} children={"주문번호"} />, <th className={"border border-orange-200 px-3 py-2 text-left"} children={"수취인"} />, <th className={"border border-orange-200 px-3 py-2 text-left"} children={"주문금액"} />, <th className={"border border-orange-200 px-3 py-2 text-left"} children={"경과일수"} />, <th className={"border border-orange-200 px-3 py-2 text-left"} children={"주문일"} />, <th className={"border border-orange-200 px-3 py-2 text-left"} children={"작업"} />]} />} />, <tbody children={re.map(s => <tr className={"hover:bg-orange-50/50"} children={[<td className={"border border-gray-200 px-3 py-2"} children={<a href={`/admin/orders/${s.id}`} className={"text-blue-600 hover:underline font-mono"} children={s.orderNumber} />} />, <td className={"border border-gray-200 px-3 py-2"} children={s.recipientName || s.shippingName || "-"} />, <td className={"border border-gray-200 px-3 py-2"} children={formatPrice(Number(s.finalAmount || s.totalAmount || 0))} />, <td className={"border border-gray-200 px-3 py-2"} children={<span className={"bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold"} children={[s.daysDelayed, "일"]} />} />, <td className={"border border-gray-200 px-3 py-2"} children={new Date(s.createdAt).toLocaleDateString("ko-KR")} />, <td className={"border border-gray-200 px-3 py-2"} children={<Button size={"sm"} variant={"outline"} className={"h-6 text-xs gap-1 text-orange-700 border-orange-300"} onClick={() => {
    Be(s.id), Qe(s.orderNumber), Se(""), He(!0);
  }} children={[<Mail className={"w-3 h-3"} />, " 발송지연 안내"]} />} />]} key={s.id} />)} />]} />]} />, <div className={`flex-1 overflow-hidden flex flex-col ${bs || js ? "hidden" : ""}`} children={[<div className={"flex-1 overflow-auto relative"} style={{
    minHeight: 0
  }} children={<table className={"border-collapse text-xs"} style={{
    tableLayout: "fixed",
    minWidth: k.reduce((s, r) => s + te[r.key], 0) + 40
  }} children={[<thead className={"sticky top-0 z-20 bg-gray-100"} children={<tr children={[<th className={"sticky left-0 z-30 bg-gray-100 border border-gray-300 px-0.5 py-1.5 text-center"} style={{
    width: 40,
    minWidth: 40
  }} children={<input type={"checkbox"} checked={Es} onChange={$t} className={"cursor-pointer"} />} />, k.map((s, r) => {
    const t = s.sticky ? Fs(r) : void 0,
      c = ps === s.key;
    return <th title={'"최종결제금액" 열 클릭 → 전체 복사'.replace('"최종결제금액"', `"${s.label}"`)} className={`border border-gray-300 px-1 py-1.5 text-left font-medium select-none relative text-[11px] cursor-pointer transition-colors ${c ? "bg-blue-200 text-blue-900" : s.sticky ? "sticky z-30 bg-gray-100 text-gray-700 hover:bg-blue-50" : s.key === "tracking" ? "bg-yellow-50 text-gray-700 hover:bg-yellow-100" : "bg-gray-100 text-gray-700 hover:bg-blue-50"} ${s.sticky ? "sticky z-30" : ""}`} style={{
      width: te[s.key],
      minWidth: te[s.key],
      left: t
    }} onClick={() => zt(s.key, s.label)} children={[<span className={"truncate block pr-3"} children={[s.label, c && <span className={"ml-1 text-blue-600"} children={"✓"} />]} />, <div className={"absolute right-0 top-0 h-full w-2 cursor-col-resize hover:bg-blue-300 flex items-center justify-center"} onMouseDown={d => {
      d.stopPropagation(), dt(s.key, d);
    }} children={<div className={"w-px h-4 bg-gray-400"} />} />]} key={s.key} />;
  })]} />} />, <tbody children={lt ? <tr children={<td colSpan={k.length + 1} className={"text-center py-16 text-gray-400"} children={[<RefreshCw className={"w-5 h-5 animate-spin mx-auto mb-2"} />, "데이터를 불러오는 중..."]} />} /> : S.length === 0 ? <tr children={<td colSpan={k.length + 1} className={"text-center py-16 text-gray-400"} children={"표시할 행이 없습니다"} />} /> : S.map(s => {
    const r = s.itemsWithImages?.length > 0 ? s.itemsWithImages : [null];
    return <ReactNS.Fragment children={[r.map((t, c) => {
      const d = `${s.id}-${c}`,
        a = o.has(d);
      return <tr className={`hover:bg-blue-50 transition-colors ${a ? "bg-blue-50" : c % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`} children={[<td className={`sticky left-0 z-10 border border-gray-200 px-0.5 py-0 text-center ${a ? "bg-blue-50" : c % 2 === 0 ? "bg-white" : "bg-gray-50"}`} style={{
        width: 40,
        minWidth: 40
      }} children={<input type={"checkbox"} checked={a} onChange={() => It(d)} className={"cursor-pointer"} />} />, k.map((x, b) => {
        const m = x.sticky ? Fs(b) : void 0,
          I = ps === x.key;
        return <td className={`border border-gray-200 px-0.5 py-0 overflow-hidden align-top transition-colors ${I ? "bg-blue-50 ring-1 ring-inset ring-blue-200" : x.sticky ? `sticky z-10 ${o.has(s.id) ? "bg-blue-50" : c % 2 === 0 ? "bg-white" : "bg-gray-50"}` : x.key === "tracking" ? "bg-yellow-50/80" : ""}`} style={{
          width: te[x.key],
          minWidth: te[x.key],
          left: m
        }} children={Lt(s, x.key, t, c)} key={x.key} />;
      })]} key={`${s.id}-item-${c}`} />;
    }), ms === s.id && <tr className={"bg-gray-50"} children={<td colSpan={k.length + 1} className={"border border-gray-200 p-4"} children={<div className={"space-y-4"} children={[(() => {
      const t = s.itemsWithImages || [],
        c = $e === s.id ? ys : new Set(),
        d = t.filter(a => c.has(a.id) && !a.cancelledAt).reduce((a, x) => a + Number(x.subtotal || 0) - Number(x.discountAmount || 0), 0);
      return <div className={"border rounded-lg overflow-hidden"} children={[<div className={"bg-gray-100 px-4 py-2 flex items-center justify-between"} children={[<h3 className={"font-semibold text-sm flex items-center gap-1.5"} children={[<Scissors className={"w-3.5 h-3.5 text-red-500"} />, "상품별 부분 취소"]} />, c.size > 0 && <div className={"flex items-center gap-3"} children={[<span className={"text-xs text-gray-600"} children={["선택 ", c.size, "개 · 환불 예상금액 ", <strong className={"text-red-600"} children={d.toLocaleString()} />, "원"]} />, <Button size={"sm"} variant={"destructive"} className={"h-6 text-xs px-2 gap-1"} onClick={() => Pe(!0)} children={[<Scissors className={"w-3 h-3"} />, " 선택 상품 취소"]} />]} />]} />, <table className={"w-full text-xs"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"w-8 px-2 py-1.5 text-center"} children={"선택"} />, <th className={"px-3 py-1.5 text-left"} children={"상품명"} />, <th className={"px-2 py-1.5 text-right"} children={"단가"} />, <th className={"px-2 py-1.5 text-right"} children={"수량"} />, <th className={"px-2 py-1.5 text-right"} children={"상품금액"} />, <th className={"px-2 py-1.5 text-right"} children={"할인금액"} />, <th className={"px-2 py-1.5 text-right"} children={"환불금액"} />, <th className={"px-2 py-1.5 text-center"} children={"상태"} />, <th className={"px-2 py-1.5 text-center"} children={"복원"} />]} />} />, <tbody children={t.map(a => {
        const x = !!a.cancelledAt,
          b = c.has(a.id),
          m = Number(a.subtotal || 0) - Number(a.discountAmount || 0);
        return <tr className={`border-t ${x ? "bg-red-50 opacity-60" : b ? "bg-orange-50" : "bg-white"}`} children={[<td className={"px-2 py-1.5 text-center"} children={!x && <input type={"checkbox"} checked={b} onChange={() => {
          bt(s.id), fs(I => {
            const i = new Set(I);
            return i.has(a.id) ? i.delete(a.id) : i.add(a.id), i;
          });
        }} className={"cursor-pointer"} />} />, <td className={"px-3 py-1.5"} children={[<div className={`font-medium ${x ? "line-through text-gray-400" : ""}`} children={a.productName || "-"} />, a.optionInfo && <div className={"text-gray-400 text-[10px]"} children={a.optionInfo} />]} />, <td className={"px-2 py-1.5 text-right"} children={Number(a.unitPrice || 0).toLocaleString()} />, <td className={"px-2 py-1.5 text-right"} children={a.quantity} />, <td className={"px-2 py-1.5 text-right"} children={Number(a.subtotal || 0).toLocaleString()} />, <td className={"px-2 py-1.5 text-right text-red-600"} children={Number(a.discountAmount || 0) > 0 ? `-${Number(a.discountAmount).toLocaleString()}` : "-"} />, <td className={"px-2 py-1.5 text-right font-medium"} children={m.toLocaleString()} />, <td className={"px-2 py-1.5 text-center"} children={x ? <Badge variant={"destructive"} className={"text-[10px] px-1 py-0"} children={"취소됨"} /> : <Badge variant={"outline"} className={"text-[10px] px-1 py-0 text-green-700 border-green-300"} children={"정상"} />} />, <td className={"px-2 py-1.5 text-center"} children={x && <Button size={"sm"} variant={"outline"} className={"h-5 text-[10px] px-1.5 gap-0.5"} onClick={() => ks.mutate({
          orderId: s.id,
          itemId: a.id
        })} disabled={ks.isPending} children={[<RotateCcw className={"w-2.5 h-2.5"} />, " 복원"]} />} />]} key={a.id} />;
      })} />, <tfoot className={"bg-gray-50 border-t-2"} children={<tr children={[<td colSpan={6} className={"px-3 py-1.5 text-right font-medium text-gray-600"} children={"총 환불 가능 금액"} />, <td className={"px-2 py-1.5 text-right font-bold text-blue-700"} children={t.filter(a => !a.cancelledAt).reduce((a, x) => a + Number(x.subtotal || 0) - Number(x.discountAmount || 0), 0).toLocaleString()} />, <td colSpan={2} />]} />} />]} />]} />;
    })(), <div className={"grid grid-cols-2 gap-8"} children={[<div children={[<h3 className={"font-semibold text-sm mb-3 pb-1 border-b"} children={"주문정보"} />, <table className={"w-full text-xs"} children={<tbody children={[["주문번호", s.orderNumber], ["배송상태", K[s.status]?.label || s.status], ["수량", (s.itemsWithImages || []).reduce((t, c) => t + c.quantity, 0)], ["총금액", formatPrice((s.itemsWithImages || []).reduce((t, c) => t + Number(c.subtotal || 0), 0))], ["상품할인", (() => {
      const t = (s.itemsWithImages || []).reduce((c, d) => c + Number(d.discountAmount || 0), 0);
      return t > 0 ? `-${formatPrice(t)}` : "-";
    })()], ["쿠폰할인", (() => {
      const t = Number(s.couponDiscount || 0);
      return t > 0 ? `-${formatPrice(t)}${s.couponCode ? ` [${s.couponCode}]` : ""}` : "-";
    })()], ["포인트사용", Number(s.pointsUsed || 0) > 0 ? `-${Number(s.pointsUsed || 0).toLocaleString()}P` : "-"], ["배송비", `+${formatPrice(Number(s.shippingFee || 0))}`], ["최종결제금액", formatPrice(Number(s.totalAmount || 0))], ["결제수단", s.paymentMethod === "stripe" ? "카드결제" : s.paymentMethod === "bank_transfer" ? s.bankTransferConfirmedAt ? "✅ 무통장 (확인완료)" : "⚠️ 무통장 (미확인)" : s.paymentMethod === "cookiepay" ? "🍪 쿠키페이" : s.paymentMethod === "payoneer" ? "Payoneer" : s.paymentMethod || "-"], ["주문일시", new Date(s.createdAt).toLocaleString("ko-KR")], ["상품명", s.itemsSummary || "-"]].map(([t, c]) => {
      const d = t === "최종결제금액",
        a = t === "결제수단" && typeof c == "string" && c.includes("⚠️");
      return <tr className={`border-b border-gray-100 ${d ? "bg-blue-50" : a ? "bg-red-50" : ""}`} children={[<td className={`py-1.5 pr-4 w-28 font-medium ${d ? "text-blue-700" : a ? "text-red-600" : "text-gray-500"}`} children={t} />, <td className={`py-1.5 ${d ? "font-bold text-blue-700 text-sm" : a ? "font-medium text-red-600" : ""}`} children={c} />]} key={String(t)} />;
    })} />} />]} />, <div children={[<h3 className={"font-semibold text-sm mb-3 pb-1 border-b"} children={"배송정보"} />, <table className={"w-full text-xs"} children={<tbody children={[["수취인/연락처", `${s.shippingName || "-"} / ${s.shippingPhone || "-"}`], ["배송주소", s.shippingAddress || "-"], ["우편번호", s.shippingPostalCode || "-"], ["택배사", s.shipment?.carrier || "-"], ["송장번호", s.shipment?.trackingNumber || "-"], ["발송예정일", s.shipment?.estimatedDeliveryDate ? new Date(s.shipment.estimatedDeliveryDate).toLocaleDateString("ko-KR") : "-"]].map(([t, c]) => <tr className={"border-b border-gray-100"} children={[<td className={"py-1.5 pr-4 text-gray-500 w-28 font-medium"} children={t} />, <td className={"py-1.5"} children={c} />]} key={t} />)} />} />]} />]} />, (() => {
      const t = (s.itemsWithImages || []).filter(c => c.cancelledAt);
      return t.length === 0 ? null : <div className={"border rounded-lg overflow-hidden"} children={[<div className={"bg-red-50 px-4 py-2 flex items-center gap-2 border-b border-red-100"} children={[<CircleX className={"w-3.5 h-3.5 text-red-500"} />, <h3 className={"font-semibold text-sm text-red-700"} children={"취소 이력"} />, <span className={"text-xs text-red-500"} children={["(", t.length, "개 상품 취소)"]} />]} />, <div className={"divide-y"} children={t.map((c, d) => <div className={"px-4 py-3 flex items-start gap-3"} children={[<div className={"flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5"} children={<span className={"text-red-600 text-[10px] font-bold"} children={d + 1} />} />, <div className={"flex-1 min-w-0"} children={[<div className={"flex items-center justify-between gap-2"} children={[<div className={"text-xs font-medium text-gray-800 truncate"} children={[c.productName || "-", c.optionInfo && <span className={"text-gray-400 ml-1"} children={["(", c.optionInfo, ")"]} />]} />, <div className={"text-xs font-semibold text-red-600 flex-shrink-0"} children={["-", (Number(c.subtotal || 0) - Number(c.discountAmount || 0)).toLocaleString(), "원 환불"]} />]} />, <div className={"flex items-center gap-3 mt-1"} children={[<span className={"text-[10px] text-gray-400"} children={["취소일시: ", c.cancelledAt ? new Date(c.cancelledAt).toLocaleString("ko-KR") : "-"]} />, c.cancelReason && <span className={"text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded"} children={["사유: ", c.cancelReason]} />]} />]} />]} key={c.id} />)} />]} />;
    })()]} />} />} key={`detail-${s.id}`} />]} key={s.id} />;
  })} />]} />} />, T > F && <div className={"bg-white border-t px-6 py-2 flex-shrink-0 flex items-center justify-between"} children={[<span className={"text-xs text-gray-500"} children={["전체 ", T.toLocaleString(), "건 · ", _, "페이지 / ", Math.ceil(T / F), "페이지"]} />, <div className={"flex items-center gap-1"} children={[<Button variant={"outline"} size={"sm"} className={"h-7 px-2 text-xs"} onClick={() => ae(1)} disabled={_ === 1} children={"«"} />, <Button variant={"outline"} size={"sm"} className={"h-7 px-2 text-xs"} onClick={() => ae(s => Math.max(1, s - 1))} disabled={_ === 1} children={"‹ 이전"} />, Array.from({
    length: Math.min(7, Math.ceil(T / F))
  }, (s, r) => {
    const t = Math.ceil(T / F);
    let c = Math.max(1, _ - 3);
    const d = Math.min(t, c + 6);
    d - c < 6 && (c = Math.max(1, d - 6));
    const a = c + r;
    return a > t ? null : <Button variant={a === _ ? "default" : "outline"} size={"sm"} className={"h-7 w-7 p-0 text-xs"} onClick={() => ae(a)} children={a} key={a} />;
  }), <Button variant={"outline"} size={"sm"} className={"h-7 px-2 text-xs"} onClick={() => ae(s => Math.min(Math.ceil(T / F), s + 1))} disabled={_ >= Math.ceil(T / F)} children={"다음 ›"} />, <Button variant={"outline"} size={"sm"} className={"h-7 px-2 text-xs"} onClick={() => ae(Math.ceil(T / F))} disabled={_ >= Math.ceil(T / F)} children={"»"} />]} />]} />, <div className={"bg-white border-t px-6 py-3 flex-shrink-0"} children={<div className={"space-y-2"} children={[<div className={"flex items-center gap-2"} children={[<Button size={"sm"} className={"h-7 text-xs gap-1 bg-blue-600 hover:bg-blue-700 text-white"} onClick={() => {
    if (o.size === 0) {
      toast.warning("선택된 상품이 없습니다.");
      return;
    }
    Le(!0);
  }} children={[<Truck className={"w-3 h-3"} />, " 일괄 송장번호 입력", o.size > 0 && <span className={"ml-0.5 bg-white text-blue-600 rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold"} children={o.size} />]} />, <Button size={"sm"} className={`h-7 text-xs gap-1 ${g === "paid" ? "bg-orange-500 hover:bg-orange-600 text-white ring-2 ring-orange-300 ring-offset-1" : "bg-orange-400 hover:bg-orange-500 text-white"}`} onClick={() => {
    if (V().length === 0) {
      toast.warning("상품준비중으로 변경할 결제완료 주문이 없습니다.");
      return;
    }
    Re(!0);
  }} children={[<Package className={"w-3 h-3"} />, " 결제완료→상품준비중", V().length > 0 && <span className={"ml-0.5 bg-white text-orange-600 rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold"} children={V().length} />]} />, <Button size={"sm"} className={"h-7 text-xs gap-1 bg-green-600 hover:bg-green-700 text-white"} onClick={() => {
    const s = rs();
    if (s.length === 0) {
      toast.warning("확인할 무통장 미확인 주문이 없습니다.");
      return;
    }
    Ls.mutate({
      orderIds: s
    });
  }} disabled={Ls.isPending} children={[<CircleCheckBig className={"w-3 h-3"} />, " 일괄 입금확인", rs().length > 0 && <span className={"ml-0.5 bg-white text-green-600 rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold"} children={rs().length} />]} />, <Button size={"sm"} className={"h-7 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700 text-white"} onClick={() => {
    if (o.size === 0) {
      toast.warning("선택된 주문이 없습니다.");
      return;
    }
    Fe(!0);
  }} children={[<RefreshCw className={"w-3 h-3"} />, " 일괄 상태 변경", o.size > 0 && <span className={"ml-0.5 bg-white text-emerald-600 rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold"} children={W().length} />]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={async () => {
    const s = W();
    if (!s.length) {
      toast.warning("선택된 주문이 없습니다.");
      return;
    }
    const r = window.prompt("변경할 배송회사/방식을 입력하세요. 예: EMS, DHL, Japan Post");
    if (r?.trim()) try {
      const t = await $.client.admin.bulkUpdateShippingMethod.mutate({
        orderIds: s,
        carrier: r.trim()
      });
      toast.success(`${t.updated}건 배송회사 변경${t.skipped ? `, ${t.skipped}건 제외` : ""}`), await $.admin.orders.invalidate();
    } catch (t) {
      toast.error(t.message || "배송회사 변경에 실패했습니다.");
    }
  }} children={"배송방식변경"} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={async () => {
    const s = W();
    if (!s.length) {
      toast.warning("선택된 주문이 없습니다.");
      return;
    }
    try {
      const r = await $.admin.shippingFees.fetch({
        orderIds: s
      });
      if (!r.length) {
        toast.warning("조회할 주문을 찾을 수 없습니다.");
        return;
      }
      window.alert(`저장된 주문 배송비 (엔)

` + r.map(t => `${t.orderId}: ${t.shippingFee.toLocaleString("ja-JP")}円 (기본 ${t.baseFee} + 추가 ${t.additionalFee} - 할인 ${t.discount})`).join(`
`) + `

합계: ` + r.reduce((t, c) => t + c.shippingFee, 0).toLocaleString("ja-JP") + "円");
    } catch (r) {
      toast.error(r.message || "배송비 조회에 실패했습니다.");
    }
  }} children={"배송비조회"} />, <div className={"ml-auto text-xs text-gray-500"} children={["총 ", <strong children={T} />, "건 | 선택 ", <strong children={o.size} />, "건"]} />]} />, <div className={"flex items-center gap-2"} children={[<Button variant={"outline"} size={"sm"} className={"h-7 text-xs gap-1"} onClick={() => ns(!1)} children={[<Download className={"w-3 h-3"} />, " 전체주문 엑셀다운"]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs gap-1"} onClick={() => {
    if (o.size === 0) {
      toast.warning("선택된 주문이 없습니다.");
      return;
    }
    ns(!0);
  }} children={[<Download className={"w-3 h-3"} />, " 선택주문 엑셀다운"]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => toast.info("주소 출력 기능은 준비 중입니다.")} children={"주소 출력"} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => toast.info("납품서출력 기능은 준비 중입니다.")} children={"납품서출력"} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => toast.info("발주서출력 기능은 준비 중입니다.")} children={"발주서출력"} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => toast.info("바코드 라벨출력 기능은 준비 중입니다.")} children={"바코드 라벨출력"} />]} />]} />} />]} />, Os && $e && (() => {
    const s = S.find(a => a.id === $e),
      r = s?.itemsWithImages || [],
      t = r.filter(a => ys.has(a.id) && !a.cancelledAt),
      c = t.reduce((a, x) => a + Number(x.subtotal || 0) - Number(x.discountAmount || 0), 0),
      d = t.length === r.filter(a => !a.cancelledAt).length;
    return <Dialog open={Os} onOpenChange={a => {
      a || (Pe(!1), Ie(""));
    }} children={<DialogContent className={"max-w-lg"} children={[<DialogHeader children={[<DialogTitle className={"text-base flex items-center gap-2"} children={[<Scissors className={"w-4 h-4 text-red-500"} />, "상품 취소 확인"]} />, <DialogDescription className={"text-sm text-gray-600"} children={["선택한 ", t.length, "개 상품을 취소합니다.", d && " (전체 상품 취소 시 주문이 취소 상태로 변경됩니다.)"]} />]} />, <div className={"py-3 space-y-4"} children={[<div className={"border rounded-lg overflow-hidden"} children={[<div className={"bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 border-b"} children={"취소 대상 상품"} />, <div className={"divide-y max-h-48 overflow-y-auto"} children={t.map(a => <div className={"px-3 py-2 flex items-center justify-between text-xs"} children={[<div children={[<div className={"font-medium"} children={a.productName || "-"} />, a.optionInfo && <div className={"text-gray-400"} children={a.optionInfo} />, <div className={"text-gray-500"} children={["수량: ", a.quantity, " × ", Number(a.unitPrice || 0).toLocaleString(), "원"]} />]} />, <div className={"text-right"} children={[<div className={"text-gray-500 line-through text-[10px]"} children={Number(a.subtotal || 0).toLocaleString()} />, Number(a.discountAmount || 0) > 0 && <div className={"text-red-500 text-[10px]"} children={["-", Number(a.discountAmount).toLocaleString()]} />, <div className={"font-semibold text-blue-700"} children={[(Number(a.subtotal || 0) - Number(a.discountAmount || 0)).toLocaleString(), "원"]} />]} />]} key={a.id} />)} />]} />, <div className={"bg-blue-50 border border-blue-200 rounded-lg px-4 py-3"} children={[<div className={"flex items-center justify-between"} children={[<span className={"text-sm font-medium text-blue-800"} children={"예상 환불 금액"} />, <span className={"text-lg font-bold text-blue-700"} children={[c.toLocaleString(), "원"]} />]} />, s?.paymentMethod === "stripe" && <div className={"text-xs text-blue-600 mt-1"} children={"Stripe를 통해 자동 환불 처리됩니다."} />, s?.paymentMethod === "bank_transfer" && <div className={"text-xs text-blue-600 mt-1"} children={"무통장 입금 주문은 수동 환불이 필요합니다."} />]} />, <div className={"space-y-1.5"} children={[<Label className={"text-xs font-medium"} children={"취소 사유 (선택)"} />, <Textarea placeholder={"취소 사유를 입력하세요..."} value={vs} onChange={a => Ie(a.target.value)} className={"text-sm h-20 resize-none"} />]} />]} />, <DialogFooter className={"gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => {
      Pe(!1), Ie("");
    }} disabled={ze.isPending} children={"닫기"} />, <Button size={"sm"} variant={"destructive"} className={"gap-1"} disabled={ze.isPending || t.length === 0} onClick={() => {
      ze.mutate({
        orderId: $e,
        itemIds: t.map(a => a.id),
        cancelReason: vs || void 0,
        refundAmount: c > 0 ? c : void 0
      });
    }} children={ze.isPending ? <jsxRuntime.Fragment children={[<RefreshCw className={"w-3 h-3 animate-spin"} />, " 처리 중..."]} /> : <jsxRuntime.Fragment children={[<Scissors className={"w-3 h-3"} />, " ", t.length, "개 상품 취소 확인"]} />} />]} />]} />} />;
  })(), <Dialog open={jt} onOpenChange={s => {
    Le(s), s || Me("");
  }} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={<DialogTitle className={"text-base"} children={"일괄 송장번호 입력"} />} />, <div className={"py-4 space-y-4"} children={[<div className={"bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 text-sm text-blue-800"} children={["선택된 ", <strong children={[o.size, "개 상품"]} />, "에 동일한 송장번호를 일괄 적용합니다."]} />, <div className={"space-y-2"} children={[<Label htmlFor={"bulk-carrier"} className={"text-xs font-medium"} children={"택배사"} />, <Select value={Ss} onValueChange={At} children={[<SelectTrigger id={"bulk-carrier"} className={"h-8 text-sm"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"Japan Post"} children={"日本郵便 (Japan Post)"} />, <SelectItem value={"Yamato"} children={"クロネコヤマト運輸 (Yamato)"} />, <SelectItem value={"Sagawa"} children={"佐川急便 (Sagawa)"} />, <SelectItem value={"Fukuyama"} children={"福山通運 (Fukuyama)"} />, <SelectItem value={"Seino"} children={"西濃運輸 (Seino)"} />, <SelectItem value={"EMS"} children={"EMS (国際郵便)"} />, <SelectItem value={"Other"} children={"기타"} />]} />]} />]} />, <div className={"space-y-2"} children={[<Label htmlFor={"bulk-tracking"} className={"text-xs font-medium"} children={"송장번호"} />, <Input id={"bulk-tracking"} placeholder={"송장번호를 입력하세요"} value={Ee} onChange={s => Me(s.target.value)} onKeyDown={s => {
    s.key === "Enter" && Ms();
  }} className={"h-8 text-sm font-mono"} autoFocus={!0} />]} />, <div className={"space-y-1"} children={[<div className={"text-xs text-gray-500 font-medium mb-1"} children={["적용 대상 상품 (", Math.min(ce().length, 5), "/", ce().length, ")"]} />, <div className={"max-h-32 overflow-y-auto border rounded-lg divide-y text-xs"} children={[ce().slice(0, 5).map((s, r) => <div className={"px-3 py-1.5 flex items-center gap-2"} children={[<span className={"text-gray-400 font-mono w-5 text-right"} children={[r + 1, "."]} />, <span className={"text-blue-600 font-mono"} children={s.orderNumber} />, <span className={"text-gray-400"} children={["주문 #", s.orderId]} />]} key={r} />), ce().length > 5 && <div className={"px-3 py-1.5 text-gray-400 text-center"} children={["... 외 ", ce().length - 5, "개 더"]} />]} />]} />]} />, <DialogFooter className={"gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => {
    Le(!1), Me("");
  }} children={"취소"} />, <Button size={"sm"} className={"bg-blue-600 hover:bg-blue-700 text-white gap-1"} onClick={Ms} disabled={Cs || !Ee.trim()} children={Cs ? <jsxRuntime.Fragment children={[<RefreshCw className={"w-3 h-3 animate-spin"} />, " 적용 중..."]} /> : <jsxRuntime.Fragment children={[<Truck className={"w-3 h-3"} />, " ", o.size, "개 상품에 적용"]} />} />]} />]} />} />, <Dialog open={yt} onOpenChange={s => {
    s || Fe(!1);
  }} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={[<DialogTitle className={"text-base flex items-center gap-2"} children={[<RefreshCw className={"w-4 h-4 text-emerald-600"} />, "일괄 주문 상태 변경"]} />, <DialogDescription className={"text-sm text-gray-500"} children={["선택한 ", <strong children={[W().length, "개 주문"]} />, "의 상태를 일괄 변경합니다."]} />]} />, <div className={"space-y-4 py-2"} children={[<div className={"space-y-2"} children={[<Label className={"text-xs font-medium"} children={"변경할 상태"} />, <Select value={es} onValueChange={ft} children={[<SelectTrigger className={"h-9 text-sm"} children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"pending"} children={"입금전"} />, <SelectItem value={"paid"} children={"결제완료"} />, <SelectItem value={"confirmed"} children={"상품 준비중"} />, <SelectItem value={"processing"} children={"배송준비중"} />, <SelectItem value={"shipped"} children={"배송중"} />, <SelectItem value={"delivered"} children={"배송완료"} />, <SelectItem value={"cancelled"} children={"취소"} />]} />]} />]} />, <div className={"space-y-1"} children={[<div className={"text-xs text-gray-500 font-medium mb-1"} children={["적용 대상 주문 (", Math.min(W().length, 5), "/", W().length, ")"]} />, <div className={"max-h-40 overflow-y-auto border rounded-lg divide-y text-xs"} children={[W().slice(0, 5).map((s, r) => {
    const t = S.find(c => c.id === s);
    return <div className={"px-3 py-1.5 flex items-center gap-2"} children={[<span className={"text-gray-400 font-mono w-5 text-right"} children={[r + 1, "."]} />, <span className={"text-blue-600 font-mono text-[11px]"} children={t?.orderNumber || `#${s}`} />, t && <jsxRuntime.Fragment children={[<span className={"text-gray-500"} children={t.userName || "-"} />, <span className={`ml-auto text-[10px] px-1.5 py-0.5 rounded border ${K[t.status]?.color || ""}`} children={K[t.status]?.label || t.status} />]} />]} key={s} />;
  }), W().length > 5 && <div className={"px-3 py-1.5 text-gray-400 text-center"} children={["... 외 ", W().length - 5, "개 더"]} />]} />]} />, <div className={"bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-700"} children={[<strong children={"⚠️ 주의:"} />, " 상태 변경 시 각 주문의 고객에게 이메일 알림이 발송됩니다.", es === "cancelled" && <span className={"block mt-1 text-red-600"} children={"취소 시 Stripe 자동 환불이 진행됩니다."} />]} />]} />, <DialogFooter className={"gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => Fe(!1)} disabled={ss} children={"취소"} />, <Button size={"sm"} className={"bg-emerald-600 hover:bg-emerald-700 text-white gap-1"} onClick={vt} disabled={ss} children={ss ? <jsxRuntime.Fragment children={[<RefreshCw className={"w-3 h-3 animate-spin"} />, " 변경 중..."]} /> : <jsxRuntime.Fragment children={[<RefreshCw className={"w-3 h-3"} />, " ", W().length, "개 주문 상태 변경"]} />} />]} />]} />} />, <Dialog open={kt} onOpenChange={s => {
    s || Re(!1);
  }} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={[<DialogTitle className={"text-base flex items-center gap-2"} children={[<Package className={"w-4 h-4 text-orange-500"} />, "결제완료 → 상품준비중 일괄 변경"]} />, <DialogDescription className={"text-sm text-gray-500"} children={["결제완료 상태의 ", <strong children={[V().length, "개 주문"]} />, "을 상품준비중으로 일괄 변경합니다."]} />]} />, <div className={"space-y-3 py-2"} children={[<div className={"border rounded-lg divide-y text-xs max-h-48 overflow-y-auto"} children={[V().slice(0, 10).map(s => {
    const r = S.find(t => t.id === s);
    return <div className={"px-3 py-1.5 flex items-center gap-2"} children={[<span className={"text-blue-600 font-mono text-[11px]"} children={r?.orderNumber || `#${s}`} />, <span className={"text-gray-500"} children={r?.userName || "-"} />, <span className={"ml-auto text-[10px] px-1.5 py-0.5 rounded border bg-green-100 text-green-800 border-green-300"} children={"결제완료"} />]} key={s} />;
  }), V().length > 10 && <div className={"px-3 py-1.5 text-gray-400 text-center"} children={["... 외 ", V().length - 10, "개 더"]} />]} />, <div className={"bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 text-xs text-orange-700"} children={[<strong children={"처리 내용:"} />, " 선택된 결제완료 주문을 모두 “상품준비중” 상태로 변경하고 고객에게 이메일 알림을 발송합니다."]} />]} />, <DialogFooter className={"gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => Re(!1)} disabled={ts} children={"취소"} />, <Button size={"sm"} className={"bg-orange-500 hover:bg-orange-600 text-white gap-1"} onClick={Dt} disabled={ts} children={ts ? <jsxRuntime.Fragment children={[<RefreshCw className={"w-3 h-3 animate-spin"} />, " 변경 중..."]} /> : <jsxRuntime.Fragment children={[<Package className={"w-3 h-3"} />, " ", V().length, "개 주문 상품준비중으로 변경"]} />} />]} />]} />} />, <Dialog open={St} onOpenChange={as} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={<DialogTitle className={"text-base flex items-center gap-2"} children={[<CircleCheckBig className={"w-4 h-4 text-green-600"} />, "일괄 입금확인 결과"]} />} />, ge && <div className={"space-y-3 py-2"} children={[<div className={"flex gap-4 text-sm"} children={[<div className={"flex-1 bg-green-50 border border-green-200 rounded-lg p-3 text-center"} children={[<div className={"text-2xl font-bold text-green-700"} children={ge.success} />, <div className={"text-xs text-green-600"} children={"확인 완료"} />]} />, <div className={"flex-1 bg-gray-50 border border-gray-200 rounded-lg p-3 text-center"} children={[<div className={"text-2xl font-bold text-gray-500"} children={ge.skipped} />, <div className={"text-xs text-gray-500"} children={"스킵 (이미 확인됨)"} />]} />]} />, ge.results.length > 0 && <div className={"border rounded-lg divide-y text-xs max-h-48 overflow-y-auto"} children={ge.results.map(s => <div className={"px-3 py-1.5 flex items-center gap-2"} children={[<span className={s.success ? "text-green-600" : "text-gray-400"} children={s.success ? "✓" : "–"} />, <span className={"font-mono text-[11px] text-blue-600"} children={s.orderNumber} />, s.reason && <span className={"ml-auto text-gray-400"} children={s.reason} />]} key={s.orderId} />)} />]} />, <DialogFooter children={<Button size={"sm"} onClick={() => as(!1)} children={"닫기"} />} />]} />} />, <Dialog open={ot} onOpenChange={ve} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={[<DialogTitle className={"flex items-center gap-2"} children={[<Mail className={"h-5 w-5 text-orange-500"} />, "배송지연 안내 이메일 발송"]} />, <DialogDescription children={R.size > 0 ? `선택한 ${R.size}건의 주문에 배송지연 안내 이메일을 발송합니다.` : `배송지연 주문 전체 ${P?.length || 0}건에 안내 이메일을 발송합니다.`} />]} />, <div className={"bg-orange-50 border border-orange-200 rounded-md p-3 text-sm text-orange-800"} children={[<p className={"font-medium mb-1"} children={"이메일 내용:"} />, <ul className={"list-disc list-inside space-y-1 text-xs"} children={[<li children={"배송 지연 안내 및 양해 메시지"} />, <li children={"주문번호, 발송일, 지연일수 포함"} />, <li children={"송장번호 및 추적 링크 (송장번호 있는 경우)"} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => ve(!1)} children={"취소"} />, <Button className={"bg-orange-500 hover:bg-orange-600 text-white"} onClick={() => {
    const s = R.size > 0 ? Array.from(R) : P?.map(r => r.id) || [];
    Xe.mutate({
      orderIds: s
    });
  }} disabled={Xe.isPending} children={Xe.isPending ? <jsxRuntime.Fragment children={[<span className={"animate-spin mr-1"} children={"⏳"} />, " 발송 중..."]} /> : <jsxRuntime.Fragment children={[<Mail className={"h-4 w-4 mr-1"} />, " 이메일 발송"]} />} />]} />]} />} />, <ShipmentDelayDialog open={mt} onOpenChange={s => {
    He(s), s || (Be(null), Se(""), Qe(""));
  }} orderId={pt} orderNumber={ht} reason={gt} onReasonChange={Se} orders={S} />]} />]} />;
}
function ShipmentDelayDialog({
  open: n,
  onOpenChange: u,
  orderId: g,
  orderNumber: N,
  reason: o,
  onReasonChange: w,
  orders: j
}) {
  const [O, M] = ReactNS.useState(g),
    [k, v] = ReactNS.useState(N);
  ReactNS.useEffect(() => {
    M(g), v(N);
  }, [g, N]);
  const L = trpc.admin.notifyShipmentDelay.useMutation({
      onSuccess: A => {
        toast.success(`발송지연 안내 완료${A.emailSent ? " (이메일 발송됨)" : " (이메일 발송 실패)"}`), u(!1);
      },
      onError: A => toast.error(A.message)
    }),
    D = j.filter(A => ["pending", "paid", "confirmed"].includes(A.status));
  return <Dialog open={n} onOpenChange={u} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={[<DialogTitle className={"flex items-center gap-2"} children={[<TriangleAlert className={"h-5 w-5 text-orange-500"} />, "발송지연 안내 발송"]} />, <DialogDescription children={"주문을 선택하고 지연 사유를 입력하면 고객에게 알림과 이메일이 자동 발송됩니다."} />]} />, <div className={"space-y-4"} children={[!g && <div children={[<Label className={"text-xs font-medium text-gray-700 mb-1 block"} children={"주문 선택"} />, <Select value={O ? String(O) : ""} onValueChange={A => {
    const U = Number(A);
    M(U);
    const Ae = j.find(H => H.id === U);
    v(Ae?.orderNumber || "");
  }} children={[<SelectTrigger className={"h-8 text-xs"} children={<SelectValue placeholder={"주문을 선택하세요"} />} />, <SelectContent children={D.map(A => <SelectItem value={String(A.id)} children={[A.orderNumber, " - ", A.recipientName || A.userName]} key={A.id} />)} />]} />]} />, (O || g) && <div className={"bg-orange-50 border border-orange-200 rounded-md p-3 text-xs text-orange-800"} children={["대상 주문: ", <strong children={k || N} />]} />, <div children={[<Label className={"text-xs font-medium text-gray-700 mb-1 block"} children={["지연 사유 ", <span className={"text-red-500"} children={"*"} />]} />, <Textarea placeholder={"예) 재고 부족으로 인해 발송이 지연되고 있습니다. 약 3-5일 내 발송 예정입니다."} value={o} onChange={A => w(A.target.value)} rows={4} className={"text-sm resize-none"} maxLength={500} />, <p className={"text-xs text-gray-400 mt-1 text-right"} children={[o.length, "/500"]} />]} />, <div className={"bg-blue-50 border border-blue-200 rounded-md p-3 text-xs text-blue-800"} children={[<p className={"font-medium mb-1"} children={"전송 내용:"} />, <ul className={"list-disc list-inside space-y-1"} children={[<li children={"고객 이메일: 발송지연 안내 + 지연 사유 포함"} />, <li children={"관리자 알림: 발송지연 안내 발송 확인"} />]} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => u(!1)} children={"취소"} />, <Button className={"bg-orange-500 hover:bg-orange-600 text-white"} onClick={() => {
    const A = O || g;
    if (!A) {
      toast.error("주문을 선택해주세요.");
      return;
    }
    if (!o.trim()) {
      toast.error("지연 사유를 입력해주세요.");
      return;
    }
    L.mutate({
      orderId: A,
      delayReason: o
    });
  }} disabled={L.isPending} children={L.isPending ? <jsxRuntime.Fragment children={[<span className={"animate-spin mr-1"} children={"⏳"} />, " 발송 중..."]} /> : <jsxRuntime.Fragment children={[<Mail className={"h-4 w-4 mr-1"} />, " 안내 발송"]} />} />]} />]} />} />;
}
export default AdminOrdersNew;
