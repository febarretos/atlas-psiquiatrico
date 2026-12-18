import { Escala, EscalaOpcao } from "./types";

function opcoesAcertos(max: number): EscalaOpcao[] {
  const opcoes: EscalaOpcao[] = [];
  for (let i = 0; i <= max; i++) {
    opcoes.push({ label: `${i} de ${max} corretos`, valor: i });
  }
  return opcoes;
}

export const meem: Escala = {
  id: "meem",

  nome: "Mini-Exame do Estado Mental",

  sigla: "MEEM (MMSE)",

  categoria: "Rastreio Cognitivo",

  descricao:
    "Instrumento de rastreio cognitivo breve, heteroaplicado, o mais usado mundialmente para triagem de comprometimento cognitivo e demência. Avalia 6 domínios (orientação temporal, orientação espacial, registro, atenção/cálculo, evocação e linguagem/práxis construtiva) em uma pontuação total de 0 a 30. A escolaridade influencia o desempenho.",

  instrucoes:
    "Aplicado pelo examinador em ambiente calmo, sem pistas ou correções durante a aplicação. Pontue cada domínio conforme o número de itens corretos observados na entrevista.",

  itens: [
    {
      id: "meem-orientacao-temporal",
      texto:
        "Orientação temporal — dia da semana, dia do mês, mês, ano e hora aproximada/estação do ano (1 ponto por acerto)",
      opcoes: opcoesAcertos(5),
    },
    {
      id: "meem-orientacao-espacial",
      texto:
        "Orientação espacial — local específico, local geral (andar/setor), bairro/rua, cidade e estado (1 ponto por acerto)",
      opcoes: opcoesAcertos(5),
    },
    {
      id: "meem-registro",
      texto:
        "Registro — repetir imediatamente 3 palavras não relacionadas ditas pelo examinador (1 ponto por palavra)",
      opcoes: opcoesAcertos(3),
    },
    {
      id: "meem-atencao-calculo",
      texto:
        "Atenção e cálculo — subtrações seriadas de 7 a partir de 100 (ou soletrar \"MUNDO\" de trás para frente), até 5 respostas (1 ponto cada)",
      opcoes: opcoesAcertos(5),
    },
    {
      id: "meem-evocacao",
      texto: "Evocação — recordar as 3 palavras registradas anteriormente, sem pistas (1 ponto por palavra)",
      opcoes: opcoesAcertos(3),
    },
    {
      id: "meem-linguagem-praxia",
      texto:
        "Linguagem e práxis construtiva — nomear 2 objetos (2), repetir uma frase (1), executar comando verbal de 3 estágios (3), ler e executar um comando escrito (1), escrever uma frase espontânea (1), copiar o desenho de dois pentágonos interceptados (1)",
      opcoes: opcoesAcertos(9),
    },
  ],

  faixas: [{ min: 0, max: 30, label: "Escore bruto", cor: "gray" }],
  notaInterpretacao:
    "As medianas de Brucki et al. (2003) descrevem grupos de referência. Não estabelecem diagnóstico ou gravidade. Considere funcionalidade, evolução e contexto clínico.",
  ajusteEscolaridade: [
    { anosMin: 0, anosMax: 0, rotulo: "Sem alfabetização", ajuste: 0, mediana: 20 },
    { anosMin: 1, anosMax: 4, rotulo: "1 a 4 anos", ajuste: 0, mediana: 25 },
    { anosMin: 5, anosMax: 8, rotulo: "5 a 8 anos", ajuste: 0, mediana: 26.5 },
    { anosMin: 9, anosMax: 11, rotulo: "9 a 11 anos", ajuste: 0, mediana: 28 },
    { anosMin: 12, anosMax: 99, rotulo: "12 anos ou mais", ajuste: 0, mediana: 29 },
  ],

  referencias: [
    "Folstein MF, Folstein SE, McHugh PR. \"Mini-mental state\": a practical method for grading the cognitive state of patients for the clinician. J Psychiatr Res. 1975.",
    "Bertolucci PHF, Brucki SMD, Campacci S, Julião Y. O Mini-Exame do Estado Mental em uma população geral: impacto da escolaridade. Arq Neuropsiquiatr. 1994;52:1-7.",
    "Brucki SMD, Nitrini R, Caramelli P, Bertolucci PHF, Okamoto IH. Sugestões para o uso do Mini-Exame do Estado Mental no Brasil. Arq Neuropsiquiatr. 2003;61(3-B):777-781.",
  ],
};
