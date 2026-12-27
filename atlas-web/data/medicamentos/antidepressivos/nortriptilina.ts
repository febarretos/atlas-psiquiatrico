import { Medicamento } from "../../types";

export const nortriptilina: Medicamento = {
  id: "nortriptilina",

  nome: "Nortriptilina",

  nomeComercial: [
    "Pamelor",
    "Nortry",
    "Nortrip",
  ],

  classe: "Antidepressivo",

  subclasse: "Antidepressivo Tricíclico (TCA)",

  mecanismo:
    "Inibidor da recaptação de noradrenalina e, em menor intensidade, de serotonina. Apresenta menor antagonismo dos receptores muscarínicos, histamínicos H1 e α1-adrenérgicos quando comparada à amitriptilina, resultando em melhor tolerabilidade.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Iniciar com dose baixa e aumentar gradualmente conforme resposta e tolerabilidade.",
      doseUsual: "Adultos, 25 mg três ou quatro vezes ao dia. Em idosos, 30–50 mg no total por dia.",
      doseMaxima: "150 mg/dia em adultos. Acima de 100 mg/dia, monitorar a concentração plasmática e mantê-la entre 50 e 150 ng/mL.",
    },
    {
      indicacao: "Dor neuropática (off-label)",
      doseInicial: "Sem dose inicial aprovada para esta indicação na bula brasileira de Pamelor.",
      doseUsual: "O PAIN-CONTRoLS estudou uma dose-alvo de 75 mg/dia em polineuropatia sensitiva criptogênica dolorosa. Esse alvo não se aplica automaticamente a outras neuropatias.",
      doseMaxima: "Não estabelecida para esta indicação na bula de Pamelor.",
    },
    {
      indicacao: "Fibromialgia (off-label)",
      doseInicial: "Sem dose inicial aprovada para esta indicação na bula brasileira de Pamelor.",
      doseUsual: "Em ensaio de 8 semanas, 25 mg ao deitar não demonstraram superioridade sobre placebo.",
      doseMaxima: "Não estabelecida para esta indicação na bula de Pamelor.",
    },
    {
      indicacao: "Profilaxia da enxaqueca (off-label)",
      doseInicial: "Sem dose inicial aprovada para esta indicação na bula brasileira de Pamelor.",
      doseUsual: "Em ensaio de baixa dose, a monoterapia com 20 mg/dia não demonstrou eficácia preventiva.",
      doseMaxima: "Não estabelecida para esta indicação na bula de Pamelor.",
    },
  ],

  meiaVida: "18–44 horas",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP2D6. É o principal metabólito ativo da amitriptilina.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Dor neuropática (off-label)",
    "Fibromialgia (off-label)",
    "Profilaxia da enxaqueca (off-label)",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Infarto agudo do miocárdio recente",
    "Arritmias cardíacas significativas",
    "Glaucoma de ângulo fechado",
    "Hipersensibilidade à nortriptilina",
  ],

  vantagens: [
    "Menor sedação que a amitriptilina",
    "Menor efeito anticolinérgico",
    "Menor risco de hipotensão ortostática",
  ],

  desvantagens: [
    "Ainda apresenta efeitos anticolinérgicos",
    "Pode prolongar o intervalo QT",
    "Maior risco em overdose que ISRS/IRSN",
    "Necessidade de titulação gradual",
  ],

  efeitosAdversos: [
    "Boca seca",
    "Constipação",
    "Sonolência",
    "Tontura",
    "Hipotensão ortostática",
    "Taquicardia",
    "Sudorese",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Moderada",

  interacoes: [
    "IMAO",
    "Fluoxetina",
    "Paroxetina",
    "Quinidina",
    "Álcool",
    "Outros medicamentos que prolongam QT",
    "Cimetidina, terbinafina e bupropiona (outros inibidores potentes da CYP2D6 — aumentam níveis séricos e risco de toxicidade)",
    "Clonidina (a nortriptilina pode reduzir/reverter seu efeito anti-hipertensivo)",
    "Varfarina (pode aumentar os níveis do anticoagulante e o risco de sangramento)",
    "Simpatomiméticos, incluindo anestésicos locais com vasoconstritor — adrenalina/noradrenalina (risco de efeitos cardiovasculares exagerados/arritmias)",
  ],

  ganhoPeso: "Moderado",

  sedacao: "Moderada",

  sexual: "Moderada",

  qt: "Moderado",

  hipotensaoOrtostatica: "Moderado",

  riscoConvulsivo: "Moderado",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Pode ser utilizada quando os benefícios superarem os riscos. Existe experiência clínica relativamente extensa com tricíclicos durante a gestação.",

  gravidezCategoria: "cautela",

  lactacao:
    "Compatível com a amamentação em muitos casos, devido à baixa concentração no leite materno. Recomenda-se acompanhamento clínico.",

  lactacaoCategoria: "compativel",

  renal:
    "Geralmente não necessita ajuste de dose.",

  ajusteRenalNecessario: false,

  hepatica:
    "Iniciar com doses menores e titular lentamente em pacientes com insuficiência hepática.",

  observacoes:
    "A bula brasileira do Pamelor indica o medicamento para sintomas depressivos. Para os usos off-label, as doses descritas são as dos estudos citados. Não extrapolar o limite antidepressivo para essas indicações.",

  perolasClinicas: [
    "Distinguir a dose diária em mg da concentração plasmática em ng/mL. Em idosos, iniciar com doses baixas e acompanhar a tolerabilidade.",
  ],

  referencias: [
    "Cellera. Pamelor, bula profissional brasileira. https://www.cellerafarma.com.br/wp-content/uploads/2019/04/Pamelor_bula-profissional-de-saude-1.pdf",
    "Dor neuropática, PAIN-CONTRoLS. https://jamanetwork.com/journals/jamaneurology/fullarticle/2769608",
    "Fibromialgia. https://pubmed.ncbi.nlm.nih.gov/11791642/",
    "Prevenção da enxaqueca. https://pubmed.ncbi.nlm.nih.gov/20069203/",
  ],
};
