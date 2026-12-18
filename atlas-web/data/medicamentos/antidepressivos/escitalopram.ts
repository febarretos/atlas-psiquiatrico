import { Medicamento } from "../../types";

export const escitalopram: Medicamento = {
  id: "escitalopram",

  nome: "Escitalopram",

  nomeComercial: [
    "Lexapro",
    "Reconter",
    "Espran",
  ],

  classe: "Antidepressivo",

  subclasse: "ISRS",

  mecanismo:
    "Inibidor seletivo da recaptação de serotonina (ISRS), enantiômero S do citalopram, altamente seletivo para o transportador de serotonina (SERT), aumentando a disponibilidade de serotonina na fenda sináptica.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "10 mg/dia",
      doseUsual: "10–20 mg/dia",
      doseMaxima: "20 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada",
      doseInicial: "10 mg/dia",
      doseUsual: "10–20 mg/dia",
      doseMaxima: "20 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "5 mg/dia na primeira semana",
      doseUsual: "10–20 mg/dia",
      doseMaxima: "20 mg/dia",
      nivelEvidencia: 4,
    },
    {
      indicacao: "Transtorno Obsessivo-Compulsivo",
      doseInicial: "10 mg/dia",
      doseUsual: "10 mg/dia (ajustável para 5–20 mg/dia)",
      doseMaxima: "20 mg/dia",
      nivelEvidencia: 4,
    },
    {
      indicacao: "Fobia Social",
      doseInicial: "10 mg/dia",
      doseUsual: "10 mg/dia (ajustável para 5–20 mg/dia)",
      doseMaxima: "20 mg/dia",
      nivelEvidencia: 4,
    },
  ],

  meiaVida: "27–32 horas",

  metabolizacao:
    "Metabolização hepática principalmente pelas enzimas CYP2C19, CYP2D6 e CYP3A4.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno de Ansiedade Generalizada",
    "Transtorno do Pânico",
    "Transtorno Obsessivo-Compulsivo",
    "Fobia Social",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Uso concomitante com pimozida",
    "Hipersensibilidade ao escitalopram",
  ],

  vantagens: [
    "Excelente tolerabilidade",
    "Elevada seletividade para o transportador de serotonina",
    "Poucas interações medicamentosas",
    "Muito eficaz para transtornos de ansiedade",
    "Baixa incidência de efeitos anticolinérgicos",
    "Titulação simples",
  ],

  desvantagens: [
    "Disfunção sexual",
    "Prolongamento do QT dependente da dose, inclusive dentro da faixa terapêutica",
    "Náusea nas primeiras semanas",
    "Pode causar ansiedade transitória no início do tratamento",
  ],

  efeitosAdversos: [
    "Náusea",
    "Cefaleia",
    "Insônia",
    "Sonolência",
    "Sudorese",
    "Disfunção sexual",
    "Tontura",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Linezolida",
    "Tramadol",
    "Lítio",
    "Outros medicamentos que prolongam o intervalo QT",
    "Pimozida (contraindicada — risco aditivo de prolongamento do QT)",
    "Omeprazol e outros inibidores da CYP2C19 — aumentam os níveis séricos de escitalopram; considerar não exceder 10 mg/dia em uso concomitante",
    "AINEs e AAS (aumentam o risco de sangramento)",
    "Varfarina e outros anticoagulantes (aumentam o risco de sangramento)",
  ],

  ganhoPeso: "Moderado",

  sedacao: "Baixa",

  sexual: "Moderada",

  qt: "Moderado",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Pode ser utilizado durante a gestação quando os benefícios superam os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Compatível com amamentação em muitos casos, embora a sertralina costume ser a primeira escolha.",

  lactacaoCategoria: "compativel",

  renal:
    "Sem ajuste de rotina na disfunção leve a moderada. Cautela se o clearance de creatinina for inferior a 30 mL/min.",

  ajusteRenalNecessario: false,

  hepatica:
    "Na disfunção leve ou moderada, iniciar com 5 mg/dia por duas semanas. Conforme a resposta, aumentar para 10 mg/dia. Na disfunção grave, titular com cautela adicional.",

  observacoes:
    "Considerado um dos antidepressivos mais bem tolerados da prática clínica. É frequentemente utilizado como primeira linha para depressão e transtornos de ansiedade devido à combinação de elevada eficácia, boa tolerabilidade e baixo potencial de interações medicamentosas. Deve-se observar o risco de prolongamento do intervalo QT em doses mais elevadas.",

  perolasClinicas: [
    "As doses da tabela se referem a adultos sem necessidade de ajuste. Acima de 65 anos, considerar 5 mg/dia inicialmente e até 10 mg/dia conforme resposta.",
    "No transtorno do pânico, usar 5 mg/dia na primeira semana e depois 10 mg/dia. A titulação inicial reduz o risco de piora transitória da ansiedade.",
    "Em metabolizadores lentos de CYP2C19, iniciar com 5 mg/dia por duas semanas e considerar 10 mg/dia conforme resposta.",
    "O risco de prolongamento do QT aumenta com a dose. Verificar fatores de risco cardíacos, distúrbios eletrolíticos e medicamentos concomitantes.",
  ],

  referencias: [
    "Posologia adulta revisada em 18/12/2026. Teuto, oxalato de escitalopram, bula profissional brasileira, seção 8. https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Oxalato-de-Escitalopram-Teuto-Profissional-Consulta-Remedios.pdf",
    "Segurança cardíaca. Escitalopram 10 mg, SmPC, seção 4.4. https://www.medicines.org.uk/emc/product/102179/smpc",
    "CANMAT 2023",
    "APA Practice Guideline",
    "NICE Guideline",
    "Stahl's Essential Psychopharmacology",
    "Maudsley Prescribing Guidelines",
  ],
};