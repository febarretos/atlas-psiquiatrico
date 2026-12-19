"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import ComparisonTable from "../../components/ComparisonTable";
import { medicamentos } from "../../data/medicamentos";
import { normalizarBusca } from "../../lib/normalizarBusca";

const opcoes=[...medicamentos].sort((a,b)=>a.nome.localeCompare(b.nome,"pt-BR"));
export default function Page(){
  return <Suspense fallback={<p>Carregando comparador…</p>}><Inicio/></Suspense>;
}
function Inicio(){
  const p=useSearchParams();
  return <Comparador key={p.toString()} nomes={p.getAll("farmaco")}/>;
}
function Comparador({nomes}:{nomes:string[]}){
  const [lista,alterar]=useState(()=>opcoes.filter(m=>nomes.includes(m.nome)).slice(0,4));
  const [foco,filtrar]=useState("Tolerabilidade");
  const [q,buscar]=useState("");
  const disponiveis=opcoes.filter(m=>!lista.includes(m)&&normalizarBusca([m.nome,...m.nomeComercial??[]].join(" ")).includes(normalizarBusca(q.trim())));
  const url=new URLSearchParams();
  lista.forEach(m=>url.append("farmaco",m.nome));
  return <div className="mx-auto max-w-6xl space-y-5 pt-7">
    <h1 className="font-serif text-4xl">Comparador farmacológico</h1>
    <p className="text-ink-2">Compare até quatro fichas. Os níveis são descrições qualitativas do Atlas, sem equivalência de doses ou estimativa de eficácia relativa. Um traço indica dado ausente.</p>
    <section className="space-y-3 rounded-xl border border-rule bg-panel p-4">
      <div className="flex flex-wrap items-center gap-2">
        <strong aria-live="polite">{lista.length} de 4</strong>
        {lista.map(m=><button className="rounded-lg bg-accent-soft px-3 py-2 text-accent" key={m.nome} aria-label={"Remover "+m.nome} onClick={()=>alterar(lista.filter(x=>x!==m))}>{m.nome} ×</button>)}
        {!!lista.length&&<button className="p-2 text-sm underline" onClick={()=>{alterar([]);buscar("")}}>Limpar</button>}
      </div>
      {lista.length<4&&<div className="grid gap-3 sm:grid-cols-2">
        <input className="rounded-lg border border-rule p-3" type="search" placeholder="Filtrar por princípio ativo ou marca" aria-label="Filtrar opções" value={q} onChange={e=>buscar(e.target.value)}/>
        <select className="min-w-0 rounded-lg border border-accent-border bg-paper p-3" value="" aria-label="Adicionar medicamento" onChange={e=>{
          const m=disponiveis.find(x=>x.nome===e.target.value);
          if(m){alterar([...lista,m]);buscar("")}
        }}><option value="" disabled>{disponiveis.length?"Adicionar medicamento · "+disponiveis.length+" opções":"Nenhum resultado"}</option>
          {disponiveis.map(m=><option key={m.nome}>{m.nome}</option>)}</select>
      </div>}
    </section>
    {lista.length<2?<p>Selecione pelo menos dois medicamentos para ver os critérios lado a lado.</p>:<>
      <div className="flex flex-wrap items-center gap-2">{["Tolerabilidade","Uso clínico","Populações especiais","Tudo"].map(t=>
        <button key={t} aria-pressed={foco===t} onClick={()=>filtrar(t)} className={"rounded-lg border border-rule px-3 py-2 text-sm "+(foco===t?"bg-accent text-white":"bg-panel")}>{t}</button>)}
        <Link className="ml-auto text-accent underline" href={"/interacoes?"+url}>Verificar interações →</Link>
      </div>
      <ComparisonTable medicamentos={lista} foco={foco}/>
    </>}
  </div>;
}
