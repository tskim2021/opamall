// November production behavior recovered into buildable source.
import { Send } from "lucide-react";
import { ko as koRecovered } from "date-fns/locale";
import { Trash2 } from "lucide-react";
import { Pencil } from "lucide-react";
import { Bot } from "lucide-react";
import { Check } from "lucide-react";
import { CircleX } from "lucide-react";
import { ImagePlus } from "lucide-react";
import { X as CloseIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { LoaderCircle } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { ChevronUp } from "lucide-react";
import { ko } from "date-fns/locale";
import { formatDistanceToNow } from "date-fns";
import { Calendar } from "lucide-react";
import { Eye } from "lucide-react";
import { User } from "lucide-react";
import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MessageSquare } from "lucide-react";
import { CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function ReplyTranslationButton({
  value,
  onTranslated,
  onBusyChange
}) {
  const [original, setOriginal] = React.useState(null),
    current = React.useRef(value);
  current.current = value;
  const request = trpc.admin.inquiries.translateReply.useMutation(),
    [translated, setTranslated] = React.useState(null),
    translate = async () => {
      if (!value.trim()) {
        toast.error("\uBA3C\uC800 \uD55C\uAD6D\uC5B4 \uB2F5\uBCC0\uC744 \uC791\uC131\uD574\uC8FC\uC138\uC694.");
        return;
      }
      const source = value;
      onBusyChange(!0);
      try {
        const result = await request.mutateAsync({
          content: source
        });
        if (current.current !== source) {
          toast.error("\uBC88\uC5ED \uC911 \uB2F5\uBCC0\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uB0B4\uC6A9\uC744 \uC720\uC9C0\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uBC88\uC5ED\uD574\uC8FC\uC138\uC694.");
          return;
        }
        setOriginal(source), setTranslated(result.translation), onTranslated(result.translation), toast.success("\uC77C\uBCF8\uC5B4\uB85C \uBC88\uC5ED\uD588\uC2B5\uB2C8\uB2E4. \uB0B4\uC6A9 \uD655\uC778 \uD6C4 \uB2F5\uBCC0\uC744 \uB4F1\uB85D\uD574\uC8FC\uC138\uC694.");
      } catch (error) {
        toast.error(error.message || "\uBC88\uC5ED\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uC6D0\uBB38\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4.");
      } finally {
        onBusyChange(!1);
      }
    };
  return <div className={"flex flex-wrap items-center gap-2"} children={[<button type={"button"} onClick={translate} disabled={request.isPending || !value.trim() || value.length > 6e3} className={"inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50"} children={request.isPending ? "\uC77C\uBCF8\uC5B4 \uBC88\uC5ED \uC911\u2026" : "\uC77C\uBCF8\uC5B4\uB85C \uBC88\uC5ED"} />, original !== null && <button type={"button"} disabled={request.isPending || value !== translated} onClick={() => {
    onTranslated(original), setOriginal(null), setTranslated(null);
  }} className={"rounded-md border border-gray-200 px-3 py-1.5 text-xs text-gray-600 disabled:opacity-50"} children={"\uD55C\uAD6D\uC5B4 \uC6D0\uBB38 \uBCF5\uC6D0"} />, <span className={"text-xs text-gray-500"} children={value.length > 6e3 ? "\uBC88\uC5ED\uC740 6,000\uC790\uAE4C\uC9C0 \uAC00\uB2A5\uD569\uB2C8\uB2E4." : "\uC791\uC131\uD55C \uB2F5\uBCC0\uB9CC \uBC88\uC5ED\uD569\uB2C8\uB2E4. \uD655\uC778 \uD6C4 \uB4F1\uB85D\uD574\uC8FC\uC138\uC694."} />]} />;
}
function InquiryOrderItems({
  inquiry
}) {
  if (!inquiry.orderId) return null;
  const items = inquiry.orderItems || [];
  return <section className={"mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3"} children={[<div className={"mb-2 flex items-center justify-between gap-2"} children={[<h4 className={"text-xs font-semibold text-gray-700"} children={"\uAD00\uB828 \uC8FC\uBB38 \uC0C1\uD488"} />, <a href={"/admin/orders/" + encodeURIComponent(String(inquiry.orderId))} target={"_blank"} rel={"noopener noreferrer"} className={"text-xs font-medium text-blue-700 hover:underline"} children={"\uC8FC\uBB38 \uC0C1\uC138\uBCF4\uAE30"} />]} />, items.length ? <div className={"space-y-2"} children={items.map((item, index) => <div className={"flex items-center gap-3"} children={[item.imageUrl ? <img src={item.imageUrl} alt={item.productName || ""} loading={"lazy"} className={"h-14 w-14 shrink-0 rounded-md border border-gray-200 bg-white object-contain"} /> : <span className={"flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-gray-100 text-xs text-gray-400"} children={"\uC774\uBBF8\uC9C0 \uC5C6\uC74C"} />, <div className={"min-w-0"} children={[<p className={"break-words text-sm font-medium text-gray-800"} children={item.productName} />, <p className={"text-xs text-gray-500"} children={["\uC218\uB7C9: ", item.quantity, "\uAC1C"]} />]} />]} key={String(item.productId) + "-" + index} />)} /> : <p className={"text-xs text-gray-500"} children={"\uC5F0\uACB0\uB41C \uC8FC\uBB38 \uC0C1\uD488 \uC815\uBCF4\uB97C \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."} />]} />;
}
function AdminInquiries() {
  const [translationBusy, setTranslationBusy] = React.useState({}),
    [C, ce] = React.useState(null),
    [k, X] = React.useState({}),
    [z, M] = React.useState({}),
    [H, $] = React.useState({}),
    K = React.useRef({}),
    [S, le] = React.useState(""),
    [U, de] = React.useState("all"),
    [oe, R] = React.useState(null),
    [Y, F] = React.useState(""),
    [f, b] = React.useState([]),
    [L, E] = React.useState([]),
    Z = React.useRef(null),
    {
      data: P,
      isLoading: xe,
      refetch: _
    } = trpc.admin.inquiries.getAll.useQuery(),
    {
      data: m,
      isLoading: me,
      refetch: T
    } = trpc.admin.inquiries.getById.useQuery({
      id: C
    }, {
      enabled: !!C
    }),
    V = trpc.admin.inquiries.uploadReplyImage.useMutation(),
    O = trpc.admin.inquiries.reply.useMutation({
      onSuccess: (s, t) => {
        toast.success("\uB2F5\uBCC0\uC744 \uB4F1\uB85D\uD588\uC2B5\uB2C8\uB2E4. \uACE0\uAC1D\uC5D0\uAC8C \uC774\uBA54\uC77C\uC774 \uBC1C\uC1A1\uB429\uB2C8\uB2E4."), X(i => ({
          ...i,
          [t.inquiryId]: ""
        })), M(i => ({
          ...i,
          [t.inquiryId]: []
        })), _(), T();
      },
      onError: s => {
        toast.error(s.message || "\uB2F5\uBCC0 \uB4F1\uB85D\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
      }
    }),
    W = trpc.admin.inquiries.updateStatus.useMutation({
      onSuccess: () => {
        toast.success("\uC0C1\uD0DC\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4."), _();
      },
      onError: s => {
        toast.error(s.message || "\uC0C1\uD0DC \uBCC0\uACBD\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
      }
    }),
    B = trpc.admin.inquiries.updateComment.useMutation({
      onSuccess: () => {
        toast.success("\uB2F5\uBCC0\uC744 \uC218\uC815\uD588\uC2B5\uB2C8\uB2E4."), R(null), F(""), b([]), E([]), T();
      },
      onError: s => {
        toast.error(s.message || "\uB2F5\uBCC0 \uC218\uC815\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
      }
    }),
    ee = trpc.admin.inquiries.deleteComment.useMutation({
      onSuccess: () => {
        toast.success("\uB2F5\uBCC0\uC744 \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4."), _(), T();
      },
      onError: s => {
        toast.error(s.message || "\uB2F5\uBCC0 \uC0AD\uC81C\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
      }
    }),
    ge = s => {
      ce(t => t === s ? null : s), R(null);
    },
    pe = (s, t) => {
      const i = z[s] || [],
        n = 5 - i.length;
      if (n <= 0) {
        toast.error("\uC774\uBBF8\uC9C0\uB294 \uCD5C\uB300 5\uC7A5\uAE4C\uC9C0 \uCCA8\uBD80\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");
        return;
      }
      const a = Array.from(t).slice(0, n).map(r => ({
        file: r,
        preview: URL.createObjectURL(r)
      }));
      M(r => ({
        ...r,
        [s]: [...i, ...a]
      }));
    },
    ue = (s, t) => {
      M(i => {
        const n = [...(i[s] || [])];
        return URL.revokeObjectURL(n[t].preview), n.splice(t, 1), {
          ...i,
          [s]: n
        };
      });
    },
    he = async s => {
      const t = k[s]?.trim();
      if (!t) {
        toast.error("\uB2F5\uBCC0 \uB0B4\uC6A9\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694.");
        return;
      }
      const i = z[s] || [],
        n = [];
      if (i.length > 0) {
        $(a => ({
          ...a,
          [s]: !0
        }));
        try {
          for (const a of i) {
            const r = new FileReader(),
              c = await new Promise((h, N) => {
                r.onload = v => h((v.target?.result).split(",")[1]), r.onerror = N, r.readAsDataURL(a.file);
              }),
              d = await V.mutateAsync({
                fileName: a.file.name,
                fileData: c,
                contentType: a.file.type
              });
            n.push(d.url);
          }
        } catch {
          toast.error("\uC774\uBBF8\uC9C0 \uC5C5\uB85C\uB4DC\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4."), $(a => ({
            ...a,
            [s]: !1
          }));
          return;
        }
        $(a => ({
          ...a,
          [s]: !1
        }));
      }
      O.mutate({
        inquiryId: s,
        content: t,
        imageUrl: n[0] || void 0,
        imageUrls: n.length > 0 ? n : void 0
      });
    },
    Ie = (s, t, i) => {
      s.stopPropagation();
      const n = i === "pending" ? "answered" : "pending";
      W.mutate({
        id: t,
        status: n
      });
    },
    je = s => {
      R(s.id), F(s.content), b([]);
      const t = [];
      if (s.imageUrls) try {
        t.push(...JSON.parse(s.imageUrls));
      } catch {} else s.imageUrl && t.push(s.imageUrl);
      E(t);
    },
    fe = s => {
      const t = 5 - L.length - f.length;
      if (t <= 0) {
        toast.error("\uC774\uBBF8\uC9C0\uB294 \uCD5C\uB300 5\uC7A5\uAE4C\uC9C0 \uCCA8\uBD80\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");
        return;
      }
      const i = Array.from(s).slice(0, t).map(n => ({
        file: n,
        preview: URL.createObjectURL(n)
      }));
      b(n => [...n, ...i]);
    },
    be = async s => {
      const t = Y.trim();
      if (!t) {
        toast.error("\uB2F5\uBCC0 \uB0B4\uC6A9\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694.");
        return;
      }
      const i = [...L];
      if (f.length > 0) try {
        for (const n of f) {
          const a = new FileReader(),
            r = await new Promise((d, h) => {
              a.onload = N => d((N.target?.result).split(",")[1]), a.onerror = h, a.readAsDataURL(n.file);
            }),
            c = await V.mutateAsync({
              fileName: n.file.name,
              fileData: r,
              contentType: n.file.type
            });
          i.push(c.url);
        }
      } catch {
        toast.error("\uC774\uBBF8\uC9C0 \uC5C5\uB85C\uB4DC\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
        return;
      }
      B.mutate({
        commentId: s,
        content: t,
        imageUrl: i[0] || null,
        imageUrls: i.length > 0 ? i : null
      });
    },
    qe = (s, t) => {
      confirm("\uC774 \uB2F5\uBCC0\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") && ee.mutate({
        commentId: s,
        inquiryId: t
      });
    },
    [g, p] = React.useState(1),
    q = 20,
    j = (P || []).filter(s => {
      const t = U === "all" || s.status === U,
        i = !S || s.title.toLowerCase().includes(S.toLowerCase());
      return t && i;
    }),
    u = Math.max(1, Math.ceil(j.length / q)),
    Ne = j.slice((g - 1) * q, g * q),
    ve = s => {
      de(s), p(1);
    },
    we = s => {
      le(s), p(1);
    };
  return xe ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : <AdminLayout children={<div className={"space-y-6"} children={[<div children={[<h1 className={"text-xl font-bold text-gray-800"} children={"\uBB38\uC758 \uAD00\uB9AC"} />, <p className={"text-xs text-gray-600 mt-1"} children={"\uACE0\uAC1D \uBB38\uC758\uB97C \uD655\uC778\uD558\uACE0 \uB2F5\uBCC0\uC744 \uC791\uC131\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB2F5\uBCC0 \uB4F1\uB85D \uC2DC \uACE0\uAC1D\uC5D0\uAC8C \uC790\uB3D9\uC73C\uB85C \uC774\uBA54\uC77C\uC774 \uBC1C\uC1A1\uB429\uB2C8\uB2E4."} />]} />, <div className={"grid grid-cols-3 gap-4"} children={[<Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"\uC804\uCCB4"} />} />, <CardContent children={<div className={"text-2xl font-bold"} children={P?.length || 0} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"\uB2F5\uBCC0 \uB300\uAE30"} />} />, <CardContent children={<div className={"text-2xl font-bold text-amber-600"} children={P?.filter(s => s.status === "pending").length || 0} />} />]} />, <Card children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-medium text-gray-600"} children={"\uB2F5\uBCC0 \uC644\uB8CC"} />} />, <CardContent children={<div className={"text-2xl font-bold text-green-600"} children={P?.filter(s => s.status === "answered").length || 0} />} />]} />]} />, <Card children={<CardContent className={"pt-4 pb-4"} children={<div className={"flex items-center gap-3"} children={[<div className={"relative flex-1"} children={[<Search className={"absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"} />, <Input placeholder={"\uC81C\uBAA9\uC73C\uB85C \uAC80\uC0C9..."} value={S} onChange={s => we(s.target.value)} className={"pl-8 h-8 text-xs"} />]} />, <div className={"flex items-center gap-1.5"} children={["all", "pending", "answered"].map(s => <Button size={"sm"} variant={U === s ? "default" : "outline"} className={"h-8 text-xs px-3"} onClick={() => ve(s)} children={s === "all" ? "\uC804\uCCB4" : s === "pending" ? "\uB2F5\uBCC0 \uB300\uAE30" : "\uB2F5\uBCC0 \uC644\uB8CC"} key={s} />)} />]} />} />} />, <Card children={[<CardHeader children={[<CardTitle children={"\uBB38\uC758 \uBAA9\uB85D"} />, <CardDescription children={["\uCD1D ", j.length, "\uAC74 \xB7 ", g, "/", u, "\uD398\uC774\uC9C0 \xB7 \uD56D\uBAA9\uC744 \uD074\uB9AD\uD558\uBA74 \uC0C1\uC138 \uB0B4\uC6A9\uACFC \uB2F5\uBCC0 \uD3FC\uC774 \uD3BC\uCCD0\uC9D1\uB2C8\uB2E4"]} />]} />, <CardContent className={"p-0"} children={j.length === 0 ? <div className={"text-center py-12 text-gray-500"} children={[<MessageSquare className={"w-12 h-12 mx-auto mb-4 text-gray-300"} />, <p children={S || U !== "all" ? "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4." : "\uBB38\uC758\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."} />]} /> : <div className={"divide-y divide-gray-200"} children={Ne.map(s => {
    const t = C === s.id,
      i = s.status === "pending",
      n = z[s.id] || [];
    return <div className={"bg-white"} children={[<div className={"flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors select-none"} onClick={() => ge(s.id)} children={[<div className={"flex items-center gap-1.5 shrink-0"} children={[<Badge className={`text-[10px] px-1.5 py-0.5 h-5 font-medium ${i ? "bg-amber-100 text-amber-700 border border-amber-300 hover:bg-amber-100" : "bg-green-100 text-green-700 border border-green-300 hover:bg-green-100"}`} variant={"outline"} children={i ? "\uB2F5\uBCC0 \uB300\uAE30" : "\uB2F5\uBCC0 \uC644\uB8CC"} />, <Button size={"sm"} variant={"outline"} className={`h-5 text-[10px] px-1.5 py-0 font-normal ${i ? "text-green-700 border-green-300 hover:bg-green-50" : "text-amber-700 border-amber-300 hover:bg-amber-50"}`} onClick={a => Ie(a, s.id, s.status)} disabled={W.isPending} children={i ? "\uB2F5\uBCC0 \uC644\uB8CC\uB85C \uBCC0\uACBD" : "\uB2F5\uBCC0 \uB300\uAE30\uB85C \uBCC0\uACBD"} />]} />, <div className={"flex-1 min-w-0 flex items-center gap-2"} children={[s.isPrivate && <Lock className={"w-3 h-3 text-gray-400 shrink-0"} />, <span className={"text-sm font-medium text-gray-900 truncate"} children={s.title} />]} />, <div className={"flex items-center gap-3 text-xs text-gray-400 shrink-0"} children={[<span className={"flex items-center gap-1"} children={[<User className={"w-3 h-3"} />, s.userId || "\uBE44\uD68C\uC6D0"]} />, <span className={"flex items-center gap-1"} children={[<Eye className={"w-3 h-3"} />, s.viewCount]} />, <span className={"flex items-center gap-1"} children={[<MessageSquare className={"w-3 h-3"} />, s.commentCount]} />, <span className={"flex items-center gap-1"} children={[<Calendar className={"w-3 h-3"} />, formatDistanceToNow(new Date(s.createdAt), {
      addSuffix: !0,
      locale: ko
    })]} />, t ? <ChevronUp className={"w-4 h-4 text-gray-400"} /> : <ChevronDown className={"w-4 h-4 text-gray-400"} />]} />]} />, t && <div className={"px-4 pb-5 bg-gray-50 border-t border-gray-100"} children={me && C === s.id ? <div className={"flex items-center justify-center py-8"} children={<LoaderCircle className={"w-6 h-6 animate-spin text-pink-500"} />} /> : m ? <div className={"space-y-4 pt-4"} children={[<div className={"bg-white rounded-lg border border-gray-200 p-4"} children={[<div className={"flex items-center gap-2 mb-2 text-xs text-gray-500"} children={[<User className={"w-3 h-3"} />, jsxRuntime.jsx(m.inquiry.userId ? "a" : "span", {
      href: m.inquiry.userId ? "/admin/customers/" + encodeURIComponent(String(m.inquiry.userId)) : void 0,
      className: m.inquiry.userId ? "inline-flex rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 font-semibold text-blue-700 hover:bg-blue-100" : void 0,
      title: m.inquiry.userId ? "\uD68C\uC6D0 \uC0C1\uC138\uC815\uBCF4 \uBCF4\uAE30" : void 0,
      children: m.inquiry.userName || m.inquiry.userEmail || m.inquiry.userId || "\uBE44\uD68C\uC6D0"
    }), <span children={"\xB7"} />, <span children={new Date(m.inquiry.createdAt).toLocaleDateString("ko-KR")} />, <span children={"\xB7"} />, <span children={["\uC870\uD68C ", m.inquiry.viewCount, "\uD68C"]} />]} />, <p className={"text-sm text-gray-800 whitespace-pre-wrap leading-relaxed"} children={m.inquiry.content} />, <InquiryOrderItems inquiry={m.inquiry} />, (() => {
      const a = [];
      if (m.inquiry.image_urls) try {
        a.push(...JSON.parse(m.inquiry.image_urls));
      } catch {}
      return a.length > 0 ? <div className={"flex flex-wrap gap-2 mt-3"} children={a.map((r, c) => <img src={r} alt={`\uCCA8\uBD80 \uC774\uBBF8\uC9C0${c + 1}`} className={"max-w-[160px] max-h-[120px] rounded-lg border border-gray-200 object-cover cursor-pointer"} onClick={() => window.open(r, "_blank")} key={c} />)} /> : null;
    })()]} />, m.comments.length > 0 && <div className={"space-y-2"} children={[<p className={"text-xs font-semibold text-gray-600"} children={["\uB2F5\uBCC0 (", m.comments.length, ")"]} />, m.comments.map(a => {
      const r = [];
      if (a.imageUrls) try {
        r.push(...JSON.parse(a.imageUrls));
      } catch {} else a.imageUrl && r.push(a.imageUrl);
      return <div className={"bg-blue-50 border border-blue-200 rounded-lg p-3"} children={oe === a.id ? <div className={"space-y-2"} children={[<Textarea value={Y} onChange={c => F(c.target.value)} rows={4} className={"resize-none text-sm bg-white"} />, <ReplyTranslationButton value={Y} onTranslated={F} onBusyChange={busy => setTranslationBusy(previous => ({
        ...previous,
        ["edit-" + a.id]: busy
      }))} />, <div className={"space-y-1"} children={[<div className={"flex flex-wrap gap-2"} children={[L.map((c, d) => <div className={"relative inline-block"} children={[<img src={c} alt={`\uC774\uBBF8\uC9C0${d + 1}`} className={"w-20 h-20 rounded-lg border border-blue-200 object-cover"} />, <button type={"button"} onClick={() => E(h => h.filter((N, v) => v !== d))} className={"absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600"} children={<CloseIcon className={"w-3 h-3"} />} />]} key={`existing-${d}`} />), f.map((c, d) => <div className={"relative inline-block"} children={[<img src={c.preview} alt={`\uC0C8 \uC774\uBBF8\uC9C0${d + 1}`} className={"w-20 h-20 rounded-lg border border-gray-200 object-cover"} />, <button type={"button"} onClick={() => {
        URL.revokeObjectURL(c.preview), b(h => h.filter((N, v) => v !== d));
      }} className={"absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600"} children={<CloseIcon className={"w-3 h-3"} />} />]} key={`new-${d}`} />), L.length + f.length < 5 && <button type={"button"} onClick={() => Z.current?.click()} className={"w-20 h-20 flex flex-col items-center justify-center gap-1 text-xs text-gray-500 hover:text-gray-700 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors"} children={[<ImagePlus className={"w-4 h-4"} />, <span children={"\uCD94\uAC00"} />]} />]} />, <input type={"file"} accept={"image/*"} multiple={!0} className={"hidden"} ref={Z} onChange={c => {
        c.target.files && fe(c.target.files), c.target.value = "";
      }} />]} />, <div className={"flex items-center gap-2 justify-end"} children={[<Button size={"sm"} variant={"outline"} className={"h-7 text-xs px-3"} onClick={() => {
        R(null), b([]), E([]);
      }} children={[<CircleX className={"w-3 h-3 mr-1"} />, "\uCDE8\uC18C"]} />, <Button size={"sm"} className={"h-7 text-xs px-3"} onClick={() => be(a.id)} disabled={B.isPending || translationBusy["edit-" + a.id]} children={[B.isPending || translationBusy["edit-" + a.id] ? <LoaderCircle className={"w-3 h-3 mr-1 animate-spin"} /> : <Check className={"w-3 h-3 mr-1"} />, "\uC800\uC7A5"]} />]} />]} /> : <jsxRuntime.Fragment children={[<div className={"flex items-center justify-between mb-1.5"} children={[<div className={"flex items-center gap-2 text-xs text-gray-500"} children={[<User className={"w-3 h-3"} />, <span className={"font-medium text-blue-700"} children={a.userName || "\uAD00\uB9AC\uC790"} />, (a.isAiGenerated || a.content.includes("AI\u304C\u81EA\u52D5\u751F\u6210")) && <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-100 text-violet-700 border border-violet-200"} children={[<Bot className={"w-2.5 h-2.5"} />, "AI\u81EA\u52D5\u56DE\u7B54"]} />, a.needsReview && <span className={"inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700 border border-amber-200"} children={[<span children={"\u26A0"} />, "\u691C\u8A0E\u5FC5\u8981"]} />, <span children={formatDistanceToNow(new Date(a.createdAt), {
        addSuffix: !0,
        locale: ko
      })} />]} />, <div className={"flex items-center gap-1"} children={[<Button size={"sm"} variant={"ghost"} className={"h-6 w-6 p-0 text-gray-400 hover:text-blue-600"} onClick={() => je(a)} children={[<Pencil className={"w-3 h-3"} />, "\uB4F1\uB85D \uC911..\uB2F5\uBCC0 \uB4F1\uB85D"]} />, " ", <Button size={"sm"} variant={"ghost"} className={"h-6 w-6 p-0 text-gray-400 hover:text-red-600"} onClick={() => qe(a.id, s.id)} disabled={ee.isPending} children={<Trash2 className={"w-3 h-3"} />} />]} />]} />, <p className={"text-sm text-gray-800 whitespace-pre-wrap leading-relaxed"} children={a.content} />, r.length > 0 && <div className={"flex flex-wrap gap-2 mt-2"} children={r.map((c, d) => <img src={c} alt={`\uCCA8\uBD80 \uC774\uBBF8\uC9C0${d + 1}`} className={"max-w-[160px] max-h-[120px] rounded-lg border border-blue-200 object-cover cursor-pointer"} onClick={() => window.open(c, "_blank")} key={d} />)} />]} />} key={a.id} />;
    })]} />, <div className={"bg-white rounded-lg border border-gray-200 p-4 space-y-3"} children={[<p className={"text-xs font-semibold text-gray-700"} children={"\uB2F5\uBCC0 \uC791\uC131"} />, <Textarea value={k[s.id] || ""} onChange={a => X(r => ({
      ...r,
      [s.id]: a.target.value
    }))} placeholder={"\uB2F5\uBCC0 \uB0B4\uC6A9\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694..."} rows={4} className={"resize-none text-sm"} />, <ReplyTranslationButton value={k[s.id] || ""} onTranslated={text => X(previous => ({
      ...previous,
      [s.id]: text
    }))} onBusyChange={busy => setTranslationBusy(previous => ({
      ...previous,
      [s.id]: busy
    }))} />, <div className={"space-y-2"} children={[<div className={"flex flex-wrap gap-2"} children={[n.map((a, r) => <div className={"relative inline-block"} children={[<img src={a.preview} alt={`\uCCA8\uBD80 \uC774\uBBF8\uC9C0${r + 1}`} className={"w-20 h-20 rounded-lg border border-gray-200 object-cover"} />, <button type={"button"} onClick={() => ue(s.id, r)} className={"absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600"} children={<CloseIcon className={"w-3 h-3"} />} />]} key={r} />), n.length < 5 && <button type={"button"} onClick={() => K.current[s.id]?.click()} className={"w-20 h-20 flex flex-col items-center justify-center gap-1 text-xs text-gray-500 hover:text-gray-700 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors"} children={[<ImagePlus className={"w-4 h-4"} />, <span children={"\uC774\uBBF8\uC9C0 \uCD94\uAC00"} />, <span className={"text-[10px] text-gray-400"} children={[n.length, "/5"]} />]} />]} />, <input type={"file"} accept={"image/*"} multiple={!0} className={"hidden"} ref={a => {
      K.current[s.id] = a;
    }} onChange={a => {
      a.target.files && pe(s.id, a.target.files), a.target.value = "";
    }} />]} />, <div className={"flex items-center justify-between"} children={[<Button size={"sm"} variant={"outline"} className={"h-8 text-xs px-3 border-emerald-200 text-emerald-700 hover:bg-emerald-50"} onClick={() => {
      const a = k[s.id]?.trim();
      if (!a) {
        toast.error("\uBA3C\uC800 \uB2F5\uBCC0\uC744 \uC791\uC131\uD574\uC8FC\uC138\uC694.");
        return;
      }
      const r = new URLSearchParams({
        q: s.title || "",
        a: a.slice(0, 500)
      });
      window.open(`/admin/ai-settings?${r.toString()}`, "_blank");
    }} children={[<koRecovered className={"w-3 h-3 mr-1.5"} />, "FAQ\uB85C \uC800\uC7A5"]} />, <Button size={"sm"} onClick={() => he(s.id)} disabled={O.isPending || translationBusy[s.id] || H[s.id] || !k[s.id]?.trim()} className={"h-8 text-xs px-4"} children={O.isPending || translationBusy[s.id] || H[s.id] ? <jsxRuntime.Fragment children={[<LoaderCircle className={"w-3 h-3 mr-1.5 animate-spin"} />, "\u767B\u9332\u4E2D..."]} /> : <jsxRuntime.Fragment children={[<Send className={"w-3 h-3 mr-1.5"} />, "\u8FD4\u7B54\u767B\u9332"]} />} />]} />]} />]} /> : null} />]} key={s.id} />;
  })} />} />]} />, u > 1 && <div className={"flex items-center justify-between"} children={[<p className={"text-xs text-gray-500"} children={["\uCD1D ", j.length, "\uAC74 \uC911 ", (g - 1) * q + 1, "~", Math.min(g * q, j.length), "\uAC74 \uD45C\uC2DC"]} />, <div className={"flex items-center gap-1"} children={[<Button size={"sm"} variant={"outline"} className={"h-7 px-2 text-xs"} disabled={g === 1} onClick={() => p(1)} children={"\xAB"} />, <Button size={"sm"} variant={"outline"} className={"h-7 px-2 text-xs"} disabled={g === 1} onClick={() => p(s => s - 1)} children={"\u2039"} />, Array.from({
    length: u
  }, (s, t) => t + 1).filter(s => s === 1 || s === u || Math.abs(s - g) <= 2).reduce((s, t, i, n) => (i > 0 && t - n[i - 1] > 1 && s.push("..."), s.push(t), s), []).map((s, t) => s === "..." ? <span className={"px-1 text-xs text-gray-400"} children={"..."} key={`ellipsis-${t}`} /> : <Button size={"sm"} variant={g === s ? "default" : "outline"} className={"h-7 w-7 p-0 text-xs"} onClick={() => p(s)} children={s} key={s} />), <Button size={"sm"} variant={"outline"} className={"h-7 px-2 text-xs"} disabled={g === u} onClick={() => p(s => s + 1)} children={"\u203A"} />, <Button size={"sm"} variant={"outline"} className={"h-7 px-2 text-xs"} disabled={g === u} onClick={() => p(u)} children={"\xBB"} />]} />]} />]} />} />;
}
export default AdminInquiries;
