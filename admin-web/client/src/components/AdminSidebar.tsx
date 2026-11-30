// November production behavior recovered into buildable source.
import { SearchCheck } from "lucide-react";
import { FileText } from "lucide-react";
import { CreditCard } from "lucide-react";
import { Settings } from "lucide-react";
import { Bell } from "lucide-react";
import { MailSearch } from "lucide-react";
import { Mail } from "lucide-react";
import { Bot } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { CircleHelp } from "lucide-react";
import { CalendarDays } from "lucide-react";
import { Megaphone } from "lucide-react";
import { Image } from "lucide-react";
import { Coins } from "lucide-react";
import { UserPlus } from "lucide-react";
import { Crown } from "lucide-react";
import { UserX } from "lucide-react";
import { Users } from "lucide-react";
import { Star } from "lucide-react";
import { Ticket } from "lucide-react";
import { Tag } from "lucide-react";
import { Package } from "lucide-react";
import { List } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { ChartColumn } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { LayoutDashboard } from "lucide-react";
import { House } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PanelLeftClose } from "lucide-react";
import { PanelLeftOpen } from "lucide-react";
import { Store } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import React from "react";
import { useLocation } from "wouter";
const navSections = [{
    title: "개요",
    items: [{
      label: "대시보드",
      href: "/admin",
      icon: <LayoutDashboard className={"w-4 h-4"} />
    }, {
      label: "방문자 애널리틱스",
      href: "/admin/analytics",
      icon: <TrendingUp className={"w-4 h-4"} />
    }, {
      label: "매출·주문 통계",
      href: "/admin/sales-stats",
      icon: <TrendingUp className={"w-4 h-4"} />
    }, {
      label: "상품·추천 분석",
      href: "/admin/product-analysis",
      icon: <ChartColumn className={"w-4 h-4"} />
    }]
  }, {
    title: "주문·상품",
    items: [{
      label: "주문 목록 - 장바구니",
      href: "/admin/cart-orders",
      icon: <ShoppingCart className={"w-4 h-4"} />
    }, {
      label: "주문 목록",
      href: "/admin/orders",
      icon: <List className={"w-4 h-4"} />
    }, {
      label: "주문 대량 관리",
      href: "/admin/ordersnew",
      icon: <List className={"w-4 h-4"} />
    }, {
      label: "상품 목록",
      href: "/admin/products",
      icon: <Package className={"w-4 h-4"} />
    }, {
      label: "카테고리",
      href: "/admin/categories",
      icon: <Tag className={"w-4 h-4"} />
    }, {
      label: "쿠폰 관리",
      href: "/admin/coupons",
      icon: <Ticket className={"w-4 h-4"} />
    }, {
      label: "리뷰 관리",
      href: "/admin/reviews",
      icon: <Star className={"w-4 h-4"} />
    }]
  }, {
    title: "고객·회원",
    items: [{
      label: "고객 목록",
      href: "/admin/customers",
      icon: <Users className={"w-4 h-4"} />
    }, {
      label: "탈퇴 회원 관리",
      href: "/admin/withdrawn-customers",
      icon: <UserX className={"w-4 h-4"} />
    }, {
      label: "회원 등급 설정",
      href: "/admin/membership-tiers",
      icon: <Crown className={"w-4 h-4"} />
    }, {
      label: "추천인 설정",
      href: "/admin/referral-settings",
      icon: <UserPlus className={"w-4 h-4"} />
    }, {
      label: "회원 통계",
      href: "/admin/member-stats",
      icon: <TrendingUp className={"w-4 h-4"} />
    }, {
      label: "포인트 설정",
      href: "/admin/point-settings",
      icon: <Coins className={"w-4 h-4"} />
    }, {
      label: "포인트 내역/지급",
      href: "/admin/point-history",
      icon: <Coins className={"w-4 h-4"} />
    }]
  }, {
    title: "콘텐츠",
    items: [{
      label: "배너 관리",
      href: "/admin/banners",
      icon: <Image className={"w-4 h-4"} />
    }, {
      label: "공지사항",
      href: "/admin/announcements",
      icon: <Megaphone className={"w-4 h-4"} />
    }, {
      label: "이벤트",
      href: "/admin/events",
      icon: <CalendarDays className={"w-4 h-4"} />
    }]
  }, {
    title: "고객지원",
    items: [{
      label: "문의 관리",
      href: "/admin/inquiries",
      icon: <CircleHelp className={"w-4 h-4"} />
    }, {
      label: "상품 Q&A 관리",
      href: "/admin/product-questions",
      icon: <MessageSquare className={"w-4 h-4"} />
    }, {
      label: "챗봇 관리",
      href: "/admin/chatbot",
      icon: <Bot className={"w-4 h-4"} />
    }, {
      label: "AI 자동 답변 설정",
      href: "/admin/ai-settings",
      icon: <Bot className={"w-4 h-4"} />
    }]
  }, {
    title: "이메일·알림",
    items: [{
      label: "Gmail 인박스",
      href: "/admin/gmail-inbox",
      icon: <Mail className={"w-4 h-4"} />
    }, {
      label: "이메일 관리",
      href: "/admin/email-management",
      icon: <Mail className={"w-4 h-4"} />
    }, {
      label: "이메일 미리보기",
      href: "/admin/email-preview-studio",
      icon: <MailSearch className={"w-4 h-4"} />
    }, {
      label: "대량 메일 발송",
      href: "/admin/bulk-email",
      icon: <Megaphone className={"w-4 h-4"} />
    }, {
      label: "알림 관리",
      href: "/admin/notifications",
      icon: <Bell className={"w-4 h-4"} />
    }]
  }, {
    title: "설정",
    items: [{
      label: "쇼핑몰 설정",
      href: "/admin/settings",
      icon: <Settings className={"w-4 h-4"} />
    }, {
      label: "결제 수단 설정",
      href: "/admin/payment-settings",
      icon: <CreditCard className={"w-4 h-4"} />
    }, {
      label: "특정상거래법 표기",
      href: "/admin/legal-notice",
      icon: <FileText className={"w-4 h-4"} />
    }, {
      label: "검색엔진 등록 관리",
      href: "/admin/search-console",
      icon: <SearchCheck className={"w-4 h-4"} />
    }]
  }],
  CA = navSections.flatMap(e => e.items);
