import test from "node:test";
import assert from "node:assert/strict";
import { sertralina } from "../data/medicamentos/antidepressivos/sertralina.ts";
import { gerarTextoMedicamento } from "./gerarTextoProntuario.ts";

test("TDPM distingue os dois esquemas na cópia e TAG mantém o aviso off-label",()=>{
  const posologias=sertralina.posologias;
  const tdpm=posologias.find(p=>p.indicacao.includes("Disfórico"))!;
  const tag=posologias.find(p=>p.indicacao.includes("Generalizada"))!;
  assert.equal(posologias.length,7);
  assert.match(gerarTextoMedicamento(sertralina.nome,tdpm),/150 mg\/dia no uso contínuo.*100 mg\/dia apenas na fase lútea/);
  assert.match(gerarTextoMedicamento(sertralina.nome,tag),/off-label/);
  assert.notEqual(tag.nivelEvidencia,5);
});
