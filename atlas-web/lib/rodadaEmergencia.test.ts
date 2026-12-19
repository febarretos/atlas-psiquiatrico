import test from "node:test";
import assert from "node:assert/strict";
import { casosSimuladorEmergencia } from "../data/simulador-emergencia";
import { casosClinicos } from "../data/casos-clinicos";
import { tendencia, avancar, iniciar, achados, balanco, opcoesCaso, type Rodada } from "./rodadaEmergencia";
import { planoCaso } from "./objetivosEmergencia";

for (const caso of casosSimuladorEmergencia) {
  const plano=planoCaso(caso);
  const opcoes=opcoesCaso(caso);
  const inicio=()=>avancar(caso,iniciar(caso),{tipo:"hipotese",id:caso.hipotesesDiferenciais.find(h=>h.correta)!.id});
  function jogar(r:Rodada,id:string) {
    const proxima=avancar(caso,r,{tipo:"agir",id});
    return avancar(caso,proxima,{tipo:"reavaliar",id:tendencia(caso,proxima).resposta});
  }
  test(caso.id+" · hipótese revisável e interpretação obrigatória",()=>{
    const outra=caso.hipotesesDiferenciais.find(h=>!h.correta)!;
    const r=avancar(caso,iniciar(caso),{tipo:"hipotese",id:outra.id});
    const revista=avancar(caso,r,{tipo:"hipotese",id:inicio().hipotese!});
    assert.equal(revista.inicial,outra.id);
    assert.ok(balanco(caso,revista).hipotese?.correta);
    for(const a of opcoes){
      const p=avancar(caso,revista,{tipo:"agir",id:a.id});
      if(!p.pendente) continue;
      const t=tendencia(caso,p);
      const erro=avancar(caso,p,{tipo:"reavaliar",id:t.para>t.de?"Diminuiu":"Aumentou"});
      assert.ok(erro.pendente && erro.leituraIncorreta);
      assert.equal(avancar(caso,erro,{tipo:"entregar"}),erro);
      assert.equal(avancar(caso,erro,{tipo:"reavaliar",id:t.resposta}).pendente,false);
    }
  });
  function concluir(r:Rodada) {
    return avancar(caso,avancar(caso,r,{tipo:"entregar"}),{tipo:"responder",id:plano.resposta});
  }
  test(caso.id+" · roteiro alcançável e omissões identificadas",()=>{
    let r=inicio();
    for (const [,primeira,...outras] of plano.metas) {
      for (const id of [primeira,...outras]) assert.ok(opcoes.some(a=>a.id===id),id);
      r=jogar(r,primeira);
    }
    assert.equal(balanco(caso,concluir(r)).resultado,"concluido");
    assert.notEqual(balanco(caso,avancar(caso,avancar(caso,r,{tipo:"entregar"}),{tipo:"responder",id:plano.distratores[0]})).resultado,"concluido");
    for (const omitida of plano.metas) {
      let parcial=inicio();
      for (const meta of plano.metas) if(meta!==omitida) parcial=jogar(parcial,meta[1]);
      assert.notEqual(balanco(caso,concluir(parcial)).resultado,"concluido");
    }
  });
  test(caso.id+" · repetir uma única ação não conclui os objetivos",()=>{
    for(const a of opcoes) {
      let r=inicio();
      for(let i=0;i<20;i++) r=jogar(r,a.id);
      if(a.categoria!=="exame") assert.ok(r.jogo.log.length<=1);
      assert.ok(r.jogo.turnoAtual<=caso.turnosMaximos);
      assert.notEqual(balanco(caso,concluir(r)).resultado,"concluido");
      const final=concluir(r);
      if(final.resposta) assert.equal(jogar(final,a.id),final);
    }
  });
  test(caso.id+" · resultados pertencem à coleta e decisões respeitam a etapa",()=>{
    assert.equal(avancar(caso,iniciar(caso),{tipo:"agir",id:opcoes[0].id}).jogo.log.length,0);
    for(const a of opcoes) {
      const id=a.parametroClinicoRevelado;
      if(!id) continue;
      const antes=inicio();
      assert.ok(!achados(caso,antes.jogo).some(p=>p.chave===id));
      const depois=jogar(antes,a.id);
      const exame=achados(caso,depois.jogo).find(p=>p.chave===id);
      assert.ok(exame);
      const outra=opcoes.find(o=>o.id!==a.id && !o.riscoSeIncorreta)!;
      assert.deepEqual(achados(caso,jogar(depois,outra.id).jogo).find(p=>p.chave===id),exame);
    }
    const med=opcoes.find(a=>a.categoria==="medicacao"&&!a.riscoSeIncorreta&&a.id!=="solicitar-hemodialise-uti")!;
    const pendente=avancar(caso,inicio(),{tipo:"agir",id:med.id});
    assert.ok(pendente.pendente||pendente.entregue);
    assert.equal(avancar(caso,pendente,{tipo:"agir",id:opcoes[0].id}),pendente);
  });
}

test("todos os caminhos dos casos publicados terminam sem ciclos",()=>{
  for(const caso of casosClinicos){
    const vistos=new Set<string>();
    const pilha=new Set<string>();
    function visitar(id:string) {
      assert.ok(!pilha.has(id),caso.id+" · "+id);
      if(vistos.has(id))return;
      const no=caso.nos.find(n=>n.id===id);
      assert.ok(no);
      pilha.add(id);
      for(const o of no.opcoes) visitar(o.proximoNoId);
      pilha.delete(id);
      vistos.add(id);
    }
    visitar(caso.noInicialId);
    assert.equal(vistos.size,caso.nos.length,caso.id);
  }
});