// November production behavior recovered into buildable source.
import { Send } from "lucide-react";
import { FileText } from "lucide-react";
import { ChevronsRight } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { ChevronsLeft } from "lucide-react";
import { TrendingDown } from "lucide-react";
import { House } from "lucide-react";
import { MapPin } from "lucide-react";
import { Cell } from "recharts";
import { Pie } from "recharts";
import { PieChart } from "recharts";
import { ChartPie } from "lucide-react";
import { Line } from "recharts";
import { Legend } from "recharts";
import { Tooltip } from "recharts";
import { YAxis } from "recharts";
import { XAxis } from "recharts";
import { CartesianGrid } from "recharts";
import { LineChart } from "recharts";
import { ResponsiveContainer } from "recharts";
import { TrendingUp } from "lucide-react";
import { Clock } from "lucide-react";
import { UserPlus } from "lucide-react";
import { Star } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { Package } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { SquarePen } from "lucide-react";
import { formatPrice } from "@shared/utils/formatPrice";
import { Globe } from "lucide-react";
import { Calendar } from "lucide-react";
import { Phone } from "lucide-react";
import { Crown } from "lucide-react";
import { Trash2 } from "lucide-react";
import { User } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Mail } from "lucide-react";
import { Coins } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Gift } from "lucide-react";
import { DialogTrigger } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useRoute } from "wouter";
const Oa = {
  BRONZE: "#b45309",
  SILVER: "#6b7280",
  GOLD: "#ca8a04",
  PLATINUM: "#7c3aed",
  DIAMOND: "#dc2626"
};
function CustomerDetail() {
  const [, xe] = useRoute("/admin/customers/:id"),
    s = xe?.id ? parseInt(xe.id) : 0,
    [N, f] = React.useState(""),
    [R, H] = React.useState(null),
    [Qe, ge] = React.useState(!1),
    [We, pe] = React.useState(!1),
    [G, ue] = React.useState(""),
    [he, Be] = React.useState("percentage"),
    [Q, Ce] = React.useState(""),
    [W, De] = React.useState(""),
    [B, je] = React.useState(""),
    [Fe, be] = React.useState(!1),
    [F, ye] = React.useState(""),
    [_, Ne] = React.useState(""),
    [d, D] = React.useState({
      nameKatakana: "",
      email: "",
      phone: ""
    }),
    [_e, V] = React.useState(!1),
    [fe, A] = React.useState(""),
    [Ve, Z] = React.useState(!1),
    [ve, I] = React.useState(!1),
    x = trpc.useUtils(),
    Ze = trpc.admin.createCustomerNote.useMutation({
      onSuccess: () => {
        x.admin.customerDetail.invalidate({
          userId: s
        }), f(""), toast.success("\uBA54\uBAA8\uAC00 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      }
    }),
    qe = trpc.admin.updateCustomerNote.useMutation({
      onSuccess: () => {
        x.admin.customerDetail.invalidate({
          userId: s
        }), H(null), f(""), toast.success("\uBA54\uBAA8\uAC00 \uC218\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      }
    }),
    Xe = trpc.admin.deleteCustomerNote.useMutation({
      onSuccess: () => {
        x.admin.customerDetail.invalidate({
          userId: s
        }), toast.success("\uBA54\uBAA8\uAC00 \uC0AD\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      }
    }),
    Ye = trpc.admin.issueCouponToCustomer.useMutation({
      onSuccess: () => {
        ge(!1), ue(""), Ce(""), toast.success("\uCFE0\uD3F0\uC774 \uBC1C\uAE09\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      }
    }),
    Je = trpc.admin.awardPointsToCustomer.useMutation({
      onSuccess: () => {
        pe(!1), De(""), je(""), x.admin.customerDetail.invalidate({
          userId: s
        }), x.point.adminGetHistory.invalidate({
          userId: s
        }), toast.success("\uD3EC\uC778\uD2B8\uAC00 \uC9C0\uAE09\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      }
    }),
    we = trpc.membership.tiers.setUserTier.useMutation({
      onSuccess: () => {
        x.membership.getUserTier.invalidate({
          userId: s
        }), x.admin.customerDetail.invalidate({
          userId: s
        }), v.refetch(), toast.success("\uB4F1\uAE09\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      },
      onError: () => toast.error("\uB4F1\uAE09 \uBCC0\uACBD\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.")
    }),
    q = trpc.admin.sendEmailToCustomer.useMutation({
      onSuccess: () => {
        be(!1), ye(""), Ne(""), toast.success("\uC774\uBA54\uC77C\uC774 \uBC1C\uC1A1\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      },
      onError: a => toast.error(a.message || "\uC774\uBA54\uC77C \uBC1C\uC1A1\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.")
    }),
    X = trpc.admin.updateCustomerProfile.useMutation({
      onSuccess: () => {
        x.admin.customerDetail.invalidate({
          userId: s
        }), x.admin.users.invalidate(), toast.success("\uD68C\uC6D0\uC815\uBCF4\uAC00 \uC218\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      },
      onError: a => toast.error(a.message || "\uC218\uC815\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.")
    }),
    Y = trpc.admin.withdrawUser.useMutation({
      onSuccess: () => {
        V(!1), A(""), x.admin.customerDetail.invalidate({
          userId: s
        }), toast.success("\uD0C8\uD1F4 \uCC98\uB9AC\uAC00 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      },
      onError: a => toast.error(a.message || "\uD0C8\uD1F4 \uCC98\uB9AC\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.")
    }),
    J = trpc.admin.restoreUser.useMutation({
      onSuccess: () => {
        Z(!1), I(!1), x.admin.customerDetail.invalidate({
          userId: s
        }), toast.success("\uD0C8\uD1F4\uAC00 \uBCF5\uC6D0\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      },
      onError: a => toast.error(a.message || "\uBCF5\uC6D0\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.")
    }),
    {
      data: ke
    } = trpc.membership.tiers.list.useQuery(),
    {
      data: j,
      isLoading: ea
    } = trpc.admin.customerDetail.useQuery({
      userId: s
    }, {
      enabled: s > 0
    }),
    {
      data: h
    } = trpc.membership.getUserTier.useQuery({
      userId: s
    }, {
      enabled: s > 0
    }),
    {
      data: ee
    } = trpc.membership.loginHistory.getByUser.useQuery({
      userId: s,
      limit: 20
    }, {
      enabled: s > 0
    }),
    {
      data: b
    } = trpc.membership.getUserReferrals.useQuery({
      userId: s
    }, {
      enabled: s > 0
    }),
    v = trpc.membership.tiers.getTierHistory.useQuery({
      userId: s
    }, {
      enabled: s > 0
    }),
    {
      data: $
    } = trpc.admin.getCustomerAddresses.useQuery({
      userId: s
    }, {
      enabled: s > 0
    }),
    [Se, w] = React.useState(0),
    T = 10,
    {
      data: y
    } = trpc.point.adminGetHistory.useQuery({
      userId: s,
      limit: T,
      offset: Se * T
    }, {
      enabled: s > 0
    });
  React.useEffect(() => {
    if (j?.customer) {
      const a = j.customer;
      D({
        nameKatakana: a.nameKatakana || a.nameKanji || "",
        email: a.email || "",
        phone: a.phone || ""
      });
    }
  }, [j]);
  const aa = () => {
      N.trim() && (R ? qe.mutate({
        id: R,
        note: N
      }) : Ze.mutate({
        customerId: s,
        note: N
      }));
    },
    ta = a => {
      H(a.id), f(a.note);
    },
    sa = a => {
      confirm("\uC774 \uBA54\uBAA8\uB97C \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") && Xe.mutate({
        id: a
      });
    },
    la = () => {
      !G.trim() || !Q || Ye.mutate({
        customerId: s,
        code: G,
        discountType: he,
        discountValue: parseFloat(Q)
      });
    },
    ia = () => {
      !W || !B.trim() || Je.mutate({
        customerId: s,
        points: parseInt(W),
        description: B
      });
    };
  if (ea) return <AdminLayout children={<div className={"flex items-center justify-center py-20"} children={<div className={"animate-spin rounded-full h-8 w-8 border-2 border-pink-500 border-t-transparent"} />} />} />;
  if (!j) return <AdminLayout children={<div className={"text-center py-20"} children={[<p className={"text-sm text-gray-500 mb-4"} children={"\uACE0\uAC1D\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."} />, <Link href={"/admin/customers"} children={<Button size={"sm"} children={"\uACE0\uAC1D \uBAA9\uB85D\uC73C\uB85C"} />} />]} />} />;
  const {
      customer: l,
      orders: ae,
      inquiries: te,
      reviews: se,
      stats: O,
      analytics: C,
      notes: E
    } = j,
    le = h?.tierName || "",
    Ke = Oa[le] || "#6b7280",
    ra = C?.monthlyPurchases?.map(a => ({
      month: a.month,
      "\uC8FC\uBB38 \uC218": a.count,
      구매액: Math.round(Number(a.total))
    })) || [],
    Pe = C?.preferredCategories?.map(a => ({
      name: a.categoryName,
      value: a.count
    })) || [],
    Le = ["#ec4899", "#8b5cf6", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
    ca = {
      pending: "bg-yellow-50 text-yellow-700 border border-yellow-200",
      processing: "bg-blue-50 text-blue-700 border border-blue-200",
      shipped: "bg-purple-50 text-purple-700 border border-purple-200",
      delivered: "bg-green-50 text-green-700 border border-green-200",
      cancelled: "bg-red-50 text-red-700 border border-red-200"
    },
    na = {
      pending: "\uBCF4\uB958 \uC911",
      processing: "\uC900\uBE44 \uC911",
      shipped: "\uBC30\uC1A1 \uC911",
      delivered: "\uBC30\uC1A1\uC644\uB8CC",
      cancelled: "\uCDE8\uC18C"
    },
    da = {
      pending: "bg-yellow-50 text-yellow-700 border border-yellow-200",
      answered: "bg-green-50 text-green-700 border border-green-200",
      closed: "bg-gray-50 text-gray-600 border border-gray-200"
    },
    oa = {
      pending: "\uBBF8\uB2F5\uBCC0",
      answered: "\uB2F5\uBCC0\uC644\uB8CC",
      closed: "\uC885\uB8CC"
    };
  return <AdminLayout children={<div className={"space-y-4"} children={[<div className={"flex items-center justify-between border-b border-gray-200 pb-4"} children={[<div className={"flex items-center gap-3"} children={[<Link href={"/admin/customers"} children={<button className={"flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800 transition-colors"} children={[<ArrowLeft className={"w-3.5 h-3.5"} />, "\uACE0\uAC1D \uBAA9\uB85D"]} />} />, <span className={"text-gray-300"} children={"|"} />, <h1 className={"text-sm font-bold text-gray-800"} children={"\uACE0\uAC1D \uC0C1\uC138 \uC815\uBCF4"} />]} />, <div className={"flex gap-2"} children={[<Dialog open={Qe} onOpenChange={ge} children={[<DialogTrigger asChild={!0} children={<button className={"flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"} children={[<Gift className={"w-3.5 h-3.5"} />, " \uCFE0\uD3F0 \uBC1C\uAE09"]} />} />, <DialogContent children={[<DialogHeader children={<DialogTitle children={"\uCFE0\uD3F0 \uBC1C\uAE09"} />} />, <div className={"space-y-4"} children={[<div children={[<Label children={"\uCFE0\uD3F0 \uCF54\uB4DC"} />, <Input value={G} onChange={a => ue(a.target.value)} placeholder={"WELCOME10"} />]} />, <div children={[<Label children={"\uD560\uC778 \uC720\uD615"} />, <select className={"w-full border rounded-md p-2 text-sm mt-1"} value={he} onChange={a => Be(a.target.value)} children={[<option value={"percentage"} children={"\uD37C\uC13C\uD2B8 (%)"} />, <option value={"fixed"} children={"\uACE0\uC815 \uAE08\uC561 (\uC6D0)"} />]} />]} />, <div children={[<Label children={"\uD560\uC778 \uAC12"} />, <Input type={"number"} value={Q} onChange={a => Ce(a.target.value)} placeholder={"10"} />]} />, <Button onClick={la} className={"w-full bg-pink-600 hover:bg-pink-700"} children={"\uBC1C\uAE09"} />]} />]} />]} />, <Dialog open={We} onOpenChange={pe} children={[<DialogTrigger asChild={!0} children={<button className={"flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"} children={[<Coins className={"w-3.5 h-3.5"} />, " \uD3EC\uC778\uD2B8 \uC9C0\uAE09"]} />} />, <DialogContent children={[<DialogHeader children={<DialogTitle children={"\uD3EC\uC778\uD2B8 \uC9C0\uAE09"} />} />, <div className={"space-y-4"} children={[<div children={[<Label children={"\uD3EC\uC778\uD2B8"} />, <Input type={"number"} value={W} onChange={a => De(a.target.value)} placeholder={"1000"} />]} />, <div children={[<Label children={"\uC0AC\uC720"} />, <Input value={B} onChange={a => je(a.target.value)} placeholder={"\uC774\uBCA4\uD2B8 \uBCF4\uC0C1"} />]} />, <Button onClick={ia} className={"w-full bg-pink-600 hover:bg-pink-700"} children={"\uC9C0\uAE09"} />]} />]} />]} />, <Dialog open={Fe} onOpenChange={be} children={[<DialogTrigger asChild={!0} children={<button className={"flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"} children={[<Mail className={"w-3.5 h-3.5"} />, " \uC774\uBA54\uC77C \uBC1C\uC1A1"]} />} />, <DialogContent children={[<DialogHeader children={<DialogTitle children={"\uACE0\uAC1D\uC5D0\uAC8C \uC774\uBA54\uC77C \uBC1C\uC1A1"} />} />, <div className={"space-y-4"} children={[<div children={[<Label children={"\uBC1B\uB294 \uC0AC\uB78C"} />, <Input value={l?.email || ""} disabled={!0} className={"bg-gray-50"} />]} />, <div children={[<Label children={"\uC81C\uBAA9"} />, <Input value={F} onChange={a => ye(a.target.value)} placeholder={"\uC774\uBA54\uC77C \uC81C\uBAA9"} />]} />, <div children={[<Label children={"\uB0B4\uC6A9"} />, <Textarea value={_} onChange={a => Ne(a.target.value)} placeholder={"\uC774\uBA54\uC77C \uB0B4\uC6A9..."} className={"min-h-[120px]"} />]} />, <Button onClick={() => q.mutate({
    customerId: s,
    subject: F,
    content: _
  })} disabled={!F.trim() || !_.trim() || q.isPending} className={"w-full bg-pink-600 hover:bg-pink-700"} children={q.isPending ? "\uBC1C\uC1A1 \uC911..." : "\uC774\uBA54\uC77C \uBC1C\uC1A1"} />]} />]} />]} />, l.isWithdrawn ? <Dialog open={Ve} onOpenChange={a => {
    Z(a), a || I(!1);
  }} children={[<DialogTrigger asChild={!0} children={<button className={"flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"} children={[<User className={"w-3.5 h-3.5"} />, " \uD0C8\uD1F4 \uBCF5\uC6D0"]} />} />, <DialogContent children={[<DialogHeader children={<DialogTitle children={"\uD0C8\uD1F4 \uD68C\uC6D0 \uBCF5\uC6D0"} />} />, <div className={"space-y-4"} children={[<div className={"p-4 bg-blue-50 border border-blue-200 rounded-lg"} children={[<p className={"text-sm font-semibold text-blue-700 mb-1"} children={"\uD0C8\uD1F4 \uBCF5\uC6D0 \uD655\uC778"} />, <p className={"text-xs text-blue-600"} children={"\uC774 \uD68C\uC6D0\uC758 \uD0C8\uD1F4\uB97C \uCDE8\uC18C\uD558\uACE0 \uC815\uC0C1 \uD68C\uC6D0\uC73C\uB85C \uBCF5\uC6D0\uD569\uB2C8\uB2E4. \uC2E4\uC218\uB85C \uBCF5\uC6D0\uD558\uC9C0 \uC54A\uB3C4\uB85D \uC544\uB798 \uCCB4\uD06C\uBC15\uC2A4\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694."} />]} />, <div className={"bg-gray-50 rounded-lg p-3 text-xs text-gray-600"} children={[<p className={"font-medium mb-1"} children={"\uB300\uC0C1 \uD68C\uC6D0:"} />, <p children={[l.lastNameKanji, " ", l.firstNameKanji, " (", l.email, ")"]} />, l.withdrawReason && <p className={"mt-1"} children={["\uD0C8\uD1F4 \uC0AC\uC720: ", <span className={"text-red-600"} children={l.withdrawReason} />]} />]} />, <label className={"flex items-center gap-2 cursor-pointer select-none"} children={[<input type={"checkbox"} checked={ve} onChange={a => I(a.target.checked)} className={"w-4 h-4 rounded border-gray-300 accent-blue-600"} />, <span className={"text-xs text-gray-700 font-medium"} children={"\uC704 \uB0B4\uC6A9\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uD0C8\uD1F4\uB97C \uBCF5\uC6D0\uD569\uB2C8\uB2E4."} />]} />, <div className={"flex gap-2 justify-end"} children={[<Button variant={"outline"} size={"sm"} onClick={() => {
    Z(!1), I(!1);
  }} children={"\uCDE8\uC18C"} />, <Button size={"sm"} className={"bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40"} onClick={() => J.mutate({
    userId: s
  })} disabled={!ve || J.isPending} children={J.isPending ? "\uBCF5\uC6D0 \uC911..." : "\uD0C8\uD1F4 \uBCF5\uC6D0"} />]} />]} />]} />]} /> : <Dialog open={_e} onOpenChange={a => {
    V(a), a || A("");
  }} children={[<DialogTrigger asChild={!0} children={<button className={"flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"} children={[<Trash2 className={"w-3.5 h-3.5"} />, " \uD68C\uC6D0 \uD0C8\uD1F4"]} />} />, <DialogContent children={[<DialogHeader children={<DialogTitle children={"\uD68C\uC6D0 \uD0C8\uD1F4 \uCC98\uB9AC"} />} />, <div className={"space-y-4"} children={[<div className={"p-4 bg-red-50 border border-red-200 rounded-lg"} children={[<p className={"text-sm font-semibold text-red-700 mb-1"} children={"\u26A0\uFE0F \uD0C8\uD1F4 \uCC98\uB9AC \uD655\uC778"} />, <p className={"text-xs text-red-600"} children={"\uC774 \uD68C\uC6D0\uC744 \uD0C8\uD1F4 \uCC98\uB9AC\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uD0C8\uD1F4 \uD68C\uC6D0 \uB370\uC774\uD130\uB294 \uBCC4\uB3C4 \uBCF4\uAD00\uB429\uB2C8\uB2E4."} />]} />, <div className={"bg-gray-50 rounded-lg p-3 text-xs text-gray-600"} children={[<p className={"font-medium mb-1"} children={"\uB300\uC0C1 \uD68C\uC6D0:"} />, <p children={[l.lastNameKanji, " ", l.firstNameKanji, " (", l.email, ")"]} />]} />, <div children={[<Label className={"text-xs font-semibold text-gray-700"} children={["\uD0C8\uD1F4 \uC0AC\uC720 ", <span className={"text-gray-400 font-normal"} children={"(\uC120\uD0DD\uC0AC\uD56D)"} />]} />, <select className={"w-full border border-gray-200 rounded-md p-2 text-xs mt-1 focus:outline-none focus:ring-2 focus:ring-gray-300"} value={fe} onChange={a => A(a.target.value)} children={[<option value={""} children={"\uC0AC\uC720 \uC120\uD0DD..."} />, <option value={"\uAD00\uB9AC\uC790 \uC9C1\uC811 \uD0C8\uD1F4 \uCC98\uB9AC"} children={"\uAD00\uB9AC\uC790 \uC9C1\uC811 \uD0C8\uD1F4 \uCC98\uB9AC"} />, <option value={"\uD68C\uC6D0 \uC694\uCCAD\uC5D0 \uC758\uD55C \uD0C8\uD1F4"} children={"\uD68C\uC6D0 \uC694\uCCAD\uC5D0 \uC758\uD55C \uD0C8\uD1F4"} />, <option value={"\uC7A5\uAE30\uAC04 \uBBF8\uC0AC\uC6A9 \uACC4\uC815"} children={"\uC7A5\uAE30\uAC04 \uBBF8\uC0AC\uC6A9 \uACC4\uC815"} />, <option value={"\uC911\uBCF5 \uAC00\uC785 \uC758\uC2EC"} children={"\uC911\uBCF5 \uAC00\uC785 \uC758\uC2EC"} />, <option value={"\uBD80\uC815 \uD589\uC704 \uB610\uB294 \uC815\uCC45 \uC704\uBC18"} children={"\uBD80\uC815 \uD589\uC704 \uB610\uB294 \uC815\uCC45 \uC704\uBC18"} />, <option value={"\uAE30\uD0C0"} children={"\uAE30\uD0C0"} />]} />]} />, <div className={"flex gap-2 justify-end"} children={[<Button variant={"outline"} size={"sm"} onClick={() => {
    V(!1), A("");
  }} children={"\uCDE8\uC18C"} />, <Button size={"sm"} className={"bg-red-600 hover:bg-red-700 text-white"} onClick={() => Y.mutate({
    userId: s,
    reason: fe || void 0
  })} disabled={Y.isPending} children={Y.isPending ? "\uCC98\uB9AC \uC911..." : "\uD0C8\uD1F4 \uCC98\uB9AC"} />]} />]} />]} />]} />]} />]} />, <div className={"grid grid-cols-3 gap-4"} children={[<div className={"col-span-2 bg-white border border-gray-200 rounded-lg p-5"} children={<div className={"flex items-start gap-4"} children={[<div className={"w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0"} children={<User className={"w-7 h-7 text-pink-500"} />} />, <div className={"flex-1 min-w-0"} children={[<div className={"flex items-center gap-2 mb-2 flex-wrap"} children={[l.isWithdrawn && <span className={"px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded text-xs font-medium"} children={"\uD0C8\uD1F4\uD68C\uC6D0"} />, <h2 className={"text-base font-bold text-gray-800"} children={l.nameKatakana || l.nameKanji || l.email} />, le && <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"} style={{
    backgroundColor: Ke
  }} children={[<Crown className={"w-2.5 h-2.5"} />, le]} />, <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${l.role === "admin" ? "bg-red-50 text-red-600 border-red-200" : "bg-gray-50 text-gray-600 border-gray-200"}`} children={l.role === "admin" ? "\uAD00\uB9AC\uC790" : "\uC77C\uBC18 \uD68C\uC6D0"} />]} />, <div className={"grid grid-cols-2 gap-y-1.5 gap-x-4"} children={[<div className={"flex items-center gap-1.5 text-xs text-gray-500"} children={[<Mail className={"w-3.5 h-3.5 text-gray-400"} />, l.email]} />, l.phone && <div className={"flex items-center gap-1.5 text-xs text-gray-500"} children={[<Phone className={"w-3.5 h-3.5 text-gray-400"} />, l.phone]} />, <div className={"flex items-center gap-1.5 text-xs text-gray-500"} children={[<Calendar className={"w-3.5 h-3.5 text-gray-400"} />, "\uAC00\uC785\uC77C: ", new Date(l.createdAt).toLocaleDateString("ko-KR")]} />, <div className={"flex items-center gap-1.5 text-xs text-gray-500"} children={[<Globe className={"w-3.5 h-3.5 text-gray-400"} />, "\uCD94\uCC9C\uCF54\uB4DC: ", l.referralCode || "\uBBF8\uBC1C\uAE09"]} />]} />]} />]} />} />, <div className={"bg-white border border-gray-200 rounded-lg p-5"} children={[<div className={"flex items-center gap-1.5 mb-3 pb-3 border-b border-gray-100"} children={[<Crown className={"w-4 h-4"} style={{
    color: Ke
  }} />, <span className={"text-xs font-bold text-gray-800"} children={"\uB4F1\uAE09 & \uD3EC\uC778\uD2B8"} />]} />, <div className={"space-y-2.5"} children={[<div className={"flex justify-between items-center"} children={[<span className={"text-xs text-gray-500"} children={"\uD604\uC7AC \uB4F1\uAE09"} />, <select className={"text-xs font-bold px-2 py-1 rounded border border-gray-200 bg-gray-50 cursor-pointer focus:outline-none focus:ring-1 focus:ring-pink-400"} value={h?.tierName && ke?.find(a => a.name === h.tierName)?.id || ""} onChange={a => {
    const t = parseInt(a.target.value);
    isNaN(t) || we.mutate({
      userId: s,
      tierId: t
    });
  }} disabled={we.isPending} children={[<option value={""} children={"\uBBF8\uC9C0\uC815"} />, ke?.map(a => <option value={a.id} children={[a.name, " (", a.nameKo, ")"]} key={a.id} />)]} />]} />, <div className={"flex justify-between items-center"} children={[<span className={"text-xs text-gray-500"} children={"\uD560\uC778\uC728"} />, <span className={"text-sm font-bold text-pink-600"} children={[h?.discountRate || 0, "%"]} />]} />, <div className={"flex justify-between items-center"} children={[<span className={"text-xs text-gray-500"} children={"\uC801\uB9BD\uB960"} />, <span className={"text-sm font-bold text-green-600"} children={[h?.pointRate || 0, "%"]} />]} />, <div className={"flex justify-between items-center"} children={[<span className={"text-xs text-gray-500"} children={"\uBCF4\uC720 \uD3EC\uC778\uD2B8"} />, <span className={"text-sm font-bold text-blue-600"} children={[(l.points || 0).toLocaleString(), "P"]} />]} />, <div className={"flex justify-between items-center"} children={[<span className={"text-xs text-gray-500"} children={"6\uAC1C\uC6D4 \uAD6C\uB9E4\uC561"} />, <span className={"text-sm font-bold text-gray-800"} children={h?.purchaseAmount6m ? formatPrice(h.purchaseAmount6m) : "0\uC6D0"} />]} />]} />]} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<SquarePen className={"w-4 h-4 text-pink-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uD68C\uC6D0\uC815\uBCF4 \uC218\uC815"} />]} />, <div className={"p-5"} children={[<div className={"grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4"} children={[<div className={"sm:col-span-2"} children={[<Label htmlFor={"customer-name-katakana"} className={"text-xs font-semibold text-gray-700 mb-1 block"} children={"\uC774\uB984\uFF08\u30AB\u30BF\u30AB\u30CA\uFF09"} />, <Input id={"customer-name-katakana"} className={"h-8 text-sm"} value={d.nameKatakana} maxLength={255} onChange={a => D(t => ({
    ...t,
    nameKatakana: a.target.value
  }))} />]} />, <div children={[<Label className={"text-xs font-semibold text-gray-700"} children={"\uC774\uBA54\uC77C (\uC218\uC815 \uBD88\uAC00)"} />, <Input className={"h-8 text-sm mt-1 bg-gray-50 text-gray-500 cursor-not-allowed"} value={d.email} readOnly={!0} disabled={!0} />]} />, <div children={[<Label className={"text-xs font-semibold text-gray-700"} children={"\uC5F0\uB77D\uCC98"} />, <Input className={"h-8 text-sm mt-1"} placeholder={"\uC5F0\uB77D\uCC98"} value={d.phone} onChange={a => D(t => ({
    ...t,
    phone: a.target.value
  }))} />]} />]} />, <div className={"flex justify-end mt-4 pt-4 border-t border-gray-100"} children={<button onClick={() => X.mutate({
    id: s,
    nameKatakana: d.nameKatakana.trim(),
    phone: d.phone
  })} disabled={X.isPending || !d.nameKatakana.trim()} className={"px-4 py-1.5 text-xs font-medium text-white bg-pink-600 hover:bg-pink-700 rounded-md transition-colors disabled:opacity-50"} children={X.isPending ? "\uC800\uC7A5 \uC911..." : "\uC800\uC7A5"} />} />]} />]} />, <div className={"grid grid-cols-5 gap-3"} children={[{
    icon: ShoppingBag,
    label: "\uCD1D \uC8FC\uBB38",
    value: O.totalOrders,
    color: "text-blue-600"
  }, {
    icon: Package,
    label: "\uCD1D \uAD6C\uB9E4\uC561",
    value: formatPrice(O.totalSpent),
    color: "text-green-600"
  }, {
    icon: MessageSquare,
    label: "\uBB38\uC758",
    value: O.totalInquiries,
    color: "text-purple-600"
  }, {
    icon: Star,
    label: "\uB9AC\uBDF0",
    value: O.totalReviews,
    color: "text-yellow-600"
  }, {
    icon: UserPlus,
    label: "\uCD94\uCC9C\uC778 \uC218",
    value: `${b?.referralCount || 0}\uBA85`,
    color: "text-pink-600"
  }].map(({
    icon: a,
    label: t,
    value: p,
    color: g
  }) => <div className={"bg-white border border-gray-200 rounded-lg p-4 text-center"} children={[<a className={`w-4 h-4 mx-auto mb-1.5 ${g}`} />, <div className={`text-xl font-bold ${g}`} children={p} />, <div className={"text-[10px] text-gray-500 mt-0.5"} children={t} />]} key={t} />)} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<UserPlus className={"w-4 h-4 text-blue-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uCD94\uCC9C\uC778 \uC815\uBCF4"} />]} />, <div className={"p-5"} children={[<div className={"grid grid-cols-3 gap-3"} children={[{
    label: "\uB0B4 \uCD94\uCC9C\uCF54\uB4DC",
    value: l.referralCode || "\uBBF8\uBC1C\uAE09",
    mono: !0
  }, {
    label: "\uB098\uB97C \uCD94\uCC9C\uD55C \uC0AC\uB78C",
    value: b?.referredBy || "\uC5C6\uC74C"
  }, {
    label: "\uB0B4\uAC00 \uCD94\uCC9C\uD55C \uD68C\uC6D0 \uC218",
    value: `${b?.referralCount || 0}\uBA85`,
    highlight: !0
  }].map(({
    label: a,
    value: t,
    mono: p,
    highlight: g
  }) => <div className={"bg-gray-50 rounded-lg p-3 text-center border border-gray-100"} children={[<p className={"text-[10px] text-gray-400 mb-1"} children={a} />, <p className={`text-sm font-bold ${g ? "text-blue-600" : "text-gray-800"} ${p ? "font-mono" : ""}`} children={t} />]} key={a} />)} />, b?.referrals && b.referrals.length > 0 && <div className={"mt-3 pt-3 border-t border-gray-100"} children={[<p className={"text-xs font-medium text-gray-600 mb-2"} children={"\uCD94\uCC9C\uD55C \uD68C\uC6D0 \uBAA9\uB85D"} />, <div className={"grid grid-cols-4 gap-2"} children={b.referrals.map((a, t) => <div className={"text-xs bg-gray-50 rounded p-2 border border-gray-100"} children={[<span className={"font-medium text-gray-800"} children={a.name || a.email} />, <span className={"text-gray-400 ml-1"} children={new Date(a.joinedAt).toLocaleDateString("ko-KR")} />]} key={t} />)} />]} />]} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<Clock className={"w-4 h-4 text-green-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uC811\uC18D \uC774\uB825"} />, <span className={"text-[10px] text-gray-400 font-normal"} children={"(\uCD5C\uADFC 20\uAC74)"} />]} />, <div className={"p-5"} children={!ee || ee.history.length === 0 ? <p className={"text-center text-gray-400 py-6 text-xs"} children={"\uC811\uC18D \uC774\uB825\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."} /> : <div className={"overflow-x-auto"} children={<table className={"w-full text-xs"} children={[<thead children={<tr className={"border-b border-gray-100"} children={["\uC811\uC18D \uC77C\uC2DC", "IP \uC8FC\uC18C", "\uBE0C\uB77C\uC6B0\uC800", "\uAE30\uAE30", "\uAD6D\uAC00"].map(a => <th className={"text-left py-2 px-3 text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={a} key={a} />)} />} />, <tbody children={ee.history.map(a => <tr className={"border-b border-gray-50 hover:bg-gray-50 transition-colors"} children={[<td className={"py-2 px-3 text-gray-700"} children={new Date(a.loginAt).toLocaleString("ko-KR")} />, <td className={"py-2 px-3 font-mono text-gray-600"} children={a.ipAddress || "-"} />, <td className={"py-2 px-3 text-gray-600"} children={a.browser || "-"} />, <td className={"py-2 px-3 text-gray-600"} children={a.device || "-"} />, <td className={"py-2 px-3 text-gray-600"} children={a.country || "-"} />]} key={a.id} />)} />]} />} />} />]} />, v.data && v.data.length > 0 && <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<Crown className={"w-4 h-4 text-purple-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uB4F1\uAE09 \uBCC0\uACBD \uC774\uB825"} />, <span className={"ml-1 px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-medium"} children={[v.data.length, "\uAC74"]} />]} />, <div className={"p-5"} children={<table className={"w-full text-xs"} children={[<thead children={<tr className={"border-b border-gray-100"} children={["\uBCC0\uACBD\uC77C", "\uC774\uC804 \uB4F1\uAE09", "\uBCC0\uACBD \uB4F1\uAE09", "\uC720\uD615", "\uC0AC\uC720"].map(a => <th className={"text-left py-2 px-3 text-[10px] font-semibold text-gray-500 uppercase tracking-wide"} children={a} key={a} />)} />} />, <tbody children={v.data.map(a => <tr className={"border-b border-gray-50 hover:bg-gray-50 transition-colors"} children={[<td className={"py-2 px-3 text-gray-700"} children={new Date(a.createdAt).toLocaleString("ko-KR")} />, <td className={"py-2 px-3"} children={<span className={"px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px]"} children={a.previousTierName} />} />, <td className={"py-2 px-3"} children={<span className={"px-1.5 py-0.5 rounded bg-pink-50 text-pink-700 text-[10px] font-medium"} children={a.newTierName} />} />, <td className={"py-2 px-3"} children={<span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${a.changeType === "manual" ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"}`} children={a.changeType === "manual" ? "\uC218\uB3D9" : "\uC790\uB3D9"} />} />, <td className={"py-2 px-3 text-gray-500"} children={a.reason || "-"} />]} key={a.id} />)} />]} />} />]} />, C && (C.monthlyPurchases?.length > 0 || C.preferredCategories?.length > 0) && <div className={"grid grid-cols-2 gap-4"} children={[C.monthlyPurchases?.length > 0 && <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<TrendingUp className={"w-4 h-4 text-pink-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uC6D4\uBCC4 \uAD6C\uB9E4 \uD328\uD134"} />]} />, <div className={"p-5"} children={<ResponsiveContainer width={"100%"} height={200} children={<LineChart data={ra} children={[<CartesianGrid strokeDasharray={"3 3"} stroke={"#f3f4f6"} />, <XAxis dataKey={"month"} tick={{
    fontSize: 10
  }} />, <YAxis yAxisId={"left"} tick={{
    fontSize: 10
  }} />, <YAxis yAxisId={"right"} orientation={"right"} tick={{
    fontSize: 10
  }} />, <Tooltip contentStyle={{
    fontSize: 11,
    borderRadius: 6,
    border: "1px solid #e5e7eb"
  }} formatter={(a, t) => t === "\uAD6C\uB9E4\uC561" ? [formatPrice(Number(a)), "\uAD6C\uB9E4\uC561"] : [`${a}\uAC74`, "\uC8FC\uBB38 \uC218"]} labelFormatter={a => `${a}\uC6D4`} />, <Legend wrapperStyle={{
    fontSize: 11
  }} />, <Line yAxisId={"left"} type={"monotone"} dataKey={"\uC8FC\uBB38 \uC218"} stroke={"#ec4899"} strokeWidth={2} dot={{
    r: 3
  }} />, <Line yAxisId={"right"} type={"monotone"} dataKey={"\uAD6C\uB9E4\uC561"} stroke={"#8b5cf6"} strokeWidth={2} dot={{
    r: 3
  }} />]} />} />} />]} />, C.preferredCategories?.length > 0 && <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<ChartPie className={"w-4 h-4 text-pink-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uC120\uD638 \uCE74\uD14C\uACE0\uB9AC"} />]} />, <div className={"p-5"} children={<ResponsiveContainer width={"100%"} height={200} children={<PieChart children={[<Pie data={Pe} cx={"50%"} cy={"50%"} labelLine={!1} label={({
    name: a,
    percent: t
  }) => `${a} (${(t * 100).toFixed(0)}%)`} outerRadius={70} dataKey={"value"} children={Pe.map((a, t) => <Cell fill={Le[t % Le.length]} key={`cell-${t}`} />)} />, <Tooltip contentStyle={{
    fontSize: 11,
    borderRadius: 6,
    border: "1px solid #e5e7eb"
  }} formatter={(a, t) => [`${a}\uAC74`, t]} />]} />} />} />]} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<ShoppingBag className={"w-4 h-4 text-blue-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uC8FC\uBB38 \uB0B4\uC5ED"} />, <span className={"ml-1 px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-medium"} children={[ae.length, "\uAC74"]} />]} />, <div className={"p-5"} children={ae.length === 0 ? <div className={"text-center py-8"} children={[<ShoppingBag className={"w-8 h-8 mx-auto mb-2 text-gray-200"} />, <p className={"text-xs text-gray-400"} children={"\uC8FC\uBB38 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"} />]} /> : <div className={"space-y-3 max-h-[400px] overflow-y-auto"} children={ae.map(a => <div className={"border border-gray-100 rounded-lg p-3 hover:bg-gray-50 transition-colors"} children={[<div className={"flex items-start justify-between mb-2"} children={[<div children={[<div className={"flex items-center gap-2 mb-0.5"} children={[<span className={"font-bold text-sm text-gray-800"} children={["#", a.orderNumber]} />, <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${ca[a.status] || "bg-gray-50 text-gray-600 border border-gray-200"}`} children={na[a.status] || a.status} />]} />, <p className={"text-[10px] text-gray-400"} children={new Date(a.createdAt).toLocaleString("ko-KR")} />]} />, <p className={"text-sm font-bold text-pink-600"} children={formatPrice(Number(a.totalAmount))} />]} />, <div className={"space-y-1.5 border-t border-gray-50 pt-2"} children={a.items.map(t => <div className={"flex items-center gap-2"} children={[t.imageUrl && <img src={t.imageUrl} alt={t.productName} className={"w-8 h-8 object-cover rounded"} />, <div className={"flex-1"} children={[<p className={"text-xs font-medium text-gray-700"} children={t.productName} />, <p className={"text-[10px] text-gray-400"} children={["\uC218\uB7C9: ", t.quantity, " \xD7 ", formatPrice(Number(t.unitPrice))]} />]} />]} key={t.id} />)} />]} key={a.id} />)} />} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<MessageSquare className={"w-4 h-4 text-purple-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uBB38\uC758 \uB0B4\uC5ED"} />, <span className={"ml-1 px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-medium"} children={[te.length, "\uAC74"]} />]} />, <div className={"p-5"} children={te.length === 0 ? <div className={"text-center py-8"} children={[<MessageSquare className={"w-8 h-8 mx-auto mb-2 text-gray-200"} />, <p className={"text-xs text-gray-400"} children={"\uBB38\uC758 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"} />]} /> : <div className={"space-y-2 max-h-[350px] overflow-y-auto"} children={te.map(a => <div className={"border border-gray-100 rounded-lg p-3 hover:bg-gray-50 transition-colors"} children={[<div className={"flex items-center gap-2 mb-1"} children={[<h4 className={"text-xs font-medium text-gray-800"} children={a.title} />, <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium ${da[a.status] || "bg-gray-50 text-gray-600 border border-gray-200"}`} children={oa[a.status] || a.status} />]} />, <p className={"text-[11px] text-gray-500 line-clamp-2"} children={a.content} />, <p className={"text-[10px] text-gray-400 mt-1"} children={new Date(a.createdAt).toLocaleString("ko-KR")} />]} key={a.id} />)} />} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<Star className={"w-4 h-4 text-yellow-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uB9AC\uBDF0 \uB0B4\uC5ED"} />, <span className={"ml-1 px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-medium"} children={[se.length, "\uAC74"]} />]} />, <div className={"p-5"} children={se.length === 0 ? <div className={"text-center py-8"} children={[<Star className={"w-8 h-8 mx-auto mb-2 text-gray-200"} />, <p className={"text-xs text-gray-400"} children={"\uB9AC\uBDF0 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"} />]} /> : <div className={"space-y-2 max-h-[350px] overflow-y-auto"} children={se.map(a => <div className={"border border-gray-100 rounded-lg p-3 flex items-start gap-3 hover:bg-gray-50 transition-colors"} children={[a.productImageUrl && <img src={a.productImageUrl} alt={a.productName || "Product"} className={"w-10 h-10 object-cover rounded"} />, <div className={"flex-1"} children={[<div className={"flex items-center gap-2 mb-0.5"} children={[<span className={"text-xs font-medium text-gray-800"} children={a.productName} />, <div className={"flex items-center gap-0.5"} children={[...Array(5)].map((t, p) => <Star className={`w-2.5 h-2.5 ${p < a.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} key={p} />)} />]} />, <p className={"text-[11px] text-gray-500 line-clamp-2"} children={a.content} />, <p className={"text-[10px] text-gray-400 mt-0.5"} children={new Date(a.createdAt).toLocaleString("ko-KR")} />]} />]} key={a.id} />)} />} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<MapPin className={"w-4 h-4 text-orange-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uBC30\uC1A1\uC9C0 \uBAA9\uB85D"} />, <span className={"ml-1 px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-medium"} children={[$?.length || 0, "\uAC74"]} />]} />, <div className={"p-5"} children={$ && $.length > 0 ? <div className={"grid grid-cols-2 gap-3"} children={$.map(a => <div className={`rounded-lg border p-3 text-xs ${a.isDefault ? "border-orange-200 bg-orange-50" : "border-gray-100 bg-gray-50"}`} children={[<div className={"flex items-center justify-between mb-1.5"} children={[<div className={"flex items-center gap-1.5"} children={[<House className={"w-3.5 h-3.5 text-gray-400"} />, <span className={"font-semibold text-gray-800"} children={a.label || "\uBC30\uC1A1\uC9C0"} />]} />, a.isDefault && <span className={"px-1.5 py-0.5 bg-orange-500 text-white text-[10px] rounded font-medium"} children={"\uAE30\uBCF8"} />]} />, <p className={"text-gray-700 font-medium"} children={a.recipientNameKanji} />, a.recipientNameHiragana && <p className={"text-gray-400 text-[10px]"} children={a.recipientNameHiragana} />, <p className={"text-gray-500 mt-1"} children={["\u3012", a.postalCode]} />, <p className={"text-gray-600"} children={[a.prefecture, a.city, a.address1]} />, a.address2 && <p className={"text-gray-600"} children={a.address2} />, <p className={"text-gray-500 mt-1"} children={["\u{1F4DE} ", a.phone]} />]} key={a.id} />)} /> : <p className={"text-center text-gray-400 py-6 text-xs"} children={"\uB4F1\uB85D\uB41C \uBC30\uC1A1\uC9C0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4"} />} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<Coins className={"w-4 h-4 text-yellow-500"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uD3EC\uC778\uD2B8 \uB0B4\uC5ED"} />, <span className={"ml-1 px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-medium"} children={[y?.total || 0, "\uAC74"]} />]} />, <div className={"p-5"} children={!y || y.rows.length === 0 ? <div className={"text-center py-8"} children={[<Coins className={"w-8 h-8 mx-auto mb-2 text-gray-200"} />, <p className={"text-xs text-gray-400"} children={"\uD3EC\uC778\uD2B8 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"} />]} /> : <jsxRuntime.Fragment children={[<div className={"space-y-1.5"} children={y.rows.map(a => <div className={"flex items-center justify-between px-3 py-2 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"} children={[<div className={"flex items-center gap-2 flex-1 min-w-0"} children={[<div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${a.amount > 0 ? "bg-green-50" : "bg-red-50"}`} children={a.amount > 0 ? <TrendingUp className={"w-3 h-3 text-green-500"} /> : <TrendingDown className={"w-3 h-3 text-red-400"} />} />, <div className={"flex-1 min-w-0"} children={[<p className={"text-xs text-gray-700 truncate"} children={a.description || a.type} />, <p className={"text-[10px] text-gray-400"} children={new Date(a.createdAt).toLocaleString("ko-KR")} />]} />]} />, <div className={"text-right flex-shrink-0 ml-3"} children={[<p className={`text-xs font-bold ${a.amount > 0 ? "text-green-600" : "text-red-500"}`} children={[a.amount > 0 ? "+" : "", a.amount.toLocaleString(), "pt"]} />, <p className={"text-[10px] text-gray-400"} children={["\uC794\uC561 ", a.balance?.toLocaleString() ?? "-", "pt"]} />]} />]} key={a.id} />)} />, y.total > T && (() => {
    const a = Math.ceil(y.total / T),
      t = Se,
      p = () => {
        const m = [];
        let U = Math.max(0, t - 2),
          ie = Math.min(a - 1, U + 4);
        ie - U < 4 && (U = Math.max(0, ie - 4));
        for (let re = U; re <= ie; re++) m.push(re);
        return m;
      },
      g = "flex items-center justify-center w-6 h-6 text-[10px] border rounded transition-colors";
    return <div className={"flex items-center justify-center gap-1 mt-3 pt-3 border-t border-gray-100"} children={[<button onClick={() => w(0)} disabled={t === 0} className={`${g} ${t === 0 ? "border-gray-100 text-gray-300 cursor-not-allowed" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`} children={<ChevronsLeft className={"w-3 h-3"} />} />, <button onClick={() => w(m => Math.max(0, m - 1))} disabled={t === 0} className={`${g} ${t === 0 ? "border-gray-100 text-gray-300 cursor-not-allowed" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`} children={<ChevronLeft className={"w-3 h-3"} />} />, p().map(m => <button onClick={() => w(m)} className={`${g} ${m === t ? "bg-pink-600 border-pink-600 text-white font-bold" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`} children={m + 1} key={m} />), <button onClick={() => w(m => Math.min(a - 1, m + 1))} disabled={t >= a - 1} className={`${g} ${t >= a - 1 ? "border-gray-100 text-gray-300 cursor-not-allowed" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`} children={<ChevronRight className={"w-3 h-3"} />} />, <button onClick={() => w(a - 1)} disabled={t >= a - 1} className={`${g} ${t >= a - 1 ? "border-gray-100 text-gray-300 cursor-not-allowed" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`} children={<ChevronsRight className={"w-3 h-3"} />} />]} />;
  })()]} />} />]} />, <div className={"bg-white border border-gray-200 rounded-lg"} children={[<div className={"flex items-center gap-1.5 px-5 py-3 border-b border-gray-100"} children={[<FileText className={"w-4 h-4 text-gray-400"} />, <span className={"text-xs font-bold text-gray-800"} children={"\uAD00\uB9AC\uC790 \uBA54\uBAA8"} />, <span className={"ml-1 px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-medium"} children={[E?.length || 0, "\uAC74"]} />]} />, <div className={"p-5"} children={[<div className={"mb-4 bg-gray-50 rounded-lg p-3 border border-gray-100"} children={[<Textarea value={N} onChange={a => f(a.target.value)} placeholder={"\uACE0\uAC1D\uC5D0 \uB300\uD55C \uBA54\uBAA8\uB97C \uC791\uC131\uD558\uC138\uC694..."} className={"mb-2 min-h-[60px] text-xs bg-white border-gray-200"} />, <div className={"flex gap-2"} children={[<button onClick={aa} disabled={!N.trim()} className={"flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-pink-600 hover:bg-pink-700 rounded-md transition-colors disabled:opacity-40"} children={[<Send className={"w-3 h-3"} />, R ? "\uC218\uC815" : "\uC800\uC7A5"]} />, R && <button onClick={() => {
    H(null), f("");
  }} className={"px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"} children={"\uCDE8\uC18C"} />]} />]} />, E && E.length > 0 ? <div className={"space-y-2 max-h-[250px] overflow-y-auto"} children={E.map(a => <div className={"border border-gray-100 rounded-lg p-3 flex items-start justify-between hover:bg-gray-50 transition-colors"} children={[<div className={"flex-1"} children={[<p className={"text-[10px] text-gray-400 mb-0.5"} children={new Date(a.createdAt).toLocaleString("ko-KR")} />, <p className={"text-xs text-gray-700 whitespace-pre-wrap"} children={a.note} />]} />, <div className={"flex gap-0.5 ml-3"} children={[<button onClick={() => ta(a)} className={"p-1 text-gray-400 hover:text-gray-600 rounded transition-colors"} children={<SquarePen className={"w-3 h-3"} />} />, <button onClick={() => sa(a.id)} className={"p-1 text-gray-400 hover:text-red-500 rounded transition-colors"} children={<Trash2 className={"w-3 h-3"} />} />]} />]} key={a.id} />)} /> : <p className={"text-center text-gray-400 py-4 text-xs"} children={"\uBA54\uBAA8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4"} />]} />]} />]} />} />;
}
export default CustomerDetail;
