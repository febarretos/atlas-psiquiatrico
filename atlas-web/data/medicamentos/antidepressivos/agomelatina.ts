import { Medicamento } from "../../types";

export const agomelatina: Medicamento = {
  id: "agomelatina",

  nome: "Agomelatina",

  nomeComercial: [
    "Valdoxan",
    "Agoxom",
  ],

  classe: "Antidepressivo",

  subclasse: "Agonista melatoninérgico / Antagonista 5-HT2C",

  mecanismo:
    "Agonista dos receptores melatoninérgicos MT1 e MT2 e antagonista dos receptores serotoninérgicos 5-HT2C. Promove ressincronização dos ritmos circadianos e aumenta indiretamente a liberação de dopamina e noradrenalina no córtex pré-frontal, sem inibir a recaptação de monoaminas.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Adultos de 18 a 74 anos, 25 mg ao deitar.",
      doseUsual: "Se não houver melhora após 2 semanas, considerar 50 mg ao deitar após avaliar o risco hepático e reiniciar o calendário de exames.",
      doseMaxima: "50 mg/dia em tomada única. Não usar a partir de 75 anos.",
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada",
      doseInicial: "Adultos de 18 a 64 anos, 25 mg ao deitar.",
      doseUsual: "Se não houver melhora após 4 semanas, considerar 50 mg ao deitar após avaliar o risco hepático e reiniciar o calendário de exames.",
      doseMaxima: "50 mg/dia em tomada única. Não usar a partir de 65 anos para TAG.",
    },
    {
      indicacao: "Depressão maior em adolescentes de 12 a 17 anos",
      doseInicial: "25 mg ao deitar, apenas em episódios moderados a graves sem resposta à psicoterapia isolada.",
      doseUsual: "25 mg/dia sempre em combinação com psicoterapia. Monitorar ideação e comportamento suicida.",
      doseMaxima: "25 mg/dia. Aumento para 50 mg restrito a adultos.",
    },
  ],

  meiaVida: "1–2 horas",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP1A2, com menor participação das CYP2C9 e CYP2C19.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno de Ansiedade Generalizada",
  ],

  contraIndicacoes: [
    "Insuficiência hepática",
    "Doença hepática ativa",
    "Elevação de transaminases superior a 3 vezes o limite superior da normalidade",
    "Menores de 12 anos",
    "Uso concomitante com inibidores potentes da CYP1A2, como fluvoxamina e ciprofloxacino",
    "Hipersensibilidade à agomelatina",
  ],

  vantagens: [
    "Baixa incidência de disfunção sexual",
    "Praticamente neutra em relação ao peso",
    "Melhora da qualidade do sono sem reduzir o sono REM",
    "Baixa incidência de sintomas de descontinuação",
    "Boa tolerabilidade geral",
  ],

  desvantagens: [
    "Necessidade de monitorização das transaminases",
    "Contraindicada em doença hepática",
    "Pouca disponibilidade em alguns países",
    "Menor experiência clínica que os ISRS",
  ],

  efeitosAdversos: [
    "Cefaleia",
    "Náusea",
    "Tontura",
    "Sonolência",
    "Elevação de transaminases",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "Fluvoxamina (inibidor potente da CYP1A2, associação contraindicada)",
    "Ciprofloxacino (inibidor potente da CYP1A2; associação contraindicada)",
    "Outros inibidores potentes da CYP1A2 (ex. enoxacino) — associação contraindicada",
    "Propranolol (inibidor moderado da CYP1A2 — aumenta a exposição à agomelatina; usar com cautela)",
    "Estrogênios/anticoncepcionais orais (inibidores moderados da CYP1A2 — podem aumentar a exposição à agomelatina em várias vezes)",
    "Álcool em quantidade significativa (potencializa o risco de hepatotoxicidade)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Baixa",

  sexual: "Baixa",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Muito baixo",

  gravidez:
    "Dados insuficientes para recomendar seu uso rotineiro durante a gestação.",

  gravidezCategoria: "cautela",

  lactacao:
    "Não recomendada durante a amamentação devido à escassez de dados.",

  lactacaoCategoria: "evitar",

  renal:
    "Geralmente não necessita ajuste de dose.",

  ajusteRenalNecessario: false,

  hepatica:
    "Contraindicada em insuficiência hepática ou doença hepática ativa.",

  observacoes:
    "Suspender imediatamente e avaliar com urgência se houver sinais de possível lesão hepática (urina escura, fezes claras, icterícia, dor no quadrante superior direito ou fadiga súbita inexplicável e persistente) ou se ALT ou AST ultrapassar 3 vezes o limite superior da normalidade.",

  perolasClinicas: [
    "Avaliar função hepática antes de iniciar. Não iniciar se ALT ou AST exceder 3 vezes o limite superior da normalidade.",
    "Repetir exames por volta de 3, 6, 12 e 24 semanas e depois conforme indicação clínica. A cada aumento de dose, repetir os exames e reiniciar esse calendário.",
    "Se houver elevação das transaminases, repetir exames em até 48 horas, sem adiar a suspensão quando indicada. Após suspensão por alteração hepática, acompanhar até normalização.",
  ],

  referencias: [
    "Servier Brasil. Valdoxan 25 mg, bula profissional, itens 1, 4, 5 e 8. https://servier.com.br/wp-content/uploads/sites/42/2025/12/25.12.05_BU_profissional_VALDOXAN_25MG_COM_REV.pdf",
  ],
};
