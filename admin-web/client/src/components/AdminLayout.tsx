// November production behavior recovered into buildable source.
import AdminSidebar from "@/components/AdminSidebar";
import * as jsxRuntime from "react/jsx-runtime";
import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
function AdminLayout({
  children: e,
  noPadding: n
}) {
  const {
    user: s
  } = useAuth();
  return s?.role, React.useEffect(() => {
    document.title = "OPAMALL 관리자";
  }, []), <div style={{
    minWidth: "1280px",
    fontSize: "13px"
  }} className={"admin-root min-h-screen overflow-x-auto bg-gray-100"} children={<div className={"flex"} style={{
    minWidth: "1280px",
    minHeight: "100vh"
  }} children={[<AdminSidebar />, n ? <div className={"flex-1 overflow-hidden flex flex-col min-w-0"} children={e} /> : <div className={"flex-1 overflow-auto"} children={<div className={"p-6"} children={e} />} />]} />} />;
}
export default AdminLayout;
