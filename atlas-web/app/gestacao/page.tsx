"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { medicamentos } from "../../data/medicamentos";
import { normalizarBusca } from "../../lib/normalizarBusca";
import { cenarios, fontes, niveis, seguimento, type Grupo, type Fonte } from "../../lib/gestacao";

function Referencias({refs}: {refs: Fonte[]}) {
  return <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
    {refs.map(r => <a className="text-accent underline underline-offset-2" key={r}
      target="_blank" rel="noreferrer" href={fontes[r][1]}>{fontes[r][0]} ↗</a>)}
  </div>;
}

function Linha({g, manutencao=false}: {g:Grupo; manutencao?:boolean}) {
  const critica = g.nivel === "contra" || g.nivel === "evitar";
  return <article className={"rounded-xl border p-5 " + (critica ? "border-alert-border bg-alert-bg" : "border-rule bg-panel")}>
    <p className={"text-xs font-semibold uppercase tracking-wide " + (critica ? "text-alert" : "text-accent")}>
      {manutencao && !critica ? "Acompanhamento" : niveis[g.nivel]}
    </p>
    <div className="my-3 flex flex-wrap gap-2">{g.nomes.map(nome =>
      <Link key={nome} href={"/medicamentos/"+encodeURIComponent(nome)}
        className="rounded-lg border border-rule bg-panel px-3 py-1.5 text-sm font-medium hover:border-accent hover:text-accent">{nome}</Link>)}</div>
    <p className="text-sm leading-relaxed">{g.nota}</p>
    <Referencias refs={g.refs}/>
  </article>;
}

function Guia() {
  const inicial = useSearchParams().get("farmaco") ?? "";
  return <Filtro key={inicial} inicial={inicial}/>;
}
function Filtro({inicial}:{inicial:string}) {
  const [termo, buscar] = useState(inicial);
  const [modo, selecionar] = useState("Escolher tratamento");
  const [indice, trocar] = useState(0);
  const q = normalizarBusca(termo.trim());
  const nomes = new Set(medicamentos.filter(m=>[m.nome,...(m.nomeComercial ?? [])].some(n=>normalizarBusca(n).includes(q))).map(m=>m.nome));
  function filtrar(grupos: Grupo[]) {
    return grupos.map(g=>({...g, nomes:g.nomes.filter(n=>nomes.has(n))})).filter(g=>g.nomes.length);
  }
  const inicio = modo === "Escolher tratamento";
  const itens = (q ? cenarios : [cenarios[indice]]).map(c=>({...c, grupos:filtrar(c.grupos)})).filter(c=>c.grupos.length);
  const manter = filtrar(seguimento);
  return <main className="mx-auto max-w-4xl space-y-5 text-ink">
    <header>
      <p className="text-xs font-medium uppercase tracking-widest text-accent">Psiquiatria perinatal · Revisão em 18 dez 2026</p>
      <h1 className="mt-2 font-serif text-4xl">Psicofármacos na gestação</h1>
      <p className="mt-2 text-ink-2">A primeira linha depende da indicação. Para quem já está estável, pese também o risco de recaída antes de propor uma troca.</p>
    </header>
    <div className="rounded-xl border border-rule bg-panel p-4">
      <label className="text-sm font-medium" htmlFor="busca">Consultar em todas as indicações</label>
      <div className="mt-2 flex gap-2">
        <input id="busca" className="w-full min-w-0 rounded-lg border border-rule bg-paper px-3 py-2" placeholder="Princípio ativo ou marca" type="search" value={termo} onChange={e=>buscar(e.target.value)}/>
        {termo && <button className="text-sm text-accent" onClick={()=>buscar("")}>Limpar</button>}
      </div>
      {!q && <div className="mt-4 flex flex-wrap gap-2">{["Escolher tratamento","Já em tratamento"].map(m=>
        <button key={m} aria-pressed={m===modo} onClick={()=>selecionar(m)} className={"rounded-lg px-4 py-2 text-sm "+(m===modo?"bg-accent text-white":"bg-accent-soft text-accent")}>{m}</button>)}</div>}
      {!q && inicio && <select aria-label="Indicação clínica" value={indice} onChange={e=>trocar(Number(e.target.value))} className="mt-3 w-full rounded-lg border border-rule bg-panel p-3">
        {cenarios.map((c,i)=><option key={c.titulo} value={i}>{c.titulo}</option>)}
      </select>}
    </div>
    <aside className="rounded-xl border border-warn-border bg-warn-bg p-4 text-sm leading-relaxed">
      <strong>Não suspender apenas pela gravidez.</strong> Rever resposta anterior, gravidade, trimestre e risco de doença não tratada. A exposição a valproato exige revisão especializada urgente. Evitar retirada abrupta por conta própria.
      <Referencias refs={["acog","nice","anv"]}/>
    </aside>
    {q && !itens.length && !manter.length && <p role="status">Sem orientação específica neste guia. A ausência de dados não indica segurança nem contraindicação.</p>}
    {(q || inicio) && itens.map(c=><section className="space-y-3" key={c.titulo}>
      <h2 className="font-serif text-3xl">{c.titulo}</h2>
      <p className="text-sm leading-relaxed text-ink-2">{c.contexto}</p>
      {c.grupos.map((g,i)=><Linha key={i} g={g}/>)}
    </section>)}
    {(q || !inicio) && manter.length>0 && <section className="space-y-3">
      <h2 className="font-serif text-3xl">Já em tratamento</h2>
      <p className="text-sm">Documentar recaídas prévias após retirada, dose eficaz e plano de acompanhamento na gravidez e no puerpério. Na bipolaridade, interromper o estabilizador pode antecipar uma recorrência.</p>
      <Referencias refs={["rec","acog"]}/>
      {manter.map((g,i)=><Linha key={i} g={g} manutencao/>)}
    </section>}
    <footer className="border-t border-rule pt-4 text-sm leading-relaxed text-ink-2">
      <strong>Como interpretar.</strong> Seleção de opções do catálogo para gestantes adultas. As linhas seguem a CANMAT quando indicadas e ponderam eficácia, tolerabilidade e segurança reprodutiva. Não são graus de teratogenicidade. Grande parte dos dados é observacional e pode sofrer influência da doença de base. Uso individualizado e evidência insuficiente são categorias descritivas. Conferir indicação e bula brasileira da apresentação. Lactação requer avaliação separada.
      <Referencias refs={["can","acog","nice"]}/>
    </footer>
  </main>;
}
export default function Page() {
  return <Suspense fallback={<p>Carregando guia de gestação…</p>}><Guia/></Suspense>;
}
