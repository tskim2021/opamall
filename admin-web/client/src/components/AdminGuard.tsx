// November production behavior recovered into buildable source.
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import React from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
function AdminGuard({
  children: e,
  noPadding: n
}) {
  const {
      user: s,
      loading: r
    } = useAuth(),
    {
      data: o,
      isLoading: c
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!s
    });
  return React.useEffect(() => {
    !r && !c && !s && setTimeout(() => {
      window.location.href = `/admin/login?redirect=${encodeURIComponent(window.location.pathname)}`;
    }, 0);
  }, [r, c, s]), r || c ? <AdminLayout noPadding={n} children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : s ? o ? <jsxRuntime.Fragment children={e} /> : <AdminLayout noPadding={n} children={<div className={"text-center py-12"} children={[<h1 className={"text-2xl font-bold text-gray-800 mb-4"} children={"접근 권한이 없습니다"} />, <p className={"text-gray-600 mb-4"} children={"이 페이지는 관리자만 접근할 수 있습니다."} />, <a href={"/"} className={"text-pink-600 hover:underline"} children={"홈페이지로 돌아가기"} />]} />} /> : <AdminLayout noPadding={n} children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} />;
}
export default AdminGuard;
