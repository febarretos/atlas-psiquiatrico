import test from "node:test";
import assert from "node:assert/strict";
import { buscarNoIndice } from "./indiceBusca";

test("prioriza diagnóstico por sigla e códigos do catálogo", () => {
  for (const termo of ["TAG", "f41.1", "F411", "6B00", "generalizada ansiedade"]) {
    assert.equal(buscarNoIndice(termo)[0]?.href, "/diagnosticos/tag", termo);
  }
});
test("localiza escalas com e sem separadores", () => {
  for (const termo of ["PHQ9", "phq-9", "gad 7"]) {
    assert.equal(buscarNoIndice(termo)[0]?.tipo, "Escala", termo);
  }
});
test("respeita limites, acentos e entradas vazias", () => {
  assert.equal(buscarNoIndice("litio")[0]?.nome, "Lítio");
  assert.equal(buscarNoIndice(" ", 2).length, 2);
  assert.deepEqual(buscarNoIndice("..."), []);
});
test("distingue os tipos de TAB e prioriza siglas clínicas", () => {
  assert.equal(buscarNoIndice("TAB II")[0]?.href, "/diagnosticos/bipolar-tipo-2");
  for (const termo of ["TDM", "TPB", "TEPT", "TEA", "TDAH", "TOC"]) {
    assert.equal(buscarNoIndice(termo)[0]?.tipo, "Diagnóstico", termo);
  }
});

test("interações na busca global", () => {
  assert.equal(buscarNoIndice("interacoes")[0]?.href, "/interacoes");
});

test("encaminha consultas compostas e sinaliza termos ausentes",()=>{
  for(const t of ["sertralina gestação","gravidez e sertralina"])
    assert.equal(buscarNoIndice(t)[0]?.href,"/gestacao?farmaco=Sertralina");
  for(const t of ["escitalopram quetiapina","quetiapina + escitalopram"]){
    const u=new URL(buscarNoIndice(t)[0].href,"https://atlas.test");
    assert.equal(u.pathname,"/interacoes");
    assert.deepEqual(u.searchParams.getAll("farmaco").sort(),["Escitalopram","Quetiapina"]);
  }
  assert.match(buscarNoIndice("interação lítio")[0].href,/interacoes\?farmaco=/);
  assert.match(buscarNoIndice("lítio ibuprofeno")[0].href,/farmaco=Ibuprofeno/);
  assert.match(buscarNoIndice("lítio desconhecido")[0].href,/parcial=1/);
  assert.equal(buscarNoIndice("venvanse gravidez")[0].href,"/gestacao?farmaco=Lisdexanfetamina");
});
