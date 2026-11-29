(() => {
  if (window.__opamallAnalyticsInstalled || !window.crypto?.randomUUID) return;
  window.__opamallAnalyticsInstalled = true;
  const url = new URL(location.href);
  if (/^\/(?:adm|admin|api)(?:\/|$)/.test(url.pathname)) return;
  const page = url.pathname + (url.pathname === '/shop/item.php' && /^[a-z0-9]{1,20}$/i.test(url.searchParams.get('it_id') || '') ? '?it_id=' + url.searchParams.get('it_id') : '');
  const key = 'opamall_traffic_session_v1', ttl = 30 * 60 * 1000;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  let fallback;
  const entry = {referrer: '', source: '', medium: ''};
  // Keep only the referring origin, never its search terms or personal query values.
  try { const r = new URL(document.referrer); if (/^https?:$/.test(r.protocol)) entry.referrer = r.origin; } catch {}
  for (const name of ['source', 'medium']) {
    const value = url.searchParams.get('utm_' + name) || '';
    if (/^[a-zA-Z0-9_.-]{1,64}$/.test(value)) entry[name] = value.toLowerCase();
  }
  if (url.searchParams.has('gclid')) { entry.source = 'google'; entry.medium = 'cpc'; }
  const session = () => {
    let s = fallback;
    try { s = JSON.parse(localStorage.getItem(key)) || s; } catch {}
    const now = Date.now();
    if (!s || !uuid.test(s.id || '') || !Number.isFinite(s.last) || now - s.last >= ttl || s.last > now) {
      s = {id: crypto.randomUUID(), last: now, ...entry};
    }
    s.last = now; fallback = s;
    try { localStorage.setItem(key, JSON.stringify(s)); } catch {}
    return s;
  };
  const send = type => {
    const s = session();
    const body = JSON.stringify({id: crypto.randomUUID(), type, page, session: s.id, referrer: s.referrer, source: s.source, medium: s.medium});
    const blob = new Blob([body], {type: 'application/json'});
    if (navigator.sendBeacon && navigator.sendBeacon('/bbs/opamall_analytics.php', blob)) return;
    fetch('/bbs/opamall_analytics.php', {method: 'POST', headers: {'Content-Type': 'application/json'}, body, credentials: 'same-origin', keepalive: true}).catch(() => {});
  };
  send('page_view');
  addEventListener('pageshow', e => { if (e.persisted) send('page_view'); });
  document.addEventListener('click', e => { if (e.isTrusted && e.target instanceof Element && e.target.closest('a,button,input[type=submit],input[type=button]')) send('click'); }, true);
  document.addEventListener('submit', e => { if (e.isTrusted) send('submit'); }, true);
})();
