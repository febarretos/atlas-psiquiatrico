// Persistência local (somente neste navegador, sem envio a servidor algum)
// do histórico de partidas do Simulador de Emergência — mesmo padrão de
// lib/historicoEscalas.ts. Sem isso, vencer um caso não deixava nenhum
// rastro: a listagem não distinguia "nunca jogado" de "já dominado", e
// não havia motivo mecânico pra jogar de novo (achado de auditoria de
// produto).

import type { Desfecho } from "./motorSimuladorEmergencia";

const CHAVE_ARMAZENAMENTO = "atlas-psiquiatrico:historico-simulador-emergencia";

export interface EntradaHistoricoSimulador {
  id: string;
  casoId: string;
  dataISO: string;
  desfecho: Desfecho;
  turnosUsados: number;
  acoesIncorretasCount: number;
  // null quando o caso não tem hipotesesDiferenciais (não deveria
  // acontecer nos casos "vitais" atuais, mas o campo é opcional no tipo).
  hipoteseDiagnosticaAcertou: boolean | null;
}

function carregarTudo(): EntradaHistoricoSimulador[] {
  if (typeof window === "undefined") return [];

  try {
    const bruto = window.localStorage.getItem(CHAVE_ARMAZENAMENTO);
    if (!bruto) return [];

    const dados = JSON.parse(bruto);
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function salvarTudo(entradas: EntradaHistoricoSimulador[]) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(entradas));
}

export function obterHistoricoDoCaso(casoId: string): EntradaHistoricoSimulador[] {
  return carregarTudo()
    .filter((e) => e.casoId === casoId)
    .sort((a, b) => a.dataISO.localeCompare(b.dataISO));
}

// "Melhor" = estabilizado (sempre melhor que tempo-esgotado, que é
// sempre melhor que óbito); entre estabilizações, menos turnos e menos
// condutas incorretas ganha. Usado só pra decidir o que mostrar no
// badge da listagem — não afeta o motor do jogo.
function pontuarParaRanking(e: EntradaHistoricoSimulador): number {
  const pesoDesfecho = e.desfecho === "estabilizacao" ? 0 : e.desfecho === "tempo-esgotado" ? 1000 : 2000;
  return pesoDesfecho + e.turnosUsados + e.acoesIncorretasCount * 2;
}

export function obterMelhorResultado(casoId: string): EntradaHistoricoSimulador | undefined {
  const historico = obterHistoricoDoCaso(casoId);
  if (historico.length === 0) return undefined;
  return [...historico].sort((a, b) => pontuarParaRanking(a) - pontuarParaRanking(b))[0];
}

export function obterUltimoResultado(casoId: string): EntradaHistoricoSimulador | undefined {
  const historico = obterHistoricoDoCaso(casoId);
  return historico[historico.length - 1];
}

export function salvarEntrada(
  entrada: Omit<EntradaHistoricoSimulador, "id" | "dataISO"> & { dataISO?: string }
): EntradaHistoricoSimulador {
  const nova: EntradaHistoricoSimulador = {
    id: `${entrada.casoId}-${window.crypto.randomUUID()}`,
    dataISO: entrada.dataISO ?? new Date().toISOString(),
    ...entrada,
  };

  const todas = carregarTudo();
  salvarTudo([...todas, nova]);

  return nova;
}
