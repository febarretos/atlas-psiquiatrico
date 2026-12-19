/* eslint-disable @typescript-eslint/no-require-imports */
// 1.3 | node --import tsx --test scripts/offline-browser.test.cjs
// Requer Playwright e Chromium. Proxy invocado diretamente, sem roteador Next.
// Pendentes matcher em build de produção e fluxo visual de login/saída.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { randomUUID } = require("node:crypto");
const { chromium } = require("playwright");
const { NextRequest } = require("next/server");
const { proxy } = require("../proxy.ts");
const { SESSION_COOKIE, issueSession } = require("../lib/auth.ts");

test("Atlas offline com proxy, sessão sintética e CacheStorage real", { timeout: 25000 }, async t => {
  const password = randomUUID();
  process.env.SITE_PASSWORD = password; // processo isolado do teste
  const worker = readFileSync(join(__dirname, "../public/sw.js"));
  let disconnected = false;
  const server = createServer((req, res) => {
    if (disconnected) return req.socket.destroy();
    res.setHeader("Content-Type", "text/html");
    res.setHeader("Cache-Control", "no-store");
    if (req.url === "/sw.js") return res.writeHead(200, {"Content-Type":"application/javascript"}).end(worker);
    if (req.url === "/offline") return res.end("fallback");
    if (req.url === "/login/sair") return res.writeHead(204).end();
    const result = proxy(new NextRequest(origin + req.url, { headers: req.headers }));
    if (result.status !== 200) return res.writeHead(result.status, Object.fromEntries(result.headers)).end();
    res.setHeader("X-Atlas-Until", result.headers.get("X-Atlas-Until"));
    if (req.url === "/offline-urls.json") return res.end(JSON.stringify(["/guia"]));
    res.end("guia");
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const origin = "http://127.0.0.1:" + server.address().port;
  t.after(() => server.close());
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());
  const context = await browser.newContext();
  await context.addCookies([{ name: SESSION_COOKIE, value: issueSession(password), url: origin, httpOnly: true }]);
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  await page.goto(origin);
  await page.evaluate(async () => {
    await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  const prepare = () => page.evaluate(() => new Promise(resolve => {
    navigator.serviceWorker.addEventListener("message", e => resolve(e.data), { once: true });
    navigator.serviceWorker.controller.postMessage({ type: "PRECACHE_ALL" });
  }));
  const offline = async expected => {
    disconnected = true;
    await context.setOffline(true);
    await page.goto(origin + "/guia");
    assert.equal(await page.locator("body").innerText(), expected);
    disconnected = false;
    await context.setOffline(false);
  };
  assert.deepEqual(await prepare(), { type: "PRECACHE_DONE", total: 1, falhas: 0 });
  await offline("guia");
  await page.evaluate(() => fetch("/login/sair", { method: "POST" }).then(r => r.status));
  await page.waitForFunction(async () => !(await caches.keys()).some(k => k.endsWith("-pages")));
  await offline("fallback");
  assert.equal((await prepare()).falhas, 0);
  await context.clearCookies();
  assert.deepEqual(await prepare(), { type: "PRECACHE_DONE", erro: true });
  await offline("fallback");
});
