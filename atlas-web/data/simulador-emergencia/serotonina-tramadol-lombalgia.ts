import { CasoSimuladorEmergencia } from "./types";

// Caso escrito à mão (NÃO gerado pelo Gemini/script), no mesmo padrão do
// caso de NMS (nms-plantao-sexta.ts): lorazepam/sertralina/ciproeptadina
// conferem com data/medicamentos. rigidezMuscular é deliberadamente OMITIDO
// aqui: a síndrome serotoninérgica cursa com HIPERreflexia/clônus, o
// oposto da rigidez "em cano de chumbo" da NMS — usar o mesmo campo pras
// duas confundiria exatamente o achado que diferencia os dois quadros no
// diagnóstico diferencial real. agitacaoPsicomotora carrega a
// hiperatividade neuromuscular/comportamental neste caso.
export const serotoninaTramadolLombalgia: CasoSimuladorEmergencia = {
  id: "serotonina-tramadol-lombalgia",

  emergenciaBaseId: "sindrome-serotoninergica",

  arquetipo: "vitais",

  nomeAnedotico: "Tramadol pra Dor nas Costas",

  historiaClinica:
    "Camila, 27 anos, em tratamento com sertralina 100mg/dia para transtorno depressivo maior há 3 meses, foi à emergência clínica há 2 dias por uma lombalgia intensa e saiu de lá com tramadol associado. Há cerca de 6 horas a família notou que ela está agitada, trêmula e 'fora do ar', respondendo de forma confusa. Ao exame você encontra tremor fino, sudorese profusa e taquicardia. É você quem assume o caso agora.",

  sinaisVitaisIniciais: {
    frequenciaCardiaca: 132,
    pressaoArterial: { sistolica: 162, diastolica: 100 },
    temperatura: 39.3,
    saturacaoO2: 95,
    nivelConsciencia: "confuso",
    agitacaoPsicomotora: 7,
    riscoIminente: 5,
    // Achado semiológico que de fato diferencia a síndrome
    // serotoninérgica da NMS (que usa rigidezMuscular, propositalmente
    // omitido aqui — ver comentário de topo do arquivo). Critérios de
    // Hunter dependem de clônus espontâneo/induzível ao exame físico,
    // não de um exame laboratorial — por isso é revelado por uma ação
    // de exame físico (ver "avaliar-clonus-hiperreflexia"), não pelos
    // labs.
    parametrosClinicos: {
      clonus: { label: "Clônus/hiper-reflexia", valor: 6, unidade: "/10" },
    },
  },

  regrasDeEvolucaoNatural: [
    {
      condicao: "Excesso serotoninérgico (ISRS + tramadol) progredindo sem suspensão dos agentes",
      efeitoPorTurno: {
        frequenciaCardiaca: 6,
        pressaoArterial: { sistolica: 3, diastolica: 2 },
        temperatura: 0.5,
        saturacaoO2: -1,
        agitacaoPsicomotora: 0.6,
        riscoIminente: 1.2,
        parametrosClinicos: { clonus: 0.4 },
      },
    },
  ],

  acoesDisponiveis: [
    {
      id: "suspender-serotoninergicos",
      label: "Suspender imediatamente sertralina e tramadol",
      categoria: "suporte",
      custoTempo: 0,
      efeitoImediato: { riscoIminente: -3.2, parametrosClinicos: { clonus: -1 } },
      // Conduta etiológica central — precisa valer pelo menos tanto
      // quanto o adjuvante repetível mais forte (ciproeptadina, -3),
      // senão a estratégia ótima vira "nunca suspender os agentes, só
      // tomar ciproeptadina" (achado de auditoria: hierarquia invertida).
      acaoAncora: true,
      repetivel: false,
    },
    {
      id: "lorazepam-agitacao",
      label: "Administrar lorazepam para controle da agitação",
      categoria: "medicacao",
      medicamentoId: "lorazepam",
      custoTempo: 1,
      // frequenciaCardiaca incluído aqui: reduzir a agitação/hiperatividade
      // adrenérgica com benzodiazepínico também modera a taquicardia
      // sustentada da síndrome serotoninérgica, não só o comportamento.
      efeitoImediato: { agitacaoPsicomotora: -3, frequenciaCardiaca: -4, riscoIminente: -1, parametrosClinicos: { clonus: -1 } },
      repetivel: true,
    },
    {
      id: "hidratacao-resfriamento",
      label: "Hidratação venosa vigorosa e resfriamento ativo",
      categoria: "suporte",
      custoTempo: 1,
      efeitoImediato: {
        temperatura: -1.2,
        frequenciaCardiaca: -8,
        saturacaoO2: 2,
        riscoIminente: -1,
      },
      repetivel: false,
    },
    {
      id: "ciproeptadina",
      label: "Administrar ciproeptadina (antagonista serotoninérgico)",
      categoria: "medicacao",
      medicamentoId: "ciproeptadina",
      custoTempo: 1,
      efeitoImediato: {
        agitacaoPsicomotora: -3,
        temperatura: -1.3,
        pressaoArterial: { sistolica: -6, diastolica: -4 },
        riscoIminente: -3,
        parametrosClinicos: { clonus: -1.5 },
      },
      repetivel: true,
    },
    {
      id: "reintroduzir-sertralina",
      label: "Reintroduzir a sertralina — pode ser síndrome de descontinuação abrupta",
      categoria: "medicacao",
      medicamentoId: "sertralina",
      custoTempo: 1,
      efeitoImediato: { agitacaoPsicomotora: -1 },
      condicaoDeUso:
        "Pode parecer razoável se o quadro for lido como descontinuação abrupta de antidepressivo, não como síndrome serotoninérgica em curso.",
      riscoSeIncorreta: {
        temperatura: 0.6,
        agitacaoPsicomotora: 3,
        riscoIminente: 2,
      },
      // "grave": mais serotonina piora de verdade o quadro, mas uma
      // reintrodução isolada, percebida e corrigida a tempo (suspender +
      // tratamento agressivo a seguir), ainda é recuperável.
      gravidadeErro: "grave",
      repetivel: false,
    },
    {
      id: "exames-laboratoriais",
      label: "Solicitar CK sérica, função renal e gasometria arterial",
      categoria: "exame",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto:
        "CK sérica discretamente elevada. Função renal preservada. Gasometria sem acidose significativa neste momento — diagnóstico aqui é clínico (critérios de Hunter), não laboratorial.",
      repetivel: false,
    },
    {
      id: "avaliar-clonus-hiperreflexia",
      label: "Avaliar clônus e hiper-reflexia ao exame físico (critérios de Hunter)",
      categoria: "exame",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto: "Reavaliação à beira do leito — clônus induzível e hiper-reflexia presentes, compatíveis com toxicidade serotoninérgica em curso.",
      definePlano: true,
      parametroClinicoRevelado: "clonus",
      repetivel: true,
    },
    {
      id: "acionar-uti",
      label: "Chamar a UTI para avaliar transferência",
      categoria: "comunicacao",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto:
        "A UTI confirma leito em cerca de 15 minutos e orienta manter resfriamento e sedação até a vaga se efetivar.",
      repetivel: false,
    },
    {
      id: "tranquilizar-familia",
      label: "Explicar à família a gravidade do quadro e a causa provável",
      categoria: "comunicacao",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto:
        "A família confirma que Camila começou o tramadol há 2 dias e nunca tinha tido reação parecida antes — ajuda a fechar a hipótese diagnóstica.",
      repetivel: false,
    },
    {
      id: "sedacao-intubacao",
      label: "Sedação profunda e intubação orotraqueal",
      categoria: "suporte",
      custoTempo: 1,
      // Antes desta reforma, esta ação não reduzia riscoIminente nem
      // temperatura — só agitação — o que a tornava estritamente
      // punitiva (consumia 3 turnos e só piorava o placar), apesar de
      // ser a medida definitiva na hipertermia grave refratária: o
      // bloqueio neuromuscular interrompe a produção muscular de calor
      // diretamente, não é adjuvante opcional.
      efeitoImediato: { agitacaoPsicomotora: -4, temperatura: -1, riscoIminente: -1.5 },
      condicaoDeUso: "Reservado a casos muito graves, com hipertermia >39,5°C ou agitação refratária ao benzodiazepínico.",
      repetivel: false,
    },
  ],

  turnosMaximos: 8,

  hipotesesDiferenciais: [
    {
      id: "sindrome-serotoninergica",
      label: "Síndrome serotoninérgica",
      correta: true,
      porque:
        "Tríade de disfunção autonômica (hipertermia, taquicardia), alteração neuromuscular e alteração do estado mental, com nexo temporal claro: associação recente de tramadol (serotoninérgico) à sertralina já em uso — os critérios de Hunter batem com o quadro.",
    },
    {
      id: "sindrome-neuroleptica-maligna",
      label: "Síndrome Neuroléptica Maligna",
      correta: false,
      porque:
        "Cursaria com rigidez em cano de chumbo e instalação mais lenta (dias), tipicamente após início/aumento de antipsicótico — aqui não há antipsicótico na história, e o achado neuromuscular esperado é hiper-reflexia/tremor, não rigidez.",
    },
    {
      id: "golpe-de-calor",
      label: "Golpe de calor / hipertermia maligna ambiental",
      correta: false,
      porque:
        "Explicaria hipertermia e confusão, mas não há relato de exposição a calor extremo ou esforço físico, e não explica o nexo temporal exato com a associação de tramadol à sertralina.",
    },
    {
      id: "abstinencia-alcoolica",
      label: "Abstinência alcoólica",
      correta: false,
      porque:
        "Também cursa com agitação, tremor e taquicardia, mas não há relato de uso de álcool na história, e o tremor da síndrome serotoninérgica tende a vir com clônus/hiper-reflexia, não só tremor grosseiro isolado.",
    },
  ],

  limiaresDesfecho: {
    estabilizacao: {
      temperatura: 37.5,
      agitacaoPsicomotora: 2,
    },
    obito: {
      temperatura: 41.5,
      frequenciaCardiaca: 170,
      nivelConsciencia: "coma",
    },
    piora: {
      temperatura: 40,
      agitacaoPsicomotora: 9,
    },
  },
};
