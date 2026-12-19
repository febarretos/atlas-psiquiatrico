"use client";
import {useState} from "react";
import {consultas,hipoteses,perguntas,revisar} from "../../lib/consultorio";

const painel="rounded-xl border border-rule bg-panel p-5";
const botao="rounded-lg bg-accent px-4 py-3 text-sm font-medium text-white disabled:opacity-50";
export default function Page(){
  const [indice,abrir]=useState<number|null>(null);
  return <div className="mx-auto max-w-5xl space-y-5 pt-8">
    <h1 className="font-serif text-4xl">Consultório virtual</h1>
    <p className="text-ink-2">Entrevista com pacientes fictícios. Explore a queixa, formule uma hipótese e escolha o próximo passo. As respostas são roteirizadas e a sessão não fica salva.</p>
    {indice===null?<div className="grid gap-4 md:grid-cols-2">{consultas.map((c,i)=>
      <button key={c.nome} onClick={()=>abrir(i)} className={painel+" text-left hover:border-accent"}>
        <strong className="text-accent">{c.nome}</strong><p className="my-5 font-serif text-2xl">“{c.queixa}”</p>Iniciar consulta →
      </button>)}</div>:<Entrevista caso={consultas[indice]} sair={()=>abrir(null)}/>}
  </div>;
}
function Entrevista({caso:c,sair}:{caso:typeof consultas[number];sair:()=>void}){
  const [feitas,anotar]=useState<number[]>([]);
  const [h,hipotese]=useState(-1);
  const [p,plano]=useState(-1);
  const [fim,encerrar]=useState(false);
  const r=revisar(c,feitas,h,p);
  const ultima=feitas.at(-1);
  function topo(){requestAnimationFrame(()=>document.getElementById("consulta")?.scrollIntoView({block:"start"}))}
  return <div id="consulta" className="space-y-4 scroll-mt-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-serif text-2xl">{c.nome}</h2>
      <button className="text-accent underline" onClick={()=>{if(fim||!feitas.length||confirm("Descartar esta entrevista?"))sair()}}>Voltar aos casos</button>
    </div>
    {fim?<section className={painel+" space-y-4"} aria-live="polite">
      <h2 className="font-serif text-2xl">Discussão da consulta</h2>
      <p>Você investigou {c.essenciais.length-r.faltam.length} de {c.essenciais.length} tópicos prioritários desta vinheta. Esta avaliação é formativa.</p>
      {!!r.faltam.length&&<div><strong>Faltou explorar</strong>{r.faltam.map(i=><details key={i} className="mt-2"><summary className="cursor-pointer text-accent">{perguntas[i][1]}</summary><p>{c.falas[i]}</p></details>)}</div>}
      <h3 className="font-semibold">{r.diagnostico?"Hipótese compatível":"Reveja a hipótese"} · {hipoteses[h]}</h3>
      <p>Hipótese de trabalho do caso — {hipoteses[c.principal]}. {c.discutir}</p>
      <h3 className="font-semibold">{r.plano?"Conduta compatível":"Reveja a conduta"} · {c.opcoes[p]}</h3>
      {!r.plano&&<p>Alternativa proposta — {c.opcoes[c.plano]}</p>}<p>{c.justificativa}</p>
      <a className="block text-accent underline" href={c.fonte} target="_blank" rel="noreferrer">{c.diretriz} · recomendações ↗</a>
      <button className={botao} onClick={sair}>Escolher novo caso</button>
    </section>:<>
      <section className="rounded-xl bg-[#183857] p-5 text-white" aria-live="polite">
        <p className="text-sm text-sky-100">{ultima===undefined?"Queixa inicial":perguntas[ultima][1]}</p>
        <p className="mt-3 font-serif text-2xl">“{ultima===undefined?c.queixa:c.falas[ultima]}”</p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <section className={painel}>
          <h2 className="mb-2 font-semibold">Perguntas disponíveis · {perguntas.length-feitas.length}</h2>
          {perguntas.map((q,i)=>feitas.includes(i)?null:<button className="block w-full border-t border-rule py-3 text-left text-sm hover:text-accent hover:underline" key={i} onClick={()=>{anotar([...feitas,i]);topo()}}>{q[1]}</button>)}
          {feitas.length===perguntas.length&&<p>Entrevista completa. Revise suas decisões.</p>}
        </section>
        <section className={painel+" space-y-4"}>
          <h2 className="font-semibold">Decisão clínica</h2>
          <label className="block">Hipótese provisória
            <select className="mt-2 block w-full rounded-lg border border-rule bg-paper p-3" value={h} onChange={e=>hipotese(Number(e.target.value))}>
              <option value={-1}>Em investigação</option>{hipoteses.map((x,i)=><option key={x} value={i}>{x}</option>)}
            </select>
          </label>
          <fieldset><legend>Próximo passo</legend>{c.opcoes.map((x,i)=><label className="mt-3 flex items-start gap-2 text-sm" key={i}><input className="mt-1" type="radio" name="plano" checked={p===i} onChange={()=>plano(i)}/>{x}</label>)}</fieldset>
          <button className={botao} disabled={!feitas.length||h<0||p<0} onClick={()=>{encerrar(true);topo()}}>Encerrar e discutir</button>
          {!feitas.length&&<p className="text-sm">Faça pelo menos uma pergunta antes de concluir.</p>}
        </section>
      </div>
    </>}
    <details className={painel}><summary className="cursor-pointer font-medium">Histórico da entrevista · {feitas.length} perguntas</summary><p className="mt-3">{c.queixa}</p>
      {feitas.map(i=><div className="mt-3" key={i}><strong>{perguntas[i][1]}</strong><p>{c.falas[i]}</p></div>)}
    </details>
  </div>;
}
