import { Medicamento } from "../../types";

export const venlafaxina: Medicamento = {
  id: "venlafaxina",

  nome: "Venlafaxina",

  nomeComercial: [
    "Efexor XR",
    "Venlift OD",
  ],

  classe: "Antidepressivo",

  subclasse: "ISRSN",

  mecanismo:
    "Inibidor da recaptação de serotonina e noradrenalina (ISRSN). Em doses baixas predomina o bloqueio da recaptação de serotonina; acima de aproximadamente 150 mg/dia aumenta significativamente a inibição da recaptação de noradrenalina.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "XR 75 mg/dia (Brasil). Para adaptação, a bula dos EUA admite 37,5 mg/dia por 4 a 7 dias antes de 75 mg/dia.",
      doseUsual: "75 mg/dia. Se necessário, aumentar em até 75 mg/dia por vez, com intervalo mínimo de 4 dias (EUA).",
      doseMaxima: "225 mg/dia (XR)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada",
      doseInicial: "XR 75 mg/dia (Brasil). Para adaptação, a bula dos EUA admite 37,5 mg/dia por 4 a 7 dias antes de 75 mg/dia.",
      doseUsual: "75 mg/dia. Se necessário, aumentar em até 75 mg/dia por vez, com intervalo mínimo de 4 dias (EUA).",
      doseMaxima: "225 mg/dia (XR)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "XR 37,5 mg/dia por 7 dias, depois 75 mg/dia",
      doseUsual: "75 mg/dia. Se necessário, aumentar em até 75 mg/dia por vez, com intervalo mínimo de 7 dias (EUA).",
      doseMaxima: "225 mg/dia (XR)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno de Ansiedade Social",
      doseInicial: "XR 75 mg/dia",
      doseUsual: "75 mg/dia. Não há evidência de benefício adicional com doses maiores.",
      doseMaxima: "75 mg/dia (máximo na bula dos EUA)",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno Obsessivo-Compulsivo",
      doseInicial: "Uso off-label. Sem dose inicial aprovada para TOC.",
      doseUsual: "Sem dose usual definida na bula. Um ensaio de 12 semanas comparou venlafaxina com paroxetina.",
      doseMaxima: "Sem máximo aprovado para TOC. Os 300 mg/dia do ensaio são um limite de pesquisa, não uma recomendação para XR.",
    },
  ],

  meiaVida:
    "5 horas (venlafaxina) e 11 horas (O-desmetilvenlafaxina)",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP2D6, formando o metabólito ativo O-desmetilvenlafaxina (ODV).",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno de Ansiedade Generalizada",
    "Transtorno do Pânico",
    "Transtorno de Ansiedade Social",
    "Transtorno Obsessivo-Compulsivo",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Hipersensibilidade à venlafaxina",
  ],

  vantagens: [
    "Excelente eficácia para depressão moderada a grave",
    "Muito eficaz para transtornos de ansiedade",
    "Efeito noradrenérgico em doses maiores",
    "Boa evidência em dor neuropática e fibromialgia (off-label)",
    "Pode melhorar energia e sintomas cognitivos em alguns pacientes",
  ],

  desvantagens: [
    "Síndrome de descontinuação frequente",
    "Pode elevar a pressão arterial de forma dose-dependente",
    "Náusea no início do tratamento",
    "Disfunção sexual",
    "Pode aumentar ansiedade nas primeiras semanas",
  ],

  efeitosAdversos: [
    "Náusea",
    "Sudorese",
    "Insônia",
    "Constipação",
    "Boca seca",
    "Disfunção sexual",
    "Hipertensão dose-dependente",
    "Tontura",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Linezolida",
    "Tramadol",
    "Lítio",
    "Anticoagulantes",
    "Outros medicamentos serotoninérgicos",
    "Inibidores potentes da CYP2D6 (ex. paroxetina, fluoxetina, bupropiona, quinidina) — reduzem a conversão para o metabólito ativo (ODV) e aumentam os níveis de venlafaxina",
    "AINEs e AAS (aumentam o risco de sangramento)",
    "Triptanos (risco de síndrome serotoninérgica)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Baixa",

  sexual: "Alta",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Muito alto",

  gravidez:
    "Pode ser utilizada quando os benefícios superam os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Passa para o leite materno em pequenas quantidades. Avaliar individualmente riscos e benefícios.",

  lactacaoCategoria: "cautela",

  renal:
    "Efexor XR (Brasil). Para TFG de 10 a 70 mL/min, reduzir a dose diária total em 25% a 50%. Em hemodiálise, reduzir em até 50%. Individualizar o ajuste.",

  ajusteRenalNecessario: true,

  hepatica:
    "Efexor XR (Brasil). Na insuficiência hepática leve a moderada, reduzir a dose diária total em até 50%. Alguns pacientes podem exigir redução maior.",

  observacoes:
    "Esquemas de bula para adultos com cápsulas de liberação prolongada (XR). Administrar uma vez ao dia com alimento, aproximadamente no mesmo horário. Controlar hipertensão preexistente antes de iniciar e monitorar a pressão arterial regularmente durante o tratamento.",

  perolasClinicas: [
    "Ao suspender, reduzir a dose gradualmente. Individualizar o ritmo conforme a dose, a duração do tratamento e os sintomas de retirada. Alguns pacientes precisam de vários meses ou mais.",
    "Para Efexor XR, engolir a cápsula inteira ou abrir e colocar todo o conteúdo em uma colher de purê de maçã. Engolir imediatamente sem mastigar e beber um copo de água. Não fracionar o conteúdo.",
  ],

  referencias: [
    "Cinco posologias adultas revisadas em 22/12/2026. Viatris, Efexor XR, bula profissional brasileira, seções 5 e 8. https://www.viatris.com.br/-/media/project/common/viatriscombr/pdf/leaflets_legacy_myl_brazil/efexor-xr_bula_profissional.pdf",
    "Venlafaxina de liberação prolongada, bula dos EUA, seções 2.1 a 2.4 e 5.3. https://labeling.pfizer.com/ShowLabeling.aspx?id=612",
    "TOC, ensaio randomizado com comparador ativo, Denys et al. https://pubmed.ncbi.nlm.nih.gov/14624187/",
    "CANMAT 2023",
    "APA Practice Guideline",
    "NICE Guideline",
    "Stahl's Essential Psychopharmacology",
    "Maudsley Prescribing Guidelines",
  ],
};