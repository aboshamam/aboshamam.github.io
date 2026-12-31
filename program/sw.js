/* service worker — ملف السلامة. مبيلمسش أي حاجة بره نطاق البرنامج ومبيخدمش بيانات من أصل تاني */
const BUILD = '2027.01.01-64';
const CACHE = 'sf-' + BUILD;
const SCOPE = new URL(self.registration.scope).pathname;
const SHELL = ["css/app.css", "css/fonts/sf-font-0.woff2", "css/fonts/sf-font-1.woff2", "css/fonts/sf-font-2.woff2", "css/fonts/sf-font-3.woff2", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/icon128.png", "icons/icon16.png", "icons/icon32.png", "icons/icon48.png", "index.html", "js/ask.js", "js/backup.js", "js/data.js", "js/device.js", "js/diff.js", "js/docx-viewer.js", "js/editions.js", "js/engine.js", "js/expiry.js", "js/export-worker.js", "js/i18n.js", "js/indicators.js", "js/inspect-en.js", "js/inspect.js", "js/license-ui.js", "js/license.js", "js/payload.js", "js/pm.js", "js/pmui-en.js", "js/pmui.js", "js/prices.js", "js/pricing-ui.js", "js/pricing.js", "js/project.js", "js/pwa.js", "js/qr.js", "js/ui.js", "js/vendor-pdf-lib.js", "js/vendor-qrcode.js", "js/version.js", "manifest.webmanifest", "prices/manifest.json", "version.json"];
const OPTIONAL = ["data/ask.json", "data/calcData.json", "data/docs-x.json", "data/docs.json", "data/docsHtml.json", "data/extraDocs.json", "data/fields.json", "data/geo.json", "data/labelmap.json", "data/payload.meta.json", "data/pdfs.b64", "data/pm-groups.json", "data/pm-suggest.json", "data/rams-families.json", "data/search-baseline.json", "data/stats6.json", "prices/AE/prices-AE-2026-12.2.json", "prices/EG/prices-EG-2026-10.json", "prices/EG/prices-EG-2026-12.1.json", "prices/EG/prices-EG-2026-12.2.json", "prices/EG/prices-EG-2026-12.json", "prices/SA/prices-SA-2026-12.2.json", "prices/global/prices-global-2026-12.2.json"];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const abs = (n) => new URL(n, self.registration.scope).href;
    const failed = [];
    const grab = async (u) => {
      const a = abs(u);
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const r = await fetch(new Request(a, { cache: 'reload' }));
          if (r.ok) { await c.put(a, r.clone()); return true; }
        } catch (_) {}
      }
      return false;
    };
    for (const u of SHELL) { if (!(await grab(u))) failed.push(u); }
    for (const u of OPTIONAL) { if (!(await grab(u))) failed.push(u); }
    if (failed.length) {
      /* ملف من التسعة فشل: نطبع بصوت عالي بدل ما نسكت — الأوفلاين هيكون مكسور في الحتة دي */
      console.error('[sw] precache FAILED for ' + failed.length + ' file(s): ' + failed.join(', '));
      try { const cs = await self.clients.matchAll({ includeUncontrolled: true }); cs.forEach(cl => cl.postMessage({ type: 'PRECACHE_FAILED', files: failed })); } catch (_) {}
    }
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k.startsWith('sf-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (e.data && e.data.type === 'GET_BUILD' && e.source) e.source.postMessage({ type: 'BUILD', build: BUILD });
});

function inScope(u) { return u.origin === location.origin && u.pathname.startsWith(SCOPE); }
function versioned(u) { return /\/prices\/.*\.json$/.test(u.pathname); }

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (!inScope(u)) return;                    // بره النطاق: مفيش كاش ولا تدخل

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const idx = new URL('index.html', self.registration.scope).href;
      const hit = await c.match(idx) || await c.match(new URL('./', self.registration.scope).href);
      try {
        const net = await fetch(req);
        if (net && net.ok) c.put(idx, net.clone());
        return net;
      } catch (_) { return hit || Response.error(); }
    })());
    return;
  }

  // الأسعار: الكاش بيحترم إصدار الملف (الاسم فيه الإصدار)، والمانيفست نفسه بيتجاب من الشبكة الأول
  /* شبكة-أول: المانيفست والإصدار ونصوص المستندات (ملف كبير بيتحمّل عند الطلب) */
  /* كل ملف بيتغيّر مع البيلد لازم يتجاب من الشبكة الأول: الأرشيف ومكتبة الـPDF أخطرهم،
     لأن كاش قديم معناه عميل بياخد حزمة قديمة وإحنا فاكرين إننا بعتنا الجديدة */
  const fresh = /\/prices\/manifest\.json$/.test(u.pathname) || /\/version\.json$/.test(u.pathname)
    || /\/data\/docs-x\.json$/.test(u.pathname)
    || /\/data\/(archive|archive6|pdfs)\.b64$/.test(u.pathname)
    || /\/data\/stats6\.json$/.test(u.pathname);
  if (fresh) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const net = await fetch(req);
        if (net && net.ok) c.put(req, net.clone());
        return net;
      } catch (_) { return (await c.match(req)) || Response.error(); }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req);
    if (hit) return hit;
    const net = await fetch(req);
    if (net && net.ok && versioned(u)) c.put(req, net.clone());
    else if (net && net.ok && !versioned(u)) c.put(req, net.clone());
    return net;
  })());
});
