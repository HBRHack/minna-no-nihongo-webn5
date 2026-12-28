/* Service Worker — Minna no Nihongo I (Bab 1–25) + Mode Mobile PWA */
const CACHE_VERSION = "20261228-v76";
const CACHE_NAME = `mnn-n5-${CACHE_VERSION}`;

const CORE_DATA_JS = [
  "modul-01-05.js",
  "modul-06-10.js",
  "modul-11-16.js",
  "bab-17.js",
  "modul-18-25.js",
  "soal-ekstra-merah-oranye.js",
  "soal-ekstra-hijau.js",
  "soal-ekstra-kuning-a.js",
  "soal-ekstra-kuning-b.js",
  "kana-dasar.js",
  "kotoba-1-25.js",
  "kaiwa-01-05.js",
  "kaiwa-06-10.js",
  "kaiwa-11-15.js",
  "kaiwa-16-20.js",
  "kaiwa-21-25.js",
  "kaiwa-kasual.js",
  "choukai-01-05.js",
  "choukai-06-10.js",
  "choukai-11-15.js",
  "choukai-16-20.js",
  "choukai-21-25.js",
  "dokkai-01-05.js",
  "dokkai-06-10.js",
  "dokkai-11-15.js",
  "dokkai-16-20.js",
  "dokkai-21-25.js",
  "kanji-n5-deck.js",
  "mensetsu-32.js",
  "fondasi-dasar.js",
  "referensi-minna.js",
  "tes-akhir-1-25.js"
];

const BANK_ASSETS = Array.from({ length: 25 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return [
    `./data/bank/bab-${num}.js?v=${CACHE_VERSION}`,
    `./data/bank/bab-${num}.json?v=${CACHE_VERSION}`
  ];
}).flat();

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./jft/",
  "./jft/index.html",
  `./jft/jft.css?v=${CACHE_VERSION}`,
  `./jft/jft-sampler.js?v=${CACHE_VERSION}`,
  `./jft/jft-pdf.js?v=${CACHE_VERSION}`,
  `./jft/jft.js?v=${CACHE_VERSION}`,
  "./irodori/",
  "./irodori/index.html",
  `./irodori/manifest.webmanifest?v=${CACHE_VERSION}`,
  `./irodori/icon-irodori.svg?v=${CACHE_VERSION}`,
  `./irodori/irodori.css?v=${CACHE_VERSION}`,
  `./irodori/irodori-audio.js?v=${CACHE_VERSION}`,
  `./irodori/irodori-tools.js?v=${CACHE_VERSION}`,
  `./irodori/irodori.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-meta.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-pocket.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-emoji.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-vocab.js?v=${CACHE_VERSION}`,
  `./irodori/data/bab-01-06.js?v=${CACHE_VERSION}`,
  `./irodori/data/bab-07-12.js?v=${CACHE_VERSION}`,
  `./irodori/data/bab-13-18.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-cando-tests-01-06.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-cando-tests-07-12.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-cando-tests-13-18.js?v=${CACHE_VERSION}`,
  "./mobile/",
  "./mobile/index.html",
  "./mobile/ujian-akhir/",
  "./mobile/ujian-akhir/index.html",
  `./mobile/ujian-akhir/ujian-akhir.css?v=${CACHE_VERSION}`,
  `./mobile/ujian-akhir/ujian-akhir-sampler.js?v=${CACHE_VERSION}`,
  `./mobile/ujian-akhir/ujian-akhir.js?v=${CACHE_VERSION}`,
  `./mobile/manifest.webmanifest?v=${CACHE_VERSION}`,
  `./mobile/mobile.css?v=${CACHE_VERSION}`,
  `./mobile/mobile.js?v=${CACHE_VERSION}`,
  `./manifest.webmanifest?v=${CACHE_VERSION}`,
  `./styles.css?v=${CACHE_VERSION}`,
  `./shared-core.js?v=${CACHE_VERSION}`,
  `./router.js?v=${CACHE_VERSION}`,
  `./app.js?v=${CACHE_VERSION}`,
  `./core/audio-tts.js?v=${CACHE_VERSION}`,
  `./views/overview.js?v=${CACHE_VERSION}`,
  `./views/kana-kanji.js?v=${CACHE_VERSION}`,
  `./views/kotoba.js?v=${CACHE_VERSION}`,
  `./views/final-exam.js?v=${CACHE_VERSION}`,
  `./views/chapter.js?v=${CACHE_VERSION}`,
  `./views/refs-fondasi-stats.js?v=${CACHE_VERSION}`,
  `./views/modals.js?v=${CACHE_VERSION}`,
  `./vendor/hanzi-writer.min.js?v=${CACHE_VERSION}`,
  `./data/kana-town-reading.json?v=${CACHE_VERSION}`,
  `./data/kana-strokes.json?v=${CACHE_VERSION}`,
  `./data/kanji-kotoba-n5.json?v=${CACHE_VERSION}`,
  `./icons/icon.svg?v=${CACHE_VERSION}`,
  `./icons/apple-touch-icon.png?v=${CACHE_VERSION}`,
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  ...CORE_DATA_JS.map((f) => `./data/${f}?v=${CACHE_VERSION}`),
  ...BANK_ASSETS
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (!req || req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isMobileFinalPage = url.pathname === "/mobile/ujian-akhir" || url.pathname === "/mobile/ujian-akhir/" || url.pathname.endsWith("/mobile/ujian-akhir/index.html");
  const isMobilePage = url.pathname === "/mobile" || url.pathname === "/mobile/" || url.pathname.endsWith("/mobile/index.html");
  const isIrodoriPage = url.pathname === "/irodori" || url.pathname === "/irodori/" || url.pathname.endsWith("/irodori/index.html");
  const isJftPage = url.pathname === "/jft" || url.pathname === "/jft/" || url.pathname.endsWith("/jft/index.html");
  const isRootPage = url.pathname === "/" || url.pathname.endsWith("/index.html");
  const isNavigation = req.mode === "navigate" || isRootPage || isMobileFinalPage || isMobilePage || isIrodoriPage || isJftPage;
  if (isNavigation) {
    const shellKey = isMobileFinalPage
      ? "./mobile/ujian-akhir/index.html"
      : isMobilePage
      ? "./mobile/index.html"
      : isIrodoriPage
      ? "./irodori/index.html"
      : isJftPage
      ? "./jft/index.html"
      : "./index.html";
    const isKnownShell = isRootPage || isMobileFinalPage || isMobilePage || isIrodoriPage || isJftPage;
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && isKnownShell) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(shellKey, copy));
          }
          return res;
        })
        .catch(() => caches.match(shellKey).then((cached) => cached || caches.match(isMobileFinalPage ? "./mobile/ujian-akhir/" : isMobilePage ? "./mobile/" : isIrodoriPage ? "./irodori/" : isJftPage ? "./jft/" : "./")))
    );
    return;
  }

  const isModuleAsset = url.pathname.includes("/views/") || url.pathname.includes("/core/");
  event.respondWith(
    caches.match(req)
      .then((cached) => (cached || (isModuleAsset ? caches.match(req, { ignoreSearch: true }) : null)))
      .then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      })
  );
});
