import * as Application from "expo-application";
import * as Notifications from "expo-notifications";
import {Platform} from "react-native";
import * as SecureStore from "expo-secure-store";
import {adminApi} from "./api";

const DEVICE_KEY = "opamall.admin.device.v1";

async function deviceId() {
  const stored = await SecureStore.getItemAsync(DEVICE_KEY);
  if (stored) return stored;
  const id = `admin-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
  await SecureStore.setItemAsync(DEVICE_KEY, id);
  return id;
}

async function environment() {
  if (Platform.OS !== "ios") return "production";
  const value = await Application.getIosPushNotificationServiceEnvironmentAsync();
  if (value) return value;
  const release = await Application.getIosApplicationReleaseTypeAsync();
  return release === Application.ApplicationReleaseType.APP_STORE ? "production" : "development";
}

export async function registerAdminPush(session: string, ask = true) {
  if (Platform.OS !== "ios" && Platform.OS !== "android") return null;
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("orders", {
      name: "주문 알림",
      importance: Notifications.AndroidImportance.MAX,
      sound: "default",
    });
  }
  let permission = await Notifications.getPermissionsAsync();
  const allowed = () => permission.granted || permission.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
  if (!allowed() && ask && permission.canAskAgain) {
    permission = await Notifications.requestPermissionsAsync({ios: {allowAlert: true, allowBadge: true, allowSound: true}});
  }
  if (!allowed()) throw new Error("앱 알림 권한이 허용되지 않았습니다.");
  const native = await Notifications.getDevicePushTokenAsync();
  const id = await deviceId();
  await adminApi.registerPush(session, {
    deviceId: id,
    token: String(native.data),
    platform: Platform.OS,
    environment: await environment(),
    bundleId: Application.applicationId || "net.opamall.admin",
  });
  return id;
}

export async function getAdminDeviceId() { return deviceId(); }