function AdminSidebar() {
  const [e] = useLocation(),
    [n, s] = React.useState(!1),
    {
      data: r
    } = trpc.admin.badgeCounts.useQuery(void 0, {
      refetchInterval: 120 * 1e3,
      staleTime: 120 * 1e3
    }),
    o = u => u === "/admin" ? e === "/admin" || e === "/admin/dashboard" : e === u || e?.startsWith(u + "/"),
    c = u => r ? (u === "/admin/orders" || u === "/admin/ordersnew") && r.pendingOrders > 0 ? r.pendingOrders : u === "/admin/inquiries" && r.unansweredInquiries > 0 ? r.unansweredInquiries : u === "/admin/product-questions" && r.unansweredProductQuestions > 0 ? r.unansweredProductQuestions : null : null;
  return <aside className={cn("bg-white border-r border-gray-200 flex-shrink-0 transition-all duration-200 self-stretch flex flex-col", n ? "w-16" : "w-48")} children={[<div className={cn("border-b border-gray-200 flex items-center", n ? "px-3 py-4 justify-center" : "px-5 py-4 justify-between")} children={[!n && <Link href={"/admin"} className={"flex items-center gap-2"} children={[<Store className={"w-6 h-6 text-pink-600"} />, <div children={[<h2 className={"text-sm font-bold text-gray-900 leading-tight"} children={"OPAMALL"} />, <p className={"text-xs text-gray-400 leading-tight"} children={"관리 시스템"} />]} />]} />, n && <Store className={"w-6 h-6 text-pink-600"} />, <button onClick={() => s(!n)} className={"flex items-center justify-center w-7 h-7 rounded-md hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"} children={n ? <PanelLeftOpen className={"w-4 h-4"} /> : <PanelLeftClose className={"w-4 h-4"} />} />]} />, <nav className={cn("overflow-y-auto flex-1", n ? "px-1.5 py-1.5" : "px-2.5 py-1.5")} children={n ? <div className={"space-y-1"} children={CA.map(u => <Link href={u.href} className={cn("flex items-center justify-center w-9 h-9 mx-auto rounded-lg transition-colors", o(u.href) ? "bg-pink-50 text-pink-600" : "text-gray-500 hover:bg-gray-100 hover:text-gray-700")} title={u.label} children={u.icon} key={u.href} />)} /> : <div className={"space-y-3 py-1"} children={navSections.map(u => <div children={[<p className={"px-2.5 pb-0.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider"} children={u.title} />, <div className={"space-y-0.5"} children={u.items.map(f => {
    const m = c(f.href);
    return <Link href={f.href} className={cn("flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs transition-all", o(f.href) ? "bg-pink-50 text-pink-600 font-medium" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900")} children={[<span className={cn("transition-colors flex-shrink-0", o(f.href) ? "text-pink-500" : "text-gray-400")} children={f.icon} />, <span className={"flex-1"} children={f.label} />, m !== null && <Badge variant={"destructive"} className={"ml-auto text-[10px] px-1.5 py-0 h-4 min-w-[16px] flex-shrink-0"} children={m} />, o(f.href) && m === null && <span className={"ml-auto w-1.5 h-1.5 rounded-full bg-pink-500 flex-shrink-0"} />]} key={f.href} />;
  })} />]} key={u.title} />)} />} />, <div className={cn("border-t border-gray-200", n ? "p-2" : "p-3")} children={<Link href={"/"} className={cn("flex items-center gap-2 rounded-lg text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors", n ? "justify-center p-2" : "px-3 py-2")} children={[<House className={"w-4 h-4"} />, !n && <span children={"쇼핑몰로 돌아가기"} />]} />} />]} />;
}
export default AdminSidebar;
