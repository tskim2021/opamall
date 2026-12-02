import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  BackHandler,
  FlatList,
  Image,
  Linking,
  Modal,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WebView } from "react-native-webview";

import { type Product, type Category, type Catalog, SITE, BRIDGE, LOGIN, LOGOUT, readCatalogMessage } from "./src/catalog";
import { SampleArt } from "./src/SampleArt";
import { SampleCart, type SampleBag } from "./src/SampleCart";
type Tab = "home" | "catalog" | "saved" | "cart" | "account";
const BLUE = "#1664EA",
  INK = "#142A48",
  MUTED = "#728197";
const money = (n: number) => `¥${Math.round(n).toLocaleString("ja-JP")}`;
type IconName = React.ComponentProps<typeof Ionicons>["name"];
const Icon = ({
  name,
  size = 22,
  color = INK,
}: {
  name: IconName;
  size?: number;
  color?: string;
}) => <Ionicons name={name} size={size} color={color} />;
function AppContent() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>("home"),
    [products, setProducts] = useState<Product[]>([]),
    [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState(""),
    [sort, setSort] = useState<"new" | "price">("new");
  const [saved, setSaved] = useState<string[]>([]),
    [ready, setReady] = useState(false),
    [product, setProduct] = useState<Product | null>(null),
    [web, setWeb] = useState<{ url: string; title: string } | null>(null);
  const [webError, setWebError] = useState(false),
    [webKey, setWebKey] = useState(0),
    [webBack, setWebBack] = useState(false);
  const [webHost, setWebHost] = useState('opamall.net');
  const webRef = React.useRef<WebView>(null);
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [request, setRequest] = useState(1);
  const [bag, setBag] = useState<SampleBag>({});
  const scope = React.useRef("");
  const sample = catalog?.mode === "sample";
  const load = () => {
    setLoading(true);
    setError("");
    setProducts([]);
    setCategories([]);
    setCatalog(null);
    setProduct(null);
    setRequest(n => n + 1);
  };
  const acceptCatalog = (next: Catalog) => {
    if (scope.current !== next.scope) {
      setBag({}); setQuery(""); setCategory(""); setProduct(null);
      scope.current = next.scope;
    }
    setCatalog(next); setProducts(next.products); setCategories(next.categories);
    setLoading(false); setError("");
  };
  const closeWeb = () => { setWeb(null); load(); };
  const changeBag = (id: string, delta: number) => {
    if (!sample || !products.some(p => p.id === id && p.sample)) return;
    setBag(old => ({ ...old, [id]: Math.max(0, Math.min(99, (old[id] || 0) + delta)) }));
  };
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      setError("商品を読み込めませんでした。通信環境をご確認ください。");
      setLoading(false);
    }, 30000);
    return () => clearTimeout(timer);
  }, [request, loading]);
  useEffect(() => {
    const listener = AppState.addEventListener("change", state => { if (state === "active") load(); });
    return () => listener.remove();
  }, []);
  useEffect(() => {
    load();
    AsyncStorage.getItem("opamall.saved.v1")
      .then((v) => {
        if (v) {
          const d = JSON.parse(v);
          if (Array.isArray(d))
            setSaved(d.filter((x) => typeof x === "string"));
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);
  useEffect(() => {
    if (ready)
      AsyncStorage.setItem("opamall.saved.v1", JSON.stringify(saved)).catch(
        () => {},
      );
  }, [saved, ready]);
  const favorite = (id: string) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const open = (path: string, title: string) => {
    setWebHost('opamall.net');
    setProduct(null);
    setWebError(false);
    setWebBack(false);
    setWeb({ url: SITE + path, title });
  };
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (web) {
        if (webBack) webRef.current?.goBack();
        else closeWeb();
        return true;
      }
      if (product) {
        setProduct(null);
        return true;
      }
      if (tab !== "home") {
        setTab("home");
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [web, webBack, product, tab]);
  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    let list = products.filter(
      (p) =>
        (!category || p.category.startsWith(category)) &&
        (!q ||
          (p.name + " " + p.description).toLocaleLowerCase().includes(q)) &&
        (tab !== "saved" || saved.includes(p.id)),
    );
    if (sort === "price") list = [...list].sort((a, b) => a.price - b.price);
    return list;
  }, [products, query, category, sort, tab, saved]);
  const roots = categories.filter((c) => c.id.length === 2);
  const featured = sample ? products : roots.length
    ? roots
        .flatMap((c) =>
          products
            .filter((p) => p.category.startsWith(c.id) && !p.soldOut)
            .slice(0, 2),
        )
        .slice(0, 24)
    : products.slice(0, 24);
  const go = (t: Tab) => {
    setTab(t);
    setQuery("");
    setCategory("");
  };
  const section = (title: string, caption?: string) => (
    <View style={s.section}>
      <View>
        <Text style={s.sectionTitle}>{title}</Text>
        {caption && <Text style={s.caption}>{caption}</Text>}
      </View>
      <Pressable
        accessibilityLabel={`${title}をすべて見る`}
        onPress={() => go("catalog")}
        style={s.round}
      >
        <Icon name="arrow-forward" size={19} />
      </Pressable>
    </View>
  );
  const card = ({ item: p }: { item: Product }) => (
    <Pressable
      accessibilityLabel={`${p.name}、${money(p.price)}`}
      onPress={() => setProduct(p)}
      style={s.card}
    >
      <View style={s.imageBox}>
        {p.sample ? <SampleArt product={p} /> : p.image ? (
          <Image
            source={{ uri: p.image }}
            style={s.productImage}
            resizeMode="contain"
          />
        ) : (
          <Icon name="image-outline" size={40} color="#A7B5C9" />
        )}
        <Pressable
          accessibilityLabel={
            saved.includes(p.id) ? "お気に入りから削除" : "お気に入りに保存"
          }
          hitSlop={8}
          onPress={() => favorite(p.id)}
          style={s.save}
        >
          <Icon
            name={saved.includes(p.id) ? "heart" : "heart-outline"}
            size={21}
            color={saved.includes(p.id) ? BLUE : MUTED}
          />
        </Pressable>
        {p.soldOut && (
          <View style={s.sold}>
            <Text style={s.soldText}>在庫切れ</Text>
          </View>
        )}
      </View>
      <Text style={s.productCategory} numberOfLines={1}>
        {categories.find((c) => c.id === p.category)?.name ||
          "OPAmall セレクト"}
      </Text>
      <Text numberOfLines={2} style={s.productName}>
        {p.name}
      </Text>
      <Text style={s.price}>{p.sample ? "参考価格 " : ""}{p.inquiry ? "お問い合わせ" : money(p.price)}</Text>
      {p.reviews > 0 && (
        <Text style={s.rating}>
          ★ {p.rating.toFixed(1)} <Text style={s.caption}>({p.reviews})</Text>
        </Text>
      )}
    </Pressable>
  );
  const chips = (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.chips}
    >
      {[{ id: "", name: "すべて" }, ...roots].map((c) => (
        <Pressable
          key={c.id}
          onPress={() => setCategory(c.id)}
          style={[s.chip, category === c.id && s.chipOn]}
        >
          <Text style={[s.chipText, category === c.id && s.chipTextOn]}>
            {c.name}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
  const search = (
    <View style={s.search}>
      <Icon name="search-outline" size={21} color={MUTED} />
      <TextInput
        accessibilityLabel="商品を検索"
        placeholder="商品名・キーワードで探す"
        placeholderTextColor={MUTED}
        value={query}
        onChangeText={setQuery}
        returnKeyType="search"
        onSubmitEditing={() => setTab("catalog")}
        style={s.searchInput}
      />
      {query.length > 0 && (
        <Pressable
          accessibilityLabel="検索をクリア"
          onPress={() => setQuery("")}
        >
          <Icon name="close-circle" color={MUTED} />
        </Pressable>
      )}
    </View>
  );
  const sampleNotice = (
    <View style={s.note}>
      <Icon name="flask-outline" color={BLUE} size={22} />
      <View style={{ flex: 1 }}>
        <Text style={[s.noteText, { fontWeight: "700" }]}>コスメサンプル · 10アイテム</Text>
        <Text style={s.noteText}>体験用の商品です。購入・決済・発送は行われません。通常会員はログイン後、会員向け商品を表示します。</Text>
        {!catalog?.authenticated && <Pressable onPress={() => open(LOGIN, "ログイン")} style={{ paddingVertical: 10 }}><Text style={{ color: BLUE, fontWeight: "700" }}>ログインして続ける →</Text></Pressable>}
      </View>
    </View>
  );
  const homeHeader = (
    <>
      <View style={s.brandRow}>
        <View>
          <Text style={s.brand}>
            OPA<Text style={{ fontWeight: "400" }}>mall</Text>
            <Text style={{ color: BLUE }}> •</Text>
          </Text>
          <Text style={s.brandCaption}>毎日に、ちょうどいい選択。</Text>
        </View>
        <Pressable
          accessibilityLabel="カートを見る"
          style={s.round}
          onPress={() => go("cart")}
        >
          <Icon name="bag-handle-outline" />
        </Pressable>
      </View>
      {search}
      {sample && sampleNotice}
      {!query && (
        <>
          <View style={s.hero}>
            <View style={s.heroCircle} />
            <Text style={s.eyebrow}>THE DAILY EDIT</Text>
            <Text style={s.heroTitle}>自分をいたわる、{"\n"}新しい習慣。</Text>
            <Text style={s.heroCaption}>
              {sample ? "コスメのお買い物を、\nサンプルで体験。" : "美容と健康のアイテムを、\nあなたのペースで。"}
            </Text>
            <Pressable onPress={() => go("catalog")} style={s.heroButton}>
              <Text style={s.heroButtonText}>商品を見つける</Text>
              <Icon name="arrow-forward" size={18} color={BLUE} />
            </Pressable>
            <View style={s.heroMark}>
              <Icon name="water-outline" size={64} color="#CFE5FF" />
            </View>
          </View>
          <View style={s.promise}>
            <Icon name="globe-outline" size={17} color={BLUE} />
            <Text style={s.promiseText}>海外の商品を身近に</Text>
            <View style={s.dot} />
            <Icon name="pricetag-outline" size={17} color={BLUE} />
            <Text style={s.promiseText}>円で価格を確認</Text>
          </View>
          {section("カテゴリーから探す")}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.categoryRow}
          >
            {roots.map((c, i) => (
              <Pressable
                key={c.id}
                style={s.categoryTile}
                onPress={() => {
                  go("catalog");
                  setCategory(c.id);
                }}
              >
                <View
                  style={[
                    s.categoryIcon,
                    {
                      backgroundColor: [
                        "#EDF4FF",
                        "#E8F5FA",
                        "#EEF2FA",
                        "#ECF7F5",
                      ][i % 4],
                    },
                  ]}
                >
                  <Icon
                    name={
                      (
                        [
                          "sparkles-outline",
                          "leaf-outline",
                          "heart-outline",
                          "sunny-outline",
                          "fitness-outline",
                          "flower-outline",
                        ] as IconName[]
                      )[i % 6]
                    }
                    size={26}
                    color={BLUE}
                  />
                </View>
                <Text numberOfLines={2} style={s.categoryName}>
                  {c.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          {section("あなたの毎日に", "BEAUTY & WELLNESS COLLECTION")}
        </>
      )}
    </>
  );
  const empty = (
    <View style={s.empty}>
      {loading ? (
        <ActivityIndicator size="large" color={BLUE} />
      ) : (
        <>
          <Icon
            name={
              error
                ? "cloud-offline-outline"
                : tab === "saved"
                  ? "heart-outline"
                  : "search-outline"
            }
            size={44}
            color={MUTED}
          />
          <Text style={s.emptyTitle}>
            {error
              ? "読み込みに失敗しました"
              : tab === "saved"
                ? "お気に入りを集めよう"
                : "商品が見つかりません"}
          </Text>
          <Text style={s.emptyText}>
            {error ||
              (tab === "saved"
                ? "気になる商品のハートをタップすると、ここに保存されます。"
                : "別のキーワードやカテゴリーでお試しください。")}
          </Text>
          {error && (
            <Pressable style={s.button} onPress={load}>
              <Text style={s.buttonText}>再読み込み</Text>
            </Pressable>
          )}
        </>
      )}
    </View>
  );
  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />
      <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}>
        <WebView key={request} source={{ uri: `${BRIDGE}?request=${request}` }} sharedCookiesEnabled
          onMessage={event => {
            const next = readCatalogMessage(event.nativeEvent.url, event.nativeEvent.data, String(request));
            if (next) acceptCatalog(next);
          }}
          onError={() => { setLoading(false); setError("商品を読み込めませんでした。再読み込みしてください。"); }}
          onShouldStartLoadWithRequest={event => event.url.startsWith(BRIDGE + "?") || event.url === "about:blank"}
        />
      </View>
      {(tab === "home" || tab === "catalog" || tab === "saved") && (
        <FlatList
          key={tab}
          data={tab === "home" && !query ? featured : visible}
          numColumns={2}
          keyExtractor={(p) => p.id}
          renderItem={card}
          columnWrapperStyle={s.columns}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={loading && products.length > 0}
              onRefresh={load}
              tintColor={BLUE}
            />
          }
          ListHeaderComponent={
            tab === "home" ? (
              homeHeader
            ) : (
              <>
                <View style={s.pageHeading}>
                  <Text style={s.eyebrowBlue}>
                    {tab === "saved" ? "MY COLLECTION" : "EXPLORE OPAMALL"}
                  </Text>
                  <Text style={s.title}>
                    {tab === "saved" ? "お気に入り" : "商品を探す"}
                  </Text>
                </View>
                {search}
                {sample && sampleNotice}
                {tab === "catalog" && chips}
                <View style={s.resultRow}>
                  <Text style={s.caption}>{visible.length} 点の商品</Text>
                  <Pressable
                    onPress={() => setSort(sort === "new" ? "price" : "new")}
                    style={s.sort}
                  >
                    <Icon name="swap-vertical" size={15} />
                    <Text style={s.caption}>
                      {sort === "new" ? "掲載順" : "価格が安い順"}
                    </Text>
                  </Pressable>
                </View>
              </>
            )
          }
          ListEmptyComponent={empty}
          ListFooterComponent={
            tab === "home" && products.length > 0 ? (
              <Pressable style={s.outlineButton} onPress={() => go("catalog")}>
                <Text style={s.outlineText}>すべての商品を見る</Text>
                <Icon name="arrow-forward" color={BLUE} size={18} />
              </Pressable>
            ) : null
          }
        />
      )}
      {tab === "cart" && !catalog && empty}
      {tab === "cart" && sample && (
        <ScrollView contentContainerStyle={s.account}><SampleCart products={products} bag={bag} change={changeBag} login={() => open(catalog?.authenticated ? LOGOUT : LOGIN, catalog?.authenticated ? "ログアウト" : "ログイン")} /></ScrollView>
      )}
      {tab === "cart" && catalog?.mode === "standard" && (
        <ScrollView contentContainerStyle={s.account}>
          <Text style={s.eyebrowBlue}>YOUR SHOPPING BAG</Text>
          <Text style={s.title}>ショッピングカート</Text>
          <View style={s.cartArt}>
            <Icon name="bag-handle-outline" size={80} color={BLUE} />
          </View>
          <Text style={s.emptyTitle}>お買い物の続きを、ここから。</Text>
          <Text style={s.emptyText}>
            商品のオプション・数量・送料は、カートでご確認いただけます。
          </Text>
          <Pressable
            style={s.button}
            onPress={() => open("/shop/cart.php", "カート")}
          >
            <Text style={s.buttonText}>カートを確認する</Text>
            <Icon name="arrow-forward" color="white" size={19} />
          </Pressable>
          <Pressable style={s.outlineButton} onPress={() => go("catalog")}>
            <Text style={s.outlineText}>商品を探す</Text>
          </Pressable>
          <View style={s.note}>
            <Icon name="lock-closed-outline" color={BLUE} size={20} />
            <Text style={s.noteText}>
              ログインからお支払いまで、OPAmallのショッピングページに接続します。
            </Text>
          </View>
        </ScrollView>
      )}
      {tab === "account" && (
        <ScrollView contentContainerStyle={s.account}>
          <Text style={s.eyebrowBlue}>MY OPAMALL</Text>
          <Text style={s.title}>マイページ</Text>
          <View style={s.accountHero}>
            <View style={s.avatar}>
              <Icon name="person-outline" color={BLUE} size={30} />
            </View>
            <Text style={s.emptyTitle}>ようこそ、OPAmallへ。</Text>
            <Text style={s.emptyText}>会員情報やご注文を確認できます。</Text>
            <Pressable
              style={s.button}
              onPress={() =>
                open(
                  catalog?.authenticated && !sample ? "/shop/mypage.php" : LOGIN,
                  "ログイン",
                )
              }
            >
              <Text style={s.buttonText}>ログイン / マイページ</Text>
            </Pressable>
          </View>
          {sample && sampleNotice}
          {catalog?.authenticated && <Pressable style={s.menuRow} onPress={() => open(LOGOUT, "ログアウト")}>
            <Icon name="log-out-outline" color={BLUE} /><Text style={s.menuLabel}>ログアウト / アカウント切替</Text>
          </Pressable>}
          {(
            [
              {
                icon: "receipt-outline",
                label: "注文履歴",
                url: "/shop/orderinquiry.php",
              },
              {
                icon: "person-circle-outline",
                label: "会員登録",
                url: "/bbs/register.php",
              },
              {
                icon: "chatbubble-ellipses-outline",
                label: "お問い合わせ",
                url: "/bbs/qalist.php",
              },
              {
                icon: "document-text-outline",
                label: "特定商取引法に基づく表記",
                url: "/bbs/content.php?co_id=provision",
              },
              {
                icon: "shield-checkmark-outline",
                label: "プライバシーポリシー",
                url: "/bbs/content.php?co_id=Privacy1",
              },
            ] as { icon: IconName; label: string; url: string }[]
          ).map((row) => (
            <Pressable
              key={row.label}
              style={s.menuRow}
              onPress={() => sample && row.url === "/shop/orderinquiry.php" ? go("cart") : open(row.url, row.label)}
            >
              <Icon name={row.icon} color={BLUE} />
              <Text style={s.menuLabel}>{row.label}</Text>
              <Icon name="chevron-forward" color={MUTED} size={18} />
            </Pressable>
          ))}
          <Text style={s.version}>OPAmall · Version 1.0.0</Text>
        </ScrollView>
      )}
      <SafeAreaView edges={["bottom"]} style={s.tabSafe}>
        <View style={s.tabs}>
          {(
            [
              {
                id: "home",
                name: "ホーム",
                icon: "home-outline",
                active: "home",
              },
              {
                id: "catalog",
                name: "探す",
                icon: "grid-outline",
                active: "grid",
              },
              {
                id: "saved",
                name: "お気に入り",
                icon: "heart-outline",
                active: "heart",
              },
              {
                id: "cart",
                name: "カート",
                icon: "bag-handle-outline",
                active: "bag-handle",
              },
              {
                id: "account",
                name: "マイページ",
                icon: "person-outline",
                active: "person",
              },
            ] as { id: Tab; name: string; icon: IconName; active: IconName }[]
          ).map((t) => (
            <Pressable
              key={t.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === t.id }}
              onPress={() => go(t.id)}
              style={s.tab}
            >
              <Icon
                name={tab === t.id ? t.active : t.icon}
                size={22}
                color={tab === t.id ? BLUE : MUTED}
              />
              <Text
                style={[
                  s.tabLabel,
                  tab === t.id && { color: BLUE, fontWeight: "700" },
                ]}
              >
                {t.name}
              </Text>
              {tab === t.id && <View style={s.tabDot} />}
            </Pressable>
          ))}
        </View>
      </SafeAreaView>
      <Modal
        visible={!!product || !!web}
        statusBarTranslucent
        animationType="slide"
        onRequestClose={() => {
          if (web && webBack) webRef.current?.goBack();
          else { if (web) closeWeb(); setProduct(null); }
        }}
      >
        {product && (
          <SafeAreaView edges={["bottom", "left", "right"]} style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.modalBar}>
              <Pressable
                accessibilityLabel="商品一覧に戻る"
                onPress={() => setProduct(null)}
                style={s.round}
              >
                <Icon name="arrow-back" />
              </Pressable>
              <Text style={s.modalTitle}>商品詳細</Text>
              <Pressable
                accessibilityLabel="お気に入りを変更"
                onPress={() => favorite(product.id)}
                style={s.round}
              >
                <Icon
                  name={saved.includes(product.id) ? "heart" : "heart-outline"}
                  color={BLUE}
                />
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={s.detail}>
              <View style={s.detailImage}>
                {product.sample ? <SampleArt product={product} large /> : product.image ? (
                  <Image
                    source={{ uri: product.image }}
                    style={{ width: "85%", height: "85%" }}
                    resizeMode="contain"
                  />
                ) : (
                  <Icon name="image-outline" size={70} color={MUTED} />
                )}
              </View>
              <Text style={s.eyebrowBlue}>
                {categories.find((c) => c.id === product.category)?.name ||
                  "OPAMALL COLLECTION"}
              </Text>
              <Text style={s.detailName}>{product.name}</Text>
              <Text style={s.detailPrice}>
                {product.sample ? "参考価格 " : ""}{product.inquiry ? "お問い合わせ" : money(product.price)}
              </Text>
              {product.soldOut && (
                <Text style={s.emptyText}>現在、在庫切れです。</Text>
              )}
              <View style={s.divider} />
              <Text style={s.sectionTitle}>商品について</Text>
              <Text style={s.description}>
                {product.description ||
                  "詳しい商品情報・成分・使用上の注意は、商品ページでご確認ください。"}
              </Text>
              <View style={s.note}>
                <Icon name="information-circle-outline" color={BLUE} />
                <Text style={s.noteText}>
                  {product.sample ? "サンプル商品・参考価格です。決済・注文・発送は行われません。" : "価格は基本価格です。オプションによる価格・在庫・注意事項を商品ページでご確認ください。"}
                </Text>
              </View>
              <Pressable
                style={s.menuRow}
                onPress={() =>
                  product.sample ? (changeBag(product.id, 1), setProduct(null), go("cart")) : open(
                    "/shop/item.php?it_id=" + encodeURIComponent(product.id),
                    "商品情報",
                  )
                }
              >
                <Text style={s.menuLabel}>{product.sample ? "サンプルカートに追加する" : "詳しい情報・レビューを見る"}</Text>
                <Icon name="arrow-forward" color={BLUE} />
              </Pressable>
            </ScrollView>
            <View style={s.detailFooter}>
              <Pressable
                style={s.button}
                onPress={() =>
                  product.sample ? (changeBag(product.id, 1), setProduct(null), go("cart")) : open(
                    "/shop/item.php?it_id=" + encodeURIComponent(product.id),
                    product.name,
                  )
                }
              >
                <Text style={s.buttonText}>
                  {product.sample ? "サンプルカートに追加" : product.soldOut
                    ? "商品情報を確認する"
                    : "オプションを選んで購入"}
                </Text>
                <Icon name="arrow-forward" color="white" size={20} />
              </Pressable>
            </View>
          </SafeAreaView>
        )}
        {web && <SafeAreaView edges={["bottom", "left", "right"]} style={[s.safe, { paddingTop: insets.top }]}>
          <View style={s.modalBar}>
            <Pressable
              accessibilityLabel="戻る"
              style={s.round}
              onPress={() =>
                webBack ? webRef.current?.goBack() : closeWeb()
              }
            >
              <Icon name="arrow-back" />
            </Pressable>
            <View style={{ flex: 1 }}>
              <Text style={s.modalTitle} numberOfLines={1}>
                {web?.title}
              </Text>
              <Text style={s.secure}>{webHost}</Text>
            </View>
            <Pressable
              accessibilityLabel="閉じる"
              style={s.round}
              onPress={closeWeb}
            >
              <Icon name="close" />
            </Pressable>
          </View>
          {webError ? (
            <View style={s.empty}>
              <Icon name="cloud-offline-outline" size={44} color={MUTED} />
              <Text style={s.emptyText}>ページを読み込めませんでした。</Text>
              <Pressable
                style={s.button}
                onPress={() => {
                  setWebError(false);
                  setWebKey((k) => k + 1);
                }}
              >
                <Text style={s.buttonText}>再試行</Text>
              </Pressable>
            </View>
          ) : (
            web && (
              <WebView
                key={webKey}
                ref={webRef}
                source={{ uri: web.url }}
                sharedCookiesEnabled
                onMessage={event => {
                  if (readCatalogMessage(event.nativeEvent.url, event.nativeEvent.data, "login")) { closeWeb(); go("home"); }
                }}
                thirdPartyCookiesEnabled
                javaScriptCanOpenWindowsAutomatically
                setSupportMultipleWindows={false}
                startInLoadingState
                renderLoading={() => (
                  <ActivityIndicator style={s.webLoading} color={BLUE} />
                )}
                onNavigationStateChange={(state) => {
                  setWebBack(state.canGoBack);
                  try { setWebHost(new URL(state.url).hostname); } catch {}
                }}
                onError={() => setWebError(true)}
                onHttpError={(e) => {
                  if (e.nativeEvent.statusCode >= 400) setWebError(true);
                }}
                onShouldStartLoadWithRequest={(r) => {
                  if (r.url.startsWith("https://") || r.url === "about:blank")
                    return true;
                  if (r.url.startsWith("http://opamall.net/")) {
                    setWeb((w) =>
                      w ? { ...w, url: r.url.replace("http:", "https:") } : w,
                    );
                    return false;
                  }
                  if (/^(mailto:|tel:)/.test(r.url))
                    Linking.openURL(r.url).catch(() => {});
                  return false;
                }}
              />
            )
          )}
        </SafeAreaView>}
      </Modal>
    </SafeAreaView>
  );
}
export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAFCFF" },
  list: { paddingBottom: 24 },
  brandRow: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: { fontSize: 30, fontWeight: "900", color: INK, letterSpacing: -1.3 },
  brandCaption: { fontSize: 10, color: MUTED, letterSpacing: 1, marginTop: 3 },
  round: {
    height: 42,
    width: 42,
    borderRadius: 21,
    backgroundColor: "#F0F5FC",
    alignItems: "center",
    justifyContent: "center",
  },
  search: {
    marginHorizontal: 22,
    backgroundColor: "#EDF2F8",
    borderRadius: 16,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    height: 51,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 10,
    color: INK,
    fontSize: 13,
    height: 51,
  },
  hero: {
    marginHorizontal: 22,
    borderRadius: 26,
    backgroundColor: "#125BE0",
    padding: 25,
    overflow: "hidden",
    minHeight: 250,
  },
  heroCircle: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#2877EF",
    right: -120,
    top: -25,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2.2,
    color: "#BBD8FF",
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 27,
    lineHeight: 37,
    fontWeight: "800",
    color: "white",
    letterSpacing: 0.3,
  },
  heroCaption: {
    fontSize: 12,
    lineHeight: 20,
    color: "#D2E4FF",
    marginTop: 10,
  },
  heroButton: {
    marginTop: 20,
    backgroundColor: "white",
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    gap: 12,
    alignSelf: "flex-start",
    alignItems: "center",
  },
  heroButtonText: { color: BLUE, fontSize: 12, fontWeight: "700" },
  heroMark: {
    position: "absolute",
    right: 19,
    bottom: 28,
    transform: [{ rotate: "-18deg" }],
  },
  promise: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginHorizontal: 22,
    marginTop: 17,
    marginBottom: 5,
  },
  promiseText: { fontSize: 10, color: MUTED },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#B4C4D8",
    marginHorizontal: 4,
  },
  section: {
    paddingHorizontal: 22,
    marginTop: 25,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 19, fontWeight: "700", color: INK },
  caption: { fontSize: 11, color: MUTED, lineHeight: 18 },
  categoryRow: { paddingHorizontal: 22, gap: 14 },
  categoryTile: { width: 75, alignItems: "center" },
  categoryIcon: {
    height: 62,
    width: 62,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryName: {
    fontSize: 10,
    lineHeight: 15,
    marginTop: 9,
    color: INK,
    textAlign: "center",
    minHeight: 30,
  },
  columns: { paddingHorizontal: 22, gap: 14 },
  card: { flex: 1, maxWidth: "50%", marginBottom: 24 },
  imageBox: {
    height: 165,
    backgroundColor: "#FFF",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ECF0F5",
  },
  productImage: { width: "80%", height: "78%" },
  save: {
    position: "absolute",
    right: 7,
    top: 7,
    backgroundColor: "#F7FAFF",
    padding: 7,
    borderRadius: 22,
  },
  productCategory: { fontSize: 9, color: BLUE, marginTop: 11, marginBottom: 5 },
  productName: {
    color: INK,
    fontSize: 12,
    lineHeight: 19,
    minHeight: 38,
    fontWeight: "500",
  },
  price: { fontSize: 18, color: INK, fontWeight: "800", marginTop: 7 },
  rating: { color: "#CF8A14", fontSize: 11, marginTop: 4 },
  sold: {
    position: "absolute",
    bottom: 6,
    backgroundColor: "#EEF2F8",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  soldText: { fontSize: 10, color: MUTED },
  tabSafe: {
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#EAF0F7",
  },
  tabs: { height: 67, flexDirection: "row", paddingHorizontal: 10 },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", gap: 4 },
  tabLabel: { fontSize: 9, color: MUTED },
  tabDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: BLUE,
    position: "absolute",
    bottom: 3,
  },
  pageHeading: { paddingHorizontal: 22, paddingTop: 24, paddingBottom: 22 },
  eyebrowBlue: {
    fontSize: 10,
    color: BLUE,
    fontWeight: "700",
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  title: { fontSize: 28, fontWeight: "800", color: INK, letterSpacing: -0.6 },
  chips: { paddingHorizontal: 22, gap: 8, paddingBottom: 18 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    backgroundColor: "#EDF2F8",
    borderRadius: 20,
  },
  chipOn: { backgroundColor: BLUE },
  chipText: { fontSize: 11, color: MUTED },
  chipTextOn: { color: "white", fontWeight: "700" },
  resultRow: {
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  sort: { flexDirection: "row", gap: 6, alignItems: "center" },
  empty: { alignItems: "center", padding: 30, paddingTop: 45, gap: 15 },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: INK,
    textAlign: "center",
    marginTop: 10,
  },
  emptyText: {
    fontSize: 13,
    color: MUTED,
    textAlign: "center",
    lineHeight: 23,
    marginTop: 9,
    marginBottom: 16,
  },
  button: {
    backgroundColor: BLUE,
    paddingVertical: 17,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 12,
    minHeight: 54,
  },
  buttonText: { color: "white", fontWeight: "700", fontSize: 14 },
  outlineButton: {
    marginHorizontal: 22,
    marginTop: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#C9DDF8",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  outlineText: { color: BLUE, fontSize: 13, fontWeight: "700" },
  account: { padding: 22, paddingTop: 28, paddingBottom: 32 },
  cartArt: {
    height: 180,
    backgroundColor: "#EBF3FF",
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
    marginBottom: 12,
  },
  note: {
    backgroundColor: "#EEF5FF",
    padding: 18,
    borderRadius: 16,
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  noteText: { flex: 1, fontSize: 11, color: "#547193", lineHeight: 19 },
  accountHero: {
    marginTop: 25,
    marginBottom: 20,
    padding: 22,
    backgroundColor: "white",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E7EFF8",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 24,
    backgroundColor: "#EDF4FF",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 8,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E9EFF6",
  },
  menuLabel: { flex: 1, color: INK, fontSize: 13, fontWeight: "500" },
  version: { textAlign: "center", fontSize: 11, color: MUTED, marginTop: 30 },
  modalBar: {
    height: 64,
    flexDirection: "row",
    paddingHorizontal: 16,
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderColor: "#EBF1F8",
  },
  modalTitle: {
    flex: 1,
    fontWeight: "600",
    fontSize: 14,
    color: INK,
    textAlign: "center",
  },
  secure: { fontSize: 10, color: MUTED, textAlign: "center", marginBottom: 6 },
  detail: { padding: 22 },
  detailImage: {
    height: 300,
    backgroundColor: "white",
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  detailName: { fontSize: 23, lineHeight: 34, fontWeight: "700", color: INK },
  detailPrice: { fontSize: 29, fontWeight: "800", color: BLUE, marginTop: 15 },
  divider: { height: 1, backgroundColor: "#E6EDF6", marginVertical: 25 },
  description: {
    fontSize: 14,
    lineHeight: 25,
    color: "#5D6C82",
    marginTop: 14,
  },
  detailFooter: {
    padding: 18,
    borderTopWidth: 1,
    borderColor: "#E8EEF6",
    backgroundColor: "white",
  },
  webLoading: { position: "absolute", top: "45%", left: "48%" },
});
