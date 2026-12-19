"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { medicamentos } from "../../data/medicamentos";
import { avaliarPares, cobertura, especificos, avaliarConjunto, linkFonte } from "../../lib/interacoes";
import { normalizarBusca } from "../../lib/normalizarBusca";

import { externos } from "../../lib/externos";
function ficha(n:string){
  return externos.some(x=>x.nome===n)?<span>{n}</span>:<Link target="_blank" rel="noreferrer" className="text-accent underline" href={"/medicamentos/"+encodeURIComponent(n)}>{n}</Link>;
}
const catalogo = [...medicamentos,...externos].sort((a,b) => a.nome.localeCompare(b.nome, "pt-BR"));
const total = catalogo.length * (catalogo.length - 1) / 2;

export default function Interacoes() {
  return <Suspense fallback={<p>Carregando seleção…</p>}><Selecao/></Suspense>;
}
function Selecao(){
  const params=useSearchParams();
  const nomes=[...new Set(params.getAll("farmaco"))];
  const validos=nomes.filter(n=>catalogo.some(m=>m.nome===n));
  return <Calculadora key={params.toString()} inicial={validos} parcial={params.has("parcial")||nomes.length!==validos.length}/>;
}
function Calculadora({inicial,parcial}:{inicial:string[];parcial:boolean}){
  const [lista, definir] = useState<string[]>(inicial);
  const [incompleta, avisar] = useState(parcial);
  const [idoso, marcarIdoso] = useState(false);
  const conjunto = avaliarConjunto(lista, idoso);
  const [busca, buscar] = useState("");
  const termo = normalizarBusca(busca.trim());
  const opcoes = catalogo.filter(m => !lista.includes(m.nome) &&
    normalizarBusca([m.nome, ...(m.nomeComercial ?? [])].join(" ")).includes(termo));
  const pares = avaliarPares(lista);
  const pendentes = pares.filter(p => !p.regra);
  function incluir(nome: string) {
    definir([...lista, nome]);
    buscar("");
  }

  return <main className="mx-auto max-w-4xl space-y-6 text-ink">
    {incompleta && <p role="alert" className="rounded-xl border border-alert bg-alert-bg p-4 text-alert-deep">Busca parcial. Alguns termos não foram reconhecidos e ficaram fora da análise. Confira a lista e consulte outra fonte para os itens ausentes.</p>}
    <header>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">Ferramentas · Triagem em validação · 18 dez 2026</p>
      <h1 className="mt-2 font-serif text-4xl">Interações medicamentosas</h1>
      <p className="mt-2 text-ink-2">Selecione dois ou mais medicamentos. Há {medicamentos.length} fichas e {externos.length} itens adicionais exclusivos desta triagem.</p>
    </header>
    <aside className="rounded-xl border border-warn-border bg-warn-bg p-4 text-sm">
      <strong>Regras parciais · {cobertura} de {total.toLocaleString("pt-BR")} pares</strong>
      <p className="mt-1">{especificos} pares têm alerta específico e {cobertura - especificos} têm apenas alertas por classe. A ausência de alerta não confirma segurança. Validação clínica independente pendente. Não há cálculo de risco individual por dose, via ou comorbidade.</p>
      <details className="mt-2"><summary className="cursor-pointer font-medium">Como interpretar os resultados</summary>
        <p className="mt-2">A prioridade indica o que revisar primeiro. Regras por classe aplicam uma advertência geral a fármacos selecionados. Os sinais do conjunto usam listas qualitativas do Atlas e podem aparecer mesmo sem regra para o par. Não são escalas validadas.</p>
        <p className="mt-2">As fontes refletem países e apresentações diferentes. Confirme a bula brasileira, a via e os demais medicamentos, inclusive os de venda livre. A comparação com o Medscape foi pontual. O Atlas não consulta sua base em tempo real.</p>
      </details>
      <a className="mt-2 inline-block text-accent underline" href="https://reference.medscape.com/drug-interactionchecker" target="_blank" rel="noreferrer">Conferir no Medscape ↗</a>
    </aside>
    <section className="space-y-4 rounded-xl border border-rule bg-panel p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Medicamentos selecionados ({lista.length})</h2>
        {!!lista.length && <button className="text-sm text-accent underline" onClick={() => { avisar(false); definir([]); buscar(""); marcarIdoso(false); }}>Limpar tudo</button>}
      </div>
      {!!lista.length && <div className="flex flex-wrap gap-2">{lista.map(n =>
        <button className="rounded-full bg-accent-soft px-3 py-2 text-sm text-accent" key={n}
          aria-label={"Remover " + n} onClick={() => definir(lista.filter(x => x !== n))}>{n} ×</button>)}</div>}
      <input className="w-full rounded-lg border border-rule px-4 py-3 focus:outline-accent"
        aria-label="Buscar por princípio ativo ou marca" placeholder="Princípio ativo ou marca" autoComplete="off"
        value={busca} onChange={e => buscar(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" && termo && opcoes.length === 1) incluir(opcoes[0].nome);
          if (e.key === "Escape") buscar("");
        }} />
      {termo ? <div className="max-h-52 overflow-auto divide-y divide-rule">
        {!opcoes.length && <p className="text-sm text-ink-2">Nenhum outro medicamento encontrado no catálogo.</p>}
        {opcoes.map(m => <button key={m.id} className="block w-full p-2 text-left hover:bg-hover-warm" onClick={() => incluir(m.nome)}>
          <span className="text-accent">+ {m.nome}</span> <small className="text-ink-2">{m.nomeComercial?.join(", ")}</small>
        </button>)}
      </div> : <select aria-label="Adicionar pelo catálogo" className="w-full rounded-lg border border-rule bg-panel p-3" value="" onChange={e => incluir(e.target.value)}>
        <option value="" disabled>Escolher no catálogo ({opcoes.length})</option>
        {opcoes.map(m => <option key={m.id}>{m.nome}</option>)}
      </select>}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={idoso} onChange={e => marcarIdoso(e.target.checked)} />65 anos ou mais · incluir critério de quedas de Beers</label>
    </section>
    <p role="status" className="font-medium">{pares.length
      ? `Pares com alerta (${pares.length - pendentes.length}) · Sem regra por par (${pendentes.length})`
      : lista.length ? "Adicione mais um medicamento." : "Nenhum par selecionado."}</p>
    {!!pendentes.length && <p className="text-sm font-medium text-warn">Sem regra para {pendentes.length} par(es). <a className="underline" href="#pendentes">Ver pendências</a></p>}
    {!!conjunto.length && <section className="rounded-xl border border-accent-border bg-accent-soft p-5">
      <h2 className="font-semibold">Riscos do conjunto · triagem qualitativa</h2>
      {conjunto.map(aviso => <details key={aviso.titulo} className="mt-3 border-t border-accent-border pt-3">
        <summary className="cursor-pointer"><strong>{aviso.titulo}</strong> · {aviso.envolvidos.join(", ")}</summary>
        <p className="my-2 text-sm">{aviso.detalhe}</p>
        <a className="text-sm text-accent underline" target="_blank" rel="noreferrer" href={aviso.fonte}>Referência geral ↗</a>
      </details>)}
    </section>}
    {pares.map(({a,b,regra,prioridade,alertas}) => regra && <article key={a+b} className="rounded-xl border border-rule bg-panel p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">{a} + {b}</h2>
        <span className={"rounded-md px-3 py-1 text-sm font-medium " + (prioridade < 3 ? "bg-alert-bg text-alert" : "bg-warn-bg text-warn")}>{regra.nivel}</span>
      </div>
      {alertas.map((r,i) => <div key={i} className="mt-3 border-t border-rule-soft pt-3">
        <p className="text-xs font-medium text-ink-2">{r.classe ? "Alerta por classe" : "Alerta específico"}{alertas.length > 1 && " · " + r.nivel}</p>
        <p className="my-2 leading-relaxed">{r.detalhe}</p>
        <a target="_blank" rel="noreferrer" className="text-sm text-accent underline"
          href={linkFonte(r.fonte)}>Fonte · {new URL(linkFonte(r.fonte)).hostname.replace(/^www\./,"")} ↗</a>
      </div>)}
    </article>)}
    {!!pendentes.length && <section id="pendentes" className="rounded-xl border border-rule p-5">
      <h2 className="font-semibold">Revisão manual necessária ({pendentes.length})</h2>
      <p className="my-2 text-sm text-ink-2">Estes pares não têm regra específica nem por classe. Verifique também os riscos do conjunto. Abra as fichas para consultar as interações de cada medicamento.</p>
      <ul className="max-h-72 divide-y divide-rule overflow-auto">{pendentes.map(({a,b}) =>
        <li key={a+b} className="py-2">
          {ficha(a)} + {ficha(b)}
        </li>)}</ul>
    </section>}
    {!!lista.length && <section className="space-y-3 rounded-xl border border-rule bg-panel p-5">
      <h2 className="font-semibold">Conferência das fichas do Atlas</h2>
      <p className="text-sm text-ink-2">Consulte também grupos de medicamentos e substâncias fora do catálogo. Cada lista descreve a ficha individual, sem confirmar uma interação entre os itens selecionados.</p>
      {lista.map(nome => {
        const m = medicamentos.find(item => item.nome === nome);
        if(!m) return <p key={nome}>{nome} · apenas triagem de interações, sem ficha completa.</p>;
        return <details key={nome} className="border-t border-rule pt-3">
          <summary className="cursor-pointer font-medium">{nome} · {m?.interacoes?.length ?? 0} itens na ficha</summary>
          <ul className="my-3 list-disc space-y-1 pl-5 text-sm">
            {m?.interacoes?.map((texto,i) => <li key={i}>{texto}</li>)}
          </ul>
          <Link target="_blank" rel="noreferrer" className="text-sm text-accent underline" href={"/medicamentos/" + encodeURIComponent(nome)}>Abrir ficha e referências ↗</Link>
        </details>;
      })}
    </section>}
  </main>;
}
