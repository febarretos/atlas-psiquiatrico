import test from "node:test";
import assert from "node:assert/strict";
import { estadoMonitor, ordemDaRodada, resumoCaminhos } from "./apresentacaoSimulador";
import { casosClinicos } from "../data/casos-clinicos";
import { casosSimuladorEmergencia } from "../data/simulador-emergencia";

test("apenas óbito gera linha reta e todos os finais silenciam o monitor", () => {
  assert.equal(estadoMonitor(null).ativo,true);
  for(const d of ["obito","tempo-esgotado","estabilizacao"] as const) {
    assert.equal(estadoMonitor(d).ativo,false);
    assert.equal(estadoMonitor(d).linhaReta,d==="obito");
  }
});
test("posição varia entre casos e tentativas sem mudar objetos ou respostas",()=>{
  const posicoes = new Set<number>();
  const conferir = <T extends {correta?:boolean}>(lista:T[],id:string) => {
    const antes = lista.slice();
    const a = ordemDaRodada(lista,id,0);
    assert.deepEqual(lista,antes);
    assert.deepEqual(a,ordemDaRodada(lista,id,0));
    assert.equal(a.length,lista.length);
    for(const item of antes) assert.ok(a.includes(item));
    if (a.length>1) assert.notEqual(a[0],ordemDaRodada(lista,id,1)[0]);
    const indice = a.findIndex(o=>o.correta);
    if(indice>=0) posicoes.add(indice);
  };
  for(const c of casosSimuladorEmergencia) conferir(c.hipotesesDiferenciais,c.id);
  assert.ok(posicoes.size>=2);
  posicoes.clear();
  for(const c of casosClinicos) for(const n of c.nos) conferir(n.opcoes,c.id+"/"+n.id);
  assert.ok(posicoes.size>=2);
});
test("o total de decisões considera caminhos, finais e reavaliações",()=>{
  const resumo=(id:string)=>resumoCaminhos(casosClinicos.find(c=>c.id===id)!);
  assert.equal(resumo("vo-jardim"),"4 decisões");
  assert.equal(resumo("caso-borderline-alta-funcionalidade"),"1 a 4 decisões");
  assert.match(resumo("a-ligacao-de-despedida"), /decisões/);
  assert.equal(resumoCaminhos({noInicialId:"a",nos:[{id:"a",opcoes:[{proximoNoId:"a"}]}]}),"Percurso variável");
});