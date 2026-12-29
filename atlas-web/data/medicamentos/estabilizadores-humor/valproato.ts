import { Medicamento } from "../../types";

export const valproato: Medicamento = {
  id: "valproato",

  nome: "Valproato",

  nomeComercial: [
    "Depakote",
    "Depakote ER",
    "Depakene",
  ],

  classe: "Estabilizador de Humor",

  subclasse: "Anticonvulsivante",

  mecanismo:
    "Bloqueio de canais de sódio dependentes de voltagem e aumento da atividade gabaérgica, por inibição do catabolismo do GABA, resultando em estabilização da excitabilidade neuronal.",

  posologias: [
    {
      indicacao: "Transtorno Bipolar - Mania Aguda",
      doseInicial: "Adultos. Depakote entérico (DR), 750 mg/dia em doses divididas. Depakote ER, 25 mg/kg uma vez ao dia.",
      doseUsual: "Titular até a menor dose eficaz. Nos estudos de mania, as concentrações foram de 50–125 µg/mL para DR e de 85–125 µg/mL no vale para ER.",
      doseMaxima: "ER, 60 mg/kg/dia. Não extrapolar esse limite para outras apresentações.",
    },
    {
      indicacao: "Transtorno Bipolar - Profilaxia/Manutenção",
      doseInicial: "Reavaliar o esquema após a resposta aguda. As bulas consultadas não estabelecem dose inicial específica de manutenção.",
      doseUsual: "Individualizar conforme resposta e tolerabilidade. Em ensaio de 12 meses, o divalproato não diferiu do placebo no tempo até recorrência de qualquer episódio de humor.",
      doseMaxima: "Sem limite específico de manutenção estabelecido nas bulas consultadas.",
    },
    {
      indicacao: "Epilepsia",
      doseInicial: "Adultos, Depakote DR. Crises focais com comprometimento da consciência, 10–15 mg/kg/dia. Ausências simples ou complexas, 15 mg/kg/dia.",
      doseUsual: "Aumentar a dose diária em 5–10 mg/kg a cada semana conforme controle das crises e tolerabilidade. Para crises focais com resposta insuficiente, verificar concentração plasmática (referência de 50–100 µg/mL).",
      doseMaxima: "60 mg/kg/dia. Não há dados de segurança acima dessa dose.",
    },
    {
      indicacao: "Profilaxia de Enxaqueca",
      doseInicial: "Adultos. Depakote DR, 250 mg duas vezes ao dia. ER, 500 mg uma vez ao dia por uma semana.",
      doseUsual: "DR, 500–1.000 mg/dia. ER, após a primeira semana, 1.000 mg uma vez ao dia.",
      doseMaxima: "1.000 mg/dia no esquema de profilaxia.",
    },
  ],

  meiaVida: "9–16 horas",

  metabolizacao:
    "Metabolização hepática extensa, principalmente por glicuronidação e beta-oxidação. Atua como inibidor enzimático (CYP2C9 e glicuronidação), interferindo no metabolismo de diversos outros fármacos.",

  indicacoes: [
    "Transtorno Bipolar - Mania Aguda",
    "Transtorno Bipolar - Profilaxia/Manutenção",
    "Epilepsia",
    "Profilaxia de Enxaqueca",
  ],

  contraIndicacoes: [
    "Gestação em transtorno bipolar ou profilaxia de enxaqueca. Na epilepsia, exceção apenas se não houver alternativa adequada.",
    "Potencial para engravidar sem cumprimento das condições do programa de prevenção da gravidez",
    "Doença hepática ativa ou disfunção hepática significativa",
    "Distúrbios do ciclo da ureia",
    "Porfiria hepática",
    "Hipersensibilidade ao valproato",
  ],

  vantagens: [
    "Eficácia robusta na mania aguda, especialmente em episódios mistos",
    "Início de ação relativamente rápido quando utilizada dose de ataque",
    "Boa eficácia em pacientes com ciclagem rápida",
    "Disponível em diversas formulações, incluindo liberação prolongada e apresentação intravenosa",
  ],

  desvantagens: [
    "Ganho de peso significativo",
    "Risco de hepatotoxicidade e pancreatite",
    "Múltiplas interações medicamentosas clinicamente relevantes",
    "Necessidade de monitorização laboratorial frequente",
  ],

  efeitosAdversos: [
    "Náusea e desconforto gastrointestinal",
    "Ganho de peso",
    "Tremor",
    "Sedação",
    "Alopecia",
    "Trombocitopenia",
    "Elevação de enzimas hepáticas",
    "Hiperamonemia",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "Lamotrigina (aumenta significativamente seus níveis séricos, com risco de rash cutâneo grave)",
    "Carbamazepina (interação bidirecional, com redução mútua de níveis séricos)",
    "Outros anticonvulsivantes",
    "Contraceptivos orais (potencial interação bidirecional)",
    "Varfarina e outros fármacos com alta ligação a proteínas plasmáticas",
    "Álcool (potencializa a hepatotoxicidade)",
    "Antibióticos carbapenêmicos (ex: meropenem, imipenem, ertapenem — reduzem drasticamente os níveis séricos de valproato, em até 50–80%, com risco de perda de controle de crises; combinação geralmente a evitar)",
    "Ácido acetilsalicílico/AAS (desloca o valproato da ligação a proteínas plasmáticas, aumentando a fração livre e o risco de sangramento e toxicidade)",
    "Topiramato (risco aumentado de hiperamonemia e encefalopatia hiperamonêmica quando associados)",
  ],

  ganhoPeso: "Alto",

  sedacao: "Moderada",

  sexual: "Baixa",

  qt: "Baixo",

  riscoMetabolico: "Moderado",

  gravidez:
    "Risco de malformações e prejuízo do neurodesenvolvimento. Divalproato contraindicado na gravidez para transtorno bipolar e prevenção de enxaqueca. Na epilepsia, contraindicado salvo ausência de alternativa adequada.",

  gravidezCategoria: "evitar",

  lactacao:
    "A passagem para o leite materno é relativamente baixa. Ainda assim, dado o risco teratogênico geral associado ao fármaco, a manutenção do tratamento durante a amamentação deve ser cuidadosamente avaliada caso a caso.",

  lactacaoCategoria: "cautela",

  renal:
    "Geralmente não requer ajuste de dose na insuficiência renal, mas deve-se monitorar a fração livre do fármaco, que pode estar aumentada.",

  ajusteRenalNecessario: false,

  hepatica:
    "Contraindicado em doença hepática ativa. Risco de hepatotoxicidade grave, especialmente em crianças pequenas e em politerapia, exigindo monitorização rigorosa da função hepática.",

  observacoes:
    "Esquemas de divalproato de sódio em adultos. Conferir a apresentação antes de prescrever. DR indica liberação entérica e ER indica liberação prolongada. Estes esquemas não se aplicam automaticamente ao Depakene.",

  perolasClinicas: [
    "Monitorar função hepática e contagem de plaquetas. Na presença de letargia, vômitos ou alteração inexplicada do estado mental, investigar hiperamonemia mesmo com função hepática normal.",
    "A associação com lamotrigina exige seguir a titulação específica para uso com valproato pelo risco de reações cutâneas graves.",
  ],

  referencias: [
    "Abbott Brasil. Depakote DR, bula profissional, itens 4, 5, 6 e 8. https://www.abbottbrasil.com.br/content/dam/corp/abbott/pt-br/documents/pdfs/nossas-bulas/D/BU-32-Depakote-DR-Bula-Profissional-FINAL.pdf",
    "Abbott Brasil. Depakote ER, bula profissional, itens 4, 5 e 8. https://www.abbottbrasil.com.br/content/dam/corp/abbott/pt-br/documents/pdfs/nossas-bulas/D/BU-36-Depakote-ER-Bula-Profissional-FINAL.pdf",
    "Bowden et al. Manutenção no transtorno bipolar I. https://pubmed.ncbi.nlm.nih.gov/10807488/",
  ],
};
