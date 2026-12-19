// 1.3 | Em atlas-web, com Playwright e Chromium instalados:
// node --test scripts/offline-next.test.cjs
// Build isolado. Guia, trilha, layout e manifesto sintéticos. Não acessa a Vercel.
/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { spawn, execFileSync } = require("node:child_process");
const { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync } = require("node:fs");
const { join, dirname } = require("node:path");
const { chromium } = require("playwright");

test("Next em produção local | login, leitura offline e saída", { timeout: 180000 }, async t => {
  const root = dirname(__dirname);
  const cwd = mkdtempSync(join(root, ".atlas-test-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const file of ["app/login/page.tsx", "app/login/sair/route.ts", "app/offline/page.tsx",
    "components/ServiceWorkerRegister.tsx", "components/Topbar.tsx", "public/sw.js",
    "lib/auth.ts", "proxy.ts", "package.json"]) {
    mkdirSync(dirname(join(cwd, file)), { recursive: true });
    copyFileSync(join(root, file), join(cwd, file));
  }
  mkdirSync(join(cwd, "app/guia"));
  writeFileSync(join(cwd, "public/offline-urls.json"), '["/guia"]');
  writeFileSync(join(cwd, "lib/trilha.ts"), 'export function getTrilha(path:string){return path}');
  writeFileSync(join(cwd, "app/layout.tsx"),
    'import Register from "../components/ServiceWorkerRegister"; export default function Layout({children}:{children:React.ReactNode}){return <html><body>{children}<Register/></body></html>}');
  writeFileSync(join(cwd, "app/guia/page.tsx"),
    '"use client"; import Topbar from "../../components/Topbar"; export default function Guia(){return <Topbar onAbrirMenu={()=>{}} onAbrirBusca={()=>{}}/>}');
  const next = require.resolve("next/dist/bin/next");
  const env = { PATH: process.env.PATH, NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1", SITE_PASSWORD: randomUUID() };
  execFileSync(process.execPath, [next, "build", "--webpack"], { cwd, env, timeout: 125000, stdio: "inherit" });
  const server = spawn(process.execPath, [next, "start", "-H", "127.0.0.1", "-p", "0"], { cwd, env });
  t.after(() => server.kill());
  const base = await new Promise((resolve, reject) => {
    server.on("exit", () => reject(Error("Next encerrou")));
    server.stdout.on("data", chunk => {
      const address = String(chunk).match(/http:\/\/127\.0\.0\.1:\d+/);
      if (address) resolve(address[0].replace("127.0.0.1", "localhost"));
    });
    server.stderr.pipe(process.stderr);
  });
  // Next normaliza o endereço de loopback para localhost em nextUrl.origin.
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  for (const path of ["/offline-urls.json", "/api/test"]) {
    assert.equal((await ctx.request.get(base + path)).status(), 401);
  }
  assert.equal((await ctx.request.post(base + "/login/sair", { headers: { Origin: "https://example.invalid" } })).status(), 403);
  await page.goto(base + "/guia");
  assert.equal(new URL(page.url()).pathname, "/login");
  const enter = async value => {
    await page.fill('[name="senha"]', value);
    await page.getByText("Entrar", { exact: true }).click();
  };
  await enter("invalida");
  await page.getByText("Senha incorreta.").waitFor();
  await enter(env.SITE_PASSWORD);
  await page.waitForURL(base + "/guia");
  await page.getByText(/Disponível offline/).waitFor();
  const session = async () => (await ctx.cookies()).find(c => c.name === "atlas_session");
  const cookie = await session();
  assert.ok(cookie?.secure && cookie.httpOnly && cookie.sameSite === "Lax");
  await ctx.setOffline(true);
  await page.reload();
  const exit = page.getByText("Sair", { exact: true });
  await page.getByText("offline", { exact: true }).waitFor();
  assert.ok(await exit.isDisabled());
  await ctx.setOffline(false);
  await exit.click();
  await page.waitForURL(base + "/login");
  assert.equal(await session(), undefined);
  await page.waitForFunction(async () => !(await caches.keys()).some(k => k.endsWith("-pages")));
  await ctx.setOffline(true);
  await page.goto(base + "/guia");
  await page.getByText("Sem conexão", { exact: true }).waitFor();
  assert.equal(await exit.count(), 0);
});
