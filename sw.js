/* Prova service worker: sayfayı çevrimdışı da açılabilir yapar.
   Sayfa ve deneme dosyaları önce ağdan alınır (güncel kalsın), ağ yoksa önbellekten gelir. */
const CACHE = "prova-v174";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./app.js",
  "./yukle.js",
  "./cert.js",
  "./ders/seviyeler.js",
  "./ders/dizin.js",
  "./ders/ders.js",
  "./words/de-a1.js",
  "./words/de-a1-cumle.js",
  "./words/de-a2.js",
  "./words/de-a2-cumle.js",
  "./words/de-b1.js",
  "./words/de-b1-cumle.js",
  "./words/de-b2.js",
  "./words/de-b2-cumle.js",
  "./words/de-c1.js",
  "./words/de-c1-cumle.js",
  "./words/de-gramer.js",
  "./words/en-a1.js",
  "./words/en-a1-cumle.js",
  "./words/en-a2.js",
  "./words/en-a2-cumle.js",
  "./words/en-b1.js",
  "./words/en-b1-cumle.js",
  "./words/en-b2.js",
  "./words/en-b2-cumle.js",
  "./words/en-c1.js",
  "./words/en-c1-cumle.js",
  "./words/en-gramer.js",
  "./words/it-a1.js",
  "./words/it-a1-cumle.js",
  "./words/it-a2.js",
  "./words/it-a2-cumle.js",
  "./words/it-b1.js",
  "./words/it-b1-cumle.js",
  "./words/it-b2.js",
  "./words/it-b2-cumle.js",
  "./words/it-c1.js",
  "./words/it-c1-cumle.js",
  "./words/it-gramer.js",
  "./words/es-a1.js",
  "./words/es-a1-cumle.js",
  "./words/es-a2.js",
  "./words/es-a2-cumle.js",
  "./words/es-b1.js",
  "./words/es-b1-cumle.js",
  "./words/es-b2.js",
  "./words/es-b2-cumle.js",
  "./words/es-c1.js",
  "./words/es-c1-cumle.js",
  "./words/es-gramer.js",
  "./words/fr-a1.js",
  "./words/fr-a1-cumle.js",
  "./words/fr-a2.js",
  "./words/fr-a2-cumle.js",
  "./words/fr-b1.js",
  "./words/fr-b1-cumle.js",
  "./words/fr-b2.js",
  "./words/fr-b2-cumle.js",
  "./words/fr-c1.js",
  "./words/fr-c1-cumle.js",
  "./i18n.js",
  "./dil/ar.js",
  "./dil/ar-kelime.js",
  "./dil/ar-kural.js",
  "./translate.js",
  "./config.js",
  "./analytics.js",
  "./plan.js",
  "./platform.js",
  "./account.js",
  "./eposta.js",
  "./profile.js",
  "./feedback.js",
  "./hatirlat.js",
  "./calisma.js",
  "./foto.js",
  "./arkadas.js",
  "./bayram.js",
  "./yilbasi.js",
  "./paskalya.js",
  "./fonts/barlow-latin-400-normal.woff2",
  "./fonts/barlow-latin-500-normal.woff2",
  "./fonts/barlow-latin-600-normal.woff2",
  "./fonts/barlow-latin-700-normal.woff2",
  "./fonts/barlow-latin-ext-400-normal.woff2",
  "./fonts/barlow-latin-ext-700-normal.woff2",
  "./fonts/barlow-condensed-latin-700-normal.woff2",
  "./fonts/barlow-condensed-latin-ext-700-normal.woff2",
  "./fonts/barlow-latin-ext-600-normal.woff2",
  "./fonts/caveat-latin-600-normal.woff2",
  "./img/ogrenciler-1374.jpg",
  "./img/ogrenciler-900.jpg",
  "./img/bg.jpg",
  "./img/av/a1.jpg",
  "./img/av/a2.jpg",
  "./img/av/a3.jpg",
  "./img/av/a4.jpg",
  "./img/av/a5.jpg",
  "./sets/de-a1-1.js",
  "./sets/de-a1-2.js",
  "./sets/de-a1-3.js",
  "./sets/de-a2-1.js",
  "./sets/de-b1-1.js",
  "./sets/de-b1-2.js",
  "./sets/de-b1-3.js",
  "./sets/en-gt-1.js",
  "./sets/en-gt-2.js",
  "./sets/en-gt-3.js",
  "./sets/en-gt-4.js",
  "./sets/en-ac.js",
  "./sets/en-ac-1.js",
  "./sets/en-ac-2.js",
  "./sets/en-ac-3.js",
  "./sets/en-ac-4.js",
  "./sets/it-a1-1.js",
  "./sets/it-a1-2.js",
  "./sets/it-a1-3.js",
  "./sets/it-a2-1.js",
  "./sets/it-a2-2.js",
  "./sets/it-a2-3.js",
  "./sets/es-a1-1.js",
  "./sets/es-a1-2.js",
  "./sets/es-a1-3.js",
  "./sets/es-a2-1.js",
  "./sets/es-a2-2.js",
  "./sets/fr-a1-1.js",
  "./sets/fr-a1-2.js",
  "./sets/fr-a1-3.js",
  "./sets/fr-a2-1.js",
  "./sets/fr-a2-2.js",
  "./sets/fr-a2-3.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", e => {
  /* Deneme ve kelime dosyaları ilk ziyarette inmez (yukle.js gerekince ister, o zaman kaydedilir). Bu cihazda zaten kayıtlı olanlar yenilenir ki çevrimdışı kullanım bozulmasın. */
  const agir = u => /^\.\/(sets|words|dil)\//.test(u);
  e.waitUntil((async () => {
    const c = await caches.open(CACHE), add = l => c.addAll(l.map(u => new Request(u, { cache: "reload" }))), eski = [];
    await add(SHELL.filter(u => !agir(u)));
    for (const u of SHELL.filter(agir)) if (await caches.match(u)) eski.push(u);
    if (eski.length) await add(eski);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; /* yazı tipleri, hesap servisi vb. tarayıcıya kalsın */
  if (url.search) return; /* giriş dönüşündeki ?code= gibi adresler önbelleğe girmesin */
  if (url.pathname.includes("/audio/")) return; /* ses dosyaları parça parça (206) gelir, önbelleğe alınamaz */
  const net = fetch(req, { cache: "no-cache" }) /* tarayıcının eski kopyasını değil, sunucudaki son sürümü al */
    .then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    });
  /* Bağlantı var ama çok yavaşsa (telefonda sık olur) 6 saniye sonra kayıtlı kopya açılır; kopya yoksa ağ beklenir */
  const slow = new Promise(r => setTimeout(r, 6000)).then(() => caches.match(req)).then(hit => hit || net);
  e.respondWith(
    Promise.race([net, slow])
      .catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});

/* Günlük hatırlatma (hatirlat.js, supabase/functions/hatirlat) */
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || "Prova", { body: d.body || "", icon: "./icons/icon-192.png", tag: "prova-gunluk" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    return c ? c.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
