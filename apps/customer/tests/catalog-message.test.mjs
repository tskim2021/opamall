import test from 'node:test';
import assert from 'node:assert/strict';
import { readCatalogMessage, BRIDGE, LOGOUT, SITE } from '../src/catalog.ts';
const catalog = {
  version: 2, currency: 'JPY', mode: 'sample', authenticated: false, scope: 'a'.repeat(64),
  categories: [{ id: 's1', name: 'Skincare' }],
  products: Array.from({ length: 10 }, (_, i) => ({ id: `sample-${i}`, name: `Sample ${i}`, description: 'Sample only', image: '', category: 's1', price: 100, rating: 0, reviews: 0, sample: true })),
};
const data = (c = catalog, request = '4') => JSON.stringify({ type: 'opamall.catalog', request, catalog: c });
test('logout returns through a relative bridge URL accepted by Gnuboard', () => {
  const endpoint = new URL(LOGOUT, SITE);
  assert.equal(endpoint.pathname, '/bbs/logout.php');
  const destination = endpoint.searchParams.get('url');
  assert.equal(destination, '/native-app/catalog-bridge.php?request=login');
  assert.equal(new URL(destination, SITE).origin, SITE);
  assert.equal(/^(?:https?:)?\/\//i.test(destination), false);
});
test('authenticated bridge delivers guest and demo samples', () => {
  assert.equal(readCatalogMessage(`${BRIDGE}?request=4`, data(), '4')?.products.length, 10);
  assert.equal(readCatalogMessage(`${BRIDGE}?request=4`, data({ ...catalog, authenticated: true }), '4')?.mode, 'sample');
});
test('forged origin, unrelated page and stale request cannot change session', () => {
  for (const url of ['https://attacker.example/native-app/catalog-bridge.php?request=4', `${BRIDGE}.evil?request=4`, `${BRIDGE}?request=3`]) {
    assert.equal(readCatalogMessage(url, data(), '4'), null);
  }
  assert.equal(readCatalogMessage(`${BRIDGE}?request=4`, data(catalog, '3'), '4'), null);
});
test('mixed catalogs and unauthenticated standard catalog fail closed', () => {
  assert.equal(readCatalogMessage(`${BRIDGE}?request=4`, data({ ...catalog, mode: 'standard' }), '4'), null);
  assert.equal(readCatalogMessage(`${BRIDGE}?request=4`, data({ ...catalog, products: catalog.products.slice(0, 9) }), '4'), null);
  assert.equal(readCatalogMessage(`${BRIDGE}?request=4`, data({ ...catalog, products: catalog.products.map(p => ({ ...p, sample: false })) }), '4'), null);
});
test('normal authenticated catalog keeps its product data', () => {
  const standard = { ...catalog, authenticated: true, mode: 'standard', products: [{ ...catalog.products[0], id: 'real-id', sample: false }] };
  assert.deepEqual(readCatalogMessage(`${BRIDGE}?request=4`, data(standard), '4'), standard);
});
