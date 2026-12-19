import test from "node:test";
import assert from "node:assert/strict";
import { medicamentos } from "../data/medicamentos";
import { cenarios, fontes, seguimento, porIndicacao, resumoGestacao } from "./gestacao";
import { buscarNoIndice } from "./indiceBusca";

test("guia de gestação contém só fármacos disponíveis e fontes válidas", () => {
  const nomes = new Set(medicamentos.map(m=>m.nome));
  for (const g of [...cenarios.flatMap(c=>c.grupos),...seguimento]) {
    assert.ok(g.refs.length && g.nomes.length && g.nota.length);
    for (const ref of g.refs) assert.equal(new URL(fontes[ref][1]).protocol,"https:");
    for (const n of g.nomes) assert.ok(nomes.has(n), n);
  }
});
test("a linha depende do diagnóstico e da fase", () => {
  const pos = (n:string,t:string) => porIndicacao(n).find(c=>c.titulo===t)?.nivel;
  assert.equal(pos("Fluvoxamina","TOC"),"primeira");
  assert.equal(pos("Fluvoxamina","Depressão unipolar"),"segunda");
  assert.equal(pos("Lamotrigina","Mania aguda"),undefined);
  assert.equal(pos("Lamotrigina","Depressão bipolar II"),"primeira");
  assert.equal(pos("Lítio","Mania aguda"),"segunda");
  assert.equal(pos("Sertralina","Depressão bipolar I"),undefined);
  assert.equal(pos("Clonazepam","Ansiedade generalizada"),"evitar");
});
test("separa restrições formais de dados insuficientes e localiza o guia", () => {
  const restricoes = cenarios.flatMap(c=>c.grupos).filter(g=>g.nivel==="contra");
  assert.equal(restricoes.length,1);
  assert.match(restricoes[0].nota,/enxaqueca/);
  assert.equal(resumoGestacao("Vilazodona"), "Dados limitados");
  assert.equal(buscarNoIndice("gravidez")[0].href,"/gestacao");
});

test("todo o catálogo é abordado sem tratar antídoto de emergência como contraindicado", () => {
  for (const m of medicamentos) assert.ok(resumoGestacao(m.nome),m.nome);
  assert.equal(porIndicacao("Naloxona")[0].nivel,"indicado");
  assert.equal(porIndicacao("Tiamina")[0].nivel,"indicado");
});
