// node --test scripts/offline.test.mjs
// HTTP real em loopback, cookie sintético, eventos e CacheStorage simulados.
// Pendente validação no navegador com proxy Next e interface de login.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const worker = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");

for (const scenario of ["logout", "revoked", "partial", "redirect", "asset", "unknown"]) {
  test("offline / " + scenario, async t => {
    let online = true;
    let cookie = "fixture=yes";
    let failure = 0;
    const server = createServer((req, res) => {
      res.setHeader("Content-Type", "text/html");
      if (req.url === "/offline") return res.end("fallback");
      if (req.url === "/login") return res.end("login");
      if (req.headers.cookie !== "fixture=yes") return res.writeHead(401).end();
      if (req.url === "/offline-urls.json") {
        res.setHeader("X-Atlas-Until", String(Date.now() + 60000));
        return res.end(JSON.stringify(["/a", "/b"]));
      }
      if (req.url === "/b" && failure) {
        if (failure === 302) res.setHeader("Location", "/login");
        return res.writeHead(failure).end();
      }
      if (req.url === "/_next/static/app.js") return res.end("asset");
      res.end('<script src="/_next/static/app.js"></script>');
    });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    t.after(() => server.close());
    const origin = "http://127.0.0.1:" + server.address().port;
    const key = input => new URL(input.url || input, origin).href;
    const network = input => {
      if (!online) throw Error("offline");
      return fetch(key(input), { headers: { cookie } });
    };
    const stores = new Map();
    const caches = {
      delete: name => stores.delete(name),
      keys: () => [...stores.keys()],
      open(name) {
        if (!stores.has(name)) stores.set(name, new Map());
        const data = stores.get(name);
        return {
          match: url => data.get(key(url))?.clone(),
          put: (url, response) => data.set(key(url), response.clone()),
          async add(url) { this.put(url, await network(url)); },
        };
      },
    };
    const events = {};
    const self = {
      location: { origin }, skipWaiting() {}, clients: { claim() {} },
      addEventListener(name, fn) { events[name] = fn; },
    };
    runInNewContext(worker, { self, caches, URL, Response, fetch: network });
    async function dispatch(name, fields = {}) {
      const pending = [];
      let response;
      events[name]({
        ...fields, waitUntil: p => pending.push(p), respondWith: p => { response = p; },
      });
      await Promise.all(pending);
      return response;
    }
    async function prepare() {
      let result;
      await dispatch("message", {
        data: { type: "PRECACHE_ALL" }, source: { postMessage: m => { result = m; } },
      });
      assert.equal(result.type, "PRECACHE_DONE");
      return result;
    }
    await dispatch("install");
    await dispatch("activate");
    if (scenario === "partial") failure = 500;
    const first = await prepare();
    assert.equal(first.total, 3);
    assert.equal(first.falhas, failure ? 1 : 0);
    if (scenario === "logout") {
      await dispatch("fetch", { request: new Request(origin + "/login/sair", { method: "POST" }) });
    }
    if (scenario === "revoked" || scenario === "redirect") {
      if (scenario === "revoked") cookie = "";
      else failure = 302;
      assert.equal((await prepare()).erro, true);
    }
    online = false;
    async function read(path, mode = "navigate") {
      const request = { url: origin + path, method: "GET", mode };
      return (await dispatch("fetch", { request })).text();
    }
    if (scenario === "asset") {
      assert.equal(await read("/_next/static/app.js", "cors"), "asset");
    } else if (scenario === "unknown") {
      assert.equal(await read("/missing"), "fallback");
    } else if (scenario === "partial") {
      assert.match(await read("/a"), /script/);
      assert.equal(await read("/b"), "fallback");
    } else {
      assert.equal(await read("/a"), "fallback");
      assert.equal(await read("/b"), "fallback");
    }
  });
}
