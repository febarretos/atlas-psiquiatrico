"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CasoSimuladorEmergencia as Caso, SinaisVitais } from "../../data/simulador-emergencia/types";
import { emergencias } from "../../data/emergencias";
import { ordemDaRodada } from "../../lib/apresentacaoSimulador";
import { estaEmAlarme } from "../../lib/motorSimuladorEmergencia";
import { salvarEntrada } from "../../lib/historicoSimuladorEmergencia";
import { planoCaso } from "../../lib/objetivosEmergencia";
import { tendencia, achados, avancar, balanco, iniciar, opcoesCaso, restricao, rotuloAcao, type Evento } from "../../lib/rodadaEmergencia";
import MonitorCanvas from "./monitorCanvas";

const painel = "rounded-xl border border-rule bg-panel p-4 sm:p-5";
const escolha = "w-full rounded-lg border border-rule bg-panel p-3 text-left text-sm font-medium hover:border-accent hover:bg-accent-soft focus-visible:outline-accent disabled:cursor-default disabled:border-rule disabled:bg-paper disabled:text-ink-2";
const botao = "rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover";
const categorias = {medicacao:"Medicação", suporte:"Suporte", exame:"Avaliação", contencao:"Contenção", comunicacao:"Comunicação"};
const titulos = {concluido:"Objetivos de treino cumpridos",revisar:"Decisões para rever","tempo-esgotado":"Fim do tempo simulado",critico:"Cenário interrompido por deterioração"};

function leituras(s:SinaisVitais) {
  return [
    ["FC", Math.round(s.frequenciaCardiaca)+" bpm"],
    ["PA", Math.round(s.pressaoArterial.sistolica)+"/"+Math.round(s.pressaoArterial.diastolica)+" mmHg"],
    ["SpO₂",Math.round(s.saturacaoO2)+"%"],
    ["Temperatura",s.temperatura.toFixed(1).replace(".",",")+" °C"],
    ["Consciência",s.nivelConsciencia],
    ["Agitação",s.agitacaoPsicomotora.toFixed(1)+"/10"],
    ...(s.rigidezMuscular===undefined?[]:[["Rigidez",s.rigidezMuscular.toFixed(1)+"/10"]]),
  ];
}
function diferencas(a:SinaisVitais,b:SinaisVitais) {
  const antes = new Map(leituras(a).map(([k,v])=>[k,v]));
  return leituras(b).filter(([k,v])=>antes.get(k)!==v).map(([k,v])=>k+" "+antes.get(k)+" → "+v).join(" · ");
}

