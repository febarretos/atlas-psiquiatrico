import type { CasoSemAlternativas } from "./casoSemAlternativasSchema";
import type { CasoLivre } from "./casoLivreSchema";
import type { DistratoresResposta } from "./distratoresSchema";

function normalizar(s:string){
  return s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
}
function distintos(itens:string[]){
  const chaves=itens.map(normalizar);
  return chaves.every(Boolean)&&new Set(chaves).size===itens.length;
}
export function conferirCaso<T extends CasoSemAlternativas|CasoLivre>(caso:T,alvo:string):T {
  if(caso.diagnosticoId && caso.diagnosticoId!==alvo) throw new Error("O diagnóstico gerado diverge do solicitado.");
  if("etapas" in caso){
    const ids=caso.etapas.map(e=>e.id);
    if(!distintos([...ids,"fim"])) throw new Error("Identificadores repetidos ou reservados.");
  }
  const etapas="etapas" in caso?caso.etapas:caso.perguntasAbertas;
  if(!distintos(etapas.map(e=>e.pergunta))) throw new Error("Perguntas vazias ou repetidas.");
  const dados="etapas" in caso?caso.etapas.map(e=>e.narrativaAdicional):caso.perguntasAbertas.map(e=>e.contextoAdicional);
  const novos=dados.slice(1).map(t=>t?.trim()??"").filter(Boolean);
  const inicio="vinheta" in caso?caso.vinheta:caso.apresentacaoInicial;
  if(inicio.trim().length<80||novos.length<2||!distintos([inicio,...novos])) throw new Error("História sem progressão suficiente.");
  const justificativas="etapas" in caso?caso.etapas.map(e=>e.explicacaoCorreta):caso.perguntasAbertas.map(e=>e.gabaritoInterno);
  if(!distintos(justificativas)||justificativas.some(t=>t.trim().length<30)) throw new Error("Justificativas repetidas ou incompletas.");
  return caso;
}
export function conferirAlternativas(caso:CasoSemAlternativas,d:DistratoresResposta){
  if(d.etapas.length!==caso.etapas.length) throw new Error("Número incorreto de etapas.");
  for(const etapa of caso.etapas){
    const item=d.etapas.find(e=>e.etapaId===etapa.id);
    if(!item) throw new Error("Etapa ausente ou repetida.");
    const erradas=item.alternativasErradas;
    if(!distintos([etapa.respostaCorreta,...erradas.map(a=>a.texto)])) throw new Error("Alternativas duplicadas.");
    if(!distintos([etapa.explicacaoCorreta,...erradas.map(a=>a.explicacao)])||erradas.some(a=>a.explicacao.trim().length<20))
      throw new Error("Explicações insuficientes ou repetidas.");
  }
}
