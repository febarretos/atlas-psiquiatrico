import { Medicamento } from "../../types";

export const lamotrigina: Medicamento = {
  id: "lamotrigina",

  nome: "Lamotrigina",

  nomeComercial: [
    "Lamictal",
    "Neural",
    "Lamitor",
  ],

  classe: "Estabilizador de Humor",

  subclasse: "Anticonvulsivante",

  mecanismo:
    "Bloqueio de canais de sódio dependentes de voltagem, com redução da liberação pré-sináptica de glutamato e estabilização das membranas neuronais.",

  posologias: [
    {
      indicacao: "Manutenção bipolar em adultos — monoterapia ou sem indutores ou inibidores da glicuronidação",
      doseInicial: "Semanas 1–2, 25 mg uma vez ao dia.",
      doseUsual: "Semanas 3–4, 50 mg/dia. Semana 5, 100 mg/dia. A partir da semana 6, alvo usual de 200 mg/dia em uma ou duas tomadas.",
      doseMaxima: "200 mg/dia é o alvo usual. A bula descreve 100–400 mg/dia nos ensaios, sem definir 400 mg como meta de rotina.",
    },
    {
      indicacao: "Manutenção bipolar em adultos — com valproato",
      doseInicial: "Semanas 1–2, 25 mg em dias alternados.",
      doseUsual: "Semanas 3–4, 25 mg uma vez ao dia. Semana 5, 50 mg/dia. A partir da semana 6, alvo usual de 100 mg/dia em uma ou duas tomadas.",
      doseMaxima: "200 mg/dia com valproato. Não acelerar a titulação.",
    },
    {
      indicacao: "Manutenção bipolar em adultos — com indutores como carbamazepina e sem valproato",
      doseInicial: "Semanas 1–2, 50 mg uma vez ao dia.",
      doseUsual: "Dividir o total diário em duas tomadas a partir da semana 3. Semanas 3–4, 100 mg/dia. Semana 5, 200 mg/dia. Semana 6, 300 mg/dia.",
      doseMaxima: "Se necessário, 400 mg/dia em duas tomadas na semana 7, limite do esquema de estabilização descrito.",
    },
  ],

  meiaVida: "25–33 horas (variável conforme uso concomitante de indutores ou inibidores enzimáticos)",

  metabolizacao:
    "Metabolização hepática predominantemente por glicuronidação (UGT1A4); não é substrato relevante do sistema enzimático CYP450.",

  indicacoes: [
    "Profilaxia de Episódios Depressivos no Transtorno Bipolar",
    "Manutenção do Transtorno Bipolar (com eficácia limitada na prevenção de mania)",
    "Epilepsia",
  ],

  contraIndicacoes: [
    "Hipersensibilidade à lamotrigina",
    "Histórico de reação cutânea grave prévia ao fármaco",
  ],

  vantagens: [
    "Boa tolerabilidade geral",
    "Baixo risco de ganho de peso, sedação e disfunção sexual",
    "Eficácia consistente na prevenção de episódios depressivos bipolares",
    "Não requer monitorização laboratorial obrigatória",
    "Sem efeitos metabólicos relevantes",
  ],

  desvantagens: [
    "Eficácia limitada na mania aguda e na profilaxia de episódios maníacos",
    "Necessidade de titulação lenta, retardando o início pleno do efeito terapêutico",
    "Risco de rash cutâneo grave, especialmente em caso de titulação rápida",
    "Interação significativa com valproato, exigindo ajuste cuidadoso de dose",
  ],

  efeitosAdversos: [
    "Cefaleia",
    "Tontura",
    "Erupção cutânea (rash)",
    "Náusea",
    "Insônia ou sonolência",
    "Diplopia",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "Valproato (aumenta significativamente os níveis de lamotrigina, exigindo redução de dose)",
    "Carbamazepina e outros indutores enzimáticos (reduzem os níveis de lamotrigina)",
    "Contraceptivos orais estrogênicos (podem reduzir os níveis de lamotrigina)",
    "Outros anticonvulsivantes",
    "Rifampicina e inibidores da protease do HIV (ex: lopinavir/ritonavir — induzem a glicuronidação, podendo reduzir os níveis de lamotrigina em até 50%)",
    "Paracetamol/acetaminofeno (uso regular/crônico pode induzir a glicuronidação e reduzir os níveis séricos de lamotrigina)",
  ],

  ganhoPeso: "Muito baixo",

  sedacao: "Muito baixa",

  sexual: "Muito baixa",

  qt: "Baixo",

  gravidez:
    "Considerada uma das opções mais seguras entre os estabilizadores de humor durante a gestação, sem aumento significativo do risco teratogênico global demonstrado, embora alguns estudos sugiram possível associação com fenda labial/palatina. Pode ser necessário ajuste de dose devido ao aumento do clearance do fármaco durante a gravidez.",

  gravidezCategoria: "preferencial",

  lactacao:
    "Apresenta passagem significativa para o leite materno, exigindo monitorização clínica do lactente quanto a sinais de sedação ou erupção cutânea, embora geralmente seja considerada compatível com a amamentação quando há acompanhamento adequado.",

  lactacaoCategoria: "compativel",

  renal:
    "Pode requerer ajuste de dose e titulação mais cautelosa na insuficiência renal significativa, pelo risco de acúmulo do fármaco e de seus metabólitos.",

  ajusteRenalNecessario: true,

  hepatica:
    "Requer redução de dose em insuficiência hepática moderada a grave, especialmente na presença de disfunção hepática significativa.",

  observacoes:
    "Os três esquemas são de manutenção bipolar a partir de 18 anos. Não aplicar à epilepsia nem à mudança de medicamentos em quem já usa lamotrigina. Doses iniciais altas, escalonamento rápido e uso de valproato aumentam o risco de reações cutâneas graves.",

  perolasClinicas: [
    "Após interrupção, reavaliar a titulação antes de retomar. Se a pausa ultrapassar cinco meias-vidas, reiniciar o escalonamento conforme as medicações em uso. A duração desse intervalo varia com as interações.",
    "Exantema exige avaliação imediata e suspensão da lamotrigina, salvo causa claramente alheia ao fármaco. Após suspensão por exantema associado ao tratamento, não reiniciar sem avaliação especializada de riscos e benefícios.",
    "Ao adicionar ou retirar valproato, indutores ou contraceptivos com estrogênio, consultar o ajuste específico da bula. Não reiniciar automaticamente o esquema da primeira semana.",
  ],

  referencias: [
    "GSK Brasil. Lamictal comprimidos dispersíveis, bula profissional, itens 5, 6 e 8, tabelas 4 a 6. https://br.gsk.com/media/3vzebm45/lamictal-comprimidos-dispers%C3%ADveis.pdf",
  ],
};
