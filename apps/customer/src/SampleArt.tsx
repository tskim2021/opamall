import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Product } from './catalog';

// Original code-drawn packaging; no borrowed brand or medicine images.
export function SampleArt({ product, large = false }: { product: Product; large?: boolean }) {
  const jar = product.art === 'jar', pouch = product.art === 'pouch', stick = product.art === 'stick';
  return <View accessible={false} style={[s.canvas, { transform: [{ scale: large ? 1.55 : 1 }] }]}>
    {!pouch && <View style={[s.cap, { width: stick ? 25 : jar ? 76 : 32 }]} />}
    {product.art === 'pump' && <View style={s.pump} />}
    <View style={[s.pack, {
      backgroundColor: product.tint || '#BDD6ED', width: stick ? 28 : jar ? 82 : pouch ? 86 : 62,
      height: jar ? 58 : pouch ? 100 : stick ? 90 : 104,
      borderRadius: product.art === 'tube' ? 8 : jar ? 17 : 10,
    }]}>
      <View style={s.shine} />
      <Text style={[s.brand, stick && { fontSize: 7 }]}>OPA</Text>
      {!stick && <><View style={s.line} /><Text style={s.label}>{product.label}</Text></>}
      <Text style={s.sample}>SAMPLE</Text>
    </View>
    <View style={s.shadow} />
  </View>;
}
const s = StyleSheet.create({
  canvas: { alignItems: 'center', justifyContent: 'center', height: 150, width: 130 },
  cap: { height: 15, borderTopLeftRadius: 4, borderTopRightRadius: 4, backgroundColor: '#466482' },
  pump: { position: 'absolute', top: 7, width: 46, height: 7, backgroundColor: '#466482', borderRadius: 3 },
  pack: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderWidth: 1, borderColor: '#00000009' },
  shine: { position: 'absolute', top: 0, bottom: 0, left: 5, width: 6, backgroundColor: '#FFFFFF40' },
  brand: { fontWeight: '800', fontSize: 13, letterSpacing: 2, color: '#294C70' },
  line: { height: 1, width: 28, backgroundColor: '#294C7050', marginVertical: 8 },
  label: { fontWeight: '600', fontSize: 7, color: '#294C70' },
  sample: { fontSize: 5, color: '#294C70', marginTop: 8, letterSpacing: 1 },
  shadow: { width: 78, height: 5, backgroundColor: '#162C4810', borderRadius: 50, marginTop: 3 },
});
