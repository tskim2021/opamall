// November production behavior recovered into buildable source.
import AdminBannersTab from "@/components/AdminBannersTab";
import AdminLayout from "@/components/AdminLayout";
import * as jsxRuntime from "react/jsx-runtime";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
function AdminBanners() {
  const {
      user: e,
      loading: n
    } = useAuth(),
    {
      data: t,
      isLoading: i
    } = trpc.admin.isAdmin.useQuery(void 0, {
      enabled: !!e
    });
  return n || i ? <AdminLayout children={<div className={"flex items-center justify-center h-96"} children={<div className={"animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"} />} />} /> : !e || !t ? <AdminLayout children={<div className={"text-center py-12"} children={<h2 className={"text-xl font-bold text-gray-800 mb-4"} children={"접근 권한이 없습니다"} />} />} /> : <AdminLayout children={<div className={"space-y-4"} children={[<div className={"flex items-center justify-between"} children={[<h2 className={"text-xl font-bold"} children={"배너 관리"} />, <p className={"text-sm text-gray-500"} children={"메인 슬라이더 배너, 사이드바 상단/하단 배너를 관리합니다."} />]} />, <AdminBannersTab />]} />} />;
}
export default AdminBanners;
