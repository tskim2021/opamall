import React, {useEffect, useRef, useState} from "react";
import * as Notifications from "expo-notifications";
import {Linking, Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View} from "react-native";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {StatusBar} from "expo-status-bar";
import {Ionicons} from "@expo/vector-icons";
import {adminApi, Order} from "./src/api";
import {getAdminDeviceId, registerAdminPush} from "./src/push";

Notifications.setNotificationHandler({handleNotification: async () => ({shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: true})});
const BLUE = "#1664EA", INK = "#142A48", MUTED = "#73819A";
const money = (n: number) => `¥${Math.round(n).toLocaleString("ja-JP")}`;

export default function App() {
  const [session, setSession] = useState<string | null>(null);
  const [adminName, setAdminName] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [restoring, setRestoring] = useState(true);
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const refreshTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const refresh = async (token = session) => {
    if (!token) return;
    try { const data = await adminApi.orders(token); setOrders(data.orders); setMessage(""); }
    catch (error) { setMessage(error instanceof Error ? error.message : "주문을 불러오지 못했습니다."); }
  };
  const enablePush = async (token = session) => {
    if (!token) return;
    try { await registerAdminPush(token); setMessage("주문 푸시 알림이 등록되었습니다."); }
    catch (error) { setMessage(error instanceof Error ? error.message : "푸시 등록에 실패했습니다."); }
  };
  const testPush = async () => {
    if (!session) return;
    try { await adminApi.testPush(session, await getAdminDeviceId()); setMessage("테스트 푸시가 발송 대기열에 등록되었습니다."); }
    catch (error) { setMessage(error instanceof Error ? error.message : "테스트 푸시 등록에 실패했습니다."); }
  };
  useEffect(() => {
    let live = true;
    adminApi.loadStoredToken().then(async token => {
      if (!live || !token) return;
      try { const s = await adminApi.session(token); if (live) { setSession(token); setAdminName(s.admin.name || s.admin.id); } }
      catch { await adminApi.clearToken(); }
    }).finally(() => { if (live) setRestoring(false); });
    const received = Notifications.addNotificationResponseReceivedListener(response => {
      const orderId = String(response.notification.request.content.data?.orderId || "");
      if (orderId) { const found = orders.find(order => order.id === orderId); if (found) setSelected(found); else void refresh(); }
    });
    return () => { live = false; received.remove(); };
  }, []);
  useEffect(() => {
    if (!session) return;
    void refresh(session); void enablePush(session);
    refreshTimer.current = setInterval(() => void refresh(session), 30000);
    return () => { if (refreshTimer.current) clearInterval(refreshTimer.current); };
  }, [session]);
  const login = async () => {
    setLoading(true); setMessage("");
    try { const s = await adminApi.login(id.trim(), password); await adminApi.saveToken(s.token); setSession(s.token); setAdminName(s.admin.name || s.admin.id); setPassword(""); }
    catch (error) { setMessage(error instanceof Error ? error.message : "로그인에 실패했습니다."); }
    finally { setLoading(false); }
  };
  const logout = async () => { if (session) { try { await adminApi.unregisterPush(session, await getAdminDeviceId()); } catch {} } await adminApi.clearToken(); setSession(null); setOrders([]); };
  if (restoring) return <Shell><Loading text="관리자 세션 확인 중…" /></Shell>;
  if (!session) return <Shell><Login id={id} setId={setId} password={password} setPassword={setPassword} onLogin={login} loading={loading} message={message}/></Shell>;
  return <Shell><ScrollView refreshControl={<RefreshControl refreshing={loading} onRefresh={() => refresh()}/>} contentContainerStyle={styles.content}>
    <View style={styles.top}><View><Text style={styles.kicker}>OPAMALL ADMIN</Text><Text style={styles.title}>주문 관리</Text><Text style={styles.sub}>{adminName} 관리자 · 30초마다 자동 새로고침</Text></View><Pressable onPress={logout} style={styles.iconButton}><Ionicons name="log-out-outline" size={21} color={INK}/></Pressable></View>
    <View style={styles.notice}><Ionicons name="notifications" size={21} color={BLUE}/><View style={{flex: 1}}><Text style={styles.noticeTitle}>주문 푸시 알림</Text><Text style={styles.noticeText}>새 주문이 접수되면 이 기기로 알림을 받습니다.</Text></View><View style={{alignItems:"flex-end",gap:8}}><Pressable onPress={() => enablePush()}><Text style={styles.link}>재등록</Text></Pressable><Pressable onPress={() => void testPush()}><Text style={styles.link}>테스트</Text></Pressable></View></View>
    {!!message && <Text style={styles.error}>{message}</Text>}
    <View style={styles.stats}><Stat label="최근 주문" value={`${orders.length}`} icon="receipt-outline"/><Stat label="입금 대기" value={`${orders.filter(o => o.status === "주문").length}`} icon="time-outline"/></View>
    <View style={styles.sectionHead}><Text style={styles.sectionTitle}>최근 주문</Text><Pressable onPress={() => refresh()}><Text style={styles.link}>새로고침</Text></Pressable></View>
    {orders.length === 0 ? <View style={styles.empty}><Ionicons name="file-tray-outline" size={34} color="#B4C1D3"/><Text style={styles.emptyText}>표시할 주문이 없습니다.</Text></View> : orders.map(order => <OrderCard key={order.id} order={order} onPress={() => setSelected(order)}/>)}
  </ScrollView>{selected && <OrderModal order={selected} close={() => setSelected(null)}/>}</Shell>;
}
function Shell({children}: {children: React.ReactNode}) { return <SafeAreaProvider><SafeAreaView style={styles.root}><StatusBar style="dark"/>{children}</SafeAreaView></SafeAreaProvider>; }
function Loading({text}: {text: string}) { return <View style={styles.center}><Ionicons name="shield-checkmark-outline" size={48} color={BLUE}/><Text style={styles.sub}>{text}</Text></View>; }
function Login({id,setId,password,setPassword,onLogin,loading,message}: any) { return <ScrollView contentContainerStyle={styles.login}><View style={styles.logo}><Ionicons name="shield-checkmark" size={34} color="#fff"/></View><Text style={styles.title}>OPAmall 관리자</Text><Text style={styles.sub}>주문이 발생하면 안전하게 푸시로 알려드립니다.</Text><TextInput autoCapitalize="none" placeholder="관리자 아이디" value={id} onChangeText={setId} style={styles.input}/><TextInput placeholder="비밀번호" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} onSubmitEditing={onLogin}/>{!!message && <Text style={styles.error}>{message}</Text>}<Pressable disabled={loading || !id || !password} onPress={onLogin} style={[styles.primary, (!id || !password || loading) && styles.disabled]}><Text style={styles.primaryText}>{loading ? "확인 중…" : "관리자 로그인"}</Text></Pressable><Text style={styles.loginHint}>관리자 계정은 OPAmall 웹 관리자 계정과 동일합니다.</Text></ScrollView>; }
function Stat({label,value,icon}: {label:string;value:string;icon:any}) { return <View style={styles.stat}><Ionicons name={icon} size={22} color={BLUE}/><Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel}>{label}</Text></View>; }
function OrderCard({order,onPress}: {order:Order;onPress:()=>void}) { return <Pressable onPress={onPress} style={styles.card}><View style={styles.cardRow}><View style={{flex:1}}><Text style={styles.orderId}>#{order.id}</Text><Text style={styles.cardName}>{order.name || order.memberId || "비회원"}</Text></View><Text style={[styles.badge, order.status === "주문" && styles.badgeWait]}>{order.status || "주문"}</Text></View><Text style={styles.cardItems}>{order.items[0]?.name || "상품"}{order.itemCount > 1 ? ` 외 ${order.itemCount - 1}건` : ""}</Text><View style={styles.cardFoot}><Text style={styles.cardTime}>{order.time}</Text><Text style={styles.cardPrice}>{money(order.receiptPrice || order.cartPrice)}</Text></View></Pressable>; }
function OrderModal({order,close}: {order:Order;close:()=>void}) { return <View style={styles.modalBackdrop}><View style={styles.modal}><View style={styles.modalHead}><Text style={styles.sectionTitle}>주문 상세</Text><Pressable onPress={close}><Ionicons name="close" size={26} color={INK}/></Pressable></View><Text style={styles.orderId}>#{order.id}</Text><Text style={styles.modalName}>{order.name || order.memberId || "비회원"}</Text><Text style={styles.modalMeta}>{order.email} · {order.payment || "결제수단 미입력"}</Text><View style={styles.line}/>{order.items.map((item,index)=><View key={`${item.name}-${index}`} style={styles.itemRow}><Text style={{flex:1}}>{item.name}{item.option ? ` · ${item.option}` : ""}</Text><Text>× {item.qty}</Text></View>)}<View style={styles.total}><Text style={styles.totalLabel}>주문 금액</Text><Text style={styles.totalValue}>{money(order.receiptPrice || order.cartPrice)}</Text></View><Pressable onPress={() => Linking.openURL(`https://opamall.net/adm/shop_admin/orderform.php?od_id=${encodeURIComponent(order.id)}`)} style={styles.secondary}><Text style={styles.secondaryText}>웹 관리자에서 열기</Text></Pressable></View></View>; }
const styles = StyleSheet.create({root:{flex:1,backgroundColor:"#F5F8FC"},content:{padding:20,paddingBottom:36},center:{flex:1,alignItems:"center",justifyContent:"center",gap:14},login:{flexGrow:1,justifyContent:"center",padding:26,backgroundColor:"#F5F8FC"},logo:{width:68,height:68,borderRadius:22,backgroundColor:BLUE,alignItems:"center",justifyContent:"center",marginBottom:18},title:{fontSize:28,fontWeight:"800",color:INK,letterSpacing:-.7},sub:{color:MUTED,fontSize:13,marginTop:6},kicker:{fontSize:11,fontWeight:"800",letterSpacing:1.6,color:BLUE,marginBottom:5},top:{flexDirection:"row",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20},iconButton:{backgroundColor:"#fff",padding:11,borderRadius:14},input:{height:54,backgroundColor:"#fff",borderWidth:1,borderColor:"#DCE5F1",borderRadius:14,paddingHorizontal:16,fontSize:16,marginTop:14,color:INK},primary:{height:54,borderRadius:14,backgroundColor:BLUE,alignItems:"center",justifyContent:"center",marginTop:18},disabled:{opacity:.45},primaryText:{color:"#fff",fontSize:16,fontWeight:"800"},loginHint:{color:MUTED,fontSize:12,textAlign:"center",marginTop:18},error:{color:"#C0392B",fontSize:13,marginTop:12},notice:{flexDirection:"row",alignItems:"center",gap:11,backgroundColor:"#EAF2FF",borderRadius:18,padding:15,marginBottom:18},noticeTitle:{fontWeight:"800",color:INK,fontSize:14},noticeText:{color:MUTED,fontSize:12,marginTop:3},link:{color:BLUE,fontWeight:"800",fontSize:13},stats:{flexDirection:"row",gap:12,marginBottom:24},stat:{backgroundColor:"#fff",borderRadius:18,padding:16,flex:1},statValue:{fontSize:28,fontWeight:"800",color:INK,marginTop:9},statLabel:{fontSize:12,color:MUTED,marginTop:2},sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:10},sectionTitle:{fontSize:19,fontWeight:"800",color:INK},card:{backgroundColor:"#fff",borderRadius:18,padding:16,marginBottom:10},cardRow:{flexDirection:"row",alignItems:"flex-start"},orderId:{fontSize:12,fontWeight:"800",color:BLUE},cardName:{fontSize:16,fontWeight:"700",color:INK,marginTop:5},badge:{fontSize:12,color:"#247A45",backgroundColor:"#E9F7EF",paddingHorizontal:10,paddingVertical:5,borderRadius:9},badgeWait:{color:"#9A6500",backgroundColor:"#FFF4D6"},cardItems:{fontSize:13,color:MUTED,marginTop:13},cardFoot:{flexDirection:"row",justifyContent:"space-between",marginTop:14},cardTime:{fontSize:12,color:MUTED},cardPrice:{fontSize:15,fontWeight:"800",color:INK},empty:{alignItems:"center",padding:42},emptyText:{color:MUTED,marginTop:10},modalBackdrop:{position:"absolute",left:0,right:0,top:0,bottom:0,backgroundColor:"rgba(16,33,57,.42)",justifyContent:"flex-end"},modal:{backgroundColor:"#fff",borderTopLeftRadius:26,borderTopRightRadius:26,padding:22,paddingBottom:32},modalHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:18},modalName:{fontSize:22,fontWeight:"800",color:INK,marginTop:8},modalMeta:{color:MUTED,fontSize:13,marginTop:6},line:{height:1,backgroundColor:"#E5EBF3",marginVertical:18},itemRow:{flexDirection:"row",paddingVertical:8,color:INK},total:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:18},totalLabel:{fontWeight:"700",color:MUTED},totalValue:{fontSize:22,fontWeight:"800",color:INK},secondary:{height:50,borderRadius:14,borderWidth:1,borderColor:BLUE,alignItems:"center",justifyContent:"center",marginTop:20},secondaryText:{fontSize:15,fontWeight:"800",color:BLUE}});
