import { Medicamento } from "../../types";

export const carbamazepina: Medicamento = {
  id: "carbamazepina",

  nome: "Carbamazepina",

  nomeComercial: [
    "Tegretol",
    "Tegretol CR",
    "Tegrezin",
    "Tegretard",
    "Tegrex",
    "Carmazin",
    "Uni Carbamaz",
  ],

  classe: "Estabilizador de Humor",

  subclasse: "Anticonvulsivante",

  mecanismo:
    "Bloqueio de canais de sódio dependentes de voltagem, reduzindo a excitabilidade neuronal e a propagação de descargas repetitivas.",

  posologias: [
    {
      indicacao: "Transtorno Bipolar - Mania Aguda",
      doseInicial: "A bula não fixa dose inicial separada para mania. A titulação pode ser mais rápida que na manutenção.",
      doseUsual: "400–600 mg/dia em duas ou três tomadas.",
      doseMaxima: "1.600 mg/dia, limite superior da faixa descrita para mania.",
    },
    {
      indicacao: "Transtorno Bipolar - Profilaxia/Manutenção",
      doseInicial: "Individualizar e aumentar em pequenos passos conforme tolerância. A bula não fixa dose inicial específica.",
      doseUsual: "400–600 mg/dia em duas ou três tomadas.",
      doseMaxima: "1.600 mg/dia, limite superior da faixa descrita para manutenção bipolar.",
    },
    {
      indicacao: "Epilepsia",
      doseInicial: "100–200 mg por tomada, uma ou duas vezes ao dia. Aumentar gradualmente conforme controle das crises.",
      doseUsual: "400 mg duas ou três vezes ao dia. A concentração plasmática total de 4–12 µg/mL pode auxiliar no ajuste para epilepsia.",
      doseMaxima: "A faixa habitual vai até 1.200 mg/dia. A seção de adultos descreve 1.600 ou 2.000 mg/dia apenas em casos selecionados.",
    },
    {
      indicacao: "Neuralgia do Trigêmeo",
      doseInicial: "200–400 mg/dia. Aumentar lentamente até obter alívio.",
      doseUsual: "200 mg três ou quatro vezes ao dia. Após alívio, reduzir gradualmente até a menor dose eficaz.",
      doseMaxima: "1.200 mg/dia.",
    },
  ],

  meiaVida: "Cerca de 36 horas após dose oral única e 16–24 horas após doses repetidas por autoindução. Pode cair para 9–10 horas com outros indutores, como fenitoína.",

  metabolizacao:
    "Metabolização hepática pelo CYP3A4, com formação do metabólito ativo carbamazepina-10,11-epóxido. Potente indutor enzimático, com autoindução do próprio metabolismo e indução de diversas outras enzimas.",

  indicacoes: [
    "Transtorno Bipolar - Mania Aguda",
    "Transtorno Bipolar - Profilaxia/Manutenção",
    "Epilepsia",
    "Neuralgia do Trigêmeo",
  ],

  contraIndicacoes: [
    "História de depressão medular óssea",
    "Porfiria aguda intermitente",
    "Bloqueio atrioventricular",
    "Uso concomitante com IMAO",
    "Hipersensibilidade à carbamazepina ou a antidepressivos tricíclicos (reação cruzada)",
    "Presença do alelo HLA-B*1502 em populações de risco, quando conhecido",
  ],

  vantagens: [
    "Eficácia estabelecida na mania aguda e em episódios mistos",
    "Útil em pacientes com resposta inadequada ao lítio",
    "Boa opção em pacientes com ciclagem rápida",
    "Também eficaz na neuralgia do trigêmeo",
  ],

  desvantagens: [
    "Potente indutor enzimático, com numerosas interações medicamentosas",
    "Risco raro, porém grave, de agranulocitose e anemia aplásica",
    "Risco de reações cutâneas graves, como a Síndrome de Stevens-Johnson",
    "Autoindução do metabolismo, exigindo reajustes de dose ao longo do tempo",
    "Necessidade de monitorização laboratorial frequente",
  ],

  efeitosAdversos: [
    "Tontura",
    "Sonolência",
    "Diplopia e visão turva",
    "Ataxia",
    "Náusea",
    "Hiponatremia (SIADH)",
    "Erupção cutânea",
    "Leucopenia leve e transitória",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "Contraceptivos hormonais (redução da eficácia)",
    "Varfarina (indução do metabolismo, com redução do efeito anticoagulante — risco de subanticoagulação)",
    "Outros anticonvulsivantes",
    "Antipsicóticos e antidepressivos (redução de níveis séricos)",
    "IMAO (uso contraindicado)",
    "Inibidores da protease e outros substratos ou inibidores do CYP3A4",
    "Macrolídeos (eritromicina e claritromicina — inibem a CYP3A4, podendo causar toxicidade por carbamazepina, com náusea, diplopia, tontura e ataxia)",
    "Clozapina (associação considerada contraindicada pelo risco aditivo de agranulocitose/supressão de medula óssea)",
    "Diuréticos tiazídicos e outros fármacos associados a hiponatremia (ex: ISRS — risco aditivo de hiponatremia/SIADH)",
    "Inibidores da CYP3A4 (ex: verapamil, diltiazem, cetoconazol, suco de toranja — aumentam os níveis de carbamazepina e o risco de toxicidade)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Moderada",

  sexual: "Baixa",

  qt: "Baixo",

  gravidez:
    "Associada a risco teratogênico, incluindo defeitos do tubo neural e outras malformações congênitas. Deve ser evitada na gestação sempre que possível, avaliando-se cuidadosamente riscos e benefícios quando não houver alternativa adequada; recomenda-se suplementação de ácido fólico em mulheres em idade fértil em uso do fármaco.",

  gravidezCategoria: "evitar",

  lactacao:
    "Apresenta passagem para o leite materno em quantidade relativamente baixa, sendo considerada compatível com a amamentação na maioria dos casos, com monitorização clínica do lactente.",

  lactacaoCategoria: "compativel",

  renal:
    "Geralmente não requer ajuste específico de dose na insuficiência renal, mas deve-se monitorar sinais de hiponatremia.",

  ajusteRenalNecessario: false,

  hepatica:
    "Contraindicada ou utilizada com extrema cautela em disfunção hepática significativa, exigindo monitorização da função hepática pelo potencial de hepatotoxicidade.",

  observacoes:
    "Esquemas para adultos conforme bula brasileira de Tegretard. Conferir a apresentação antes de definir a frequência de uso. A faixa plasmática indicada para epilepsia não representa uma meta específica para mania.",

  perolasClinicas: [
    "A autoindução modifica a exposição ao longo do tratamento. Reavaliar resposta e tolerabilidade antes de aumentar a dose.",
    "Revisar interações com outros medicamentos, inclusive contraceptivos hormonais. Avaliar hemograma e função hepática antes e durante o tratamento.",
    "Antes de iniciar, avaliar a necessidade de pesquisa de HLA-B*1502 em pessoas com ancestralidade de risco, incluindo chinesa Han e tailandesa, pelo risco de reações cutâneas graves.",
  ],

  referencias: [
    "Cristália. Tegretard, bula profissional brasileira, itens 3, 5, 6 e 8. https://www.cristalia.com.br/produto/163/bula-profissional",
  ],
};
