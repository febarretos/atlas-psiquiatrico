const VERSION = "atlas-psiquiatrico-v4";
const PAGES = VERSION + "-pages";
const STATIC = VERSION + "-static";
const FALLBACK = "/offline";
const MANIFEST = "/offline-urls.json";
const ASSETS = /\/_next\/static\/[a-zA-Z0-9_./%~@+()-]+/g;
let generation = 0;

async function clearPages() {
  generation++;
  await caches.delete(PAGES);
}

self.addEventListener("install", e => e.waitUntil((async () => {
  const cache = await caches.open(STATIC);
  await cache.add(FALLBACK).catch(() => {});
  await self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith("atlas-psiquiatrico-") && ![PAGES, STATIC].includes(key)) await caches.delete(key);
  }
  await self.clients.claim();
})()));

function cacheable(response) {
  return response.ok && !response.redirected && response.headers.get("content-type")?.includes("text/html");
}

async function pool(items, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (queue.length) await work(queue.pop());
  }));
}

function denied(response) {
  return response.status === 401 || response.status === 403 ||
    (response.url && new URL(response.url).pathname === "/login");
}

async function prepare(client) {
  const epoch = generation;
  const done = data => client?.postMessage({ type: "PRECACHE_DONE", ...data });
  try {
    const manifest = await fetch(MANIFEST, { cache: "no-store" });
    if (denied(manifest) || manifest.redirected) {
      await clearPages();
      throw Error();
    }
    const until = Number(manifest.headers.get("X-Atlas-Until"));
    if (!manifest.ok || !(until > Date.now())) throw Error();
    const urls = await manifest.clone().json();
    if (!Array.isArray(urls) || !urls.length || generation !== epoch) throw Error();
    const pages = await caches.open(PAGES);
    const assets = new Set();
    let falhas = 0;
    await pool(urls, async url => {
      if (generation !== epoch) return;
      try {
        const page = await fetch(url, { cache: "no-store" });
        if (generation !== epoch) return;
        if (denied(page) || page.redirected) {
          await clearPages();
          return;
        }
        if (!cacheable(page)) { falhas++; return; }
        const html = await page.clone().text();
        for (const match of html.matchAll(ASSETS)) assets.add(match[0]);
        if (generation === epoch) await pages.put(url, page);
      } catch { falhas++; }
    });
    if (generation !== epoch) throw Error();
    const statics = await caches.open(STATIC);
    await pool(assets, async url => {
      try {
        if (!(await statics.match(url))) await statics.add(url);
      } catch { falhas++; }
    });
    if (generation !== epoch) throw Error();
    if (until <= Date.now()) {
      await clearPages();
      throw Error();
    }
    await pages.put(MANIFEST, manifest);
    if (generation !== epoch) throw Error();
    done({ total: urls.length + assets.size, falhas });
  } catch { done({ erro: true }); }
}

self.addEventListener("message", e => {
  if (e.data?.type === "PRECACHE_ALL") e.waitUntil(prepare(e.source));
  if (e.data?.type === "CLEAR_PAGES") e.waitUntil(clearPages());
});

async function navigate(request) {
  const epoch = generation;
  try {
    const response = await fetch(request);
    if (denied(response)) {
      await clearPages();
    }
    return response;
  } catch {
    const pages = await caches.open(PAGES);
    const manifest = await pages.match(MANIFEST);
    if (Number(manifest?.headers.get("X-Atlas-Until")) > Date.now()) {
      const page = await pages.match(request);
      if (generation === epoch && Number(manifest.headers.get("X-Atlas-Until")) > Date.now() && page && cacheable(page)) return page;
    } else if (manifest && generation === epoch) await clearPages();
    return (await (await caches.open(STATIC)).match(FALLBACK)) ||
      new Response("Conecte-se para reabrir o Atlas.", { status: 503 });
  }
}

self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.method === "POST" && url.pathname === "/login/sair") event.waitUntil(clearPages());
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    event.respondWith(navigate(req));
  } else if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith((async () => {
      const cache = await caches.open(STATIC);
      const hit = await cache.match(req);
      if (hit) return hit;
      const response = await fetch(req);
      if (response.ok && !response.redirected) await cache.put(req, response.clone()).catch(() => {});
      return response;
    })());
  }
});
