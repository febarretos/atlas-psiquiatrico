import { Escala, EscalaOpcao } from "./types";

const simNao: EscalaOpcao[] = [
  { label: "Não", valor: 0 },
  { label: "Sim", valor: 1 },
];

export const mdq: Escala = {
  id: "mdq",

  nome: "Mood Disorder Questionnaire",

  sigla: "MDQ",

  categoria: "Transtorno Bipolar",

  descricao:
    "Instrumento de autorrelato para rastreio de transtorno do espectro bipolar, investigando histórico de sintomas de hipomania/mania.",

  instrucoes: "Considere períodos da vida em que o paciente esteve diferente do habitual. Após os 13 sintomas, informe se ocorreram juntos e qual foi o impacto.",
  itens: [
    {
      id: "mdq-1",
      texto:
        "Sentia-se tão bem ou tão 'elétrico(a)' que outras pessoas achavam que não estava normal, ou ficou tão 'elétrico(a)' que se meteu em problemas",
      opcoes: simNao,
    },
    {
      id: "mdq-2",
      texto:
        "Estava tão irritado(a) que gritava com as pessoas ou iniciava brigas ou discussões",
      opcoes: simNao,
    },
    {
      id: "mdq-3",
      texto: "Sentia-se muito mais autoconfiante que o habitual",
      opcoes: simNao,
    },
    {
      id: "mdq-4",
      texto:
        "Dormia muito menos que o habitual e não sentia falta desse sono",
      opcoes: simNao,
    },
    {
      id: "mdq-5",
      texto: "Estava muito mais falante ou falava mais rápido que o habitual",
      opcoes: simNao,
    },
    {
      id: "mdq-6",
      texto:
        "Os pensamentos corriam na cabeça ou não conseguia diminuir o ritmo da mente",
      opcoes: simNao,
    },
    {
      id: "mdq-7",
      texto:
        "Distraía-se tão facilmente por coisas ao redor que tinha dificuldade em manter o foco",
      opcoes: simNao,
    },
    {
      id: "mdq-8",
      texto: "Tinha muito mais energia que o habitual",
      opcoes: simNao,
    },
    {
      id: "mdq-9",
      texto:
        "Estava muito mais ativo(a) ou fazia muito mais coisas que o habitual",
      opcoes: simNao,
    },
    {
      id: "mdq-10",
      texto:
        "Estava muito mais sociável ou extrovertido(a), por exemplo, telefonando para amigos no meio da noite",
      opcoes: simNao,
    },
    {
      id: "mdq-11",
      texto: "Estava muito mais interessado(a) em sexo que o habitual",
      opcoes: simNao,
    },
    {
      id: "mdq-12",
      texto:
        "Fazia coisas incomuns para si ou que outras pessoas poderiam considerar excessivas, tolas ou arriscadas",
      opcoes: simNao,
    },
    {
      id: "mdq-13",
      texto:
        "Gastar dinheiro trouxe problemas para o paciente ou sua família",
      opcoes: simNao,
    },
    {
      id: "mdq-periodo",
      texto: "Vários dos sintomas assinalados ocorreram no mesmo período?",
      opcoes: [{ label: "Não ou menos de dois sintomas", valor: 0 }, { label: "Sim", valor: 0 }],
    },
    {
      id: "mdq-impacto",
      texto: "Que grau de problema esses sintomas causaram no trabalho, em casa, nas finanças ou nos relacionamentos?",
      opcoes: ["Nenhum", "Leve", "Moderado", "Grave"].map(label => ({ label, valor: 0 })),
    },
  ],
  faixas: [{ min: 0, max: 13, label: "Contagem de sintomas", cor: "gray" }],
  notaInterpretacao:
    "O rastreio requer pelo menos 7 dos 13 sintomas, ocorrência conjunta e prejuízo moderado ou grave. As duas perguntas finais não somam pontos. O resultado não confirma nem exclui transtorno bipolar.",
  referencias: [
    "Mood Disorder Questionnaire, instruções de pontuação. https://pcl.psychiatry.uw.edu/wp-content/uploads/2021/12/MDQ.pdf",
    "Hirschfeld RM, et al. Development and validation of a screening instrument for bipolar spectrum disorder: the Mood Disorder Questionnaire. Am J Psychiatry. 2000.",
  ],
};
