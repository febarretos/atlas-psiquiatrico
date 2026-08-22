import test from "node:test";
import assert from "node:assert/strict";

import { casoSimuladorEmergenciaGeradoSchema } from "./simuladorEmergenciaGeradoSchema.ts";

// Fixture mínima e válida — cada teste parte de uma cópia profunda dela e
// quebra só o campo que quer testar, pra isolar a causa da rejeição.
function casoValido() {
  return {
    id: "caso-teste",
    emergenciaBaseId: "emergencia-teste",
    arquetipo: "vitais" as const,
    nomeAnedotico: "Plantão de teste",
    historiaClinica: "Paciente fictício, contexto de teste.",
    sinaisVitaisIniciais: {
      frequenciaCardiaca: 120,
      pressaoArterial: { sistolica: 150, diastolica: 95 },
      temperatura: 39,
      saturacaoO2: 94,
      nivelConsciencia: "confuso" as const,
      agitacaoPsicomotora: 5,
      rigidezMuscular: 4,
      riscoIminente: 6,
    },
    regrasDeEvolucaoNatural: [
      { condicao: "piora sem tratamento", efeitoPorTurno: { riscoIminente: 1, temperatura: 0.3 } },
    ],
    acoesDisponiveis: [
      {
        id: "suspender-causa",
        label: "Suspender o agente causador",
        categoria: "suporte" as const,
        custoTempo: 0,
        efeitoImediato: { riscoIminente: -2 },
        repetivel: false,
        acaoAncora: true,
      },
      {
        id: "medicacao-adjuvante",
        label: "Medicação adjuvante",
        categoria: "medicacao" as const,
        custoTempo: 1,
        efeitoImediato: { riscoIminente: -1.5, temperatura: -0.5 },
        repetivel: true,
      },
      {
        id: "acao-armadilha",
        label: "Conduta incorreta plausível",
        categoria: "medicacao" as const,
        custoTempo: 1,
        efeitoImediato: {},
        riscoSeIncorreta: { riscoIminente: 4 },
        gravidadeErro: "grave" as const,
        repetivel: false,
      },
      {
        id: "exame-rapido",
        label: "Exame rápido",
        categoria: "exame" as const,
        custoTempo: 1,
        efeitoImediato: {},
        resultadoTexto: "Resultado do exame.",
        repetivel: false,
      },
    ],
    turnosMaximos: 8,
    hipotesesDiferenciais: [
      { id: "hipotese-correta", label: "Diagnóstico certo", correta: true, porque: "Bate com o quadro." },
      { id: "hipotese-1", label: "Diferencial plausível 1", correta: false, porque: "Não bate por X." },
      { id: "hipotese-2", label: "Diferencial plausível 2", correta: false, porque: "Não bate por Y." },
    ],
    limiaresDesfecho: {
      estabilizacao: { temperatura: 37, riscoIminente: 0 },
      obito: { temperatura: 42, riscoIminente: 10 },
      piora: { temperatura: 40 },
    },
  };
}

test("simuladorEmergenciaGeradoSchema: fixture válida passa", () => {
  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(casoValido());
  if (!resultado.success) console.error(resultado.error.issues);
  assert.equal(resultado.success, true);
});

test("simuladorEmergenciaGeradoSchema: riscoSeIncorreta sem gravidadeErro é rejeitado", () => {
  const caso = casoValido();
  delete (caso.acoesDisponiveis[2] as { gravidadeErro?: string }).gravidadeErro;

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
  assert.ok(
    resultado.error?.issues.some((i) => i.message.includes("gravidadeErro")),
    "deveria reportar a falta de gravidadeErro"
  );
});

test("simuladorEmergenciaGeradoSchema: gravidadeErro sem riscoSeIncorreta é rejeitado", () => {
  const caso = casoValido();
  (caso.acoesDisponiveis[3] as { gravidadeErro?: string }).gravidadeErro = "grave";

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
});

test("simuladorEmergenciaGeradoSchema: acaoAncora com efeito líquido não-negativo é rejeitado", () => {
  const caso = casoValido();
  caso.acoesDisponiveis[0].efeitoImediato = { riscoIminente: 0 };

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
  assert.ok(resultado.error?.issues.some((i) => i.message.includes("ação-âncora não pode ter efeito líquido nulo") || i.message.includes("negativo")));
});

test("simuladorEmergenciaGeradoSchema: acaoAncora mais fraca que um adjuvante repetível é rejeitado", () => {
  const caso = casoValido();
  // âncora vale -1 (magnitude 1), adjuvante repetível vale -1.5 (magnitude 1.5) — âncora deveria valer >= adjuvante.
  caso.acoesDisponiveis[0].efeitoImediato = { riscoIminente: -1 };

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
  assert.ok(resultado.error?.issues.some((i) => i.message.includes("vale menos que o adjuvante")));
});

test("simuladorEmergenciaGeradoSchema: ação de exame sem efeito, custoTempo alto e sem definePlano é rejeitada", () => {
  const caso = casoValido();
  caso.acoesDisponiveis[3].custoTempo = 3;

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
  assert.ok(resultado.error?.issues.some((i) => i.message.includes("definePlano")));
});

test("simuladorEmergenciaGeradoSchema: ação de exame sem efeito, custoTempo alto MAS definePlano:true é aceita", () => {
  const caso = casoValido();
  caso.acoesDisponiveis[3].custoTempo = 3;
  (caso.acoesDisponiveis[3] as { definePlano?: boolean }).definePlano = true;

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  if (!resultado.success) console.error(resultado.error.issues);
  assert.equal(resultado.success, true);
});

test("simuladorEmergenciaGeradoSchema: hipotesesDiferenciais com 0 ou 2+ corretas é rejeitado", () => {
  const semCorreta = casoValido();
  semCorreta.hipotesesDiferenciais[0].correta = false;
  assert.equal(casoSimuladorEmergenciaGeradoSchema.safeParse(semCorreta).success, false);

  const duasCorretas = casoValido();
  duasCorretas.hipotesesDiferenciais[1].correta = true;
  assert.equal(casoSimuladorEmergenciaGeradoSchema.safeParse(duasCorretas).success, false);
});

test("simuladorEmergenciaGeradoSchema: hipotesesDiferenciais com menos de 3 opções é rejeitado", () => {
  const caso = casoValido();
  caso.hipotesesDiferenciais = caso.hipotesesDiferenciais.slice(0, 2);

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
});

test("simuladorEmergenciaGeradoSchema: suporte/comunicação sem acaoAncora acima de ~50% do risco inicial é rejeitado", () => {
  const caso = casoValido();
  // Sem a âncora isentando, uma ação de suporte valendo -4 (risco inicial 6 -> limite -3) estoura o teto.
  caso.acoesDisponiveis[0].acaoAncora = false;
  caso.acoesDisponiveis[0].efeitoImediato = { riscoIminente: -4 };

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
  assert.ok(resultado.error?.issues.some((i) => i.message.includes("50%")));
});

test("simuladorEmergenciaGeradoSchema: arquetipo diferente de 'vitais' é rejeitado", () => {
  const caso = casoValido() as unknown as Record<string, unknown>;
  caso.arquetipo = "disposicao";

  const resultado = casoSimuladorEmergenciaGeradoSchema.safeParse(caso);
  assert.equal(resultado.success, false);
});
