import { Medicamento } from "../../types";

export const imipramina: Medicamento = {
  id: "imipramina",

  nome: "Imipramina",

  nomeComercial: [
    "Imipra",
    "Depramina",
    "Praminan",
    "Uni Imiprax",
  ],

  classe: "Antidepressivo",

  subclasse: "Antidepressivo Tricíclico (TCA)",

  mecanismo:
    "Antidepressivo tricíclico que inibe a recaptação de noradrenalina e serotonina, com discreto predomínio do efeito noradrenérgico. Também apresenta antagonismo dos receptores muscarínicos, histamínicos H1 e α1-adrenérgicos, responsáveis por seus efeitos anticolinérgicos, sedativos e cardiovasculares.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Adultos não idosos. Ambulatório, 25 mg de uma a três vezes ao dia. Internação, 25 mg três vezes ao dia.",
      doseUsual: "Ambulatório, aumentar gradualmente até 150–200 mg/dia, com manutenção de 50–100 mg/dia após melhora. Internação, aumentar em 25 mg/dia até 200 mg/dia, com manutenção geralmente de 100 mg/dia.",
      doseMaxima: "200 mg/dia no ambulatório. Até 300 mg/dia em casos graves com internação.",
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "10 mg/dia em adultos. Usar apresentação adequada à dose.",
      doseUsual: "75–150 mg/dia em adultos não idosos, com aumento gradual conforme tolerância e resposta.",
      doseMaxima: "200 mg/dia em adultos não idosos.",
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada (off-label)",
      doseInicial: "Sem dose inicial aprovada para TAG na bula de Imipra.",
      doseUsual: "Em ensaio de 8 semanas, a média das doses máximas individuais foi 143 mg/dia. Esse resultado não define uma dose-alvo.",
      doseMaxima: "Não estabelecida para TAG.",
    },
    {
      indicacao: "Enurese noturna (acima de 5 anos)",
      doseInicial: "Primeira semana, acima de 5 até 8 anos, 25 mg/dia. De 9 a 12 anos, 25–50 mg/dia. Acima de 12 anos, 25–75 mg/dia. Considerar peso e iniciar pela dose menor.",
      doseUsual: "Referência de 1,7 mg/kg/dia, respeitando o limite etário. Em geral, dose única após o jantar. Usar apenas se as alternativas forem inadequadas e após excluir causas orgânicas.",
      doseMaxima: "Acima de 5 até 8 anos, 30 mg/dia. De 9 a 12 anos, 50 mg/dia. Acima de 12 anos, 80 mg/dia. Limites da bula brasileira de Imipra, não doses-alvo.",
    },
  ],

  meiaVida: "8–20 horas",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP2D6 e CYP2C19, formando desipramina, seu principal metabólito ativo.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno do Pânico",
    "Transtorno de Ansiedade Generalizada (off-label)",
    "Enurese noturna (acima de 5 anos)",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Infarto agudo do miocárdio recente",
    "Arritmias cardíacas importantes",
    "Glaucoma de ângulo fechado",
    "Retenção urinária",
    "Hipersensibilidade à imipramina",
  ],

  vantagens: [
    "Alta eficácia antidepressiva",
    "Boa evidência para transtorno do pânico",
    "Pode ser útil em pacientes com ansiedade importante",
    "Tratamento tradicional da enurese noturna",
  ],

  desvantagens: [
    "Importante efeito anticolinérgico",
    "Sedação",
    "Hipotensão ortostática",
    "Ganho de peso",
    "Maior risco em overdose",
  ],

  efeitosAdversos: [
    "Boca seca",
    "Constipação",
    "Visão borrada",
    "Retenção urinária",
    "Sonolência",
    "Hipotensão ortostática",
    "Taquicardia",
    "Sudorese",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Alta",

  interacoes: [
    "IMAO",
    "Fluoxetina",
    "Paroxetina",
    "Álcool",
    "Benzodiazepínicos",
    "Outros medicamentos que prolongam QT",
    "Cimetidina, quinidina, terbinafina e bupropiona (inibidores potentes da CYP2D6 — aumentam níveis séricos e risco de toxicidade/cardiotoxicidade)",
    "Clonidina (a imipramina pode reduzir/reverter seu efeito anti-hipertensivo)",
    "Varfarina (pode aumentar os níveis do anticoagulante e o risco de sangramento)",
    "Simpatomiméticos, incluindo anestésicos locais com vasoconstritor — adrenalina/noradrenalina (risco de efeitos cardiovasculares exagerados/arritmias)",
    "Antipsicóticos e outros anticolinérgicos (efeito aditivo anticolinérgico, sedativo e de prolongamento de QT)",
  ],

  ganhoPeso: "Alto",

  sedacao: "Alta",

  sexual: "Moderada",

  qt: "Alto",

  hipotensaoOrtostatica: "Alto",

  riscoConvulsivo: "Alto",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Pode ser utilizada quando os benefícios superarem os riscos. Existe experiência clínica relativamente extensa durante a gestação.",

  gravidezCategoria: "cautela",

  lactacao:
    "Pequenas quantidades são excretadas no leite materno. Geralmente compatível com a amamentação, mediante acompanhamento clínico.",

  lactacaoCategoria: "compativel",

  renal:
    "Geralmente não necessita ajuste de dose.",

  ajusteRenalNecessario: false,

  hepatica:
    "Iniciar com doses menores e titular lentamente em pacientes com insuficiência hepática.",

  observacoes:
    "Em idosos, a bula orienta iniciar com 10 mg/dia e aumentar com cautela até 30–50 mg/dia em cerca de 10 dias. O comprimido revestido de Imipra 25 mg não deve ser partido. Conferir a apresentação necessária para a dose prescrita.",

  perolasClinicas: [
    "Na enurese, após resposta satisfatória, manter por 1 a 3 meses e reduzir gradualmente para a dose de manutenção.",
    "No pânico, a ansiedade pode piorar transitoriamente no início do tratamento.",
  ],

  referencias: [
    "Cristália. Imipra 25 mg, bula profissional brasileira, itens 1, 5 e 8. https://www.cristalia.com.br/index.php/produto/109/bula-profissional",
    "Rickels et al. Ensaio controlado em TAG. https://pubmed.ncbi.nlm.nih.gov/8215814/",
  ],
};
