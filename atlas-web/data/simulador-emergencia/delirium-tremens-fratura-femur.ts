import { CasoSimuladorEmergencia } from "./types";

// Caso escrito à mão (NÃO gerado pelo Gemini/script), mesmo padrão dos
// outros casos deste módulo. diazepam/tiamina conferem com
// data/medicamentos. A armadilha aqui é trocar o benzodiazepínico
// por antipsicótico pra conter a agitação: não trata a abstinência e
// reduz o limiar convulsivo numa DT — erro real e documentado.
export const deliriumTremensFraturaFemur: CasoSimuladorEmergencia = {
  id: "delirium-tremens-fratura-femur",

  emergenciaBaseId: "delirium-tremens",

  arquetipo: "vitais",

  nomeAnedotico: "A Internação que Cortou a Bebida",

  historiaClinica:
    "Antônio, 58 anos, etilista há mais de 20 anos, está internado há 3 dias por uma fratura de fêmur — e parou de beber abruptamente com a internação. Na última noite passou a ver 'bichos andando pela parede', está tremendo muito e não sabe dizer onde está. A enfermagem relata sudorese intensa e taquicardia progressiva ao longo da noite.",

  sinaisVitaisIniciais: {
    frequenciaCardiaca: 128,
    pressaoArterial: { sistolica: 158, diastolica: 96 },
    temperatura: 38.4,
    saturacaoO2: 95,
    nivelConsciencia: "confuso",
    agitacaoPsicomotora: 7,
    riscoIminente: 6,
  },

  regrasDeEvolucaoNatural: [
    {
      condicao: "Abstinência alcoólica grave progredindo sem benzodiazepínico, risco de convulsão e colapso autonômico",
      efeitoPorTurno: {
        frequenciaCardiaca: 6,
        pressaoArterial: { sistolica: 3, diastolica: 2 },
        temperatura: 0.4,
        agitacaoPsicomotora: 0.6,
        riscoIminente: 1.3,
      },
      // Para de progredir a partir do turno seguinte ao benzodiazepínico
      // em esquema fixo — sem isso, o motor ensinava que suspender a
      // causa (aqui, tratá-la) não muda nada.
      paraApos: "benzodiazepinico-titulado",
    },
  ],

  acoesDisponiveis: [
    {
      id: "benzodiazepinico-titulado",
      label: "Benzodiazepínico em esquema fixo/front-loading (não guiado por CIWA-Ar — paciente confuso não relata sintomas de forma confiável)",
      categoria: "medicacao",
      medicamentoId: "diazepam",
      custoTempo: 1,
      efeitoImediato: {
        agitacaoPsicomotora: -3,
        temperatura: -0.4,
        pressaoArterial: { sistolica: -6, diastolica: -4 },
        riscoIminente: -3,
      },
      // Conduta etiológica central da DT — único item do caso que
      // reduz riscoIminente de forma repetível, então já satisfaz a
      // checagem de magnitude mínima por definição.
      acaoAncora: true,
      repetivel: true,
    },
    {
      // reposicao-tiamina e ambiente-calmo-reorientacao eram
      // repetivel:true com custoTempo:0 e reduziam riscoIminente — o
      // mesmo padrão de bug encontrado em "ambiente calmo" do surto
      // psicótico (clique grátis infinito). Ambas viram decisão de uma
      // vez só agora.
      id: "reposicao-tiamina",
      label: "Repor tiamina antes/junto da glicose",
      categoria: "suporte",
      medicamentoId: "tiamina",
      custoTempo: 0,
      efeitoImediato: { riscoIminente: -1 },
      repetivel: false,
    },
    {
      id: "correcao-eletrolitica",
      label: "Corrigir magnésio e potássio",
      categoria: "suporte",
      custoTempo: 1,
      efeitoImediato: { riscoIminente: -1, frequenciaCardiaca: -3 },
      repetivel: false,
    },
    {
      id: "ambiente-calmo-reorientacao",
      label: "Ambiente calmo, bem iluminado, com reorientação frequente",
      categoria: "suporte",
      custoTempo: 0,
      efeitoImediato: { agitacaoPsicomotora: -1 },
      repetivel: false,
    },
    {
      id: "antipsicotico-em-vez-de-bzd",
      label: "Usar antipsicótico isolado, no lugar do benzodiazepínico, pra conter a agitação e as alucinações",
      categoria: "medicacao",
      medicamentoId: "haloperidol",
      custoTempo: 1,
      efeitoImediato: { agitacaoPsicomotora: -2 },
      condicaoDeUso:
        "Tentador pela agitação intensa e pelas alucinações, mas antipsicótico não trata a abstinência em si e reduz o limiar convulsivo numa DT — pode piorar o quadro em vez de controlá-lo.",
      riscoSeIncorreta: {
        frequenciaCardiaca: 15,
        temperatura: 1.0,
        riscoIminente: 1.5,
      },
      // "grave": reduzir o limiar convulsivo sem tratar a abstinência é
      // sério, mas uma dose isolada de antipsicótico — percebida e
      // corrigida com benzodiazepínico a seguir — ainda é recuperável;
      // não é o mesmo tipo de contraindicação absoluta que reintroduzir
      // o próprio agente causador em outros casos do módulo.
      gravidadeErro: "grave",
      repetivel: false,
    },
    {
      id: "escala-ciwa",
      label: "Aplicar a escala CIWA-Ar",
      categoria: "exame",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto:
        "CIWA-Ar não é confiável neste paciente: a escala depende de o paciente relatar sintomas subjetivos (cefaleia, distúrbios sensoriais, orientação), e ele está confuso/desorientado — delirium tremens já estabelecido. Preferir esquema fixo (front-loading) de benzodiazepínico guiado por sinais objetivos e reavaliação clínica frequente, não pontuação da escala.",
      repetivel: true,
    },
    {
      id: "monitorizacao-continua",
      label: "Chamar reforço da equipe para monitorização contínua de sinais vitais",
      categoria: "comunicacao",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto: "A equipe reforça a monitorização à beira do leito — qualquer piora será notada rápido.",
      repetivel: false,
    },
    {
      id: "tranquilizar-familia",
      label: "Explicar à família a gravidade do quadro",
      categoria: "comunicacao",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto:
        "A família confirma o padrão de consumo de longa data e uma internação anterior com abstinência grave — reforça o diagnóstico.",
      repetivel: false,
    },
  ],

  turnosMaximos: 11,

  hipotesesDiferenciais: [
    {
      id: "delirium-tremens",
      label: "Delirium tremens",
      correta: true,
      porque: "Etilismo de 20 anos + interrupção abrupta há 3 dias + alucinações visuais, tremor, desorientação, sudorese e taquicardia progressiva é o curso temporal clássico da abstinência alcoólica grave (tipicamente 48-96h após a última dose).",
    },
    {
      id: "sindrome-neuroleptica-maligna",
      label: "Síndrome Neuroléptica Maligna",
      correta: false,
      porque: "Não há antipsicótico na história recente, e o achado neuromuscular esperado seria rigidez em cano de chumbo, não tremor fino com hiperatividade autonômica ligada à abstinência.",
    },
    {
      id: "delirium-por-fratura-imobilizacao",
      label: "Delirium pós-operatório/por imobilização isolado",
      correta: false,
      porque: "A fratura e a internação contribuem como fator estressor, mas não explicam sozinhas as alucinações visuais formadas nem o padrão temporal de 3 dias após a última dose de álcool — aponta especificamente para abstinência, não delirium multifatorial genérico.",
    },
    {
      id: "encefalopatia-de-wernicke",
      label: "Encefalopatia de Wernicke isolada",
      correta: false,
      porque: "Compartilha o contexto de etilismo crônico e justifica a reposição de tiamina, mas a tríade clássica (oftalmoplegia, ataxia, confusão) não inclui a hiperatividade autonômica franca e as alucinações vívidas do quadro descrito — e as duas condições podem coexistir, não se excluem.",
    },
  ],

  limiaresDesfecho: {
    estabilizacao: {
      agitacaoPsicomotora: 2,
      temperatura: 37.3,
    },
    obito: {
      frequenciaCardiaca: 170,
      temperatura: 41,
      nivelConsciencia: "coma",
    },
    piora: {
      frequenciaCardiaca: 150,
      agitacaoPsicomotora: 9,
    },
  },
};
