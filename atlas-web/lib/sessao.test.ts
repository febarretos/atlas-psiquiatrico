import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { config, proxy } from "../proxy.ts";
import { issueSession, localDestination, sessionExpiry, SESSION_SECONDS, SESSION_COOKIE } from "./auth.ts";

test("Assinatura, validade e rotação da sessão",()=>{
  const now = Date.now(), token = issueSession("teste",now);
  const end = now + 1000*SESSION_SECONDS;
  assert.equal(sessionExpiry(token,"teste",now),end);
  assert.equal(sessionExpiry(token,"teste",end),0);
  assert.equal(sessionExpiry(token,"outra",now),0);
  assert.equal(sessionExpiry(token.slice(1),"teste",now),0);
  assert.notEqual(issueSession("teste",now),token);
  assert.throws(()=>issueSession(""));
});

test("Destino após login é sempre local",()=>{
  for (const p of ["//externo.invalid","https://externo.invalid","/a/..//externo.invalid","/\\externo.invalid","/\t/externo.invalid"]) assert.equal(localDestination(p),"/");
  assert.equal(localDestination("/escalas/mdq"),"/escalas/mdq");
});

test("Proxy protege a biblioteca e a lista offline, permite login e saída",()=>{
  for(const url of ["/","/escalas","/offline-urls.json","/api/gerar-caso"]) assert.equal(unstable_doesMiddlewareMatch({config,url}),true,url);
  for(const url of ["/offline","/login","/login/sair","/sw.js"]) assert.equal(unstable_doesMiddlewareMatch({config,url}),false,url);
  const original=process.env.SITE_PASSWORD;
  try {
    process.env.SITE_PASSWORD="teste";
    const url="https://atlas.invalid/offline-urls.json";
    assert.equal(proxy(new NextRequest(url)).status,401);
    const cookie=SESSION_COOKIE+"="+issueSession("teste");
    assert.ok(Number(proxy(new NextRequest(url,{headers:{cookie}})).headers.get("X-Atlas-Until"))>Date.now());
    delete process.env.SITE_PASSWORD;
    if(process.env.NODE_ENV!=="development") assert.equal(proxy(new NextRequest(url)).status,503);
  } finally {
    if(original===undefined) delete process.env.SITE_PASSWORD;
    else process.env.SITE_PASSWORD=original;
  }
});

test("Cache offline rejeita sessão expirada, login e erros",async()=>{
  const store = new Map<string, Response>();
  const pages = { match:(key:string)=>store.get(key) };
  const ctx={ self:{addEventListener:()=>{}}, caches:{open:async()=>pages,delete:async()=>store.clear()}, URL,Response,
    fetch:async()=>{throw Error("offline")} };
  const worker=runInNewContext(readFileSync("public/sw.js","utf8")+";({navigate,cacheable,clearPages})",ctx);
  assert.equal(worker.cacheable(new Response("",{status:500})),false);
  assert.equal(worker.cacheable({ok:true,redirected:true}),false);
  store.set("/offline-urls.json",new Response("",{headers:{"X-Atlas-Until":String(Date.now()+60000)}}));
  store.set("/",new Response("Atlas",{headers:{"content-type":"text/html"}}));
  assert.equal((await worker.navigate("/")).status,200);
  store.set("/offline-urls.json",new Response("",{headers:{"X-Atlas-Until":"1"}}));
  assert.equal((await worker.navigate("/")).status,503);
  assert.equal(store.size,0);
});
