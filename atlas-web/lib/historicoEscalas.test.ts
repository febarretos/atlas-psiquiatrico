import test from "node:test";
import assert from "node:assert/strict";
import { abrir,bloquear,CHAVE,estado,obterHistoricoDaEscala,obterPacientes,removerEntrada,removerPaciente,salvarEntrada } from "./historicoEscalas.ts";

const senha="chave apenas para testes";
const resultado={escalaId:"phq9",pacienteLabel:"anonimo-ficticio",pontuacao:2,faixaLabel:"mínima",faixaCor:"gray" as const};
const legado=JSON.stringify([{...resultado,id:"registro",dataISO:"2026-01-01T00:00:00Z"}]);
let raw:string|null=null;
let semEspaco=false;
Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{
  getItem:(key:string)=>key===CHAVE?raw:null,
  setItem:(key:string,s:string)=>{assert.equal(key,CHAVE);if(semEspaco)throw Error("quota");raw=s;}
}});

test.beforeEach(()=>{bloquear();raw=null;semEspaco=false;});
test("Migra a lista antiga e recupera o conteúdo somente com a senha correta",async()=>{
  raw=legado;
  assert.equal(estado(),"anterior");
  await abrir(senha,"anterior");
  assert.ok(!raw.includes(resultado.pacienteLabel));
  assert.equal(JSON.stringify(obterHistoricoDaEscala("phq9")),legado);
  const salvo=raw;
  bloquear();
  assert.deepEqual(obterPacientes("phq9"),[]);
  await assert.rejects(abrir("senha incorreta","bloqueado"));
  assert.equal(raw,salvo);
  await abrir(senha,"bloqueado");
  assert.deepEqual(obterPacientes("phq9"),[resultado.pacienteLabel]);
});
test("Sem espaço, a migração não modifica o histórico anterior",async()=>{
  raw=legado;semEspaco=true;
  await assert.rejects(abrir(senha,"anterior"));
  assert.equal(raw,legado);
  assert.equal(estado(),"anterior");
});
test("Gravação, exclusão por escala e bloqueio não afetam outras escalas",async()=>{
  await abrir(senha,"novo");
  await salvarEntrada(resultado);
  const antes=JSON.parse(raw!);
  await salvarEntrada({...resultado,escalaId:"gad7"});
  assert.notEqual(JSON.parse(raw!).iv,antes.iv);
  semEspaco=true;
  await assert.rejects(removerPaciente("phq9",resultado.pacienteLabel));
  assert.equal(obterHistoricoDaEscala("phq9").length,1);
  semEspaco=false;
  await removerPaciente("phq9",resultado.pacienteLabel);
  bloquear();
  await assert.rejects(salvarEntrada(resultado));
  await abrir(senha,"bloqueado");
  assert.equal(obterHistoricoDaEscala("phq9").length,0);
  const [e]=obterHistoricoDaEscala("gad7");
  await removerEntrada(e.id);
  assert.deepEqual(obterPacientes("gad7"),[]);
});
test("Adulteração e formato legado inválido nunca são substituídos",async()=>{
  raw="[{}]";
  await assert.rejects(abrir(senha,"anterior"));
  assert.equal(raw,"[{}]");
  raw=null;
  await abrir(senha,"novo");
  bloquear();
  const env=JSON.parse(String(raw));
  env.dados=(env.dados[0]==="A"?"B":"A")+env.dados.slice(1);
  raw=JSON.stringify(env);
  await assert.rejects(abrir(senha,"bloqueado"));
  assert.equal(raw,JSON.stringify(env));
});
test("Bloqueio durante abertura impede que a sessão volte a abrir",async()=>{
  raw=legado;
  const tarefa=abrir(senha,"anterior");
  bloquear();
  await assert.rejects(tarefa);
  assert.equal(raw,legado);
});
