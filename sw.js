// Çevrimdışı çalışma: önce ağdan dener, olmazsa önbellekten verir.
const ONBELLEK = "gorevapp-v2";
const BASLANGIC = ["./", "index.html", "manifest.json", "icon-192.png"];

self.addEventListener("install", (e) => {
  // Kurulurken ana dosyaları önbelleğe al
  e.waitUntil(
    caches.open(ONBELLEK).then((c) => c.addAll(BASLANGIC)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  // Eski sürümlerin önbelleklerini temizle
  e.waitUntil(
    caches.keys()
      .then((adlar) => Promise.all(adlar.filter((a) => a !== ONBELLEK).map((a) => caches.delete(a))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;
  e.respondWith(
    fetch(e.request)
      .then((cevap) => {
        if (cevap.ok) {
          const kopya = cevap.clone();
          caches.open(ONBELLEK).then((c) => c.put(e.request, kopya));
        }
        return cevap;
      })
      .catch(() =>
        caches
          .match(e.request)
          .then((c) => c || caches.match("./"))
          // Hiçbiri yoksa bile geçerli bir Response döndür
          .then((c) => c || new Response("Çevrimdışısınız", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          }))
      )
  );
});