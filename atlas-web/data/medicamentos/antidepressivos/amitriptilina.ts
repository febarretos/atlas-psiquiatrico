import { Medicamento } from "../../types";

export const amitriptilina: Medicamento = {
  id: "amitriptilina",

  nome: "Amitriptilina",

  nomeComercial: [
    "Tryptanol",
    "Amytril",
  ],

  classe: "Antidepressivo",

  subclasse: "Antidepressivo Tricíclico (TCA)",

  mecanismo:
    "Inibidor da recaptação de serotonina e noradrenalina, com potente antagonismo dos receptores muscarínicos, histamínicos H1 e α1-adrenérgicos. Essas ações explicam tanto sua eficácia antidepressiva quanto seus efeitos sedativos e anticolinérgicos.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Amytril, adulto em ambulatório: 75 mg/dia em doses divididas ou 50–100 mg ao deitar. Na internação, 100 mg/dia.",
      doseUsual: "Manutenção ambulatorial de 50–100 mg/dia, de preferência à noite. Na internação, aumento gradual conforme necessidade até 200 mg/dia.",
      doseMaxima: "150 mg/dia no ambulatório. Até 300 mg/dia apenas em casos selecionados durante internação.",
    },
    {
      indicacao: "Dor neuropática (off-label para Amytril no Brasil)",
      doseInicial: "Adultos, 10–25 mg à noite conforme bula britânica.",
      doseUsual: "25–75 mg/dia. Aumentar 10–25 mg a cada 3–7 dias conforme tolerância.",
      doseMaxima: "Evitar mais de 75 mg por tomada. Acima de 100 mg/dia exige cautela. A bula britânica não fixa teto diário específico nesta indicação.",
    },
    {
      indicacao: "Profilaxia da enxaqueca (off-label para Amytril no Brasil)",
      doseInicial: "Adultos, 10–25 mg à noite conforme bula britânica.",
      doseUsual: "25–75 mg/dia. Aumentar 10–25 mg a cada 3–7 dias conforme tolerância.",
      doseMaxima: "Evitar mais de 75 mg por tomada. Acima de 100 mg/dia exige cautela. A bula britânica não fixa teto diário específico nesta indicação.",
    },
    {
      indicacao: "Fibromialgia (off-label)",
      doseInicial: "Sem dose inicial aprovada para Amytril.",
      doseUsual: "Ensaio com 25 mg ao deitar por 8 semanas encontrou diferença frente ao placebo apenas na avaliação global subjetiva de melhora.",
      doseMaxima: "Não estabelecida para fibromialgia.",
    },
    {
      indicacao: "Insônia (off-label)",
      doseInicial: "Sem dose inicial aprovada para Amytril.",
      doseUsual: "No DREAMING, 10–20 mg/dia não produziram melhora clinicamente relevante da gravidade da insônia frente ao placebo em 6 semanas.",
      doseMaxima: "Não estabelecida para insônia.",
    },
  ],

  meiaVida: "10–28 horas",

  metabolizacao:
    "Metabolização hepática principalmente pelas CYP2D6 e CYP2C19, formando nortriptilina, seu metabólito ativo.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Dor neuropática (off-label para Amytril no Brasil)",
    "Fibromialgia (off-label para Amytril no Brasil)",
    "Profilaxia da enxaqueca (off-label para Amytril no Brasil)",
    "Insônia (off-label)",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Aleitamento ou doação de leite humano (bula brasileira do Amytril)",
    "Infarto agudo do miocárdio recente",
    "Arritmias cardíacas significativas",
    "Glaucoma de ângulo fechado",
    "Retenção urinária",
    "Hipersensibilidade à amitriptilina",
  ],

  vantagens: [
    "Alta eficácia antidepressiva",
    "Uso em dor neuropática e prevenção da enxaqueca previsto na bula britânica",
  ],

  desvantagens: [
    "Importante efeito anticolinérgico",
    "Sedação intensa",
    "Ganho de peso",
    "Hipotensão ortostática",
    "Maior risco em overdose",
  ],

  efeitosAdversos: [
    "Sonolência",
    "Boca seca",
    "Constipação",
    "Visão borrada",
    "Retenção urinária",
    "Hipotensão ortostática",
    "Taquicardia",
    "Ganho de peso",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Alta",

  interacoes: [
    "IMAO",
    "ISRS (especialmente fluoxetina e paroxetina)",
    "Álcool",
    "Benzodiazepínicos",
    "Antiarrítmicos classe IA e III",
    "Outros medicamentos que prolongam QT",
    "Cimetidina, quinidina, terbinafina e bupropiona (outros inibidores potentes da CYP2D6 — aumentam níveis séricos e risco de toxicidade/cardiotoxicidade)",
    "Clonidina (a amitriptilina pode reduzir/reverter seu efeito anti-hipertensivo)",
    "Varfarina (pode aumentar os níveis do anticoagulante e o risco de sangramento)",
    "Simpatomiméticos, incluindo anestésicos locais com vasoconstritor — adrenalina/noradrenalina (risco de efeitos cardiovasculares exagerados/arritmias)",
    "Antipsicóticos e outros anticolinérgicos (efeito aditivo anticolinérgico, sedativo e de prolongamento de QT)",
  ],

  ganhoPeso: "Alto",

  sedacao: "Muito alta",

  sexual: "Moderada",

  qt: "Alto",

  hipotensaoOrtostatica: "Muito alto",

  riscoConvulsivo: "Alto",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Pode ser utilizada quando os benefícios superarem os riscos. Existe experiência clínica relativamente extensa.",

  gravidezCategoria: "cautela",

  lactacao:
    "A bula brasileira do Amytril contraindica o uso durante o aleitamento ou a doação de leite humano.",

  lactacaoCategoria: "evitar",

  renal:
    "Geralmente não necessita ajuste de dose.",

  ajusteRenalNecessario: false,

  hepatica:
    "Iniciar com doses menores e titular lentamente em pacientes com insuficiência hepática.",

  observacoes:
    "Esquemas para adultos. A bula brasileira de Amytril inclui depressão e enurese noturna. Os esquemas para dor neuropática e prevenção da enxaqueca seguem a bula britânica. Não extrapolar os limites antidepressivos para esses usos.",

  perolasClinicas: [
    "Em idosos, individualizar com doses menores e atenção aos efeitos anticolinérgicos e cardiovasculares.",
    "Considerar a toxicidade cardíaca em superdose ao avaliar o risco de suicídio e a quantidade dispensada.",
  ],

  referencias: [
    "Cristália. Amytril, bula profissional brasileira. https://www.cristalia.com.br/index.php/produto/243/bula-profissional",
    "Reino Unido. Amitriptyline, SmPC, seção 4.2. https://www.medicines.org.uk/emc/product/14336/smpc",
    "Fibromialgia, ensaio controlado. https://pubmed.ncbi.nlm.nih.gov/11791642/",
    "Insônia, DREAMING. https://pubmed.ncbi.nlm.nih.gov/39814428/",
  ],
};
