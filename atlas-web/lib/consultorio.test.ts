import test from "node:test";
import assert from "node:assert/strict";
import {consultas,perguntas,hipoteses,revisar} from "./consultorio";
for(const c of consultas)test(c.nome+" · entrevista, hipóteses e omissões",()=>{
  assert.equal(c.falas.length,perguntas.length);
  assert.ok(hipoteses[c.principal]&&c.opcoes[c.plano]);
  assert.deepEqual(revisar(c,perguntas.map((_,i)=>i),c.principal,c.plano),{faltam:[],diagnostico:true,plano:true});
  for(const i of c.essenciais){
    assert.ok(c.falas[i]);
    assert.deepEqual(revisar(c,c.essenciais.filter(j=>j!==i),-1,-1),{faltam:[i],diagnostico:false,plano:false});
  }
});
