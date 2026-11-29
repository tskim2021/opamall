import * as SecureStore from "expo-secure-store";

export const API = "https://opamall.net/native-admin/api.php";
const TOKEN_KEY = "opamall.admin.session.v1";

type RequestOptions = {method?: string; body?: unknown};

async function request<T>(action: string, options: RequestOptions = {}, token?: string): Promise<T> {
  const headers: Record<string, string> = {"Content-Type": "application/json"};
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API}?action=${encodeURIComponent(action)}`, {
    method: options.method || "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(String(data.message || data.error || "서버 요청에 실패했습니다."));
  return data as T;
}

export type AdminSession = {token: string; admin: {id: string; name: string}};
export type Order = {
  id: string;
  memberId: string;
  name: string;
  email: string;
  status: string;
  payment: string;
  cartPrice: number;
  receiptPrice: number;
  itemCount: number;
  time: string;
  items: {name: string; qty: number; option: string}[];
};

export const adminApi = {
  async login(id: string, password: string) {
    return request<AdminSession>("login", {method: "POST", body: {id, password}});
  },
  async session(token: string) {
    return request<AdminSession>("session", {}, token);
  },
  async orders(token: string) {
    return request<{orders: Order[]}>("orders", {}, token);
  },
  async registerPush(token: string, body: Record<string, string>) {
    return request<{registered: boolean}>("push-register", {method: "POST", body}, token);
  },
  async unregisterPush(token: string, deviceId: string) {
    return request<{ok: boolean}>("push-unregister", {method: "POST", body: {deviceId}}, token);
  },
  async testPush(token: string, deviceId: string) {
    return request<{queued: boolean}>("push-test", {method: "POST", body: {deviceId}}, token);
  },
  async loadStoredToken() { return SecureStore.getItemAsync(TOKEN_KEY); },
  async saveToken(token: string) { await SecureStore.setItemAsync(TOKEN_KEY, token); },
  async clearToken() { await SecureStore.deleteItemAsync(TOKEN_KEY); },
};
