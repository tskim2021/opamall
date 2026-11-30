// November production behavior recovered into buildable source.
import { Textarea } from "@/components/ui/textarea";
import { Paperclip } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { Reply } from "lucide-react";
import { MailOpen } from "lucide-react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail } from "lucide-react";
import { LoaderCircle } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import { CircleAlert } from "lucide-react";
import { Star } from "lucide-react";
import { Send } from "lucide-react";
import { Inbox } from "lucide-react";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import React from "react";
function ta(e) {
  if (!e) return "";
  try {
    const t = new Date(e),
      l = new Date().getTime() - t.getTime(),
      r = Math.floor(l / 864e5);
    return r === 0 ? t.toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit"
    }) : r < 7 ? t.toLocaleDateString("ko-KR", {
      weekday: "short"
    }) : t.toLocaleDateString("ko-KR", {
      month: "short",
      day: "numeric"
    });
  } catch {
    return e;
  }
}
function la(e) {
  return e.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
function ConnectGmail({
  onConnect: e
}) {
  const t = trpc.gmail.getAuthUrl.useQuery({
      origin: window.location.origin
    }, {
      enabled: !1
    }),
    n = async () => {
      const l = await t.refetch();
      l.data?.url && (window.location.href = l.data.url);
    };
  return <div className={"flex flex-col items-center justify-center h-full min-h-[400px] gap-6"} children={[<div className={"w-16 h-16 rounded-full bg-red-50 flex items-center justify-center"} children={<Mail className={"w-8 h-8 text-red-500"} />} />, <div className={"text-center"} children={[<h2 className={"text-xl font-semibold text-gray-900 mb-2"} children={"Gmail 연동이 필요합니다"} />, <p className={"text-gray-500 text-sm max-w-sm"} children={["support@cocokusuri.com 계정의 Gmail을 연동하면", <br />, "관리자 대시보드에서 메일을 읽고 답장할 수 있습니다."]} />]} />, <div className={"bg-amber-50 border border-amber-200 rounded-lg p-4 max-w-md text-sm text-amber-800"} children={[<p className={"font-medium mb-1"} children={"연동 전 확인 사항"} />, <ul className={"list-disc list-inside space-y-1 text-amber-700"} children={[<li children={"Google Cloud Console에서 리디렉션 URI 등록 필요"} />, <li children={["승인된 리디렉션 URI: ", <code className={"bg-amber-100 px-1 rounded text-xs"} children={[window.location.origin, "/api/gmail/callback"]} />]} />, <li children={"Gmail API 사용 설정 필요"} />]} />]} />, <Button onClick={n} className={"bg-red-500 hover:bg-red-600 text-white gap-2"} disabled={t.isFetching} children={[t.isFetching ? <LoaderCircle className={"w-4 h-4 animate-spin"} /> : <Mail className={"w-4 h-4"} />, "Google 계정으로 연동하기"]} />]} />;
}
function MessageListItem({
  msg: e,
  isSelected: t,
  onClick: n
}) {
  return <div onClick={n} className={`flex items-start gap-3 px-4 py-3 cursor-pointer border-b border-gray-100 hover:bg-gray-50 transition-colors ${t ? "bg-blue-50 border-l-2 border-l-blue-500" : ""} ${e.isRead ? "bg-gray-50/50" : "bg-white"}`} children={[<div className={"mt-1 flex-shrink-0"} children={e.isRead ? <MailOpen className={"w-4 h-4 text-gray-400"} /> : <Mail className={"w-4 h-4 text-blue-500"} />} />, <div className={"flex-1 min-w-0"} children={[<div className={"flex items-center justify-between gap-2"} children={[<span className={`text-sm truncate ${e.isRead ? "text-gray-700" : "font-semibold text-gray-900"}`} children={e.fromEmail || e.from} />, <span className={"text-xs text-gray-400 flex-shrink-0"} children={ta(e.date)} />]} />, <div className={`text-sm truncate mt-0.5 ${e.isRead ? "text-gray-600" : "font-medium text-gray-800"}`} children={e.subject} />, <div className={"text-xs text-gray-400 truncate mt-0.5"} children={la(e.snippet)} />, e.hasAttachment && <Paperclip className={"w-3 h-3 text-gray-400 mt-1"} />]} />]} />;
}
function ReplyForm({
  msg: e,
  onSent: t,
  onCancel: n
}) {
  const [l, r] = React.useState(""),
    d = trpc.gmail.sendEmail.useMutation({
      onSuccess: () => {
        toast.success("메일을 발송했습니다."), t();
      },
      onError: m => toast.error(`발송 실패: ${m.message}`)
    }),
    p = () => {
      if (!l.trim()) return toast.error("내용을 입력해주세요.");
      const m = e.subject.startsWith("Re:") ? e.subject : `Re: ${e.subject}`;
      d.mutate({
        to: e.fromEmail || e.from,
        subject: m,
        body: l.replace(/\n/g, "<br>"),
        threadId: e.threadId
      });
    };
  return <div className={"border border-gray-200 rounded-lg p-4 bg-gray-50"} children={[<div className={"text-sm text-gray-500 mb-2"} children={[<span className={"font-medium"} children={"받는 사람:"} />, " ", e.fromEmail || e.from]} />, <div className={"text-sm text-gray-500 mb-3"} children={[<span className={"font-medium"} children={"제목:"} />, " ", e.subject.startsWith("Re:") ? e.subject : `Re: ${e.subject}`]} />, <Textarea value={l} onChange={m => r(m.target.value)} placeholder={"답장 내용을 입력하세요..."} className={"min-h-[120px] bg-white text-sm"} autoFocus={!0} />, <div className={"flex gap-2 mt-3"} children={[<Button size={"sm"} onClick={p} disabled={d.isPending} className={"gap-1.5"} children={[d.isPending ? <LoaderCircle className={"w-3.5 h-3.5 animate-spin"} /> : <Send className={"w-3.5 h-3.5"} />, "발송"]} />, <Button size={"sm"} variant={"outline"} onClick={n} children={"취소"} />]} />]} />;
}
function ComposeForm({
  onSent: e,
  onCancel: t
}) {
  const [n, l] = React.useState(""),
    [r, d] = React.useState(""),
    [p, m] = React.useState(""),
    h = trpc.gmail.sendEmail.useMutation({
      onSuccess: () => {
        toast.success("메일을 발송했습니다."), e();
      },
      onError: x => toast.error(`발송 실패: ${x.message}`)
    }),
    y = () => {
      if (!n.trim()) return toast.error("받는 사람을 입력해주세요.");
      if (!r.trim()) return toast.error("제목을 입력해주세요.");
      if (!p.trim()) return toast.error("내용을 입력해주세요.");
      h.mutate({
        to: n,
        subject: r,
        body: p.replace(/\n/g, "<br>")
      });
    };
  return <div className={"space-y-3"} children={[<div children={[<label className={"text-xs font-medium text-gray-500 mb-1 block"} children={"받는 사람"} />, <Input value={n} onChange={x => l(x.target.value)} placeholder={"이메일 주소"} className={"text-sm"} />]} />, <div children={[<label className={"text-xs font-medium text-gray-500 mb-1 block"} children={"제목"} />, <Input value={r} onChange={x => d(x.target.value)} placeholder={"메일 제목"} className={"text-sm"} />]} />, <div children={[<label className={"text-xs font-medium text-gray-500 mb-1 block"} children={"내용"} />, <Textarea value={p} onChange={x => m(x.target.value)} placeholder={"메일 내용을 입력하세요..."} className={"min-h-[200px] text-sm"} />]} />, <div className={"flex gap-2"} children={[<Button onClick={y} disabled={h.isPending} className={"gap-1.5"} children={[h.isPending ? <LoaderCircle className={"w-4 h-4 animate-spin"} /> : <Send className={"w-4 h-4"} />, "발송"]} />, <Button variant={"outline"} onClick={t} children={"취소"} />]} />]} />;
}
function GmailInbox() {
  const [e, t] = React.useState(null),
    [n, l] = React.useState(!1),
    [r, d] = React.useState(!1),
    [p, m] = React.useState(""),
    [h, y] = React.useState(""),
    [x, z] = React.useState(["INBOX"]),
    [P, v] = React.useState(),
    [k, w] = React.useState([]),
    b = trpc.useUtils();
  React.useEffect(() => {
    const s = new URLSearchParams(window.location.search);
    s.get("connected") === "1" && (toast.success("Gmail 연동이 완료되었습니다!"), window.history.replaceState({}, "", "/admin/gmail-inbox")), s.get("error") && (toast.error(`연동 오류: ${s.get("error")}`), window.history.replaceState({}, "", "/admin/gmail-inbox"));
  }, []);
  const j = trpc.gmail.isConnected.useQuery(void 0, {
      retry: 1
    }),
    T = trpc.gmail.unreadCount.useQuery(void 0, {
      enabled: j.data?.connected === !0,
      refetchInterval: 6e4
    }),
    I = trpc.gmail.listMessages.useQuery({
      maxResults: 20,
      labelIds: x,
      pageToken: P,
      query: p || void 0
    }, {
      enabled: j.data?.connected === !0,
      retry: 1
    }),
    A = trpc.gmail.trashMessage.useMutation({
      onSuccess: () => {
        toast.success("메일을 삭제했습니다."), t(null), b.gmail.listMessages.invalidate();
      },
      onError: s => toast.error(`삭제 실패: ${s.message}`)
    }),
    Q = trpc.gmail.markAsUnread.useMutation({
      onSuccess: () => {
        b.gmail.listMessages.invalidate(), b.gmail.unreadCount.invalidate();
      }
    }),
    U = s => {
      t(s), l(!1);
    },
    L = () => {
      m(h), v(void 0), w([]);
    },
    B = () => {
      const s = I.data?.nextPageToken;
      s && (w(u => [...u, P ?? ""]), v(s));
    },
    F = () => {
      const s = k[k.length - 1];
      w(u => u.slice(0, -1)), v(s || void 0);
    },
    H = [{
      label: "받은 편지함",
      ids: ["INBOX"],
      icon: <Inbox className={"w-4 h-4"} />
    }, {
      label: "보낸 편지함",
      ids: ["SENT"],
      icon: <Send className={"w-4 h-4"} />
    }, {
      label: "중요",
      ids: ["STARRED"],
      icon: <Star className={"w-4 h-4"} />
    }, {
      label: "스팸",
      ids: ["SPAM"],
      icon: <CircleAlert className={"w-4 h-4"} />
    }];
  if (j.isLoading) return <AdminLayout noPadding={!0} children={<div className={"flex items-center justify-center h-full"} children={<LoaderCircle className={"w-6 h-6 animate-spin text-gray-400"} />} />} />;
  if (!j.data?.connected) return <AdminLayout children={[<div className={"mb-4"} children={[<h1 className={"text-xl font-bold text-gray-900"} children={"Gmail 인박스"} />, <p className={"text-sm text-gray-500 mt-1"} children={"support@cocokusuri.com"} />]} />, <ConnectGmail onConnect={() => j.refetch()} />]} />;
  const D = I.data?.messages ?? [];
  return <AdminLayout noPadding={!0} children={[<div className={"flex flex-col h-full"} children={[<div className={"flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white flex-shrink-0"} children={[<div className={"flex items-center gap-3"} children={[<Mail className={"w-5 h-5 text-red-500"} />, <div children={[<h1 className={"text-base font-bold text-gray-900"} children={"Gmail 인박스"} />, <p className={"text-xs text-gray-400"} children={"support@cocokusuri.com"} />]} />, (T.data?.count ?? 0) > 0 && <Badge className={"bg-red-500 text-white text-xs px-2"} children={T.data?.count} />]} />, <div className={"flex items-center gap-2"} children={[<Button size={"sm"} variant={"outline"} className={"gap-1.5 text-xs"} onClick={() => d(!0)} children={[<Send className={"w-3.5 h-3.5"} />, "새 메일 작성"]} />, <Button size={"sm"} variant={"outline"} onClick={() => {
    b.gmail.listMessages.invalidate(), b.gmail.unreadCount.invalidate();
  }} className={"gap-1.5 text-xs"} children={[<RefreshCw className={`w-3.5 h-3.5 ${I.isFetching ? "animate-spin" : ""}`} />, "새로고침"]} />]} />]} />, <div className={"flex items-center gap-1 px-4 py-2 border-b border-gray-100 bg-white flex-shrink-0"} children={[H.map(s => <button onClick={() => {
    z(s.ids), v(void 0), w([]), t(null);
  }} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${JSON.stringify(x) === JSON.stringify(s.ids) ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-100"}`} children={[s.icon, s.label]} key={s.ids.join(",")} />), <div className={"ml-auto flex items-center gap-1"} children={[<Input value={h} onChange={s => y(s.target.value)} onKeyDown={s => s.key === "Enter" && L()} placeholder={"메일 검색..."} className={"h-7 text-xs w-48"} />, <Button size={"sm"} variant={"outline"} className={"h-7 px-2"} onClick={L} children={<Search className={"w-3.5 h-3.5"} />} />, p && <Button size={"sm"} variant={"ghost"} className={"h-7 px-2 text-xs text-gray-500"} onClick={() => {
    m(""), y("");
  }} children={"초기화"} />]} />]} />, <div className={"flex flex-1 overflow-hidden"} children={[<div className={"w-80 flex-shrink-0 border-r border-gray-200 overflow-y-auto bg-white"} children={I.isLoading ? <div className={"flex items-center justify-center h-32"} children={<LoaderCircle className={"w-5 h-5 animate-spin text-gray-400"} />} /> : D.length === 0 ? <div className={"flex flex-col items-center justify-center h-32 text-gray-400 gap-2"} children={[<MailOpen className={"w-8 h-8"} />, <p className={"text-sm"} children={"메일이 없습니다"} />]} /> : <jsxRuntime.Fragment children={[D.map(s => <MessageListItem msg={s} isSelected={e?.id === s.id} onClick={() => U(s)} key={s.id} />), <div className={"flex items-center justify-between px-4 py-3 border-t border-gray-100"} children={[<Button size={"sm"} variant={"outline"} className={"text-xs h-7"} disabled={k.length === 0} onClick={F} children={"이전"} />, <Button size={"sm"} variant={"outline"} className={"text-xs h-7"} disabled={!I.data?.nextPageToken} onClick={B} children={"다음"} />]} />]} />} />, <div className={"flex-1 overflow-y-auto bg-white"} children={e ? <div className={"p-6"} children={[<div className={"flex items-start justify-between mb-4"} children={[<div className={"flex-1"} children={[<h2 className={"text-lg font-semibold text-gray-900 mb-2"} children={e.subject} />, <div className={"space-y-1 text-sm text-gray-600"} children={[<div children={[<span className={"font-medium"} children={"보낸 사람:"} />, " ", e.from]} />, <div children={[<span className={"font-medium"} children={"받는 사람:"} />, " ", e.to]} />, <div children={[<span className={"font-medium"} children={"날짜:"} />, " ", e.date]} />]} />]} />, <div className={"flex items-center gap-1 ml-4"} children={[<Button size={"sm"} variant={"outline"} className={"gap-1.5 text-xs"} onClick={() => l(!n)} children={[<Reply className={"w-3.5 h-3.5"} />, "답장"]} />, <Button size={"sm"} variant={"outline"} className={"gap-1.5 text-xs"} onClick={() => Q.mutate({
    messageId: e.id
  })} children={[<Mail className={"w-3.5 h-3.5"} />, "읽지 않음"]} />, <Button size={"sm"} variant={"outline"} className={"gap-1.5 text-xs text-red-500 hover:text-red-600"} onClick={() => {
    confirm("이 메일을 삭제하시겠습니까?") && A.mutate({
      messageId: e.id
    });
  }} children={[<Trash2 className={"w-3.5 h-3.5"} />, "삭제"]} />]} />]} />, <hr className={"border-gray-200 mb-4"} />, n && <div className={"mb-4"} children={<ReplyForm msg={e} onSent={() => {
    l(!1), b.gmail.listMessages.invalidate();
  }} onCancel={() => l(!1)} />} />, <div className={"border border-gray-200 rounded-lg overflow-hidden"} children={e.body ? <iframe srcDoc={e.body} className={"w-full min-h-[400px] border-0"} sandbox={"allow-same-origin"} title={"메일 본문"} onLoad={s => {
    const u = s.currentTarget;
    try {
      const E = u.contentDocument?.body?.scrollHeight;
      E && (u.style.height = `${E + 32}px`);
    } catch {}
  }} /> : <div className={"p-4 text-sm text-gray-500 whitespace-pre-wrap"} children={e.snippet} />} />]} /> : <div className={"flex flex-col items-center justify-center h-full text-gray-400 gap-3"} children={[<MailOpen className={"w-12 h-12"} />, <p className={"text-sm"} children={"메일을 선택하면 내용이 표시됩니다"} />]} />} />]} />]} />, <Dialog open={r} onOpenChange={d} children={<DialogContent className={"max-w-lg"} children={[<DialogHeader children={<DialogTitle className={"flex items-center gap-2"} children={[<Send className={"w-4 h-4"} />, "새 메일 작성"]} />} />, <ComposeForm onSent={() => {
    d(!1), b.gmail.listMessages.invalidate();
  }} onCancel={() => d(!1)} />]} />} />]} />;
}
export default GmailInbox;
