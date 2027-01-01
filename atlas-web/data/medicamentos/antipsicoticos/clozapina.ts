import { Medicamento } from "../../types";

export const clozapina: Medicamento = {
  id: "clozapina",

  nome: "Clozapina",

  nomeComercial: [
    "Leponex",
    "Clozan",
  ],

  classe: "Antipsicótico",

  subclasse: "Atípico (2ª geração)",

  mecanismo:
    "Antagonista de múltiplos receptores, com afinidade relativamente baixa por D2 e alta por D4, 5-HT2A, alfa-1 adrenérgicos, H1 histaminérgicos e muscarínicos, o que explica sua eficácia superior e seu perfil de efeitos adversos único.",

  posologias: [
    {
      indicacao: "Esquizofrenia Refratária",
      doseInicial: "Adultos sem necessidade de ajuste, 12,5 mg uma ou duas vezes no primeiro dia. No segundo dia, 25–50 mg no total, conforme tolerância.",
      doseUsual: "Se tolerado, aumentar 25–50 mg por dia até 300 mg/dia em 2–3 semanas. Faixa usual de 300–450 mg/dia em doses divididas. Aumentos posteriores de 50–100 mg, preferencialmente semanais.",
      doseMaxima: "900 mg/dia em casos selecionados. Acima de 450 mg/dia aumenta o risco de convulsões.",
    },
    {
      indicacao: "Redução do risco de comportamento suicida recorrente na esquizofrenia ou no transtorno esquizoafetivo",
      doseInicial: "Adultos sem necessidade de ajuste, 12,5 mg uma ou duas vezes no primeiro dia. No segundo dia, 25–50 mg no total, conforme tolerância.",
      doseUsual: "Se tolerado, aumentar 25–50 mg por dia até 300 mg/dia em 2–3 semanas. Faixa usual de 300–450 mg/dia em doses divididas. Aumentos posteriores de 50–100 mg, preferencialmente semanais.",
      doseMaxima: "900 mg/dia em casos selecionados. Acima de 450 mg/dia aumenta o risco de convulsões.",
    },
    {
      indicacao: "Psicose na doença de Parkinson após resposta insatisfatória ao tratamento padrão",
      doseInicial: "No máximo 12,5 mg à noite. Aumentar 12,5 mg por vez, até duas vezes por semana. Não atingir 50 mg/dia antes do fim da segunda semana.",
      doseUsual: "25–37,5 mg/dia, preferencialmente à noite. Monitorar pressão deitado e em pé nas primeiras semanas.",
      doseMaxima: "100 mg/dia. Só ultrapassar 50 mg/dia excepcionalmente, após pelo menos uma semana sem resposta satisfatória nessa dose, com aumentos de cerca de 12,5 mg por semana.",
    },
  ],

  meiaVida: "12 horas (8–16 horas)",

  metabolizacao:
    "Metabolização hepática extensa principalmente pela CYP1A2, com contribuição da CYP3A4 e CYP2D6.",

  indicacoes: [
    "Esquizofrenia refratária ao tratamento (falha de pelo menos 2 antipsicóticos em dose e tempo adequados)",
    "Redução do risco de comportamento suicida recorrente na esquizofrenia e transtorno esquizoafetivo",
    "Psicose na doença de Parkinson após resposta insatisfatória ao tratamento padrão",
  ],

  contraIndicacoes: [
    "História de agranulocitose ou granulocitopenia grave induzida por clozapina",
    "Contagem de neutrófilos incapaz de ser monitorizada regularmente",
    "Doença cardíaca grave não controlada (ex.: miocardite ativa)",
    "Íleo paralítico",
    "Doença hepática grave e insuficiência renal grave",
    "Epilepsia não controlada",
    "ATENÇÃO — alerta de bula (black box, FDA): risco aumentado de mortalidade e de eventos cerebrovasculares em idosos com psicose relacionada à demência — não é indicação aprovada para esse uso; se estritamente necessário, usar menor dose eficaz pelo menor tempo possível",
  ],

  vantagens: [
    "Maior eficácia entre todos os antipsicóticos, padrão-ouro para esquizofrenia refratária",
    "Única evidência robusta de redução do risco de suicídio na esquizofrenia",
    "Praticamente ausente de sintomas extrapiramidais e discinesia tardia",
    "Eficaz em sintomas negativos refratários a outros antipsicóticos",
  ],

  desvantagens: [
    "Risco de agranulocitose, exigindo monitorização hematológica obrigatória e rigorosa",
    "Risco de miocardite, especialmente nas primeiras semanas de tratamento",
    "Convulsões dose-dependentes",
    "Sialorreia intensa e constipação grave, com risco de íleo paralítico",
    "Sedação, ganho de peso e risco metabólico elevados",
    "Necessidade de titulação lenta e cuidadosa, com monitorização contínua",
  ],

  efeitosAdversos: [
    "Agranulocitose/neutropenia (risco grave, requer monitorização hematológica obrigatória)",
    "Sialorreia (hipersalivação)",
    "Sedação intensa",
    "Constipação (pode evoluir para íleo paralítico)",
    "Ganho de peso e alterações metabólicas",
    "Taquicardia sinusal",
    "Convulsões dose-dependentes",
    "Miocardite (principalmente nas primeiras 6-8 semanas)",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Alta",

  interacoes: [
    "Fármacos mielossupressores (aumentam risco de agranulocitose, ex.: carbamazepina)",
    "Tabagismo (indução da CYP1A2, reduz níveis séricos; cessação do tabagismo pode elevar níveis abruptamente)",
    "Inibidores da CYP1A2 (fluvoxamina, ciprofloxacino) aumentam níveis séricos significativamente (redução de até 1/3 da dose costuma ser necessária)",
    "Benzodiazepínicos (risco de sedação excessiva, depressão respiratória e colapso cardiorrespiratório, especialmente na titulação inicial)",
    "Outros agentes que reduzem o limiar convulsivo",
    "Opioides e outros depressores respiratórios do SNC (risco aditivo de depressão respiratória e do SNC)",
    "Outros fármacos que prolongam o QT e distúrbios eletrolíticos — hipocalemia/hipomagnesemia (monitorar eletrólitos periodicamente)",
    "Anticolinérgicos (efeito aditivo — risco aumentado de retenção urinária, glaucoma de ângulo fechado e íleo paralítico)",
    "Omeprazol (indutor da CYP1A2, pode reduzir níveis séricos de clozapina)",
  ],

  ganhoPeso: "Muito alto",

  sedacao: "Muito alta",

  sexual: "Moderada",

  qt: "Moderado",

  sintomasExtrapiramidais: "Muito baixo",

  hiperprolactinemia: "Muito baixo",

  riscoMetabolico: "Muito alto",

  hipotensaoOrtostatica: "Alto",

  riscoConvulsivo: "Alto",

  gravidez:
    "Uso restrito a casos em que os benefícios superam claramente os riscos, dada a gravidade da esquizofrenia refratária; requer monitorização hematológica também do recém-nascido.",

  gravidezCategoria: "cautela",

  lactacao:
    "Geralmente não recomendada devido ao risco de agranulocitose e sedação no lactente; requer avaliação especializada caso a caso.",

  lactacaoCategoria: "evitar",

  renal:
    "Contraindicada em insuficiência renal grave; usar com cautela e doses reduzidas em graus leves a moderados.",

  ajusteRenalNecessario: true,

  hepatica:
    "Contraindicada em doença hepática grave; monitorizar função hepática durante o tratamento.",

  observacoes:
    "Bulas brasileiras. Nos 10 dias anteriores ao início, verificar hemograma com diferencial. Para iniciar, leucócitos ≥ 3.500/mm³ e neutrófilos ≥ 2.000/mm³. Monitorar ambos semanalmente nos primeiros 6 meses e depois a cada 15 dias. Manter controle por 4 semanas após a retirada completa. Quedas nas contagens ou interrupções exigem consulta às regras específicas da bula.",

  perolasClinicas: [
    "A partir dos 60 anos, iniciar com 12,5 mg uma única vez no primeiro dia e limitar os aumentos a 25 mg/dia. Na psicose do Parkinson, manter o esquema mais lento específico.",
    "Em doença cardiovascular não grave ou insuficiência renal leve a moderada, iniciar com 12,5 mg uma única vez no primeiro dia e titular lentamente em pequenos passos.",
    "Febre, dor de garganta ou outros sinais de infecção exigem avaliação médica imediata com contagem de leucócitos e neutrófilos.",
    "Na esquizofrenia, após mais de 2 dias sem uso, não retomar a dose anterior. Se a reintrodução for permitida, reiniciar com 12,5 mg uma ou duas vezes no primeiro dia e reavaliar a tolerância.",
    "Na prevenção de comportamento suicida recorrente, a bula recomenda pelo menos dois anos de tratamento e reavaliação do risco ao final desse período e regularmente depois.",
    "Monitorar constipação e tratar prontamente. A hipomotilidade intestinal pode evoluir para obstrução ou íleo paralítico.",
  ],

  referencias: [
    "Cristália. Clozapina, bula profissional brasileira, itens 1, 5 e 8. https://cristalia.com.br/produto/71/bula-profissional",
    "Viatris. Leponex, bula profissional brasileira, itens 5 e 8. https://www.viatris.com.br/-/media/project/common/viatriscombr/pdf/leaflets_legacy_myl_brazil/leponexbula-profissional-de-sadenew.pdf",
  ],
};
