import test from "node:test";
import assert from "node:assert/strict";
import { medicamentos } from "../data/medicamentos";
import { avaliarPares, avaliarConjunto, cobertura, especificos, regras, linkFonte } from "./interacoes";
import { externos } from "./externos";
const nomes = [...medicamentos,...externos].map(m => m.nome);
const todos = avaliarPares(nomes);

test("cobertura por par sem duplicar mecanismos ou aceitar regras inválidas", () => {
  assert.equal(todos.length, nomes.length * (nomes.length - 1) / 2);
  assert.equal(todos.filter(p => p.regra).length, cobertura);
  assert.equal(todos.filter(p => p.alertas.some(r => !r.classe)).length, especificos);
  for (const r of regras) {
    assert.equal(new URL(linkFonte(r.fonte)).protocol,"https:");
    assert.ok(r.outros.length && !r.outros.includes(r.base));
    assert.equal(r.outros.length, new Set(r.outros).size);
    for (const outro of r.outros) {
      assert.ok(nomes.includes(r.base) && nomes.includes(outro), r.base + outro);
      assert.ok(avaliarPares([outro,r.base])[0].alertas.includes(r));
    }
  }
});
test("confere cada par nos dois sentidos e conserva todas as regras", () => {
  for (const {a,b,alertas} of todos) {
    assert.deepEqual(avaliarPares([a,b]),avaliarPares([b,a,a]));
    const aplicaveis = regras.filter(r => (r.base === a && r.outros.includes(b)) || (r.base === b && r.outros.includes(a)));
    assert.deepEqual(new Set(alertas),new Set(aplicaveis));
    assert.equal(alertas.length,new Set(alertas.map(r => r.detalhe)).size, a+b);
  }
});
test("não omite os pares sem regra e exibe primeiro as contraindicações", () => {
  const pares = avaliarPares(["Lamotrigina","Lurasidona","Carbamazepina","Lamotrigina"]);
  assert.deepEqual(pares.map(p => p.regra?.nivel), ["Contraindicada","Rever dose",undefined]);
  assert.deepEqual(avaliarPares(["Lítio","Lítio"]),[]);
  assert.equal(avaliarPares(["Tiamina","Acamprosato"])[0].alertas.length,0);
});
test("mantém orientações divergentes e alertas condicionais", () => {
  const [p] = avaliarPares(["Fluvoxamina","Olanzapina"]);
  assert.equal(p.alertas.length,2);
  assert.ok(p.alertas.some(r => r.fonte.includes("medscape")));
  assert.equal(avaliarPares(["Agomelatina","Fluvoxamina"])[0].regra.nivel,"Contraindicada");
  assert.match(avaliarPares(["Lorazepam","Olanzapina"])[0].regra.detalhe,/intramuscular/);
  assert.match(avaliarPares(["Flumazenil","Amitriptilina"])[0].regra.detalhe,/intoxicação/);
});
test("sinais qualitativos simultâneos, sem duplicar uso, com limiar geriátrico", () => {
  assert.deepEqual(avaliarConjunto(["Amitriptilina","Amitriptilina"],true),[]);
  const dupla = ["Amitriptilina","Clomipramina"];
  assert.equal(avaliarConjunto(dupla,true).length,4);
  assert.equal(avaliarConjunto([...dupla,"Lorazepam"]).length,4);
  assert.equal(avaliarConjunto([...dupla,"Lorazepam"],true).length,5);
  assert.ok(avaliarConjunto(nomes,true).every(r=>r.envolvidos.length === new Set(r.envolvidos).size));
});
test("nomes de outros fármacos citados nas fichas têm regra para revisão", () => {
  for (const m of medicamentos) for (const n of medicamentos.map(x=>x.nome)) {
    if (m.nome !== n && m.interacoes?.some(x => x.toLowerCase().includes(n.toLowerCase()))) {
      assert.ok(avaliarPares([m.nome,n])[0].regra, m.nome + n);
    }
  }
});

test("prioriza a restrição de QT e preserva outros mecanismos", () => {
  const [par] = avaliarPares(["Escitalopram","Trazodona"]);
  assert.equal(par.regra.nivel,"Contraindicada");
  assert.ok(par.alertas.some(r => r.detalhe.includes("serotoninérgica")));
  assert.equal(avaliarPares(["Risperidona","Paliperidona"])[0].regra.nivel,"Revisão prioritária");
  assert.ok(avaliarPares(["Bupropiona","Clozapina"])[0].alertas.some(r=>r.detalhe.includes("convulsivo")));
});

test("cada entrada adicional tem regra e pares não revisados continuam sem alerta inferido",()=>{
  for(const e of externos) assert.ok(todos.some(p=>(p.a===e.nome||p.b===e.nome)&&p.regra));
  assert.match(avaliarPares(["Lítio","Ibuprofeno"])[0].regra.detalhe,/litemia/);
  assert.equal(avaliarPares(["Sertralina","Tramadol"])[0].regra.classe,true);
  assert.ok(!avaliarPares(["Naproxeno","Ibuprofeno"])[0].regra);
});
