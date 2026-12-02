export type Product = {
  id: string; name: string; description: string; price: number; image: string;
  category: string; soldOut: boolean; inquiry: boolean; rating: number; reviews: number;
  sample?: boolean; art?: string; tint?: string; label?: string;
};
export type Category = { id: string; name: string };
export type Catalog = {
  version: 2; currency: 'JPY'; mode: 'sample' | 'standard'; authenticated: boolean;
  scope: string; products: Product[]; categories: Category[];
};
export const SITE = 'https://opamall.net';
export const BRIDGE = `${SITE}/native-app/catalog-bridge.php`;
export const LOGIN = '/bbs/login.php?url=' + encodeURIComponent(`${BRIDGE}?request=login`);
// Gnuboard rejects absolute logout destinations, including its own origin.
export const LOGOUT = '/bbs/logout.php?url=' + encodeURIComponent('/native-app/catalog-bridge.php?request=login');

// Never accept account identity from URL parameters or third-party checkout pages.
export function readCatalogMessage(url: string, data: string, request: string): Catalog | null {
  try {
    const source = new URL(url);
    if (source.origin !== SITE || source.pathname !== '/native-app/catalog-bridge.php') return null;
    const message = JSON.parse(data);
    const c = message.catalog;
    if (source.searchParams.get('request') !== request || message.request !== request || message.type !== 'opamall.catalog') return null;
    if (c?.version !== 2 || c.currency !== 'JPY' || !['sample', 'standard'].includes(c.mode) ||
        typeof c.authenticated !== 'boolean' || !/^[a-f0-9]{64}$/.test(c.scope) ||
        !Array.isArray(c.products) || !Array.isArray(c.categories)) return null;
    if (c.mode === 'standard' && !c.authenticated) return null;
    if (c.mode === 'sample' && c.products.length !== 10) return null;
    const ids = new Set<string>();
    for (const p of c.products) {
      if (!p || typeof p.id !== 'string' || ids.has(p.id) || typeof p.name !== 'string' ||
          typeof p.description !== 'string' || typeof p.image !== 'string' || typeof p.category !== 'string' ||
          typeof p.price !== 'number' || !Number.isFinite(p.price) || p.price < 0 ||
          typeof p.rating !== 'number' || typeof p.reviews !== 'number') return null;
      if ((c.mode === 'sample') !== (p.sample === true) || (p.id.startsWith('sample-')) !== (c.mode === 'sample')) return null;
      ids.add(p.id);
    }
    if (c.categories.some((x: Category) => typeof x?.id !== 'string' || typeof x?.name !== 'string')) return null;
    return c as Catalog;
  } catch { return null; }
}
