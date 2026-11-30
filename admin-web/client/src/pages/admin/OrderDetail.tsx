// November production behavior recovered into buildable source.
import { Label } from "@/components/ui/label";
import { TriangleAlert } from "lucide-react";
import { DialogFooter } from "@/components/ui/dialog";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { CreditCard } from "lucide-react";
import { Phone } from "lucide-react";
import { Mail } from "lucide-react";
import { User } from "lucide-react";
import { FileText } from "lucide-react";
import { CircleX } from "lucide-react";
import { Plus } from "lucide-react";
import { Clock } from "lucide-react";
import { Save } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { SelectItem } from "@/components/ui/select";
import { SelectContent } from "@/components/ui/select";
import { SelectValue } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Truck } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { RotateCcw } from "lucide-react";
import { Scissors } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CircleAlert } from "lucide-react";
import { MapPin } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { LoaderCircle } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { Navigation } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { SquarePen } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { Circle } from "lucide-react";
import { Link } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useLocation } from "wouter";
import { useParams } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
const ve = {
    pending: "\uC785\uAE08\uC804",
    paid: "\uACB0\uC81C\uC644\uB8CC",
    confirmed: "\uC0C1\uD488\uC900\uBE44\uC911",
    shipped: "\uBC30\uC1A1\uC911",
    delivered: "\uBC30\uC1A1\uC644\uB8CC",
    completed: "\uC8FC\uBB38\uC644\uB8CC",
    cancelled: "\uCDE8\uC18C",
    partially_cancelled: "\uC77C\uBD80\uCDE8\uC18C"
  },
  pa = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
    paid: "bg-green-100 text-green-800 border-green-300",
    confirmed: "bg-blue-100 text-blue-800 border-blue-300",
    shipped: "bg-indigo-100 text-indigo-800 border-indigo-300",
    delivered: "bg-gray-100 text-gray-700 border-gray-300",
    completed: "bg-teal-100 text-teal-800 border-teal-300",
    cancelled: "bg-red-100 text-red-800 border-red-300",
    partially_cancelled: "bg-orange-100 text-orange-800 border-orange-300"
  },
  ga = {
    order_placed: "\uC8FC\uBB38 \uC811\uC218",
    payment_confirmed: "\uACB0\uC81C \uD655\uC778",
    processing: "\uCC98\uB9AC \uC911",
    picked_up: "\uC9D1\uD558 \uC644\uB8CC",
    departed: "\uBC1C\uC1A1 \uC644\uB8CC",
    in_transit: "\uBC30\uC1A1 \uC911",
    out_for_delivery: "\uBC30\uB2EC \uC608\uC815",
    delivered: "\uBC30\uB2EC \uC644\uB8CC",
    failed: "\uBC30\uB2EC \uC2E4\uD328",
    returned: "\uBC18\uC1A1 \uC911"
  },
  eventTypeIcons = {
    order_placed: <Circle className={"h-4 w-4"} />,
    payment_confirmed: <CircleCheck className={"h-4 w-4"} />,
    processing: <Clock className={"h-4 w-4"} />,
    picked_up: <Package className={"h-4 w-4"} />,
    departed: <Truck className={"h-4 w-4"} />,
    in_transit: <Truck className={"h-4 w-4"} />,
    out_for_delivery: <Truck className={"h-4 w-4"} />,
    delivered: <CircleCheck className={"h-4 w-4"} />,
    failed: <CircleX className={"h-4 w-4"} />,
    returned: <CircleAlert className={"h-4 w-4"} />
  },
  G = {
    "Japan Post": x => `https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=${x}&locale=ja`,
    Yamato: x => `https://toi.kuronekoyamato.co.jp/cgi-bin/tneko?number=${x}`,
    Sagawa: x => `https://k2k.sagawa-exp.co.jp/p/web/okurijosearch.do?okurijoNo=${x}`,
    DHL: x => `https://www.dhl.com/jp-ja/home/tracking.html?tracking-id=${x}`,
    FedEx: x => `https://www.fedex.com/fedextrack/?trknbr=${x}`,
    EMS: x => `https://trackings.post.japanpost.jp/services/srv/search/direct?reqCodeNo1=${x}&locale=ja`
  },
  ze = {
    "Japan Post": "\uC77C\uBCF8 \uC6B0\uD3B8",
    Yamato: "\uC57C\uB9C8\uD1A0 \uC6B4\uC218",
    Sagawa: "\uC0AC\uAC00\uC640 \uAE09\uD3B8",
    DHL: "DHL",
    FedEx: "FedEx",
    EMS: "EMS"
  },
  H = {
    pending: {
      label: "\uC900\uBE44 \uC911",
      color: "bg-gray-100 text-gray-700"
    },
    picked_up: {
      label: "\uC9D1\uD558 \uC644\uB8CC",
      color: "bg-blue-100 text-blue-700"
    },
    in_transit: {
      label: "\uC6B4\uC1A1 \uC911",
      color: "bg-indigo-100 text-indigo-700"
    },
    out_for_delivery: {
      label: "\uBC30\uB2EC \uC911",
      color: "bg-orange-100 text-orange-700"
    },
    delivered: {
      label: "\uBC30\uB2EC \uC644\uB8CC",
      color: "bg-green-100 text-green-700"
    }
  },
  ye = [{
    key: "pending",
    label: "\uC900\uBE44 \uC911"
  }, {
    key: "picked_up",
    label: "\uC9D1\uD558"
  }, {
    key: "in_transit",
    label: "\uC6B4\uC1A1 \uC911"
  }, {
    key: "out_for_delivery",
    label: "\uBC30\uB2EC \uC911"
  }, {
    key: "delivered",
    label: "\uC644\uB8CC"
  }];
