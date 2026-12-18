import type { Escala, EscalaFaixa, FaixaEscolaridade } from "../data/escalas/types";

export function interpretarEscala(
  escala: Escala, bruto: number, respostas: Record<string, number>, escolaridade?: FaixaEscolaridade
): EscalaFaixa | undefined {
  if (escala.ajusteEscolaridade && !escolaridade) return;
  const valor = escala.id === 'moca' ? Math.min(30, bruto + (escolaridade?.ajuste ?? 0)) : bruto;
  const faixa = escala.faixas.find(f => {
    const pontos = escolaridade ? valor : bruto;
    return pontos >= f.min && pontos <= f.max;
  });
  if (!faixa) return;
  if (escala.id === "meem" && escolaridade) {
    const mediana = escolaridade.mediana;
    if (mediana === undefined) return;
    return { ...faixa, label: "Comparação descritiva",
      descricao: `Escolaridade: ${escolaridade.rotulo}. Mediana do grupo: ${mediana.toLocaleString("pt-BR")}/30. Escore ${bruto < mediana ? "abaixo da" : bruto === mediana ? "igual à" : "acima da"} mediana. Sem classificação de gravidade.` };
  }
  if (escala.id === "moca" && escolaridade) {
    const fora = escolaridade.anosMax < 4;
    return { ...faixa, ...(fora ? { label: "Escolaridade fora da amostra de referência", cor: "gray" as const } : {}),
      descricao: `Escolaridade: ${escolaridade.rotulo}. Escore corrigido: ${valor}/30 (ajuste efetivo +${valor-bruto}).` };
  }
  if (escala.id === "mdq") {
    const juntos = respostas["mdq-periodo"];
    const impacto = respostas["mdq-impacto"];
    if (juntos === undefined || impacto === undefined) return;
    const positivo = bruto >= 7 && juntos === 1 && impacto >= 2;
    return { ...faixa, label: positivo ? "Rastreio positivo" : "Critérios de rastreio não preenchidos",
      cor: positivo ? "yellow" : "gray",
      descricao: `${bruto}/13 sintomas. Ocorrência conjunta: ${juntos ? "sim" : "não"}. Prejuízo: ${["nenhum","leve","moderado","grave"][impacto]}.` };
  }
  if (escala.id === "asrs6" || escala.id === "asrs18") {
    // As duas fichas ordenam as frequências de 0 a 4. Na longa, valor é binário.
    const indices = escala.itens.slice(0,6).map(item => respostas[item.id]);
    if (indices.some(x => x === undefined)) return;
    const soma = indices.reduce((a,b) => a+b,0);
    const n = indices.filter((x,i) => x >= (i < 3 ? 2 : 3)).length;
    const divergente = (soma >= 14) !== (n >= 4);
    return { ...faixa, label: divergente ? "Parte A com resultados divergentes" : soma >= 14 ? "Parte A positiva nos dois métodos" : "Parte A negativa nos dois métodos",
      cor: soma >= 14 || n >= 4 ? "yellow" : "gray",
      descricao: `Parte A por soma: ${soma}/24 (rastreio ${soma >= 14 ? "positivo" : "negativo"}). Regra original: ${n}/6 (rastreio ${n >= 4 ? "positivo" : "negativo"}).${escala.id === "asrs18" ? " A contagem dos 18 itens é descritiva." : ""}` };
  }
  return faixa;
}

export function tituloEscore(id: string) {
  if (id === "mdq") return "Sintomas em 13 itens";
  if (id === "asrs18") return "Itens no limiar entre 18";
  if (id === "asrs6") return "Soma da Parte A";
  if (id === "moca" || id === "meem") return "Escore bruto";
  return "Pontuação total";
}
