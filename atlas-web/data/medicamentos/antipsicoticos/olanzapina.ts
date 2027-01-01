import { Medicamento } from "../../types";

export const olanzapina: Medicamento = {
  id: "olanzapina",

  nome: "Olanzapina",

  nomeComercial: [
    "Zyprexa",
    "Zolafren",
  ],

  classe: "Antipsicótico",

  subclasse: "Atípico (2ª geração)",

  mecanismo:
    "Antagonista de múltiplos receptores, incluindo dopaminérgicos (D1-D4), serotoninérgicos (5-HT2A/2C), muscarínicos, histaminérgicos (H1) e alfa-1 adrenérgicos.",

  posologias: [
    {
      indicacao: "Esquizofrenia",
      doseInicial: "UE, adultos. Via oral, 10 mg/dia.",
      doseUsual: "5–20 mg/dia. Reavaliar antes de aumentar, em geral com intervalo mínimo de 24 horas.",
      doseMaxima: "20 mg/dia somando todas as apresentações.",
    },
    {
      indicacao: "Mania Aguda (Transtorno Bipolar)",
      doseInicial: "UE, adultos. Via oral, 15 mg/dia em monoterapia ou 10 mg/dia em combinação com lítio ou valproato.",
      doseUsual: "5–20 mg/dia. Reavaliar antes de aumentar, em geral com intervalo mínimo de 24 horas.",
      doseMaxima: "20 mg/dia somando todas as apresentações.",
    },
    {
      indicacao: "Depressão bipolar I (Symbyax, EUA)",
      doseInicial: "EUA, adultos. Combinação fixa oral de 6 mg de olanzapina e 25 mg de fluoxetina uma vez à noite.",
      doseUsual: "Ajustar a combinação conforme resposta e tolerabilidade. As doses referem-se exclusivamente ao produto combinado.",
      doseMaxima: "12 mg de olanzapina e 50 mg de fluoxetina uma vez ao dia.",
    },
    {
      indicacao: "Agitação aguda na esquizofrenia ou mania (IM, UE)",
      doseInicial: "UE, adultos quando a via oral for inadequada. Zyprexa IM de ação imediata, 10 mg. Considerar 5 ou 7,5 mg conforme avaliação clínica. Acima de 60 anos, iniciar com 2,5–5 mg.",
      doseUsual: "Se necessário após reavaliação, segunda injeção após pelo menos 2 horas, de 5–10 mg ou 2,5–5 mg acima de 60 anos. Passar à via oral assim que possível.",
      doseMaxima: "Até 3 injeções em 24 horas e 20 mg/dia somando todas as vias. Limitar a via IM a 3 dias consecutivos.",
    },
  ],

  meiaVida: "30 horas (21–54 horas)",

  metabolizacao:
    "Metabolização hepática principalmente via CYP1A2 e glucuronidação direta; menor participação da CYP2D6.",

  indicacoes: [
    "Esquizofrenia",
    "Episódios maníacos do Transtorno Bipolar",
    "Manutenção do Transtorno Bipolar",
    "Depressão bipolar (associada à fluoxetina em dose fixa — combinação com aprovação regulatória específica, Symbyax/OFC)",
    "Agitação psicomotora aguda",
  ],

  contraIndicacoes: [
    "Hipersensibilidade à olanzapina",
    "Risco de glaucoma de ângulo fechado não tratado",
    "Diabetes descompensada ou dislipidemia grave não controlada (cautela extrema)",
    "ATENÇÃO — alerta de bula (black box, FDA): risco aumentado de mortalidade e de eventos cerebrovasculares em idosos com psicose relacionada à demência — não é indicação aprovada para esse uso; se estritamente necessário, usar menor dose eficaz pelo menor tempo possível",
  ],

  vantagens: [
    "Alta eficácia antipsicótica, entre as mais robustas da classe",
    "Boa eficácia em sintomas negativos e afetivos",
    "Disponível em formulações oral, orodispersível, injetável de ação rápida e de longa duração",
    "Baixo risco de sintomas extrapiramidais em comparação a antipsicóticos típicos",
  ],

  desvantagens: [
    "Alto risco metabólico: ganho de peso expressivo, dislipidemia e risco aumentado de diabetes mellitus",
    "Sedação significativa",
    "Necessidade de monitorização metabólica rigorosa e contínua",
  ],

  efeitosAdversos: [
    "Ganho de peso significativo",
    "Sedação",
    "Dislipidemia",
    "Hiperglicemia e risco de diabetes mellitus",
    "Boca seca e constipação (efeito anticolinérgico)",
    "Elevação de transaminases hepáticas",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Moderada",

  interacoes: [
    "Tabagismo (indução da CYP1A2, reduz níveis séricos)",
    "Fluvoxamina (inibidor potente da CYP1A2, aumenta níveis séricos)",
    "Carbamazepina (indução enzimática, reduz níveis séricos)",
    "Depressores do SNC (potencialização de sedação)",
    "Álcool (potencialização de efeitos sedativos e hepatotoxicidade)",
    "Ciprofloxacino (inibidor potente da CYP1A2, pode aumentar níveis séricos de olanzapina — considerar redução de dose)",
    "Carvão ativado (reduz significativamente a absorção oral da olanzapina — relevante no manejo de intoxicação aguda)",
  ],

  ganhoPeso: "Muito alto",

  sedacao: "Alta",

  sexual: "Baixa",

  qt: "Baixo",

  sintomasExtrapiramidais: "Baixo",

  hiperprolactinemia: "Baixo",

  riscoMetabolico: "Muito alto",

  hipotensaoOrtostatica: "Moderado",

  riscoConvulsivo: "Baixo",

  gravidez:
    "Uso possível quando o benefício supera o risco; monitorar peso e glicemia materna, com risco de complicações metabólicas neonatais associadas ao uso no terceiro trimestre.",

  gravidezCategoria: "cautela",

  lactacao:
    "Passa para o leite materno em pequenas quantidades; considerada relativamente segura, mas requer monitorização do lactente quanto à sedação.",

  lactacaoCategoria: "cautela",

  renal:
    "Não necessita ajuste específico de dose na insuficiência renal, mas usar com cautela.",

  ajusteRenalNecessario: false,

  hepatica:
    "Considerar doses iniciais menores em insuficiência hepática, com monitorização de transaminases.",

  observacoes:
    "Esquemas para adultos. As referências europeias de Zyprexa e a americana de Symbyax não confirmam disponibilidade ou registro no Brasil. A solução IM de ação imediata não é a formulação de depósito.",

  perolasClinicas: [
    "Evitar olanzapina IM simultânea a benzodiazepínico parenteral por risco de sedação excessiva e depressão cardiorrespiratória. Segundo a EMA, se o benzodiazepínico parenteral for necessário após a olanzapina IM, aguardar pelo menos uma hora.",
    "Se o benzodiazepínico parenteral foi administrado primeiro, considerar olanzapina IM somente após avaliação clínica cuidadosa e com vigilância cardiorrespiratória próxima.",
    "Monitorar pressão arterial, frequência cardíaca, respiração e consciência após a injeção, especialmente nas primeiras 4 horas. Prolongar a vigilância se indicado.",
  ],

  referencias: [
    "EMA. Zyprexa oral e pó para solução injetável, seções 4.1 a 4.4. https://www.ema.europa.eu/pt/documents/product-information/zyprexa-epar-product-information_pt.pdf",
    "DailyMed. Symbyax, bula americana, seção 2. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6b28c424-0b7e-4b75-b090-f116b113554e",
  ],
};
