import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { Product } from './catalog';
import { SampleArt } from './SampleArt';
export type SampleBag = Record<string, number>;
export function SampleCart({ products, bag, change, login }: {
  products: Product[]; bag: SampleBag; change: (id: string, delta: number) => void; login: () => void;
}) {
  const items = products.filter(p => p.sample && bag[p.id] > 0);
  const total = items.reduce((sum, p) => sum + p.price * bag[p.id], 0);
  return <View>
    <Text style={s.title}>サンプルカート</Text>
    <Text style={s.note}>体験用の化粧品です。表示価格はサンプルで、決済・注文・発送は行われません。</Text>
    {!items.length && <Text style={s.note}>気になるサンプルを追加してください。</Text>}
    {items.map(p => <View style={s.item} key={p.id}>
      <View style={s.art}><SampleArt product={p} /></View>
      <View style={{ flex: 1 }}><Text style={s.name}>{p.name}</Text><Text style={s.note}>参考価格 ¥{p.price.toLocaleString('ja-JP')}</Text>
        <View style={s.quantity}>
          <Pressable accessibilityLabel={`${p.name}を1個減らす`} onPress={() => change(p.id, -1)} style={s.step}><Text>−</Text></Pressable>
          <Text>{bag[p.id]}</Text>
          <Pressable accessibilityLabel={`${p.name}を1個増やす`} onPress={() => change(p.id, 1)} style={s.step}><Text>＋</Text></Pressable>
        </View>
      </View>
    </View>)}
    <Text style={s.total}>サンプル合計 ¥{total.toLocaleString('ja-JP')}</Text>
    <Text style={s.note}>通常会員はログイン後、会員向けの商品・カートをご利用いただけます。デモアカウントはサンプル表示を継続します。</Text>
    <Pressable onPress={login} style={s.button}><Text style={{ color: 'white', fontWeight: '700' }}>アカウントを確認する</Text></Pressable>
  </View>;
}
const s = StyleSheet.create({
  title: { fontSize: 26, fontWeight: '700', color: '#142A48' },
  note: { fontSize: 13, lineHeight: 22, color: '#728197', marginVertical: 8 },
  item: { flexDirection: 'row', alignItems: 'center', borderBottomColor: '#E4EBF5', borderBottomWidth: 1, paddingVertical: 12 },
  art: { width: 80, height: 105, alignItems: 'center', justifyContent: 'center', transform: [{ scale: 0.65 }] },
  name: { fontSize: 14, fontWeight: '600', color: '#142A48' },
  quantity: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  step: { minWidth: 44, minHeight: 44, backgroundColor: '#EDF4FF', alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  total: { fontSize: 20, fontWeight: '700', color: '#142A48', marginVertical: 20 },
  button: { backgroundColor: '#1664EA', padding: 18, borderRadius: 18, alignItems: 'center' },
});
