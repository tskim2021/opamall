import React from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminLogin() {
  const [id, setId] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const login = trpc.auth.opamallLogin.useMutation({
    onSuccess: () => {
      const requested =
        new URLSearchParams(window.location.search).get("redirect") || "/admin";
      const redirect =
        /^\/admin(?:[/?#]|$)/.test(requested) &&
        !requested.startsWith("/admin/login")
          ? requested
          : "/admin";
      window.location.href = redirect;
    },
    onError: (error) => toast.error(error.message),
  });

  const submit = (event) => {
    event.preventDefault();
    if (!id || !password) {
      toast.error("아이디와 비밀번호를 입력해 주세요");
      return;
    }
    login.mutate({ mb_id: id, mb_password: password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md px-8 py-12 bg-white rounded-2xl shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 mb-2">
            OPAMALL
          </h1>
          <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
            관리자 로그인
          </h2>
          <p className="text-slate-500">관리자 계정으로 로그인해 주세요.</p>
        </div>
        <form onSubmit={submit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="mb_id">아이디</Label>
            <Input
              id="mb_id"
              type="text"
              placeholder="아이디를 입력하세요"
              value={id}
              onChange={(event) => setId(event.target.value)}
              disabled={login.isPending}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mb_password">비밀번호</Label>
            <div style={{ position: "relative" }}>
              <Input
                id="mb_password"
                type={showPassword ? "text" : "password"}
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={login.isPending}
                style={{ paddingRight: 48 }}
              />
              <button
                type="button"
                aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                aria-pressed={showPassword}
                aria-controls="mb_password"
                disabled={login.isPending}
                onClick={() => setShowPassword((value) => !value)}
                style={{
                  position: "absolute",
                  right: 2,
                  top: 0,
                  bottom: 0,
                  width: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#64748b",
                  background: "transparent",
                  border: 0,
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  {showPassword && <path d="m3 3 18 18" />}
                </svg>
              </button>
            </div>
          </div>
          <Button
            type="submit"
            className="w-full h-12"
            disabled={login.isPending}
          >
            {login.isPending ? "로그인 중..." : "로그인"}
          </Button>
        </form>
      </div>
    </div>
  );
}
