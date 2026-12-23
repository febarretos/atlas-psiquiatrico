import { Medicamento } from "../../types";

export const duloxetina: Medicamento = {
  id: "duloxetina",

  nome: "Duloxetina",

  nomeComercial: [
    "Cymbalta",
    "Velija",
  ],

  classe: "Antidepressivo",

  subclasse: "ISRSN",

  mecanismo:
    "Inibidor da recaptação de serotonina e noradrenalina (ISRSN). Atua de forma equilibrada sobre ambos os neurotransmissores em doses terapêuticas, além de apresentar eficácia em síndromes dolorosas crônicas.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "40 mg/dia (20 mg duas vezes ao dia) ou 60 mg/dia (uma tomada ou duas de 30 mg). Para adaptação, pode-se iniciar com 30 mg/dia por 1 semana.",
      doseUsual: "60 mg/dia",
      doseMaxima: "120 mg/dia (adultos, EUA)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada",
      doseInicial: "Abaixo de 65 anos, 60 mg/dia ou 30 mg/dia por 1 semana para adaptação. A partir de 65 anos, 30 mg/dia por 2 semanas antes de considerar 60 mg/dia.",
      doseUsual: "60 mg/dia. Se necessário, aumentar em passos de 30 mg/dia.",
      doseMaxima: "120 mg/dia (adultos, EUA)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Dor Neuropática Diabética",
      doseInicial: "60 mg uma vez ao dia. Considerar início com dose menor se houver preocupação com tolerabilidade.",
      doseUsual: "60 mg/dia",
      doseMaxima: "60 mg/dia (adultos, EUA)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Fibromialgia",
      doseInicial: "30 mg uma vez ao dia por 1 semana.",
      doseUsual: "60 mg/dia",
      doseMaxima: "60 mg/dia (adultos, EUA)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Dor Musculoesquelética Crônica",
      doseInicial: "30 mg uma vez ao dia por 1 semana.",
      doseUsual: "60 mg/dia",
      doseMaxima: "60 mg/dia (adultos, EUA)",
      nivelEvidencia: 4,
    },
  ],

  meiaVida: "12 horas",

  metabolizacao:
    "Metabolização hepática principalmente pelas enzimas CYP1A2 e CYP2D6.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno de Ansiedade Generalizada",
    "Dor Neuropática Diabética",
    "Fibromialgia",
    "Dor Musculoesquelética Crônica",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Doença hepática grave",
    "Insuficiência renal grave (ClCr <30 mL/min)",
    "Hipersensibilidade à duloxetina",
  ],

  vantagens: [
    "Excelente eficácia para depressão e ansiedade",
    "Benefício adicional em síndromes dolorosas",
    "Boa opção para pacientes com dor crônica associada",
    "Baixo risco de prolongamento do QT",
    "Perfil pouco sedativo",
  ],

  desvantagens: [
    "Náusea frequente no início do tratamento",
    "Pode aumentar pressão arterial",
    "Disfunção sexual",
    "Síndrome de descontinuação quando suspensa abruptamente",
  ],

  efeitosAdversos: [
    "Náusea",
    "Boca seca",
    "Constipação",
    "Sudorese",
    "Insônia",
    "Tontura",
    "Disfunção sexual",
    "Redução do apetite",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Linezolida",
    "Tramadol",
    "Lítio",
    "Anticoagulantes",
    "Fluvoxamina (inibidor potente da CYP1A2 — aumenta a AUC da duloxetina em cerca de 460%; associação a evitar)",
    "Ciprofloxacino (inibidor potente da CYP1A2 — pode aumentar significativamente os níveis de duloxetina; associação a evitar)",
    "Outros inibidores potentes da CYP1A2 (ex. enoxacino)",
    "AINEs e AAS (aumentam o risco de sangramento)",
    "Substratos da CYP2D6 (ex. tamoxifeno, antidepressivos tricíclicos, alguns antipsicóticos, metoprolol) — duloxetina é inibidora moderada da CYP2D6",
    "Triptanos (risco de síndrome serotoninérgica)",
  ],

  ganhoPeso: "Moderado",

  sedacao: "Baixa",

  sexual: "Moderada",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Alto",

  gravidez:
    "Pode ser utilizada quando os benefícios superam os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Dados limitados. Avaliar individualmente riscos e benefícios.",

  lactacaoCategoria: "cautela",

  renal:
    "Contraindicada em insuficiência renal grave (clearance de creatinina inferior a 30 mL/min).",

  ajusteRenalNecessario: true,

  hepatica:
    "Evitar em pacientes com doença hepática crônica ou insuficiência hepática.",

  observacoes:
    "Posologias para adultos segundo a bula dos EUA. Nas três indicações de dor, doses acima de 60 mg/dia têm pior tolerabilidade sem benefício adicional demonstrado. Em depressão e TAG abaixo de 65 anos, 120 mg/dia é o limite, sem vantagem demonstrada sobre 60 mg/dia. Em idosos com TAG, individualizar após avaliar a resposta a 60 mg/dia.",

  perolasClinicas: [
    "As cápsulas são de liberação entérica e não devem ser abertas, mastigadas ou trituradas — isso destrói o revestimento protetor da mucosa gástrica e aumenta muito a degradação/irritação, sendo motivo comum de intolerância gástrica evitável.",
    "É uma opção particularmente atraente em pacientes com síndrome dolorosa crônica associada a depressão (ex. lombalgia crônica, osteoartrite, fibromialgia) por tratar ambas as condições com um único fármaco, reduzindo polifarmácia.",
    "Descontinuação abrupta causa síndrome de retirada proeminente (tontura, parestesias, irritabilidade) mesmo após poucas semanas de uso — reduzir gradualmente, inclusive ao trocar de classe.",
    "Hepatotoxicidade é rara mas descrita; evitar associação com uso pesado de álcool e monitorar função hepática se houver fatores de risco.",
  ],

  referencias: [
    "DailyMed. Duloxetina de liberação retardada, EUA, seções 2.2 a 2.6 e 14. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e428429e-e1ea-40e1-870f-134533dc3aa1",
    "CANMAT 2023",
    "APA Practice Guideline",
    "NICE Guideline",
    "Stahl's Essential Psychopharmacology",
    "Maudsley Prescribing Guidelines",
  ],
};