function AdminOrderDetail() {
  const {
      user: x,
      loading: Be
    } = useAuth(),
    Ke = useParams(),
    [, I] = useLocation(),
    g = parseInt(Ke.id || "0"),
    [W, Se] = React.useState(!1),
    [o, w] = React.useState({
      carrier: "",
      trackingNumber: "",
      estimatedDelivery: "",
      currentLocation: "",
      notes: ""
    }),
    [X, A] = React.useState(""),
    [Ce, S] = React.useState(!1),
    [qe, L] = React.useState(!1),
    [h, F] = React.useState({
      status: "",
      location: "",
      description: ""
    }),
    [Ge, M] = React.useState(!1),
    [Ee, Pe] = React.useState(""),
    {
      data: Z
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!x
    }),
    {
      data: s,
      isLoading: He,
      refetch: u
    } = trpc.admin.orderById.useQuery({
      orderId: g
    }, {
      enabled: Z === !0 && g > 0
    }),
    N = s?.shipment?.trackingNumber || s?.trackingNumber,
    b = s?.shipment?.carrier || "Japan Post",
    C = b === "Japan Post" || b === "EMS",
    {
      data: _,
      isLoading: T,
      refetch: Ve
    } = trpc.japanPost.getTracking.useQuery({
      trackingNumber: N || ""
    }, {
      enabled: Z === !0 && !!N && C,
      staleTime: 300 * 1e3,
      refetchOnWindowFocus: !1
    }),
    Qe = trpc.japanPost.syncShipment.useMutation({
      onSuccess: a => {
        a.updated ? toast.success(`\uBC30\uC1A1 \uC815\uBCF4\uAC00 \uB3D9\uAE30\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4: ${a.previousStatus} \u2192 ${a.currentStatus}`) : toast.info("\uBC30\uC1A1 \uC815\uBCF4\uC5D0 \uBCC0\uACBD\uC0AC\uD56D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"), u(), Ve();
      },
      onError: a => {
        toast.error(`\uB3D9\uAE30\uD654 \uC2E4\uD328: ${a.message}`);
      }
    }),
    Ye = async () => {
      s?.id && Qe.mutate({
        orderId: s.id
      });
    },
    Ie = trpc.useUtils();
  React.useEffect(() => {
    if (s && s.cartGroupId) {
      const a = s.cartGroupId,
        t = a.startsWith("#") ? a.slice(1) : a;
      I(`/admin/cart-orders/${t}`, {
        replace: !0
      });
    }
  }, [s, I]), React.useEffect(() => {
    s && (A(s.adminNotes || ""), s.shipment && w({
      carrier: s.shipment.carrier || "Japan Post",
      trackingNumber: s.shipment.trackingNumber || "",
      estimatedDelivery: s.shipment.estimatedDeliveryDate ? new Date(s.shipment.estimatedDeliveryDate).toISOString().split("T")[0] : "",
      currentLocation: s.shipment.currentLocation || "",
      notes: s.shipment.notes || ""
    }));
  }, [s]);
  const ee = trpc.admin.updateOrderStatus.useMutation({
      onSuccess: () => {
        toast.success("\uC8FC\uBB38 \uC0C1\uD0DC\uAC00 \uC5C5\uB370\uC774\uD2B8\uB418\uC5C8\uC2B5\uB2C8\uB2E4"), M(!1), u();
      },
      onError: a => toast.error(a.message)
    }),
    ae = trpc.admin.updateAdminNotes.useMutation({
      onSuccess: () => {
        toast.success("\uAD00\uB9AC\uC790 \uBA54\uBAA8\uAC00 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4"), S(!1), u();
      },
      onError: a => toast.error(a.message)
    }),
    se = trpc.admin.updateShipmentInfo.useMutation({
      onSuccess: () => {
        toast.success("\uBC30\uC1A1 \uC815\uBCF4\uAC00 \uC5C5\uB370\uC774\uD2B8\uB418\uC5C8\uC2B5\uB2C8\uB2E4"), Se(!1), u();
      },
      onError: a => toast.error(a.message)
    }),
    te = trpc.admin.addShipmentEvent.useMutation({
      onSuccess: () => {
        toast.success("\uBC30\uC1A1 \uC774\uBCA4\uD2B8\uAC00 \uCD94\uAC00\uB418\uC5C8\uC2B5\uB2C8\uB2E4"), L(!1), F({
          status: "",
          location: "",
          description: ""
        }), u();
      },
      onError: a => toast.error(a.message)
    }),
    [We, $] = React.useState(!1),
    [U, Ae] = React.useState(new Set()),
    [Le, R] = React.useState(""),
    z = trpc.admin.cancelItems.useMutation({
      onSuccess: a => {
        toast.success(`\uBD80\uBD84 \uCDE8\uC18C \uC644\uB8CC. \uC8FC\uBB38 \uC0C1\uD0DC: ${ve[a.newStatus] || a.newStatus}`), Ie.admin.orderById.invalidate({
          orderId: g
        }), u(), $(!1), Ae(new Set()), R("");
      },
      onError: a => toast.error(a.message)
    }),
    Fe = trpc.admin.restoreItem.useMutation({
      onSuccess: () => {
        toast.success("\uC0C1\uD488 \uCDE8\uC18C\uAC00 \uBCF5\uC6D0\uB418\uC5C8\uC2B5\uB2C8\uB2E4."), Ie.admin.orderById.invalidate({
          orderId: g
        }), u();
      },
      onError: a => toast.error(a.message)
    }),
    le = trpc.paymentSettings.confirmBankTransfer.useMutation({
      onSuccess: () => {
        toast.success("\uC785\uAE08\uC774 \uD655\uC778\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC8FC\uBB38 \uC0C1\uD0DC\uAC00 '\uC8FC\uBB38 \uD655\uC815'\uC73C\uB85C \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4."), u();
      },
      onError: a => toast.error(a.message)
    }),
    re = trpc.paymentSettings.cancelBankTransferConfirmation.useMutation({
      onSuccess: () => {
        toast.success("\uC785\uAE08 \uD655\uC778\uC774 \uCDE8\uC18C\uB418\uC5C8\uC2B5\uB2C8\uB2E4."), u();
      },
      onError: a => toast.error(a.message)
    });
  if (Be || He) return <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} />;
  if (!x || !Z) return <AdminLayout children={<div className={"text-center py-12"} children={[<h1 className={"text-2xl font-bold text-gray-800 mb-4"} children={"\uC811\uADFC \uAD8C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"} />, <Link href={"/"} className={"text-pink-600 hover:underline"} children={"\uD648\uD398\uC774\uC9C0\uB85C \uB3CC\uC544\uAC00\uAE30"} />]} />} />;
  if (!s) return <AdminLayout children={<div className={"text-center py-12"} children={[<h1 className={"text-2xl font-bold text-gray-800 mb-4"} children={"\uC8FC\uBB38\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"} />, <Link href={"/admin/orders"} className={"text-pink-600 hover:underline"} children={"\uC8FC\uBB38 \uBAA9\uB85D\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30"} />]} />} />;
  const ie = ["pending", "paid", "confirmed", "shipped", "delivered"],
    ce = ie.indexOf(s.status),
    k = s.shipment?.status || "pending",
    J = ye.findIndex(a => a.key === k),
    f = [];
  return s.shipmentEvents && s.shipmentEvents.forEach(a => {
    f.push({
      time: new Date(a.timestamp).getTime(),
      label: ga[a.eventType] || a.eventType,
      location: a.location,
      description: a.description,
      source: "db",
      icon: eventTypeIcons[a.eventType] || <Circle className={"h-4 w-4"} />
    });
  }), _?.events && _.events.forEach(a => {
    f.push({
      time: new Date(a.date).getTime(),
      label: a.status,
      location: a.location,
      description: a.detail,
      source: "live",
      icon: <Globe className={"h-4 w-4"} />
    });
  }), f.sort((a, t) => t.time - a.time), <AdminLayout children={[<div className={"space-y-4 max-w-6xl"} children={[<div className={"flex items-center justify-between"} children={[<div className={"flex items-center gap-3"} children={[<Button variant={"outline"} size={"sm"} className={"h-8 text-xs"} onClick={() => I("/admin/orders")} children={[<ArrowLeft className={"h-3.5 w-3.5 mr-1"} />, "\uC8FC\uBB38 \uBAA9\uB85D"]} />, <div children={[<h2 className={"text-xl font-bold text-gray-900"} children={["\uC8FC\uBB38 #", s.orderNumber]} />, <div className={"flex items-center gap-2 mt-0.5"} children={[s.cartGroupId && <button className={"text-xs text-pink-600 font-medium bg-pink-50 px-2 py-0.5 rounded-full border border-pink-200 hover:bg-pink-100 cursor-pointer transition-colors"} title={"\uC774 \uC7A5\uBC14\uAD6C\uB2C8\uC758 \uB2E4\uB978 \uC8FC\uBB38 \uBCF4\uAE30"} onClick={() => I(`/admin/orders?search=${encodeURIComponent(s.cartGroupId)}`)} children={["\uC7A5\uBC14\uAD6C\uB2C8 ", s.cartGroupId]} />, <p className={"text-xs text-gray-500"} children={new Date(s.createdAt).toLocaleString("ko-KR")} />]} />]} />]} />, <div className={"flex items-center gap-2"} children={[<span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full border ${pa[s.status]}`} children={ve[s.status]} />, <Button size={"sm"} className={"h-8 text-xs bg-pink-600 hover:bg-pink-700"} onClick={() => {
    Pe(s.status), M(!0);
  }} children={[<SquarePen className={"h-3.5 w-3.5 mr-1"} />, "\uC0C1\uD0DC \uBCC0\uACBD"]} />]} />]} />, s.status !== "cancelled" && <Card children={<CardContent className={"pt-5 pb-5"} children={[<h3 className={"text-xs font-semibold text-gray-700 mb-4"} children={"\uC8FC\uBB38 \uC9C4\uD589 \uC0C1\uD0DC"} />, <div className={"flex items-center justify-between"} children={ie.map((a, t) => <div className={"flex items-center flex-1"} children={[<div className={"flex flex-col items-center"} children={[<div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${t <= ce ? "bg-pink-600 text-white" : "bg-gray-200 text-gray-500"}`} children={t + 1} />, <span className={`text-[10px] mt-1 ${t <= ce ? "text-pink-600 font-medium" : "text-gray-400"}`} children={ve[a]} />]} />, t < ie.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${t < ce ? "bg-pink-600" : "bg-gray-200"}`} />]} key={a} />)} />]} />} />, N && (s.status === "shipped" || s.status === "delivered") && <div className={"bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200"} children={[<div className={"p-4 border-b border-blue-200 flex items-center justify-between"} children={[<h3 className={"font-semibold text-blue-900 flex items-center gap-2"} children={[<Navigation className={"h-5 w-5 text-blue-600"} />, "\uC2E4\uC2DC\uAC04 \uBC30\uC1A1 \uCD94\uC801", C && <span className={"text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full"} children={ze[b] || b} />]} />, <div className={"flex items-center gap-2"} children={[G[b] && <Button variant={"outline"} size={"sm"} className={"border-blue-300 text-blue-700 hover:bg-blue-100"} onClick={() => window.open(G[b](N), "_blank")} children={[<ExternalLink className={"h-4 w-4 mr-1"} />, "\uCD94\uC801 \uC0AC\uC774\uD2B8"]} />, C && s.shipment && <Button variant={"outline"} size={"sm"} className={"border-blue-300 text-blue-700 hover:bg-blue-100"} onClick={Ye} disabled={T} children={[T ? <LoaderCircle className={"h-4 w-4 mr-1 animate-spin"} /> : <RefreshCw className={"h-4 w-4 mr-1"} />, "\uC218\uB3D9 \uB3D9\uAE30\uD654"]} />]} />]} />, <div className={"p-5"} children={[<div className={"flex items-center justify-between mb-6"} children={ye.map((a, t) => <div className={"flex items-center flex-1"} children={[<div className={"flex flex-col items-center"} children={[<div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${t <= J ? k === "delivered" ? "bg-green-500 text-white shadow-green-200" : "bg-blue-600 text-white shadow-blue-200" : "bg-gray-200 text-gray-400"}`} children={t <= J ? <CircleCheck className={"h-4 w-4"} /> : <span children={t + 1} />} />, <span className={`text-xs mt-1.5 font-medium ${t <= J ? k === "delivered" ? "text-green-600" : "text-blue-600" : "text-gray-400"}`} children={a.label} />]} />, t < ye.length - 1 && <div className={`flex-1 h-1 mx-1.5 rounded-full ${t < J ? k === "delivered" ? "bg-green-400" : "bg-blue-400" : "bg-gray-200"}`} />]} key={a.key} />)} />, <div className={"grid grid-cols-4 gap-3 mb-4"} children={[<div className={"bg-white rounded-lg p-3 border border-blue-100"} children={[<p className={"text-xs text-gray-500 mb-1"} children={"\uCD94\uC801\uBC88\uD638"} />, <p className={"font-mono text-sm font-medium text-gray-900 break-all"} children={N} />]} />, <div className={"bg-white rounded-lg p-3 border border-blue-100"} children={[<p className={"text-xs text-gray-500 mb-1"} children={"\uBC30\uC1A1 \uC0C1\uD0DC"} />, <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full ${(H[k] || H.pending).color}`} children={(H[k] || H.pending).label} />]} />, <div className={"bg-white rounded-lg p-3 border border-blue-100"} children={[<p className={"text-xs text-gray-500 mb-1"} children={"\uD604\uC7AC \uC704\uCE58"} />, <p className={"text-sm font-medium text-gray-900 flex items-center gap-1"} children={[<MapPin className={"h-3 w-3 text-blue-500"} />, s.shipment?.currentLocation || _?.events?.[0]?.location || "\uC815\uBCF4 \uC5C6\uC74C"]} />]} />, <div className={"bg-white rounded-lg p-3 border border-blue-100"} children={[<p className={"text-xs text-gray-500 mb-1"} children={"\uC608\uC0C1 \uBC30\uB2EC\uC77C"} />, <p className={"text-sm font-medium text-gray-900"} children={s.shipment?.estimatedDeliveryDate ? new Date(s.shipment.estimatedDeliveryDate).toLocaleDateString("ja-JP") : "\uBBF8\uC815"} />]} />]} />, T && C && <div className={"flex items-center justify-center py-4 text-blue-600"} children={[<LoaderCircle className={"h-5 w-5 animate-spin mr-2"} />, <span className={"text-sm"} children={"\uC77C\uBCF8\uC6B0\uCCB4\uAD6D\uC5D0\uC11C \uC2E4\uC2DC\uAC04 \uC815\uBCF4\uB97C \uAC00\uC838\uC624\uB294 \uC911..."} />]} />, !T && C && !_ && N && <div className={"text-center py-3 text-gray-500 text-sm"} children={[<CircleAlert className={"h-5 w-5 mx-auto mb-1 text-yellow-500"} />, "\uC2E4\uC2DC\uAC04 \uCD94\uC801 \uC815\uBCF4\uB97C \uAC00\uC838\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC678\uBD80 \uCD94\uC801 \uC0AC\uC774\uD2B8\uC5D0\uC11C \uC9C1\uC811 \uD655\uC778\uD574\uC8FC\uC138\uC694."]} />]} />]} />, <div className={"grid grid-cols-3 gap-4"} children={[<div className={"col-span-2 space-y-4"} children={[<Card children={[<CardHeader className={"pb-3"} children={<div className={"flex items-center justify-between"} children={[<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<Package className={"h-4 w-4 text-pink-600"} />, "\uC8FC\uBB38 \uC0C1\uD488", s.status === "partially_cancelled" && <Badge variant={"outline"} className={"text-xs text-orange-600 border-orange-300 bg-orange-50"} children={"\uC77C\uBD80 \uCDE8\uC18C"} />]} />, s.status !== "cancelled" && U.size > 0 && <Button size={"sm"} variant={"destructive"} className={"h-7 text-xs gap-1"} onClick={() => $(!0)} children={[<Scissors className={"w-3 h-3"} />, " ", U.size, "\uAC1C \uC0C1\uD488 \uCDE8\uC18C"]} />]} />} />, <CardContent className={"p-0"} children={<div className={"divide-y divide-gray-100"} children={s.items?.map(a => {
    const t = !!a.cancelledAt,
      D = U.has(a.id),
      productLink = a.productId ? {
        href: "/shop/item.php?it_id=" + encodeURIComponent(String(a.productId)),
        target: "_blank",
        rel: "noopener noreferrer",
        title: "\uACE0\uAC1D\uC6A9 \uC0C1\uD488 \uC0C1\uC138\uD398\uC774\uC9C0 \uC5F4\uAE30"
      } : {};
    return <div className={`p-4 flex items-center gap-3 ${t ? "bg-red-50 opacity-70" : D ? "bg-orange-50" : ""}`} children={[s.status !== "cancelled" && <div className={"flex-shrink-0"} children={t ? <button title={"\uCDE8\uC18C \uBCF5\uC6D0"} className={"w-5 h-5 flex items-center justify-center text-gray-400 hover:text-green-600 transition-colors"} onClick={() => Fe.mutate({
      orderId: g,
      itemId: a.id
    })} disabled={Fe.isPending} children={<RotateCcw className={"w-4 h-4"} />} /> : <input type={"checkbox"} checked={D} onChange={() => {
      Ae(l => {
        const n = new Set(l);
        return n.has(a.id) ? n.delete(a.id) : n.add(a.id), n;
      });
    }} className={"w-4 h-4 cursor-pointer accent-red-500"} />} />, jsxRuntime.jsx(a.productId ? "a" : "div", {
      ...productLink,
      className: "w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0",
      children: a.productImageUrl || a.imageUrl ? <img src={a.productImageUrl || a.imageUrl} alt={a.productName} className={"w-full h-full object-contain bg-gray-50"} /> : <div className={"w-full h-full flex items-center justify-center text-gray-400"} children={<Package className={"h-6 w-6"} />} />
    }), <div className={"flex-1 min-w-0"} children={[jsxRuntime.jsx(a.productId ? "a" : "p", {
      ...productLink,
      className: `block font-medium text-gray-900 truncate hover:text-blue-600 hover:underline ${t ? "line-through text-gray-400" : ""}`,
      children: a.productNameJa || a.productName
    }), jsxRuntime.jsx(a.productId ? "a" : "p", {
      ...productLink,
      className: "block text-sm text-gray-500 hover:text-blue-600 hover:underline",
      children: a.productName
    }), a.tierName && <p className={"text-xs text-blue-600 font-medium mt-0.5"} children={["\uC635\uC158: ", a.tierName]} />, <p className={"text-sm text-gray-500"} children={["\uC218\uB7C9: ", a.quantity, "\uAC1C \xD7 ", formatPrice(parseFloat(a.unitPrice))]} />, t && <div className={"mt-1 flex items-center gap-1.5"} children={[<Badge variant={"destructive"} className={"text-[10px] px-1.5 py-0"} children={"\uCDE8\uC18C\uB428"} />, a.cancelledAt && <span className={"text-[10px] text-gray-400"} children={new Date(a.cancelledAt).toLocaleDateString("ko-KR")} />, a.cancelReason && <span className={"text-[10px] text-gray-500 italic"} children={a.cancelReason} />]} />]} />, <div className={"text-right"} children={t ? <p className={"text-sm text-gray-400 line-through"} children={formatPrice(parseFloat(a.subtotal))} /> : <p className={"font-semibold text-gray-900"} children={formatPrice(parseFloat(a.subtotal))} />} />]} key={a.id} />;
  })} />} />, <div className={"p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg"} children={(() => {
    const a = s.items?.reduce((de, ne) => de + parseFloat(ne.subtotal || "0"), 0) || 0,
      t = s.shippingFee ? parseFloat(s.shippingFee) : 0,
      D = s.items?.reduce((de, ne) => de + parseFloat(ne.discountAmount || "0"), 0) || 0,
      l = D > 0 ? D : s.couponDiscount ? parseFloat(s.couponDiscount) : s.couponUsage?.discountAmount ? parseFloat(s.couponUsage.discountAmount) : 0,
      n = s.pointsUsed || 0,
      Xe = a + t - l - n;
    return <jsxRuntime.Fragment children={[<div className={"flex justify-between text-sm text-gray-600 mb-1"} children={[<span children={"\uC0C1\uD488 \uD569\uACC4"} />, <span children={formatPrice(a)} />]} />, <div className={"flex justify-between text-sm text-gray-600 mb-1"} children={[<span children={"\uBC30\uC1A1\uBE44"} />, <span children={formatPrice(t)} />]} />, l > 0 && <div className={"flex justify-between text-sm text-gray-600 mb-1"} children={[<span className={"flex items-center gap-1"} children={["\uD560\uC778\uCFE0\uD3F0", s.couponUsage?.couponCode && <span className={"text-xs bg-pink-100 text-pink-700 px-1.5 py-0.5 rounded font-mono"} children={s.couponUsage.couponCode} />]} />, <span className={"text-red-600"} children={["-", formatPrice(l)]} />]} />, n > 0 && <div className={"flex justify-between text-sm text-gray-600 mb-1"} children={[<span children={"\uD3EC\uC778\uD2B8 \uC0AC\uC6A9"} />, <span className={"text-red-600"} children={["-", formatPrice(n)]} />]} />, <div className={"flex justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-300"} children={[<span children={"\uCD1D \uACB0\uC81C \uAE08\uC561"} />, <span className={"text-pink-600"} children={formatPrice(Xe)} />]} />]} />;
  })()} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<div className={"flex items-center justify-between"} children={[<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<Truck className={"h-4 w-4 text-pink-600"} />, "\uBC30\uC1A1 \uC815\uBCF4"]} />, <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => Se(!W)} children={[<SquarePen className={"h-3.5 w-3.5 mr-1"} />, W ? "\uCDE8\uC18C" : "\uD3B8\uC9D1"]} />]} />} />, <CardContent children={W ? <div className={"space-y-4"} children={[<div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uC6B4\uC1A1\uC0AC"} />, <Select value={o.carrier} onValueChange={a => w({
    ...o,
    carrier: a
  })} children={[<SelectTrigger children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"Japan Post"} children={"Japan Post (\uC77C\uBCF8 \uC6B0\uD3B8)"} />, <SelectItem value={"Yamato"} children={"\uC57C\uB9C8\uD1A0 \uC6B4\uC218"} />, <SelectItem value={"Sagawa"} children={"\uC0AC\uAC00\uC640 \uAE09\uD3B8"} />, <SelectItem value={"DHL"} children={"DHL"} />, <SelectItem value={"FedEx"} children={"FedEx"} />, <SelectItem value={"EMS"} children={"EMS"} />]} />]} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uCD94\uC801\uBC88\uD638"} />, <Input value={o.trackingNumber} onChange={a => w({
    ...o,
    trackingNumber: a.target.value
  })} placeholder={"\uCD94\uC801\uBC88\uD638 \uC785\uB825"} />]} />]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uC608\uC0C1 \uBC30\uB2EC\uC77C"} />, <Input type={"date"} value={o.estimatedDelivery} onChange={a => w({
    ...o,
    estimatedDelivery: a.target.value
  })} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uD604\uC7AC \uC704\uCE58"} />, <Input value={o.currentLocation} onChange={a => w({
    ...o,
    currentLocation: a.target.value
  })} placeholder={"\uC608: \uC11C\uC6B8\uC911\uC559\uC6B0\uCCB4\uAD6D"} />]} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uBC30\uC1A1 \uBA54\uBAA8"} />, <Textarea value={o.notes} onChange={a => w({
    ...o,
    notes: a.target.value
  })} placeholder={"\uBC30\uC1A1 \uAD00\uB828 \uBA54\uBAA8..."} rows={2} />]} />, <Button className={"bg-pink-600 hover:bg-pink-700"} onClick={() => {
    se.mutate({
      orderId: g,
      ...o,
      estimatedDelivery: o.estimatedDelivery || null,
      currentLocation: o.currentLocation || null,
      notes: o.notes || null
    });
  }} disabled={se.isPending} children={[<Save className={"h-4 w-4 mr-1"} />, se.isPending ? "\uC800\uC7A5 \uC911..." : "\uBC30\uC1A1 \uC815\uBCF4 \uC800\uC7A5"]} />]} /> : <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<p className={"text-sm text-gray-500"} children={"\uC6B4\uC1A1\uC0AC"} />, <p className={"font-medium"} children={ze[s.shipment?.carrier || ""] || s.shipment?.carrier || "\uBBF8\uC9C0\uC815"} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uCD94\uC801\uBC88\uD638"} />, <div className={"flex items-center gap-1.5"} children={[<p className={"font-medium font-mono"} children={s.shipment?.trackingNumber || s.trackingNumber || "\uBBF8\uC785\uB825"} />, N && G[b] && <button onClick={() => window.open(G[b](N), "_blank")} className={"text-blue-500 hover:text-blue-700"} title={"\uCD94\uC801 \uC0AC\uC774\uD2B8\uC5D0\uC11C \uD655\uC778"} children={<ExternalLink className={"h-3.5 w-3.5"} />} />]} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uC608\uC0C1 \uBC30\uB2EC\uC77C"} />, <p className={"font-medium"} children={s.shipment?.estimatedDeliveryDate ? new Date(s.shipment.estimatedDeliveryDate).toLocaleDateString("ko-KR") : "\uBBF8\uC815"} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uD604\uC7AC \uC704\uCE58"} />, <p className={"font-medium"} children={s.shipment?.currentLocation || "\uC815\uBCF4 \uC5C6\uC74C"} />]} />, s.shipment?.notes && <div className={"col-span-2"} children={[<p className={"text-sm text-gray-500"} children={"\uBC30\uC1A1 \uBA54\uBAA8"} />, <p className={"font-medium"} children={s.shipment.notes} />]} />]} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<div className={"flex items-center justify-between"} children={[<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<Clock className={"h-4 w-4 text-pink-600"} />, "\uD1B5\uD569 \uBC30\uC1A1 \uD0C0\uC784\uB77C\uC778", f.length > 0 && <span className={"text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"} children={[f.length, "\uAC74"]} />]} />, <div className={"flex items-center gap-2"} children={[<span className={"flex items-center gap-1 text-[10px] text-gray-400"} children={[<span className={"w-2 h-2 rounded-full bg-pink-400 inline-block"} />, " DB", <span className={"w-2 h-2 rounded-full bg-blue-400 inline-block ml-2"} />, " \uC2E4\uC2DC\uAC04"]} />, s.shipment && <Button variant={"outline"} size={"sm"} className={"h-7 text-xs"} onClick={() => L(!0)} children={[<Plus className={"h-3.5 w-3.5 mr-1"} />, "\uC774\uBCA4\uD2B8 \uCD94\uAC00"]} />]} />]} />} />, <CardContent children={f.length > 0 ? <div className={"space-y-0"} children={f.map((a, t) => <div className={"flex gap-4"} children={[<div className={"flex flex-col items-center"} children={[<div className={`w-8 h-8 rounded-full flex items-center justify-center ${t === 0 ? a.source === "live" ? "bg-blue-100 text-blue-600" : "bg-pink-100 text-pink-600" : "bg-gray-100 text-gray-500"}`} children={a.icon} />, t < f.length - 1 && <div className={`w-0.5 h-12 ${a.source === "live" ? "bg-blue-200" : "bg-gray-200"}`} />]} />, <div className={"pb-6 flex-1"} children={[<div className={"flex items-center gap-2"} children={[<p className={"font-medium text-gray-900"} children={a.label} />, <span className={`text-[10px] px-1.5 py-0.5 rounded ${a.source === "live" ? "bg-blue-50 text-blue-600" : "bg-pink-50 text-pink-600"}`} children={a.source === "live" ? "\uC2E4\uC2DC\uAC04" : "DB"} />]} />, a.description && <p className={"text-sm text-gray-600"} children={a.description} />, a.location && <p className={"text-sm text-gray-500 flex items-center gap-1 mt-0.5"} children={[<MapPin className={"h-3 w-3"} />, " ", a.location]} />, <p className={"text-xs text-gray-400 mt-0.5"} children={new Date(a.time).toLocaleString("ko-KR")} />]} />]} key={`${a.source}-${t}`} />)} /> : <div className={"text-center py-8 text-gray-400"} children={[<Clock className={"h-8 w-8 mx-auto mb-2"} />, <p children={"\uBC30\uC1A1 \uC774\uBCA4\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4"} />, !s.shipment && <p className={"text-sm mt-1"} children={"\uBC30\uC1A1 \uC815\uBCF4\uB97C \uBA3C\uC800 \uB4F1\uB85D\uD574\uC8FC\uC138\uC694"} />]} />} />]} />]} />, s.items?.some(a => a.cancelledAt) && <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<CircleX className={"h-4 w-4 text-red-500"} />, "\uCDE8\uC18C \uC774\uB825", <Badge variant={"secondary"} className={"text-xs ml-1"} children={[s.items.filter(a => a.cancelledAt).length, "\uAC74"]} />]} />} />, <CardContent className={"p-0"} children={[<div className={"divide-y divide-gray-100"} children={[...s.items].filter(a => a.cancelledAt).sort((a, t) => new Date(t.cancelledAt).getTime() - new Date(a.cancelledAt).getTime()).map(a => {
    const t = Math.max(0, parseFloat(a.subtotal || "0") - parseFloat(a.discountAmount || "0"));
    return <div className={"p-4 hover:bg-red-50/30 transition-colors"} children={<div className={"flex items-start gap-3"} children={[a.productImageUrl ? <img src={a.productImageUrl} alt={a.productNameJa || a.productName} className={"w-10 h-10 object-contain rounded border border-gray-200 flex-shrink-0 bg-gray-50"} /> : <div className={"w-10 h-10 bg-gray-100 rounded border border-gray-200 flex items-center justify-center flex-shrink-0"} children={<Package className={"h-4 w-4 text-gray-400"} />} />, <div className={"flex-1 min-w-0"} children={[<p className={"text-sm font-medium text-gray-800 truncate"} children={a.productNameJa || a.productName} />, a.productNameJa && a.productName && a.productNameJa !== a.productName && <p className={"text-xs text-gray-500 truncate"} children={a.productName} />, <p className={"text-xs text-gray-500 mt-0.5"} children={["\uC218\uB7C9: ", a.quantity, "\uAC1C"]} />, <div className={"mt-2 space-y-1"} children={[<div className={"flex items-center gap-1.5 text-xs text-gray-500"} children={[<Clock className={"h-3 w-3 flex-shrink-0"} />, <span className={"font-medium text-gray-600"} children={"\uCDE8\uC18C \uC77C\uC2DC:"} />, <span children={new Date(a.cancelledAt).toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    })} />]} />, a.cancelReason && <div className={"flex items-start gap-1.5 text-xs text-gray-500"} children={[<FileText className={"h-3 w-3 flex-shrink-0 mt-0.5"} />, <span className={"font-medium text-gray-600"} children={"\uCDE8\uC18C \uC0AC\uC720:"} />, <span className={"text-gray-700"} children={a.cancelReason} />]} />]} />]} />, <div className={"text-right flex-shrink-0"} children={[<p className={"text-xs text-gray-400 line-through"} children={formatPrice(parseFloat(a.subtotal || "0"))} />, <p className={"text-sm font-semibold text-red-600"} children={["-", formatPrice(t)]} />, <p className={"text-[10px] text-gray-400 mt-0.5"} children={"\uD658\uBD88 \uAE08\uC561"} />]} />]} />} key={a.id} />;
  })} />, (() => {
    const a = s.items.filter(l => l.cancelledAt),
      t = a.reduce((l, n) => l + Math.max(0, parseFloat(n.subtotal || "0") - parseFloat(n.discountAmount || "0")), 0),
      D = a.reduce((l, n) => l + parseFloat(n.subtotal || "0"), 0);
    return <div className={"p-4 border-t border-red-100 bg-red-50/50 rounded-b-lg"} children={[<div className={"flex justify-between text-sm text-gray-500 mb-1"} children={[<span children={"\uCDE8\uC18C \uC0C1\uD488 \uC6D0\uAC00 \uD569\uACC4"} />, <span className={"line-through"} children={formatPrice(D)} />]} />, <div className={"flex justify-between font-bold text-base"} children={[<span className={"text-gray-800"} children={"\uCD1D \uD658\uBD88 \uAE08\uC561"} />, <span className={"text-red-600"} children={["-", formatPrice(t)]} />]} />]} />;
  })()]} />]} />, <div className={"space-y-4"} children={[<Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<User className={"h-4 w-4 text-pink-600"} />, "\uC8FC\uBB38\uC790 \uC815\uBCF4"]} />} />, <CardContent className={"space-y-3"} children={s.customer ? <jsxRuntime.Fragment children={[<div className={"flex items-center gap-2"} children={[<User className={"h-4 w-4 text-gray-400"} />, jsxRuntime.jsx(s.customer.memberNo ? "a" : "span", {
    href: s.customer.memberNo ? "/admin/customers/" + encodeURIComponent(String(s.customer.memberNo)) : void 0,
    title: s.customer.memberNo ? "\uD68C\uC6D0 \uC0C1\uC138\uC815\uBCF4 \uBCF4\uAE30" : void 0,
    className: s.customer.memberNo ? "inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 focus-visible:outline focus-visible:outline-2" : "text-sm",
    children: s.customer.name
  })]} />, <div className={"flex items-center gap-2"} children={[<Mail className={"h-4 w-4 text-gray-400"} />, <span className={"text-sm"} children={s.customer.email} />]} />, s.customer.phone && <div className={"flex items-center gap-2"} children={[<Phone className={"h-4 w-4 text-gray-400"} />, <span className={"text-sm"} children={s.customer.phone} />]} />, <div className={"flex items-center gap-2"} children={<span className={"text-xs text-gray-400"} children={["ID: ", s.customer.id]} />} />]} /> : <p className={"text-sm text-gray-400"} children={"\uC8FC\uBB38\uC790 \uC815\uBCF4 \uC5C6\uC74C"} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<MapPin className={"h-4 w-4 text-pink-600"} />, "\uBC30\uC1A1\uC9C0 \uC815\uBCF4"]} />} />, <CardContent className={"space-y-2"} children={[<div children={[<p className={"text-sm text-gray-500"} children={"\uC218\uCDE8\uC778"} />, <p className={"font-medium"} children={s.shippingName} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uC804\uD654\uBC88\uD638"} />, <p className={"font-medium"} children={s.shippingPhone || "\uBBF8\uC785\uB825"} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uC6B0\uD3B8\uBC88\uD638"} />, <p className={"font-medium"} children={s.shippingPostalCode || "\uBBF8\uC785\uB825"} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uC8FC\uC18C"} />, <p className={"font-medium"} children={s.shippingAddress} />]} />]} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<CreditCard className={"h-4 w-4 text-pink-600"} />, "\uACB0\uC81C \uC815\uBCF4"]} />} />, <CardContent className={"space-y-2"} children={[<div children={[<p className={"text-sm text-gray-500"} children={"\uACB0\uC81C \uBC29\uC2DD"} />, <p className={"font-medium"} children={s.paymentMethod === "bank_transfer" ? "\uBB34\uD1B5\uC7A5 \uC1A1\uAE08" : s.paymentMethod || "Stripe"} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uACB0\uC81C \uC0C1\uD0DC"} />, <div className={"flex items-center gap-2"} children={<span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${s.paymentStatus === "paid" ? "bg-green-100 text-green-800" : s.paymentStatus === "pending" ? "bg-yellow-100 text-yellow-800" : s.paymentStatus === "failed" ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800"}`} children={s.paymentStatus === "paid" ? "\u2713 \uACB0\uC81C \uC644\uB8CC" : s.paymentStatus === "pending" ? "\u23F3 \uC785\uAE08 \uB300\uAE30" : s.paymentStatus === "failed" ? "\u2715 \uACB0\uC81C \uC2E4\uD328" : s.paymentStatus || "\uC644\uB8CC"} />} />]} />, s.paymentMethod === "bank_transfer" && <div className={"mt-3 pt-3 border-t border-gray-100"} children={s.bankTransferConfirmedAt ? <div className={"space-y-2"} children={[<div className={"flex items-center gap-2 p-2 bg-green-50 border border-green-200 rounded-lg"} children={[<CircleCheck className={"h-4 w-4 text-green-600 flex-shrink-0"} />, <div className={"flex-1"} children={[<p className={"text-xs font-semibold text-green-800"} children={"\uC785\uAE08 \uD655\uC778 \uC644\uB8CC"} />, <p className={"text-xs text-green-600"} children={new Date(s.bankTransferConfirmedAt).toLocaleString("ko-KR")} />]} />]} />, <Button variant={"outline"} size={"sm"} className={"w-full text-red-600 border-red-200 hover:bg-red-50"} onClick={() => {
    confirm("\uC785\uAE08 \uD655\uC778\uC744 \uCDE8\uC18C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC8FC\uBB38 \uC0C1\uD0DC\uAC00 '\uC8FC\uBB38 \uC811\uC218'\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4.") && re.mutate({
      orderId: s.id
    });
  }} disabled={re.isPending} children={[re.isPending ? <LoaderCircle className={"h-4 w-4 animate-spin"} /> : <CircleX className={"h-4 w-4"} />, "\uC785\uAE08 \uD655\uC778 \uCDE8\uC18C"]} />]} /> : <div className={"space-y-2"} children={[<div className={"flex items-center gap-2 p-2 bg-amber-50 border border-amber-200 rounded-lg"} children={[<CircleAlert className={"h-4 w-4 text-amber-600 flex-shrink-0"} />, <p className={"text-xs text-amber-700"} children={"\uC785\uAE08 \uD655\uC778 \uB300\uAE30 \uC911. \uC785\uAE08 \uD655\uC778 \uD6C4 \uC544\uB798 \uBC84\uD2BC\uC744 \uD074\uB9AD\uD558\uC138\uC694."} />]} />, <Button size={"sm"} className={"w-full bg-green-600 hover:bg-green-700 text-white"} onClick={() => {
    confirm("\uC785\uAE08\uC744 \uD655\uC778\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC8FC\uBB38 \uC0C1\uD0DC\uAC00 '\uC8FC\uBB38 \uD655\uC815'\uC73C\uB85C \uBCC0\uACBD\uB429\uB2C8\uB2E4.") && le.mutate({
      orderId: s.id
    });
  }} disabled={le.isPending} children={[le.isPending ? <LoaderCircle className={"h-4 w-4 animate-spin"} /> : <CircleCheck className={"h-4 w-4"} />, "\uC785\uAE08 \uD655\uC778 \uC644\uB8CC"]} />]} />} />, s.stripePaymentId && <div children={[<p className={"text-sm text-gray-500"} children={"Stripe ID"} />, <p className={"font-medium font-mono text-xs break-all"} children={s.stripePaymentId} />]} />, s.couponUsage && <div children={[<p className={"text-sm text-gray-500"} children={"\uD560\uC778\uCFE0\uD3F0"} />, <div className={"flex items-center gap-2"} children={[<span className={"text-xs bg-pink-100 text-pink-700 px-1.5 py-0.5 rounded font-mono"} children={s.couponUsage.couponCode} />, <span className={"text-sm text-gray-600"} children={s.couponUsage.couponNameJa} />]} />, <p className={"font-medium text-red-600 mt-0.5"} children={["-", formatPrice(parseFloat(s.couponUsage.discountAmount))]} />]} />, !s.couponUsage && parseFloat(s.couponDiscount || "0") > 0 && <div children={[<p className={"text-sm text-gray-500"} children={"\uD560\uC778\uCFE0\uD3F0"} />, <p className={"font-medium text-red-600"} children={["-", formatPrice(parseFloat(s.couponDiscount))]} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uD3EC\uC778\uD2B8 \uC0AC\uC6A9"} />, <p className={"font-medium"} children={[s.pointsUsed || 0, "P ", s.pointsUsed > 0 && <span className={"text-red-600 text-sm"} children={["(-", formatPrice(s.pointsUsed || 0), ")"]} />]} />]} />, <div children={[<p className={"text-sm text-gray-500"} children={"\uD3EC\uC778\uD2B8 \uC801\uB9BD"} />, <p className={"font-medium text-green-600"} children={["+", s.pointsEarned || 0, "P"]} />]} />]} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<div className={"flex items-center justify-between"} children={[<CardTitle className={"text-sm flex items-center gap-1.5"} children={[<FileText className={"h-4 w-4 text-pink-600"} />, "\uAD00\uB9AC\uC790 \uBA54\uBAA8"]} />, Ce ? <div className={"flex gap-1"} children={[<Button size={"sm"} className={"bg-pink-600 hover:bg-pink-700 h-7 px-2 text-xs"} onClick={() => ae.mutate({
    orderId: g,
    notes: X
  })} disabled={ae.isPending} children={[<Save className={"h-3 w-3 mr-1"} />, "\uC800\uC7A5"]} />, <Button size={"sm"} variant={"outline"} className={"h-7 px-2 text-xs"} onClick={() => {
    S(!1), A(s.adminNotes || "");
  }} children={"\uCDE8\uC18C"} />]} /> : <Button variant={"ghost"} size={"sm"} className={"h-7 px-2 text-xs text-gray-500 hover:text-pink-600"} onClick={() => S(!0)} children={[<SquarePen className={"h-3 w-3 mr-1"} />, "\uD3B8\uC9D1"]} />]} />} />, <CardContent children={Ce ? <div className={"space-y-2"} children={[<Textarea value={X} onChange={a => A(a.target.value)} onKeyDown={a => {
    a.key === "Enter" && a.ctrlKey && (a.preventDefault(), ae.mutate({
      orderId: g,
      notes: X
    })), a.key === "Escape" && (S(!1), A(s.adminNotes || ""));
  }} placeholder={"\uAD00\uB9AC\uC790 \uBA54\uBAA8\uB97C \uC785\uB825\uD558\uC138\uC694... (Ctrl+Enter \uC800\uC7A5, Esc \uCDE8\uC18C)"} rows={4} autoFocus={!0} className={"resize-none focus:ring-2 focus:ring-pink-300"} />, <p className={"text-xs text-gray-400"} children={"Ctrl+Enter\uB85C \uC800\uC7A5 \xB7 Esc\uB85C \uCDE8\uC18C"} />]} /> : <div className={"group cursor-pointer rounded-md p-2 -m-2 hover:bg-pink-50 transition-colors"} onClick={() => S(!0)} title={"\uD074\uB9AD\uD558\uC5EC \uBA54\uBAA8 \uD3B8\uC9D1"} children={s.adminNotes ? <p className={"text-sm text-gray-700 whitespace-pre-wrap"} children={s.adminNotes} /> : <p className={"text-sm text-gray-400 italic flex items-center gap-1"} children={[<SquarePen className={"h-3 w-3"} />, "\uD074\uB9AD\uD558\uC5EC \uBA54\uBAA8 \uCD94\uAC00..."]} />} />} />]} />]} />]} />]} />, <Dialog open={Ge} onOpenChange={M} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={<DialogTitle children={"\uC8FC\uBB38 \uC0C1\uD0DC \uBCC0\uACBD"} />} />, <div className={"space-y-4"} children={<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uC0C8 \uC0C1\uD0DC"} />, <Select value={Ee} onValueChange={Pe} children={[<SelectTrigger children={<SelectValue />} />, <SelectContent children={[<SelectItem value={"pending"} children={"\uC785\uAE08\uC804"} />, <SelectItem value={"paid"} children={"\uACB0\uC81C\uC644\uB8CC"} />, <SelectItem value={"confirmed"} children={"\uC0C1\uD488\uC900\uBE44\uC911"} />, <SelectItem value={"shipped"} children={"\uBC30\uC1A1\uC911"} />, <SelectItem value={"delivered"} children={"\uBC30\uC1A1\uC644\uB8CC"} />, <SelectItem value={"cancelled"} children={"\uCDE8\uC18C"} />]} />]} />]} />} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => M(!1)} children={"\uCDE8\uC18C"} />, <Button className={"bg-pink-600 hover:bg-pink-700"} onClick={() => ee.mutate({
    orderId: g,
    status: Ee
  })} disabled={ee.isPending} children={ee.isPending ? "\uBCC0\uACBD \uC911..." : "\uC0C1\uD0DC \uBCC0\uACBD"} />]} />]} />} />, <Dialog open={qe} onOpenChange={L} children={<DialogContent className={"max-w-md"} children={[<DialogHeader children={<DialogTitle children={"\uBC30\uC1A1 \uC774\uBCA4\uD2B8 \uCD94\uAC00"} />} />, <div className={"space-y-4"} children={[<div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uC774\uBCA4\uD2B8 \uC720\uD615"} />, <Select value={h.status} onValueChange={a => F({
    ...h,
    status: a
  })} children={[<SelectTrigger children={<SelectValue placeholder={"\uC774\uBCA4\uD2B8 \uC720\uD615 \uC120\uD0DD"} />} />, <SelectContent children={[<SelectItem value={"order_placed"} children={"\uC8FC\uBB38 \uC811\uC218"} />, <SelectItem value={"payment_confirmed"} children={"\uACB0\uC81C \uD655\uC778"} />, <SelectItem value={"processing"} children={"\uCC98\uB9AC \uC911"} />, <SelectItem value={"picked_up"} children={"\uC9D1\uD558 \uC644\uB8CC"} />, <SelectItem value={"departed"} children={"\uBC1C\uC1A1 \uC644\uB8CC"} />, <SelectItem value={"in_transit"} children={"\uBC30\uC1A1 \uC911"} />, <SelectItem value={"out_for_delivery"} children={"\uBC30\uB2EC \uC608\uC815"} />, <SelectItem value={"delivered"} children={"\uBC30\uB2EC \uC644\uB8CC"} />, <SelectItem value={"failed"} children={"\uBC30\uB2EC \uC2E4\uD328"} />, <SelectItem value={"returned"} children={"\uBC18\uC1A1 \uC911"} />]} />]} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uC704\uCE58 (\uC120\uD0DD)"} />, <Input value={h.location} onChange={a => F({
    ...h,
    location: a.target.value
  })} placeholder={"\uC608: \uC11C\uC6B8\uC911\uC559\uC6B0\uCCB4\uAD6D"} />]} />, <div children={[<label className={"block text-sm font-medium text-gray-700 mb-1"} children={"\uC124\uBA85"} />, <Input value={h.description} onChange={a => F({
    ...h,
    description: a.target.value
  })} placeholder={"\uC774\uBCA4\uD2B8 \uC124\uBA85 \uC785\uB825"} />]} />]} />, <DialogFooter children={[<Button variant={"outline"} onClick={() => L(!1)} children={"\uCDE8\uC18C"} />, <Button className={"bg-pink-600 hover:bg-pink-700"} onClick={() => {
    if (!h.status || !h.description) {
      toast.error("\uC774\uBCA4\uD2B8 \uC720\uD615\uACFC \uC124\uBA85\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694");
      return;
    }
    te.mutate({
      orderId: g,
      status: h.status,
      location: h.location || null,
      description: h.description
    });
  }} disabled={te.isPending} children={te.isPending ? "\uCD94\uAC00 \uC911..." : "\uC774\uBCA4\uD2B8 \uCD94\uAC00"} />]} />]} />} />, (() => {
    const a = (s.items || []).filter(l => U.has(l.id)),
      t = a.reduce((l, n) => l + Number(n.subtotal || 0) - Number(n.discountAmount || 0), 0),
      D = a.length === (s.items || []).filter(l => !l.cancelledAt).length;
    return <Dialog open={We} onOpenChange={l => {
      l || ($(!1), R(""));
    }} children={<DialogContent className={"max-w-lg"} children={[<DialogHeader children={<DialogTitle className={"text-base flex items-center gap-2"} children={[<Scissors className={"w-4 h-4 text-red-500"} />, "\uC0C1\uD488 \uCDE8\uC18C \uD655\uC778"]} />} />, <div className={"py-3 space-y-4"} children={[<div className={"border rounded-lg overflow-hidden"} children={[<div className={"bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 border-b"} children={["\uCDE8\uC18C \uB300\uC0C1 \uC0C1\uD488 (", a.length, "\uAC1C)"]} />, <div className={"divide-y max-h-48 overflow-y-auto"} children={a.map(l => <div className={"px-3 py-2 flex items-center justify-between text-xs"} children={[<div children={[<div className={"font-medium"} children={l.productName || "-"} />, l.tierName && <div className={"text-gray-400"} children={l.tierName} />, <div className={"text-gray-500"} children={["\uC218\uB7C9: ", l.quantity, " \xD7 ", formatPrice(Number(l.unitPrice || 0))]} />]} />, <div className={"text-right"} children={[<div className={"text-gray-500 line-through text-[10px]"} children={formatPrice(Number(l.subtotal || 0))} />, Number(l.discountAmount || 0) > 0 && <div className={"text-red-500 text-[10px]"} children={["-", formatPrice(Number(l.discountAmount))]} />, <div className={"font-semibold text-blue-700"} children={formatPrice(Number(l.subtotal || 0) - Number(l.discountAmount || 0))} />]} />]} key={l.id} />)} />]} />, <div className={"bg-blue-50 border border-blue-200 rounded-lg px-4 py-3"} children={[<div className={"flex items-center justify-between"} children={[<span className={"text-sm font-medium text-blue-800"} children={"\uC608\uC0C1 \uD658\uBD88 \uAE08\uC561"} />, <span className={"text-lg font-bold text-blue-700"} children={formatPrice(t)} />]} />, D && <div className={"text-xs text-orange-600 mt-1 flex items-center gap-1"} children={[<TriangleAlert className={"w-3 h-3"} />, "\uC804\uCCB4 \uC0C1\uD488 \uCDE8\uC18C \uC2DC \uC8FC\uBB38\uC774 \uCDE8\uC18C \uC0C1\uD0DC\uB85C \uBCC0\uACBD\uB429\uB2C8\uB2E4."]} />, s.paymentMethod === "stripe" && <div className={"text-xs text-blue-600 mt-1"} children={"Stripe\uB97C \uD1B5\uD574 \uC790\uB3D9 \uD658\uBD88 \uCC98\uB9AC\uB429\uB2C8\uB2E4."} />, s.paymentMethod === "bank_transfer" && <div className={"text-xs text-blue-600 mt-1"} children={"\uBB34\uD1B5\uC7A5 \uC785\uAE08 \uC8FC\uBB38\uC740 \uC218\uB3D9 \uD658\uBD88\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."} />]} />, <div className={"space-y-1.5"} children={[<Label className={"text-xs font-medium"} children={"\uCDE8\uC18C \uC0AC\uC720 (\uC120\uD0DD)"} />, <Textarea placeholder={"\uCDE8\uC18C \uC0AC\uC720\uB97C \uC785\uB825\uD558\uC138\uC694..."} value={Le} onChange={l => R(l.target.value)} className={"text-sm h-20 resize-none"} />]} />]} />, <DialogFooter className={"gap-2"} children={[<Button variant={"outline"} size={"sm"} onClick={() => {
      $(!1), R("");
    }} disabled={z.isPending} children={"\uB2EB\uAE30"} />, <Button size={"sm"} variant={"destructive"} className={"gap-1"} disabled={z.isPending || a.length === 0} onClick={() => {
      z.mutate({
        orderId: g,
        itemIds: a.map(l => l.id),
        cancelReason: Le || void 0,
        refundAmount: t > 0 ? t : void 0
      });
    }} children={z.isPending ? <jsxRuntime.Fragment children={[<RefreshCw className={"w-3 h-3 animate-spin"} />, " \uCC98\uB9AC \uC911..."]} /> : <jsxRuntime.Fragment children={[<Scissors className={"w-3 h-3"} />, " ", a.length, "\uAC1C \uC0C1\uD488 \uCDE8\uC18C \uD655\uC778"]} />} />]} />]} />} />;
  })()]} />;
}
export default AdminOrderDetail;
