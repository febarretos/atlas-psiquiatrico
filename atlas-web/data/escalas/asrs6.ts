import { Escala, EscalaOpcao } from "./types";

const opcoesFrequencia: EscalaOpcao[] = [
  { label: "Nunca", valor: 0 },
  { label: "Raramente", valor: 1 },
  { label: "Às vezes", valor: 2 },
  { label: "Frequentemente", valor: 3 },
  { label: "Muito frequentemente", valor: 4 },
];

export const asrs6: Escala = {
  id: "asrs6",

  nome: "Adult ADHD Self-Report Scale (Parte A)",

  sigla: "ASRS-6",

  categoria: "TDAH",

  descricao:
    "Instrumento de autorrelato para rastreio de Transtorno de Déficit de Atenção/Hiperatividade (TDAH) em adultos, correspondente aos 6 itens da Parte A (mais discriminativos) da ASRS-v1.1 desenvolvida pela OMS.",

  instrucoes:
    "Considerando como o paciente se sentiu e se comportou nos últimos 6 meses, indique a frequência de cada um dos comportamentos abaixo.",

  itens: [
    {
      id: "asrs6-1",
      texto:
        "Com que frequência tem dificuldade em finalizar os últimos detalhes de um projeto, uma vez que as partes mais desafiadoras já foram feitas?",
      opcoes: opcoesFrequencia,
    },
    {
      id: "asrs6-2",
      texto:
        "Com que frequência tem dificuldade em colocar as coisas em ordem quando precisa realizar uma tarefa que exige organização?",
      opcoes: opcoesFrequencia,
    },
    {
      id: "asrs6-3",
      texto:
        "Com que frequência tem problemas para se lembrar de compromissos ou obrigações?",
      opcoes: opcoesFrequencia,
    },
    {
      id: "asrs6-4",
      texto:
        "Quando tem uma tarefa que exige muita reflexão, com que frequência evita ou adia começá-la?",
      opcoes: opcoesFrequencia,
    },
    {
      id: "asrs6-5",
      texto:
        "Com que frequência se mexe ou se contorce com as mãos ou os pés quando precisa ficar sentado(a) por muito tempo?",
      opcoes: opcoesFrequencia,
    },
    {
      id: "asrs6-6",
      texto:
        "Com que frequência se sente excessivamente ativo(a) e compelido(a) a fazer coisas, como se estivesse \"elétrico(a)\" ou movido(a) a motor?",
      opcoes: opcoesFrequencia,
    },
  ],

  faixas: [{ min: 0, max: 24, label: "Resultado descritivo", cor: "gray" }],
  notaInterpretacao:
    "Parte A (6 itens). A soma de frequência usa corte de 14/24. A regra original exige 4 de 6 itens nos limiares específicos. São métodos diferentes e podem divergir. A Parte B é complementar. Investigue história desde a infância, prejuízo e diagnósticos diferenciais.",
  referencias: [
    "ASRS v1.1 Scoring update, 2024. https://www.hcp.med.harvard.edu/ncs/ftpdir/adhd/ASRS_v1.1_screener%286Q%29_scoring_update.pdf",
    "Kessler RC, et al. The World Health Organization Adult ADHD Self-Report Scale (ASRS): a short screening scale for use in the general population. Psychol Med. 2005.",
    "APA. Diagnostic and Statistical Manual of Mental Disorders, 5th ed., Text Revision (DSM-5-TR).",
  ],
};
