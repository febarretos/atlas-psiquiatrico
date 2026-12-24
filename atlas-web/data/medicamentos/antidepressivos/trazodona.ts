import { Medicamento } from "../../types";

export const trazodona: Medicamento = {
  id: "trazodona",

  nome: "Trazodona",

  nomeComercial: [
    "Donaren",
    "Donaren Retard",
    "Loredon",
  ],

  classe: "Antidepressivo",

  subclasse: "SARI",

  mecanismo:
    "Antagonista e inibidor da recaptação de serotonina (SARI). Atua bloqueando receptores 5-HT2A e 5-HT2C, inibindo moderadamente a recaptação de serotonina e antagonizando receptores H1 e α1-adrenérgicos, o que explica seu efeito sedativo.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Adultos. Donaren convencional 50–150 mg/dia ao deitar ou em duas tomadas. Donaren Retard 75–150 mg à noite.",
      doseUsual: "Convencional: se necessário e tolerado, aumentar 50 mg/dia a cada 3 ou 4 dias. Retard: 75–150 mg à noite, com possibilidade de aumento para 150 mg a cada 12 horas.",
      doseMaxima: "Convencional em doses divididas: geralmente até 400 mg/dia no ambulatório e até 600 mg/dia em depressão grave com internação. Retard: 300 mg/dia em duas tomadas.",
    },
    {
      indicacao: "Insônia (off-label)",
      doseInicial: "Sem dose inicial aprovada para insônia.",
      doseUsual: "Ensaio com 16 participantes avaliou 50 mg 30 minutos antes de deitar por 7 dias. Não estabelece esquema de uso crônico.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada (off-label)",
      doseInicial: "Sem dose inicial aprovada para TAG.",
      doseUsual: "Em ensaio controlado, a média das doses máximas individuais foi 255 mg/dia. Esse valor não define uma dose-alvo.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
    {
      indicacao: "Transtorno do Pânico (off-label)",
      doseInicial: "Sem dose inicial aprovada para pânico.",
      doseUsual: "Ensaio comparativo encontrou baixa tolerabilidade e não demonstrou eficácia. Sem esquema recomendado nesta revisão.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
  ],

  meiaVida: "6–12 horas",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP3A4.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Insônia (off-label)",
    "Transtornos de ansiedade (off-label)",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Hipersensibilidade à trazodona",
    "Infarto agudo do miocárdio recente (cautela)",
  ],

  vantagens: [
    "Excelente opção para depressão com insônia",
    "Baixa incidência de disfunção sexual",
    "Pouco ganho de peso",
    "Pode reduzir ansiedade noturna",
    "Frequentemente utilizada como adjuvante aos ISRS",
  ],

  desvantagens: [
    "Sedação importante",
    "Hipotensão ortostática",
    "Sonolência diurna",
    "Risco raro de priapismo",
  ],

  efeitosAdversos: [
    "Sonolência",
    "Tontura",
    "Hipotensão ortostática",
    "Boca seca",
    "Cefaleia",
    "Náusea",
    "Priapismo (raro)",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Baixa",

  interacoes: [
    "IMAO",
    "Álcool",
    "Benzodiazepínicos",
    "Outros depressores do SNC",
    "Inibidores da CYP3A4",
    "Tramadol",
    "Linezolida",
    "Indutores da CYP3A4, como carbamazepina, fenitoína e rifampicina (reduzem substancialmente os níveis séricos de trazodona)",
    "Digoxina (a trazodona pode aumentar os níveis séricos de digoxina)",
    "Fenitoína (relatos de aumento dos níveis séricos de fenitoína com uso concomitante)",
    "Varfarina (monitorar tempo de protrombina/INR, que pode se alterar para mais ou para menos)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Alta",

  sexual: "Muito baixa",

  qt: "Moderado",

  hipotensaoOrtostatica: "Alto",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Baixo",

  gravidez:
    "Pode ser utilizada quando os benefícios superam os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Dados limitados sugerem baixa exposição do lactente. Avaliar individualmente.",

  lactacaoCategoria: "cautela",

  renal:
    "Utilizar com cautela na insuficiência renal grave.",

  ajusteRenalNecessario: false,

  hepatica:
    "Iniciar com doses menores em insuficiência hepática.",

  observacoes:
    "Os esquemas de depressão seguem as bulas brasileiras de Donaren e Donaren Retard para adultos. Conferir a apresentação antes de titular. Ansiedade associada à depressão e TAG isolado são situações distintas.",

  perolasClinicas: [
    "Em caso de ereção prolongada, suspender a trazodona e procurar atendimento de urgência.",
    "Evitar interrupção abrupta de rotina pelo risco de ansiedade, agitação e alterações do sono.",
  ],

  referencias: [
    "Apsen. Donaren, bula digital. https://produtos.apsen.com.br/donaren",
    "Apsen. Donaren Retard, bula digital. https://produtos.apsen.com.br/donaren-retard",
    "Insônia. https://pubmed.ncbi.nlm.nih.gov/21623982/",
    "TAG. https://pubmed.ncbi.nlm.nih.gov/8215814/",
    "Pânico. https://pubmed.ncbi.nlm.nih.gov/3536889/",
  ],
};
