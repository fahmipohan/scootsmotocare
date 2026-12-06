// Service worker: membuat web bisa dibuka lagi saat sinyal buruk atau offline.
// UBAH VERSI setiap kali kamu mengganti foto dengan nama file yang sama,
// supaya pengunjung mendapat foto terbaru.
const VERSI = "scooots-v1";
const INTI = [
  "./",
  "index.html",
  "css/style.css",
  "js/main.js",
  "vendor/bootstrap.min.css",
  "vendor/bootstrap.bundle.min.js",
  "manifest.webmanifest",
  "vendor/fonts/barlow-latin-400-normal.woff2",
  "vendor/fonts/barlow-latin-600-normal.woff2",
  "vendor/fonts/barlow-latin-700-normal.woff2",
  "vendor/fonts/russo-one-latin-400-normal.woff2",
  "img/apple-touch-icon.png",
  "img/degreaser.png",
  "img/favicon.png",
  "img/foam.webp",
  "img/glass.webp",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/icon-maskable-512.png",
  "img/logo.png",
  "img/lubricating.webp",
  "img/mf30.webp",
  "img/mf40.webp",
  "img/paket-b1.webp",
  "img/paket-b2.webp",
  "img/paket-b3.webp",
  "img/paket-b4.webp",
  "img/sarungtangan.webp",
  "img/sparkle.webp",
  "img/spons.webp",
  "img/sponspad.webp",
  "img/tire.webp"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function simpan(req, res) {
  if (res && res.ok) (await caches.open(VERSI)).put(req, res.clone());
  return res;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const berubah = req.mode === "navigate" || /\.(html|css|js|json|webmanifest)$/.test(url.pathname);
  if (berubah) {
    // Teks dan kode: coba jaringan dulu supaya harga selalu terbaru, cadangan dari cache.
    e.respondWith(
      fetch(req).then(res => simpan(req, res))
        .catch(() => caches.match(req).then(r => r || caches.match("index.html")))
    );
  } else {
    // Gambar dan font: ambil dari cache dulu supaya cepat.
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => simpan(req, res))));
  }
});
