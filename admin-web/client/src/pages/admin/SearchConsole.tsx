// November production behavior recovered into buildable source.
import { CircleCheckBig } from "lucide-react";
import { CircleAlert } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ExternalLink } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { CardDescription } from "@/components/ui/card";
import { Globe } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Search } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import React from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
const y = [{
    id: "google",
    name: "Google Search Console",
    settingKey: "SEARCH_GOOGLE_VERIFICATION",
    metaName: "google-site-verification",
    color: "bg-blue-50 border-blue-200",
    logoText: "G",
    consoleUrl: "https://search.google.com/search-console",
    helpUrl: "https://support.google.com/webmasters/answer/9008080",
    description: "Google 검색 결과에 사이트를 등록하고 검색 성능을 모니터링합니다.",
    steps: ["Google Search Console에 접속합니다.", "속성 추가 → URL 접두어 방식으로 사이트 URL을 입력합니다.", "HTML 태그 방식을 선택하면 content 값이 표시됩니다.", "해당 content 값을 아래에 입력합니다.", "저장 후 Google Search Console에서 확인 버튼을 클릭합니다."],
    placeholder: "예: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }, {
    id: "bing",
    name: "Bing Webmaster Tools",
    settingKey: "SEARCH_BING_VERIFICATION",
    metaName: "msvalidate.01",
    color: "bg-teal-50 border-teal-200",
    logoText: "B",
    consoleUrl: "https://www.bing.com/webmasters",
    helpUrl: "https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b",
    description: "Bing 및 Yahoo 검색 결과에 사이트를 등록합니다. (Yahoo는 Bing 인증으로 자동 포함)",
    steps: ["Bing Webmaster Tools에 접속합니다.", "사이트 추가 → 사이트 URL을 입력합니다.", "'메타 태그' 방식을 선택합니다.", "content 값을 아래에 입력합니다.", "저장 후 Bing에서 확인 버튼을 클릭합니다."],
    placeholder: "예: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }, {
    id: "yahoo",
    name: "Yahoo! Japan",
    settingKey: "SEARCH_YAHOO_VERIFICATION",
    metaName: "y_key",
    color: "bg-purple-50 border-purple-200",
    logoText: "Y",
    consoleUrl: "https://search.yahoo.co.jp/",
    helpUrl: "https://webmaster.yahoo.co.jp/",
    description: "Yahoo! Japan 검색에 사이트를 등록합니다.",
    steps: ["Yahoo! Japan サイトエクスプローラー에 접속합니다.", "사이트 등록 후 인증 코드를 발급받습니다.", "인증 코드를 아래에 입력합니다.", "저장 후 Yahoo에서 인증을 완료합니다."],
    placeholder: "예: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }, {
    id: "naver",
    name: "Naver Search Advisor",
    settingKey: "SEARCH_NAVER_VERIFICATION",
    metaName: "naver-site-verification",
    color: "bg-green-50 border-green-200",
    logoText: "N",
    consoleUrl: "https://searchadvisor.naver.com/",
    helpUrl: "https://searchadvisor.naver.com/guide/site-register",
    description: "네이버 검색 결과에 사이트를 등록합니다.",
    steps: ["네이버 서치어드바이저에 접속합니다.", "웹마스터 도구 → 사이트 등록에서 URL을 입력합니다.", "HTML 태그 방식을 선택하면 content 값이 표시됩니다.", "해당 content 값을 아래에 입력합니다.", "저장 후 소유 확인 버튼을 클릭합니다."],
    placeholder: "예: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }, {
    id: "baidu",
    name: "Baidu Search",
    settingKey: "SEARCH_BAIDU_VERIFICATION",
    metaName: "baidu-site-verification",
    color: "bg-red-50 border-red-200",
    logoText: "百",
    consoleUrl: "https://ziyuan.baidu.com/",
    helpUrl: "https://ziyuan.baidu.com/site/index",
    description: "바이두(중국) 검색 결과에 사이트를 등록합니다.",
    steps: ["바이두 자원 플랫폼에 접속합니다.", "사이트 관리 → 사이트 추가에서 URL을 입력합니다.", "HTML 태그 방식을 선택하면 content 값이 표시됩니다.", "해당 content 값을 아래에 입력합니다.", "저장 후 바이두에서 인증을 완료합니다."],
    placeholder: "예: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }, {
    id: "yandex",
    name: "Yandex Webmaster",
    settingKey: "SEARCH_YANDEX_VERIFICATION",
    metaName: "yandex-verification",
    color: "bg-orange-50 border-orange-200",
    logoText: "Я",
    consoleUrl: "https://webmaster.yandex.com/",
    helpUrl: "https://yandex.com/support/webmaster/service/rights.html",
    description: "Yandex(러시아) 검색 결과에 사이트를 등록합니다.",
    steps: ["Yandex Webmaster에 접속합니다.", "사이트 추가 후 메타 태그 방식을 선택합니다.", "content 값을 아래에 입력합니다.", "저장 후 Yandex에서 인증을 완료합니다."],
    placeholder: "예: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }],
  O = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /mypage/
Disallow: /checkout/
Disallow: /cart

Sitemap: https://opamall.net/sitemap.xml`;
function SearchConsole() {
  const {
      data: x,
      isLoading: se,
      refetch: B
    } = trpc.admin.siteSettings.getAll.useQuery(),
    {
      data: i,
      refetch: D
    } = trpc.searchConsole.getRobotsTxt.useQuery(),
    {
      data: v,
      refetch: H
    } = trpc.searchConsole.getSitemapStatus.useQuery(),
    d = trpc.admin.siteSettings.update.useMutation({
      onSuccess: () => {
        toast.success("설정이 저장되었습니다."), B();
      },
      onError: s => {
        toast.error(`저장 실패: ${s.message}`);
      }
    }),
    C = trpc.searchConsole.saveRobotsTxt.useMutation({
      onSuccess: () => {
        toast.success("robots.txt가 저장되었습니다."), D();
      },
      onError: s => {
        toast.error(`저장 실패: ${s.message}`);
      }
    }),
    N = trpc.searchConsole.refreshSitemap.useMutation({
      onSuccess: s => {
        toast.success(`사이트맵이 갱신되었습니다. (${s.generatedAt ? new Date(s.generatedAt).toLocaleString("ko-KR") : "완료"})`), H();
      },
      onError: s => {
        toast.error(`갱신 실패: ${s.message}`);
      }
    }),
    [o, w] = React.useState({}),
    [R, Y] = React.useState({}),
    [A, E] = React.useState(""),
    [T, j] = React.useState("");
  React.useEffect(() => {
    if (x) {
      const s = {};
      y.forEach(a => {
        const z = x.find(M => M.key === a.settingKey);
        s[a.settingKey] = z?.value || "";
      });
      const n = x.find(a => a.key === "SEARCH_GOOGLE_SITEMAP");
      E(n?.value || ""), w(s), Y(s);
    }
  }, [x]), React.useEffect(() => {
    i && j(i.content ?? i.defaultContent);
  }, [i]);
  const V = s => {
      d.mutate({
        key: s,
        value: o[s] || null
      });
    },
    F = () => {
      d.mutate({
        key: "SEARCH_GOOGLE_SITEMAP",
        value: A || null
      });
    },
    b = s => R[s] === o[s],
    m = s => !!R[s];
  return <AdminLayout children={<div className={"p-6 space-y-6 max-w-4xl"} children={[<div children={[<h1 className={"text-xl font-bold text-foreground flex items-center gap-2"} children={[<Search className={"w-5 h-5 text-primary"} />, "검색엔진 등록 관리"]} />, <p className={"text-xs text-muted-foreground mt-1"} children={"각 검색엔진에 사이트를 등록하면 검색 결과에 노출될 수 있습니다. 인증 코드를 입력하면 메타태그가 자동으로 삽입됩니다."} />]} />, <Alert className={"border-blue-200 bg-blue-50"} children={[<Info className={"w-4 h-4 text-blue-600"} />, <AlertDescription className={"text-blue-800 text-xs"} children={[<strong children={"사용 방법:"} />, " 각 검색엔진 콘솔에서 사이트를 등록한 후 발급받은 인증 코드(content 값)를 아래에 입력하고 저장하세요. 저장 즉시 사이트 전체 페이지의 <head>에 인증 메타태그가 자동으로 삽입됩니다."]} />]} />, <Card className={"border-gray-200"} children={[<CardHeader className={"pb-3"} children={[<CardTitle className={"text-sm font-semibold flex items-center gap-2"} children={[<Globe className={"w-4 h-4 text-gray-600"} />, "사이트맵 관리"]} />, <CardDescription className={"text-xs"} children={"사이트맵은 매일 새벽 2시(JST)에 자동으로 갱신됩니다. 수동 갱신도 가능합니다."} />]} />, <CardContent className={"space-y-4"} children={[<div className={"flex items-center justify-between bg-gray-50 rounded-lg p-3"} children={[<div className={"flex items-center gap-2"} children={[<Clock className={"w-4 h-4 text-gray-500"} />, <div children={[<p className={"text-xs font-medium text-gray-700"} children={"마지막 갱신 시각"} />, <p className={"text-xs text-muted-foreground"} children={v?.lastGeneratedAt ? new Date(v.lastGeneratedAt).toLocaleString("ko-KR") : "아직 갱신되지 않았습니다."} />]} />]} />, <div className={"flex items-center gap-2"} children={[<Badge variant={"outline"} className={"text-xs text-green-700 border-green-300 bg-green-50"} children={"매일 02:00 JST 자동 갱신"} />, <Button size={"sm"} variant={"outline"} className={"h-7 text-xs gap-1"} onClick={() => N.mutate()} disabled={N.isPending} children={[N.isPending ? <LoaderCircle className={"w-3 h-3 animate-spin"} /> : <RefreshCw className={"w-3 h-3"} />, "지금 갱신"]} />]} />]} />, <div className={"flex items-center gap-2 text-xs text-muted-foreground bg-muted rounded p-2 font-mono"} children={[<span className={"text-gray-500"} children={"URL:"} />, <a href={"https://opamall.net/sitemap.xml"} target={"_blank"} rel={"noopener noreferrer"} className={"text-primary hover:underline flex items-center gap-1"} children={["https://opamall.net/sitemap.xml", <ExternalLink className={"w-3 h-3"} />]} />]} />, <div className={"space-y-1.5"} children={[<Label htmlFor={"sitemap-url"} className={"text-xs font-medium"} children={"검색엔진 콘솔 제출용 사이트맵 URL"} />, <div className={"flex gap-2 items-center"} children={[<Input id={"sitemap-url"} className={"text-xs h-8"} placeholder={"예: https://opamall.net/sitemap.xml"} value={A} onChange={s => E(s.target.value)} />, <Button size={"sm"} className={"h-8 text-xs shrink-0"} onClick={F} disabled={d.isPending} children={"저장"} />]} />, <p className={"text-xs text-muted-foreground"} children={"이 URL을 각 검색엔진 콘솔의 사이트맵 제출 항목에 입력하면 크롤링 속도가 빨라집니다."} />]} />, <div className={"text-xs text-muted-foreground bg-blue-50 border border-blue-100 rounded p-3 space-y-1"} children={[<p className={"font-medium text-blue-700"} children={"자동 생성 사이트맵에 포함되는 페이지:"} />, <ul className={"list-disc list-inside space-y-0.5 text-blue-600"} children={[<li children={"홈, 상품 목록, 세일, 랭킹, 신상품 등 주요 정적 페이지"} />, <li children={"전체 카테고리 페이지"} />, <li children={"전체 상품 상세 페이지 (최종 수정일 포함)"} />, <li children={"공지사항 및 이벤트 상세 페이지"} />]} />]} />]} />]} />, <Card className={"border-gray-200"} children={[<CardHeader className={"pb-3"} children={[<CardTitle className={"text-sm font-semibold flex items-center gap-2"} children={[<FileText className={"w-4 h-4 text-gray-600"} />, "robots.txt 편집"]} />, <CardDescription className={"text-xs"} children={["검색엔진 크롤러의 접근 범위를 제어합니다. 저장 즉시", "", <a href={"https://opamall.net/robots.txt"} target={"_blank"} rel={"noopener noreferrer"} className={"text-primary hover:underline"} children={"https://opamall.net/robots.txt"} />, "에 반영됩니다."]} />]} />, <CardContent className={"space-y-3"} children={[<Textarea className={"font-mono text-xs min-h-[200px] resize-y"} value={T} onChange={s => j(s.target.value)} placeholder={O} />, <div className={"flex items-center justify-between"} children={[<Button size={"sm"} variant={"outline"} className={"h-7 text-xs"} onClick={() => j(O)} children={"기본값으로 초기화"} />, <Button size={"sm"} className={"h-8 text-xs"} onClick={() => C.mutate({
    content: T
  })} disabled={C.isPending} children={[C.isPending ? <LoaderCircle className={"w-3 h-3 animate-spin mr-1"} /> : null, "저장"]} />]} />, <Alert className={"border-yellow-200 bg-yellow-50 py-2"} children={[<CircleAlert className={"w-3 h-3 text-yellow-600"} />, <AlertDescription className={"text-yellow-800 text-xs"} children={[<strong children={"주의:"} />, " /admin/, /api/, /mypage/ 등 민감한 경로는 반드시 Disallow 처리하세요. 잘못된 설정은 검색엔진이 중요 페이지를 크롤링하지 못하게 할 수 있습니다."]} />]} />]} />]} />, y.map(s => <Card className={`border ${s.color}`} children={[<CardHeader className={"pb-3"} children={<div className={"flex items-start justify-between"} children={[<div className={"flex items-center gap-3"} children={[<div className={"w-8 h-8 rounded-full bg-white border flex items-center justify-center text-sm font-bold"} children={s.logoText} />, <div children={[<CardTitle className={"text-sm font-semibold flex items-center gap-2"} children={[s.name, m(s.settingKey) && <Badge variant={"outline"} className={"text-xs text-green-700 border-green-300 bg-green-50 gap-1 py-0"} children={[<CircleCheckBig className={"w-3 h-3"} />, " 등록됨"]} />]} />, <CardDescription className={"text-xs mt-0.5"} children={s.description} />]} />]} />, <a href={s.consoleUrl} target={"_blank"} rel={"noopener noreferrer"} className={"text-xs text-primary hover:underline flex items-center gap-1 shrink-0"} children={["콘솔 열기 ", <ExternalLink className={"w-3 h-3"} />]} />]} />} />, <CardContent className={"space-y-4"} children={[<details className={"group"} children={[<summary className={"text-xs text-muted-foreground cursor-pointer hover:text-foreground flex items-center gap-1 select-none"} children={[<CircleAlert className={"w-3 h-3"} />, "등록 방법 보기"]} />, <ol className={"mt-2 space-y-1 pl-4 list-decimal text-xs text-muted-foreground"} children={s.steps.map((n, a) => <li children={n} key={a} />)} />]} />, <div className={"space-y-1.5"} children={[<Label htmlFor={`engine-${s.id}`} className={"text-xs font-medium"} children={"인증 코드 (content 값)"} />, <div className={"flex gap-2 items-center"} children={[<Input id={`engine-${s.id}`} className={"text-xs h-8 font-mono"} placeholder={s.placeholder} value={o[s.settingKey] || ""} onChange={n => w(a => ({
    ...a,
    [s.settingKey]: n.target.value
  }))} />, <Button size={"sm"} className={"h-8 text-xs shrink-0"} onClick={() => V(s.settingKey)} disabled={d.isPending || b(s.settingKey)} variant={b(s.settingKey) ? "outline" : "default"} children={b(s.settingKey) ? "저장됨" : "저장"} />]} />, o[s.settingKey] && <div className={"bg-muted rounded p-2 text-xs font-mono text-muted-foreground break-all"} children={['<meta name="', s.metaName, '" content="', o[s.settingKey], '" />']} />]} />, <p className={"text-xs text-muted-foreground"} children={["자세한 등록 방법은", "", <a href={s.helpUrl} target={"_blank"} rel={"noopener noreferrer"} className={"text-primary hover:underline"} children={"공식 도움말"} />, "을 참고하세요."]} />]} />]} key={s.id} />), <Card className={"border-gray-200"} children={[<CardHeader className={"pb-3"} children={<CardTitle className={"text-sm font-semibold"} children={"등록 현황 요약"} />} />, <CardContent children={<div className={"grid grid-cols-2 sm:grid-cols-3 gap-3"} children={y.map(s => <div className={"flex items-center gap-2 text-xs"} children={[<div className={`w-2 h-2 rounded-full ${m(s.settingKey) ? "bg-green-500" : "bg-gray-300"}`} />, <span className={m(s.settingKey) ? "text-foreground font-medium" : "text-muted-foreground"} children={s.name.split("")[0]} />, m(s.settingKey) ? <Badge variant={"outline"} className={"text-xs text-green-700 border-green-300 py-0 px-1"} children={"완료"} /> : <Badge variant={"outline"} className={"text-xs text-gray-400 border-gray-200 py-0 px-1"} children={"미등록"} />]} key={s.id} />)} />} />]} />]} />} />;
}
export default SearchConsole;
