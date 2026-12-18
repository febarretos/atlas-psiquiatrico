import test from "node:test";
import assert from "node:assert/strict";
import { escalas } from "../data/escalas/index.ts";
import { buscarNoIndice } from "./indiceBusca.ts";
import { interpretarEscala } from "./interpretarEscala.ts";

const ficha = (id: string) => escalas.find(e => e.id === id)!;

test("MEEM e MoCA cobrem os 31 escores em cada grupo sem extrapolar", () => {
  for (const id of ["meem","moca"]) {
    const e = ficha(id);
    assert.equal(interpretarEscala(e,20,{}), undefined);
    for (const grupo of e.ajusteEscolaridade!) for (let i=0;i<=30;i++) {
      const f = interpretarEscala(e,i,{},grupo)!;
      assert.ok(f.descricao?.includes(grupo.rotulo));
      if (id === "moca") {
        assert.ok(f.descricao?.includes(Math.min(30,i+grupo.ajuste)+"/30"));
        if (!grupo.anosMin) assert.equal(f.cor,"gray");
      } else assert.ok(f.descricao?.includes("mediana"));
    }
  }
});

test("MDQ requer as duas respostas sem somá-las aos sintomas", () => {
  const e = ficha("mdq");
  assert.equal(e.itens.length,15);
  assert.ok(e.itens.slice(13).every(i => i.opcoes.every(o => o.valor === 0)));
  assert.equal(interpretarEscala(e,9,{}),undefined);
  for(let n=0;n<=13;n++) for(const p of [0,1]) for(const i of [0,1,2,3]) {
    const f = interpretarEscala(e,n,{"mdq-periodo":p,"mdq-impacto":i})!;
    assert.equal(f.label.includes("positivo"),n>=7 && p===1 && i>=2);
  }
});

test("ASRS compara os dois métodos nas 15.625 combinações nas duas versões", () => {
  let divergencias=0;
  const curta=ficha("asrs6"), longa=ficha("asrs18");
  for(let i=0;i<15625;i++) {
    const v=Array.from({length:6},(_,j)=>Math.floor(i/5**j)%5);
    const soma=v.reduce((a,b)=>a+b,0);
    const n=v.reduce((a,b,j)=>a+longa.itens[j].opcoes[b].valor,0);
    const dif=(soma>=14)!==(n>=4);
    if(dif) divergencias++;
    for(const e of [curta,longa]) {
      const respostas=Object.fromEntries(v.map((x,j)=>[e.itens[j].id,x]));
      const f=interpretarEscala(e,e===curta?soma:n+12,respostas)!;
      assert.equal(f.label.includes("divergentes"),dif);
      assert.ok(f.descricao?.includes(soma+"/24") && f.descricao?.includes(n+"/6"));
    }
  }
  assert.equal(divergencias,2089);
});

test("busca prioriza diagnóstico, instrumento, marca e grafia próxima",()=>{
  for(const [q,id] of Object.entries({TAG:"tag",TEA:"tea",TOC:"toc",TDAH:"tdah",TEPT:"tept",TPB:"personalidade-borderline",Border:"personalidade-borderline",TDM:"depressao-maior",TAB:"bipolar-tipo-1", "TAB II":"bipolar-tipo-2", PHQ9:"phq9","phq-9":"phq9",GAD7:"gad7",Carbolitium:"Lítio",litio:"Lítio",sertralnia:"Sertralina"})) {
    assert.equal(decodeURIComponent(buscarNoIndice(q)[0]?.href ?? "").split("/").pop(),id,q);
  }
  assert.ok(!buscarNoIndice("TAG").some(x=>x.nome==="Naloxona"));
  assert.equal(buscarNoIndice("...").length,0);
});
