export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Redirect to internal login page (email/password only, Manus OAuth removed)
export const getLoginUrl = (redirect?: string) => {
  const loginPath = redirect?.startsWith("/admin") ? "/admin/login" : "/login";
  if (redirect) {
    return `${loginPath}?redirect=${encodeURIComponent(redirect)}`;
  }
  return loginPath;
};
