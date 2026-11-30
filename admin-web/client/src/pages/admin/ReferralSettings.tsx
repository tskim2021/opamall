// November production behavior recovered into buildable source.
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Users } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Gift } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { UserPlus } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "sonner";
import React from "react";
import { trpc } from "@/lib/trpc";
function ReferralSettings() {
  const {
      data: a,
      isLoading: j
    } = trpc.membership.referral.getSettings.useQuery(),
    {
      data: r
    } = trpc.membership.referral.adminGetRewards.useQuery({
      page: 1,
      limit: 20
    }),
    [s, c] = React.useState({
      signupReferrerReward: 500,
      signupRefereeReward: 500,
      purchaseReferrerReward: 1e3,
      purchaseRefereeReward: 1e3,
      isActive: !0
    });
  React.useEffect(() => {
    a && c({
      signupReferrerReward: a.signupReferrerReward,
      signupRefereeReward: a.signupRefereeReward,
      purchaseReferrerReward: a.purchaseReferrerReward,
      purchaseRefereeReward: a.purchaseRefereeReward,
      isActive: a.isActive
    });
  }, [a]);
  const x = trpc.membership.referral.updateSettings.useMutation({
      onSuccess: () => toast.success("추천인 설정이 저장되었습니다."),
      onError: t => toast.error(t.message)
    }),
    u = () => {
      x.mutate(s);
    },
    N = r?.rewards?.length || 0,
    b = r?.rewards?.filter(t => t.status === "completed").length || 0,
    y = r?.rewards?.reduce((t, g) => t + g.referrerReward, 0) || 0,
    v = r?.rewards?.reduce((t, g) => t + g.refereeReward, 0) || 0;
  return <AdminLayout children={<div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={<div className={"flex items-center gap-3"} children={[<UserPlus className={"w-6 h-6 text-blue-500"} />, <h2 className={"text-xl font-bold"} children={"추천인 제도 설정"} />]} />} />, <div className={"grid grid-cols-6 gap-2"} children={[<Card className={"bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-blue-600"} children={N} />, <div className={"text-xs text-gray-600 mt-1"} children={"전체 보상"} />]} />} />, <Card className={"bg-gradient-to-br from-green-50 to-green-100 border-green-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-green-600"} children={b} />, <div className={"text-xs text-gray-600 mt-1"} children={"완료된 보상"} />]} />} />, <Card className={"bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-orange-600"} children={y.toLocaleString()} />, <div className={"text-xs text-gray-600 mt-1"} children={"추천인 포인트"} />]} />} />, <Card className={"bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 select-none"} children={<CardContent className={"pt-4 pb-4 text-center"} children={[<div className={"text-2xl font-bold text-purple-600"} children={v.toLocaleString()} />, <div className={"text-xs text-gray-600 mt-1"} children={"피추천인 포인트"} />]} />} />]} />, <Card className={"border-blue-200 bg-blue-50/50"} children={<CardContent className={"p-3"} children={<p className={"text-xs text-blue-800"} children={[<strong children={"추천인 제도:"} />, " 회원이 다른 사람을 추천하면 회원가입 및 첫 구매 시 포인트를 지급하는 제도입니다. 아래에서 각 단계별 보상 포인트를 설정할 수 있습니다."]} />} />} />, <Card children={[<CardHeader children={<CardTitle className={"flex items-center justify-between"} children={[<span className={"flex items-center gap-2"} children={[<Gift className={"w-4 h-4 text-pink-500"} />, "보상 설정"]} />, <div className={"flex items-center gap-2"} children={[<Label className={"text-sm font-normal"} children={"추천인 제도 활성화"} />, <Switch checked={s.isActive} onCheckedChange={t => c({
    ...s,
    isActive: t
  })} />]} />]} />} />, <CardContent children={<div className={"space-y-6"} children={[<div className={"border rounded-lg p-4 bg-gray-50"} children={[<h3 className={"font-semibold mb-4 text-sm text-gray-700 flex items-center gap-2"} children={[<Users className={"w-4 h-4 text-blue-500"} />, "회원가입 시 보상"]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label className={"text-xs font-semibold text-gray-700"} children={"추천인 보상 (포인트)"} />, <Input type={"number"} className={"mt-1 h-8 text-sm"} value={s.signupReferrerReward} onChange={t => c({
    ...s,
    signupReferrerReward: parseInt(t.target.value) || 0
  })} />, <p className={"text-xs text-gray-500 mt-1"} children={"추천한 사람이 받는 포인트"} />]} />, <div children={[<Label className={"text-xs font-semibold text-gray-700"} children={"피추천인 보상 (포인트)"} />, <Input type={"number"} className={"mt-1 h-8 text-sm"} value={s.signupRefereeReward} onChange={t => c({
    ...s,
    signupRefereeReward: parseInt(t.target.value) || 0
  })} />, <p className={"text-xs text-gray-500 mt-1"} children={"추천받은 사람이 받는 포인트"} />]} />]} />]} />, <div className={"border rounded-lg p-4 bg-gray-50"} children={[<h3 className={"font-semibold mb-4 text-sm text-gray-700 flex items-center gap-2"} children={[<TrendingUp className={"w-4 h-4 text-green-500"} />, "피추천인 첫 구매 완료 시 보상"]} />, <div className={"grid grid-cols-2 gap-4"} children={[<div children={[<Label className={"text-xs font-semibold text-gray-700"} children={"추천인 보상 (포인트)"} />, <Input type={"number"} className={"mt-1 h-8 text-sm"} value={s.purchaseReferrerReward} onChange={t => c({
    ...s,
    purchaseReferrerReward: parseInt(t.target.value) || 0
  })} />, <p className={"text-xs text-gray-500 mt-1"} children={"피추천인 첫 구매 시 추천인이 받는 포인트"} />]} />, <div children={[<Label className={"text-xs font-semibold text-gray-700"} children={"피추천인 보상 (포인트)"} />, <Input type={"number"} className={"mt-1 h-8 text-sm"} value={s.purchaseRefereeReward} onChange={t => c({
    ...s,
    purchaseRefereeReward: parseInt(t.target.value) || 0
  })} />, <p className={"text-xs text-gray-500 mt-1"} children={"피추천인 첫 구매 시 본인이 받는 추가 포인트"} />]} />]} />]} />, <div className={"flex justify-end"} children={<Button onClick={u} disabled={x.isPending} className={"bg-pink-600 hover:bg-pink-700 text-white"} children={[<Save className={"w-4 h-4 mr-2"} />, x.isPending ? "저장 중..." : "설정 저장"]} />} />]} />} />]} />, <Card children={[<CardHeader children={<CardTitle className={"flex items-center gap-2"} children={[<Calendar className={"w-4 h-4 text-orange-500"} />, "추천 보상 내역"]} />} />, <CardContent children={j ? <div className={"text-center py-8 text-xs text-gray-500"} children={"로딩 중..."} /> : !r || r.rewards.length === 0 ? <div className={"text-center py-8"} children={[<Gift className={"w-8 h-8 mx-auto mb-2 text-gray-300"} />, <p className={"text-xs text-gray-500"} children={"아직 추천 보상 내역이 없습니다."} />]} /> : <div className={"overflow-x-auto"} children={<table className={"w-full"} children={[<thead className={"bg-gray-50"} children={<tr children={[<th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"추천인 (이메일)"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"피추천인 (이메일)"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"유형"} />, <th className={"px-3 py-2 text-right text-xs font-medium text-gray-700"} children={"추천인 보상"} />, <th className={"px-3 py-2 text-right text-xs font-medium text-gray-700"} children={"피추천인 보상"} />, <th className={"px-3 py-2 text-center text-xs font-medium text-gray-700"} children={"상태"} />, <th className={"px-3 py-2 text-left text-xs font-medium text-gray-700"} children={"일시"} />]} />} />, <tbody className={"divide-y divide-gray-200"} children={r.rewards.map(t => <tr className={"hover:bg-gray-50 transition-colors"} children={[<td className={"px-3 py-2 text-xs text-gray-600"} children={<span className={"font-mono"} title={`ID: ${t.referrerId}`} children={t.referrerEmail || t.referrerId} />} />, <td className={"px-3 py-2 text-xs text-gray-600"} children={<span className={"font-mono"} title={`ID: ${t.refereeId}`} children={t.refereeEmail || t.refereeId} />} />, <td className={"px-3 py-2"} children={<Badge variant={"outline"} className={"text-[10px]"} children={t.rewardType === "signup" ? "회원가입" : "첫 구매"} />} />, <td className={"px-3 py-2 text-xs text-right font-medium text-blue-600"} children={[t.referrerReward.toLocaleString(), "P"]} />, <td className={"px-3 py-2 text-xs text-right font-medium text-green-600"} children={[t.refereeReward.toLocaleString(), "P"]} />, <td className={"px-3 py-2 text-center"} children={<Badge variant={t.status === "completed" ? "default" : t.status === "pending" ? "secondary" : "destructive"} className={"text-[10px] py-0"} children={t.status === "completed" ? "완료" : t.status === "pending" ? "대기" : "취소"} />} />, <td className={"px-3 py-2 text-xs text-gray-600"} children={new Date(t.createdAt).toLocaleDateString("ko-KR")} />]} key={t.id} />)} />]} />} />} />]} />]} />} />;
}
export default ReferralSettings;
