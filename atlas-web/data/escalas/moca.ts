import { Escala, EscalaOpcao } from "./types";

function opcoesAcertos(max: number): EscalaOpcao[] {
  const opcoes: EscalaOpcao[] = [];
  for (let i = 0; i <= max; i++) {
    opcoes.push({ label: `${i} de ${max} pontos`, valor: i });
  }
  return opcoes;
}

export const moca: Escala = {
  id: "moca",

  nome: "Montreal Cognitive Assessment",

  sigla: "MoCA",

  categoria: "Rastreio Cognitivo",

  descricao:
    "Instrumento de rastreio cognitivo breve, heteroaplicado, com maior sensibilidade que o MEEM para comprometimento cognitivo leve (CCL) e para disfunção executiva/visuoespacial predominante. Avalia 7 domínios (visuoespacial/executivo, nomeação, atenção, linguagem, abstração, evocação tardia e orientação) em uma pontuação total de 0 a 30.",

  instrucoes: "Registre os acertos sem acrescentar pontos. O formulário aplica a correção por escolaridade.",
  itens: [
    {
      id: "moca-visuoespacial-executivo",
      texto:
        "Visuoespacial/Executivo — trilha alternante (números e letras, 1), cópia do cubo (1), desenho do relógio com hora determinada (3)",
      opcoes: opcoesAcertos(5),
    },
    {
      id: "moca-nomeacao",
      texto: "Nomeação — identificar 3 animais representados em figuras (leão, rinoceronte, camelo)",
      opcoes: opcoesAcertos(3),
    },
    {
      id: "moca-atencao",
      texto:
        "Atenção — sequência de dígitos direta e inversa (2), teste de vigilância (bater na mesa a cada letra \"A\" numa sequência lida, 1), subtração seriada de 7 a partir de 100 (3)",
      opcoes: opcoesAcertos(6),
    },
    {
      id: "moca-linguagem",
      texto: "Linguagem — repetição de 2 frases complexas (2), fluência verbal fonêmica (palavras com a letra \"F\" em 1 minuto, 1)",
      opcoes: opcoesAcertos(3),
    },
    {
      id: "moca-abstracao",
      texto: "Abstração — identificar a semelhança entre 2 pares de palavras (ex.: trem-bicicleta, régua-relógio)",
      opcoes: opcoesAcertos(2),
    },
    {
      id: "moca-evocacao-tardia",
      texto: "Evocação tardia — recordar, sem pistas, as 5 palavras apresentadas no início do teste",
      opcoes: opcoesAcertos(5),
    },
    {
      id: "moca-orientacao",
      texto: "Orientação — data, mês, ano, dia da semana, local e cidade",
      opcoes: opcoesAcertos(6),
    },
  ],

  faixas: [
    { min: 0, max: 24, label: "Abaixo da referência de 25", cor: "yellow" },
    { min: 25, max: 30, label: "Na referência de 25 ou acima", cor: "gray" },
  ],
  notaInterpretacao:
    "Até 12 anos de estudo, soma-se um ponto, respeitando o máximo de 30. A referência de 25 pontos vem de uma amostra brasileira de idosos com pelo menos quatro anos de estudo (Memória et al., 2013). Avalie a aplicabilidade ao paciente. O escore isolado não determina gravidade.",
  ajusteEscolaridade: [
    { anosMin: 0, anosMax: 3, rotulo: "0 a 3 anos", ajuste: 1 },
    { anosMin: 4, anosMax: 12, rotulo: "4 a 12 anos", ajuste: 1 },
    { anosMin: 13, anosMax: 99, rotulo: "Mais de 12 anos", ajuste: 0 },
  ],
  referencias: [
    "Nasreddine ZS, Phillips NA, Bédirian V, et al. The Montreal Cognitive Assessment, MoCA: a brief screening tool for mild cognitive impairment. J Am Geriatr Soc. 2005.",
    "Memória CM, Yassuda MS, Nakano EY, Forlenza OV. Brief screening for mild cognitive impairment: validation of the Brazilian version of the Montreal cognitive assessment. Int J Geriatr Psychiatry. 2013.",
  ],
};
