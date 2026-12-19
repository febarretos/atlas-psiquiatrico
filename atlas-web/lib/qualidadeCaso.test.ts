import test from "node:test";
import assert from "node:assert/strict";
import { diagnosticos } from "../data/diagnosticos";
import { montarPromptDistratores,montarPromptEtapa1,montarPromptCasoLivre } from "./gerarCasoPrompt";
import { conferirCaso,conferirAlternativas } from "./qualidadeCaso";

const alvo=diagnosticos[0].id;
const caso={
  id:"exemplo",titulo:"Encontro",categoria:"Treino",diagnosticoFinal:"Exemplo",diagnosticoId:alvo,
  apresentacaoInicial:"Abertura fictícia sobre a mudança de rotina nas últimas semanas e o impacto no trabalho diário.",
  pontosDeEnsino:["Exemplo"],etapas:[1,2,3,4].map(i=>({id:"e"+i,pergunta:"Pergunta "+i,
    narrativaAdicional:"Informação progressiva "+i,respostaCorreta:"Ação "+i,explicacaoCorreta:"A justificativa está relacionada ao dado de número "+i}))
};
test("o autor recebe a ficha e o objetivo escolhido nos dois formatos",()=>{
  for(const d of diagnosticos) for(const gerar of [montarPromptEtapa1,montarPromptCasoLivre]){
    const p=gerar(d.id,"atipico",[],"manejo").prompt;
    assert.ok(p.includes(d.nome)&&p.includes("resposta parcial")&&p.includes("criterios"));
  }
});
test("distratores recebem abertura, evolução e fundamento",()=>{
  const p=montarPromptDistratores(caso);
  assert.ok(p.includes(caso.apresentacaoInicial));
  for(const e of caso.etapas)assert.ok(p.includes(e.narrativaAdicional)&&p.includes(e.explicacaoCorreta));
});
test("rejeita pergunta repetida, alvo trocado, id terminal e narrativa estática",()=>{
  assert.equal(conferirCaso(caso,alvo),caso);
  assert.throws(()=>conferirCaso(caso,"outro"));
  for(const campo of [{pergunta:"Pergunta 2?"},{id:"fim"},{narrativaAdicional:"Informação progressiva 2"}]){
    const c=structuredClone(caso);
    Object.assign(c.etapas[3],campo);
    assert.throws(()=>conferirCaso(c,alvo));
  }
});
test("rejeita distrator equivalente após normalizar acentos e pontuação",()=>{
  const d={etapas:caso.etapas.map(e=>({etapaId:e.id,alternativasErradas:[1,2,3].map(i=>({texto:"Alternativa "+i,explicacao:"Incompatível com o achado "+i}))}))};
  conferirAlternativas(caso,d);
  d.etapas[0].alternativasErradas[0].texto="ACAO 1.";
  assert.throws(()=>conferirAlternativas(caso,d));
});
