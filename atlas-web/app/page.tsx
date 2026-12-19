"use client";

import Link from "next/link";
import { grupos } from "../lib/navegacao";
import PainelRecentesFavoritos from "../components/PainelRecentesFavoritos";

const secoes = [
  {titulo:"Consultar", grupo:0},
  {titulo:"Decidir", grupo:1},
  {titulo:"Aprender", grupo:2}
];

export default function Home() {
  return <div className="mx-auto max-w-[1060px] pt-6 md:pt-10">
    <section className="rounded-2xl bg-[#183857] px-5 py-6 text-white sm:px-9 sm:py-9">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-100">Atlas Psiquiátrico</p>
        <Link href="/emergencias" className="rounded-lg bg-alert-bg px-4 py-2 text-sm font-semibold text-alert-deep hover:underline">Emergências →</Link>
      </div>
      <h1 className="mt-5 font-serif text-3xl leading-tight sm:text-[42px]">O que você quer consultar?</h1>
      <button type="button" aria-haspopup="dialog" onClick={()=>window.dispatchEvent(new Event("atlas:buscar"))}
        className="mt-5 flex w-full items-center gap-3 rounded-xl bg-white px-4 py-4 text-left text-ink-2 hover:ring-2 hover:ring-sky-200">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="shrink-0"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <span className="flex-1">Buscar medicamento, diagnóstico, escala ou combinação</span>
        <kbd className="hidden rounded border border-rule px-2 py-1 text-xs sm:block">Ctrl K</kbd>
      </button>
      <p className="mt-3 text-sm text-sky-100">Experimente “sertralina gestação” ou “escitalopram + quetiapina”.</p>
    </section>
    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      {secoes.map(({titulo,grupo})=><section key={titulo} className="rounded-xl border border-rule bg-panel px-5 py-4">
        <h2 className="mb-2 font-serif text-2xl font-medium text-accent">{titulo}</h2>
        <div className="divide-y divide-rule-soft">{grupos[grupo].itens.map(item=>{
          return <Link key={item.href} href={item.href} className="flex min-h-12 items-center justify-between gap-2 py-3 text-[15px] font-medium text-ink hover:text-accent hover:underline">
            {item.nome}<span className="font-mono text-xs text-ink-3" aria-hidden="true">{item.meta ?? "↗"}</span>
          </Link>;
        })}</div>
      </section>)}
    </div>
    <PainelRecentesFavoritos/>
  </div>;
}
