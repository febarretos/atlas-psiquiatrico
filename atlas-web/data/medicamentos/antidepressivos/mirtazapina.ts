import { Medicamento } from "../../types";

export const mirtazapina: Medicamento = {
  id: "mirtazapina",

  nome: "Mirtazapina",

  nomeComercial: [
    "Remeron",
    "Menelat",
  ],

  classe: "Antidepressivo",

  subclasse: "NaSSA",

  mecanismo:
    "Antidepressivo noradrenérgico e serotoninérgico específico (NaSSA). Antagoniza receptores α2-adrenérgicos pré-sinápticos, aumentando a liberação de noradrenalina e serotonina. Também bloqueia receptores 5-HT2, 5-HT3 e H1.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "15 ou 30 mg/dia em adultos, preferencialmente ao deitar.",
      doseUsual: "15–45 mg/dia. Avaliar a resposta em 2 a 4 semanas antes de considerar aumento.",
      doseMaxima: "45 mg/dia",
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada",
      doseInicial: "Uso off-label no Brasil, sem dose inicial aprovada.",
      doseUsual: "Estudo aberto de 12 semanas com dose fixa de 30 mg/dia. Dado de pesquisa, sem esquema padrão aprovado.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "Uso off-label no Brasil, sem dose inicial aprovada.",
      doseUsual: "Ensaio comparativo com fluoxetina. Média final de 18,3 mg/dia entre os participantes que concluíram o estudo. Dado de pesquisa, sem esquema padrão aprovado.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
    {
      indicacao: "Transtorno Obsessivo-Compulsivo",
      doseInicial: "Uso off-label no Brasil, sem dose inicial aprovada.",
      doseUsual: "Estudo de adição à sertralina após resposta insuficiente. Média de 39,56 mg/dia de mirtazapina. Dado de pesquisa, sem esquema padrão aprovado.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
    {
      indicacao: "Insônia associada à depressão",
      doseInicial: "Se o alvo for depressão maior, seguir a posologia do antidepressivo.",
      doseUsual: "Estudo piloto aberto em depressão avaliou o sono com 15 mg à noite na primeira semana e 30 mg na segunda. Não define dose hipnótica.",
      doseMaxima: "Sem máximo aprovado específico para insônia.",
    },
  ],

  meiaVida: "20–40 horas",

  metabolizacao:
    "Metabolização hepática pelas enzimas CYP1A2, CYP2D6 e CYP3A4.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno de Ansiedade Generalizada (off-label)",
    "Transtorno do Pânico (off-label)",
    "Transtorno Obsessivo-Compulsivo (off-label)",
    "Insônia associada à depressão (sintoma)",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO ou intervalo inferior a duas semanas na troca em qualquer direção",
    "Hipersensibilidade à mirtazapina",
  ],

  vantagens: [
    "Baixa incidência de disfunção sexual",
    "Melhora do sono",
    "Melhora do apetite",
    "Boa opção em pacientes com perda de peso",
    "Poucas interações medicamentosas",
  ],

  desvantagens: [
    "Sedação importante",
    "Ganho de peso",
    "Aumento do apetite",
    "Sonolência diurna em alguns pacientes",
  ],

  efeitosAdversos: [
    "Sonolência",
    "Aumento do apetite",
    "Ganho de peso",
    "Boca seca",
    "Constipação",
    "Tontura",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Baixa",

  interacoes: [
    "IMAO",
    "Álcool",
    "Benzodiazepínicos",
    "Outros depressores do SNC",
    "Tramadol",
    "Linezolida",
    "Inibidores potentes da CYP3A4 (cetoconazol, itraconazol, inibidores de protease, eritromicina — aumentam os níveis séricos de mirtazapina)",
    "Indutores potentes da CYP3A4 (carbamazepina, fenitoína, rifampicina — reduzem os níveis séricos de mirtazapina)",
    "Varfarina (pode potencializar o efeito hipoprotrombinêmico, aumentando o INR e o risco de sangramento)",
  ],

  ganhoPeso: "Alto",

  sedacao: "Alta",

  sexual: "Muito baixa",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Baixo",

  gravidez:
    "Pode ser utilizada quando os benefícios superam os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Dados sugerem baixa passagem para o leite materno. Avaliar individualmente.",

  lactacaoCategoria: "cautela",

  renal:
    "Considerar redução da dose em insuficiência renal moderada a grave.",

  ajusteRenalNecessario: true,

  hepatica:
    "Iniciar com doses menores e titular lentamente.",

  observacoes:
    "A indicação aprovada no Brasil é depressão maior. As doses dos estudos em outras condições não devem ser usadas como metas de titulação.",

  perolasClinicas: [
    "Avaliar sonolência diurna, apetite e peso durante o tratamento. Não presumir que aumentar a dose reduzirá a sedação.",
    "Agranulocitose é rara mas descrita; não requer monitorização hematológica rotineira como a clozapina, mas deve ser investigada se houver febre, faringite ou sinais de infecção inexplicados no início do tratamento.",
  ],

  referencias: [
    "Organon Brasil. Remeron SolTab, bula profissional, itens 1, 4, 6 e 8. https://www.organon.com/brazil/wp-content/uploads/sites/33/2023/06/remeron_soltab_bula_profissional.pdf",
    "TAG. https://pubmed.ncbi.nlm.nih.gov/16166185/",
    "Pânico. https://pubmed.ncbi.nlm.nih.gov/11593305/",
    "TOC. https://pubmed.ncbi.nlm.nih.gov/35695582/",
    "Sono na depressão. https://pubmed.ncbi.nlm.nih.gov/10913511/",
  ],
};