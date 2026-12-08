/* Service worker do dashboard PENE
   - Página e ícones: guardados no aparelho (abre logo, mesmo sem rede).
   - Dados (?api=): pedidos à rede primeiro; sem rede, usa a última resposta guardada. */
const VERSAO = 'agrain-v2';
const BASE = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'icons/icon-96.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon-32.png',
  'lib/chart.umd.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO && k !== 'pene-dados').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Dados do Apps Script: rede primeiro, cópia guardada se não houver ligação
  if (url.searchParams.has('api')) {
    e.respondWith(
      fetch(req).then(r => {
        if (r.ok) { const c = r.clone(); caches.open('pene-dados').then(k => k.put(req.url, c)); }
        return r;
      }).catch(() => caches.open('pene-dados').then(k => k.match(req.url)).then(r => {
        if (!r) throw new Error('offline');
        const h = new Headers(r.headers); h.set('X-PENE-Cache', 'hit');
        return r.blob().then(b => new Response(b, { status: 200, headers: h }));
      }))
    );
    return;
  }

  // config.js: rede primeiro (para mudanças de endereço chegarem logo)
  if (url.pathname.endsWith('/config.js')) {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSAO).then(k => k.put(req, c)); return r; })
      .catch(() => caches.match(req)));
    return;
  }

  // Resto (página, ícones, bibliotecas, fontes): cópia guardada, atualizada em segundo plano
  e.respondWith(caches.match(req).then(hit => {
    const rede = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); caches.open(VERSAO).then(k => k.put(req, c)); }
      return r;
    }).catch(() => hit);
    return hit || rede;
  }));
});
