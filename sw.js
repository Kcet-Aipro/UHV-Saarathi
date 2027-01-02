/* Offline copy of the site. The network comes first; the saved copy is used when it fails or takes over 5 seconds.
   Only this site's own files are kept. Nothing a student writes is stored here. */
const NAME = "uhv-saarathi-v18";
const FILES = ["./", "index.html", "style.css", "config.js", "stop1.js", "stop2.js", "stop3.js", "stop4.js", "stop5.js", "stop6.js", "stop7.js", "stop8.js", "stop9.js", "stop10.js", "stop11.js", "stop12.js", "stop13.js", "stop14.js", "stop15.js", "colleges.js", "cast.js", "saarathi.js", "world.js", "agent.js", "topics.js", "further.js", "mentor.js", "circle.js", "pages.js", "end.js", "journey.js", "compass.js", "know.js", "grow.js", "work.js", "give.js", "pause.js", "app.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("uhv-saarathi-") && x !== NAME).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope) || r.url.includes("/voice/")) return; // recordings are never stored
  e.respondWith((async () => {
    const box = await caches.open(NAME), old = await box.match(r, { ignoreSearch: true });
    const net = fetch(r).then(n => { if (n.ok) box.put(r.url.split("?")[0], n.clone()); return n; });
    if (!old) return net;
    net.catch(() => {});
    return Promise.race([net, new Promise(ok => setTimeout(ok, 5000, old))]).then(n => n.ok ? n : old).catch(() => old);
  })());
});