export default function SimuladorEmergenciaPlayer({caso}:{caso:Caso}) {
  const [r,setR] = useState(()=>iniciar(caso));
  const [rodada,setRodada] = useState(0);
  const [mudo,setMudo] = useState(true);
  const salvo = useRef(false);
  const foco = useRef<HTMLDivElement>(null);
  const {jogo} = r;
  const {log,sinaisAtuais:s,turnoAtual} = jogo;
  const ultimo = log.at(-1);
  const anterior = log.at(-2)?.sinaisAposAcao ?? caso.sinaisVitaisIniciais;
  const sinal=tendencia(caso,r);
  const plano = planoCaso(caso);
  const revisao = balanco(caso,r);
  const correta = caso.hipotesesDiferenciais.find(h=>h.correta);
  const emergencia = emergencias.find(e=>e.id===caso.emergenciaBaseId);
  const resultados = achados(caso,jogo);
  const alarme = estaEmAlarme(caso,s);
  const acoes = opcoesCaso(caso);

  useEffect(()=>{
    if (!r.resposta || salvo.current) return;
    salvo.current=true;
    salvarEntrada({casoId:caso.id,desfecho:revisao.resultado,turnosUsados:turnoAtual,
      acoesIncorretasCount:revisao.erros.length,hipoteseDiagnosticaAcertou:revisao.hipotese?.correta ?? null});
  },[r.resposta,caso.id,revisao.resultado,revisao.erros.length,revisao.hipotese,turnoAtual]);

  function agir(evento:Evento) {
    setR(atual=>avancar(caso,atual,evento));
    requestAnimationFrame(()=>foco.current?.focus());
  }
  function reiniciar(){
    salvo.current=false;
    setRodada(n=>n+1);
    setR(iniciar(caso));
    foco.current?.closest("main")?.scrollTo({top:0});
  }
  return <div className="space-y-4 text-ink">
    <section className={painel}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">Admissão · caso fictício</p>
      <p className="text-sm leading-relaxed">{caso.historiaClinica}</p>
    </section>
    <section className="rounded-2xl bg-[#0b1220] p-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
        <span className={alarme?"text-amber-300":"text-sky-200"}>{r.entregue?"Último registro":alarme?"Em alarme":"Monitorização"} · Turno {turnoAtual}/{caso.turnosMaximos}</span>
        {!r.entregue && <button type="button" className="rounded-md border border-slate-600 px-3 py-1.5" aria-pressed={!mudo} onClick={()=>setMudo(v=>!v)}>{mudo?"Ativar som":"Silenciar"}</button>}
      </div>
      <div className="mt-3 grid items-center gap-3 md:grid-cols-[1.35fr_1fr]">
        {!r.entregue && <div className="min-w-0">
          <MonitorCanvas key={rodada} sinais={s} emAlarme={alarme} pulso={ultimo?{tipo:"neutra",nonce:log.length}:null} mudo={mudo} desfecho={null}/>
          <p className="mt-1 text-[11px] text-slate-400">Traçado ilustrativo · não substitui o ECG solicitado</p>
        </div>}
        <dl className={"grid gap-2 "+(r.entregue?"col-span-full grid-cols-2 sm:grid-cols-4":"grid-cols-2")}>
          {leituras(s).map(([k,v])=><div className="rounded-lg bg-slate-800 px-3 py-2" key={k}>
            <dt className="text-xs text-slate-300">{k}</dt><dd className="font-mono text-sm font-medium">{v}</dd>
          </div>)}
        </dl>
      </div>
    </section>
    {resultados.length>0 && <div className="flex flex-wrap gap-2">{resultados.map(p=>
      <span key={p.chave} className="rounded-lg border border-rule bg-panel px-3 py-2 text-sm">{p.label} · <strong>{p.valor.toFixed(p.casasDecimais??0)} {p.unidade}</strong>{p.turno!==undefined && " · turno "+p.turno}</span>)}</div>}
    <div tabIndex={-1} ref={foco} className="scroll-mt-20 space-y-4 outline-none">
      {ultimo && !r.resposta && <section role="status" className="rounded-xl border border-accent-border bg-accent-soft p-4 text-sm">
        <strong>{ultimo.acaoLabel}</strong>
        {ultimo.resultadoTexto && <p className="mt-1">{ultimo.resultadoTexto}</p>}
        <p className="mt-2">{diferencas(anterior,s)||"Sem mudança nos sinais exibidos."}</p>
        {r.pendente && <div className="mt-4 border-t border-rule pt-3">
          <p className="font-semibold">Como evoluiu o indicador “{sinal.nome}” desde o registro anterior?</p>
          <p className="my-2 text-sm">Antes {sinal.de.toLocaleString("pt-BR")} {sinal.unidade} · Agora {sinal.para.toLocaleString("pt-BR")} {sinal.unidade}</p>
          <div className="flex flex-wrap gap-2">{["Diminuiu","Não mudou","Aumentou"].map(id=>
            <button key={id} className={botao} onClick={()=>agir({tipo:"reavaliar",id})}>{id}</button>)}</div>
          {r.leituraIncorreta && <p role="alert" className="mt-3 text-alert">Confira a ordem dos valores e tente novamente. O relógio está pausado.</p>}
        </div>}
      </section>}
      {r.hipotese && !r.resposta && !r.pendente && <label className="block text-sm font-medium">Hipótese atual · revise conforme a evolução
        <select className="mt-2 block w-full rounded-lg border border-rule bg-panel p-3" value={r.hipotese} onChange={e=>setR(avancar(caso,r,{tipo:"hipotese",id:e.target.value}))}>
          {ordemDaRodada(caso.hipotesesDiferenciais,caso.id,rodada).map(h=><option key={h.id} value={h.id}>{h.label}</option>)}
        </select>
      </label>}
      {r.pendente ? null : !r.hipotese ? <section className={painel}>
        <h2 className="font-serif text-2xl">Qual é sua hipótese inicial?</h2>
        <p className="mb-4 text-sm text-ink-2">Você verá a discussão diagnóstica ao final. O tempo só avança pelas ações escolhidas.</p>
        <div className="grid gap-2 sm:grid-cols-2">{ordemDaRodada(caso.hipotesesDiferenciais,caso.id,rodada).map(h=>
          <button key={h.id} className={escolha} onClick={()=>agir({tipo:"hipotese",id:h.id})}>{h.label}</button>)}</div>
      </section> : !r.entregue ? <section className={painel}>
        <h2 className="font-serif text-2xl">Próxima conduta</h2>
        <p className="mb-4 mt-1 text-sm text-ink-2">Escolha as medidas iniciais e encerre para discutir o caso. Uma seleção representa uma estratégia. Turnos não equivalem a minutos e o exercício não simula redoses.</p>
        <div className="grid gap-2 sm:grid-cols-2">{acoes.map(a=>{
          const motivo=restricao(r,a);
          const paralelo=(a.categoria==="exame"&&!jogo.acoesJaUsadas.has(a.id))||a.id==="solicitar-hemodialise-uti"||!a.custoTempo;
          return <button key={a.id} disabled={!!motivo} onClick={()=>agir({tipo:"agir",id:a.id})} className={escolha}>
            <span className="mb-1 block text-xs text-ink-2">{a.id==="solicitar-hemodialise-uti"?"Interconsulta":categorias[a.categoria]} · {motivo||(paralelo?"Em paralelo":"+"+a.custoTempo+(a.custoTempo===1?" turno":" turnos"))}</span>
            {rotuloAcao(a)}
          </button>;
        })}</div>
        {ultimo && !r.pendente && <button className={"mt-4 "+botao} onClick={()=>agir({tipo:"entregar"})}>Encerrar condutas e discutir</button>}
      </section> : !r.resposta ? <section className={painel}>
        <p className="mb-2 text-sm text-ink-2">{jogo.desfecho==="obito"?"O cenário atingiu o limite de deterioração.":turnoAtual>=caso.turnosMaximos?"Tempo esgotado.":"Condutas encerradas."} Última decisão</p>
        <h2 className="mb-4 text-lg font-semibold">{plano.pergunta}</h2>
        <div className="grid gap-2">{ordemDaRodada([plano.resposta,...plano.distratores],caso.id+"/fim",rodada).map(id=>
          <button key={id} onClick={()=>agir({tipo:"responder",id})} className={escolha}>{id}</button>)}</div>
      </section> : <section className={painel}>
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Revisão da partida</p>
        <h2 className="my-2 font-serif text-3xl">{titulos[revisao.resultado]}</h2>
        <p className="text-sm">O resultado avalia as decisões da vinheta. Não confirma estabilização clínica ou condição de alta.</p>
        <h3 className="mt-5 font-semibold">Hipótese final · {revisao.hipotese?.label}</h3>
        {r.inicial!==r.hipotese && <p>Hipótese inicial · {caso.hipotesesDiferenciais.find(h=>h.id===r.inicial)?.label}</p>}
        {!!r.revisoes && <p>Leituras de tendência corrigidas · {r.revisoes}</p>}
        <p className="mt-1 text-sm">{revisao.hipotese?.porque}</p>
        {!revisao.hipotese?.correta && <p className="mt-2 text-sm"><strong>{correta?.label}</strong> · {correta?.porque}</p>}
        <h3 className="mt-5 font-semibold">Objetivos do caso</h3>
        <ul className="mt-2 space-y-2">{revisao.metas.map(m=><li className={"rounded-md p-2 text-sm "+(m.realizada?"bg-ok-bg text-ok":"bg-warn-bg text-warn")} key={m.descricao}>{m.realizada?"Realizado":"Pendente"} · {m.descricao}</li>)}</ul>
        {revisao.erros.map(e=><div key={e.acaoId} className="mt-3 rounded-lg bg-alert-bg p-3 text-sm text-alert"><strong>Rever · {e.acaoLabel}</strong><p>{acoes.find(a=>a.id===e.acaoId)?.condicaoDeUso ?? e.resultadoTexto}</p></div>)}
        <h3 className="mt-5 font-semibold">{plano.pergunta}</h3>
        {!revisao.raciocinio && <p className="mt-1 text-sm text-ink-2">Sua escolha · {r.resposta}</p>}
        <p className="mt-1 text-sm">{revisao.raciocinio?"Correto":"Resposta comentada"} · {plano.resposta}</p>
        <div className="mt-5 flex flex-wrap gap-4 text-sm text-accent">
          <a href={plano.url} target="_blank" rel="noreferrer" className="underline">Referência clínica ↗</a>
          {emergencia && <Link href={"/emergencias/"+emergencia.id} className="underline">{emergencia.nome} →</Link>}
        </div>
        <button className={"mt-5 "+botao} onClick={reiniciar}>Jogar de novo</button>
      </section>}
    </div>
    {!!log.length && <details className={painel} open={!!r.resposta}>
      <summary className="cursor-pointer text-sm font-semibold">Linha do tempo · {log.length} ações</summary>
      <ol className="mt-2 divide-y divide-rule">{log.map((e,i)=><li key={i} className="py-3 text-sm">
        <strong>Turno {e.turno} · {e.acaoLabel}</strong>
        {e.resultadoTexto && <p>{e.resultadoTexto}</p>}
        <p className="mt-1 text-xs text-ink-2">{diferencas(log[i-1]?.sinaisAposAcao??caso.sinaisVitaisIniciais,e.sinaisAposAcao)}</p>
      </li>)}</ol>
    </details>}
    <div className="flex flex-wrap justify-between gap-3 text-sm text-accent">
      <Link href="/simulador-emergencia">← Todos os cenários</Link>
      {r.hipotese && !r.resposta && <button onClick={()=>{if(window.confirm("Descartar as decisões desta partida?")) reiniciar();}}>Reiniciar caso</button>}
    </div>
  </div>;
}
