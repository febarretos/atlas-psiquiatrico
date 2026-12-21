import { Medicamento } from "../../types";

export const citalopram: Medicamento = {
  id: "citalopram",

  nome: "Citalopram",

  nomeComercial: [
    "Cipramil",
    "Procimax",
  ],

  classe: "Antidepressivo",

  subclasse: "ISRS",

  mecanismo:
    "Inibidor seletivo da recaptação de serotonina (ISRS), aumentando a disponibilidade de serotonina na fenda sináptica. É uma mistura racêmica, sendo o escitalopram seu enantiômero ativo.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "20 mg/dia",
      doseUsual: "20 mg/dia, com ajuste conforme gravidade e resposta.",
      doseMaxima: "40 mg/dia. Limite de 20 mg/dia em insuficiência hepática, metabolizadores lentos de CYP2C19 ou uso de inibidor de CYP2C19. Por idade, 20 mg/dia acima de 65 anos (Città, Brasil) ou acima de 60 anos (Celexa, EUA).",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "10 mg/dia na primeira semana, depois 20 mg/dia",
      doseUsual: "20 mg/dia, com ajuste conforme resposta.",
      doseMaxima: "40 mg/dia. Limite de 20 mg/dia em insuficiência hepática, metabolizadores lentos de CYP2C19 ou uso de inibidor de CYP2C19. Por idade, 20 mg/dia acima de 65 anos (Città, Brasil) ou acima de 60 anos (Celexa, EUA).",
      nivelEvidencia: 3,
    },
    {
      indicacao: "Transtorno Obsessivo-Compulsivo",
      doseInicial: "20 mg/dia",
      doseUsual: "20 mg/dia, com ajuste conforme resposta.",
      doseMaxima: "40 mg/dia. Limite de 20 mg/dia em insuficiência hepática, metabolizadores lentos de CYP2C19 ou uso de inibidor de CYP2C19. Por idade, 20 mg/dia acima de 65 anos (Città, Brasil) ou acima de 60 anos (Celexa, EUA).",
      nivelEvidencia: 3,
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada",
      doseInicial: "Uso off-label. Sem dose inicial definida na bula brasileira.",
      doseUsual: "Uma série retrospectiva de 13 pacientes não permite estabelecer dose usual para TAG.",
      doseMaxima: "Sem máximo específico para TAG. Respeitar os limites gerais e por população.",
    },
    {
      indicacao: "Fobia Social",
      doseInicial: "Uso off-label. Sem dose inicial definida na bula brasileira.",
      doseUsual: "Um estudo aberto com 22 pacientes usou 40 mg/dia por 12 semanas. Trata-se da dose estudada, sem recomendação de rotina.",
      doseMaxima: "Sem máximo específico para fobia social. Respeitar os limites gerais e por população.",
    },
  ],

  meiaVida: "35 horas",

  metabolizacao:
    "Metabolização hepática principalmente pelas CYP2C19, CYP3A4 e CYP2D6.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno do Pânico",
    "Transtorno Obsessivo-Compulsivo",
    "Transtorno de Ansiedade Generalizada",
    "Fobia Social",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Uso concomitante com pimozida",
    "Prolongamento conhecido do QT ou síndrome congênita do QT longo",
    "Hipersensibilidade ao citalopram",
  ],

  vantagens: [
    "Boa eficácia antidepressiva",
    "Boa tolerabilidade",
    "Baixo potencial de interações medicamentosas",
    "Posologia simples",
    "Ampla experiência clínica",
  ],

  desvantagens: [
    "Maior risco de prolongamento do intervalo QT",
    "Disfunção sexual",
    "Náusea nas primeiras semanas",
    "Menor seletividade que o escitalopram",
  ],

  efeitosAdversos: [
    "Náusea",
    "Cefaleia",
    "Insônia",
    "Sonolência",
    "Sudorese",
    "Disfunção sexual",
    "Tremor",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Linezolida",
    "Tramadol",
    "Outros medicamentos que prolongam o QT",
    "Lítio",
    "Pimozida (contraindicada — risco aditivo de prolongamento do QT)",
    "Omeprazol e outros inibidores da CYP2C19 (ex. cimetidina) — aumentam os níveis séricos de citalopram e o risco de prolongamento do QT; limitar a dose a 20 mg/dia em uso concomitante",
    "AINEs e AAS (aumentam o risco de sangramento)",
    "Varfarina e outros anticoagulantes (aumentam o risco de sangramento)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Baixa",

  sexual: "Alta",

  qt: "Alto",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Pode ser utilizado durante a gestação quando os benefícios superam os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Pode ser utilizado durante a amamentação, embora sertralina seja geralmente preferida.",

  lactacaoCategoria: "cautela",

  renal:
    "Sem ajuste na insuficiência renal leve a moderada. Para depuração de creatinina abaixo de 30 mL/min, a bula de Città informa ausência de dados.",

  ajusteRenalNecessario: true,

  hepatica:
    "Na insuficiência hepática leve ou moderada, iniciar com 10 mg/dia por duas semanas. Na grave, titular com cautela. Máximo de 20 mg/dia.",

  observacoes:
    "Adultos, via oral, uma vez ao dia. O risco de prolongamento do QT aumenta com a dose. 40 mg/dia. Limite de 20 mg/dia em insuficiência hepática, metabolizadores lentos de CYP2C19 ou uso de inibidor de CYP2C19. Por idade, 20 mg/dia acima de 65 anos (Città, Brasil) ou acima de 60 anos (Celexa, EUA).",

  perolasClinicas: [
    "Na bula brasileira de Città, acima de 65 anos usar metade da dose habitual. Em metabolizadores lentos de CYP2C19, começar com 10 mg/dia por duas semanas e ajustar conforme a resposta até 20 mg/dia.",
    "Evitar associação com outros medicamentos que prolongam o QT. Se a associação for indispensável após avaliação de risco e benefício, monitorar com ECG.",
    "Se houver risco de distúrbio eletrolítico relevante, dosar potássio e magnésio antes e periodicamente durante o tratamento. Corrigir hipocalemia ou hipomagnesemia antes de iniciar.",
  ],

  referencias: [
    "Cinco posologias adultas revisadas em 21/12/2026. Eurofarma, Città, bula profissional brasileira, seções 1, 4 e 8. https://eurofarma.com.br/produtos/bulas/healthcare/pt/bula-citalopram.pdf",
    "Celexa, bula dos EUA, seções 2 e 5.2. Limites por exposição e precauções relativas ao QT. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4259d9b1-de34-43a4-85a8-41dd214e9177",
    "TAG, série retrospectiva. https://pubmed.ncbi.nlm.nih.gov/11981350/",
    "Fobia social generalizada, estudo aberto. https://pubmed.ncbi.nlm.nih.gov/9574863/",
    "CANMAT 2023",
    "APA Practice Guideline",
    "NICE Guideline",
    "Stahl's Essential Psychopharmacology",
    "Maudsley Prescribing Guidelines",
    "FDA Drug Safety Communication (Citalopram & QT)",
  ],
};