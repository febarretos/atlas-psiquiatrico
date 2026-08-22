import { CasoSimuladorEmergencia } from "./types";

// Caso escrito à mão (NÃO gerado pelo Gemini/script), mesmo padrão dos
// outros casos deste módulo. A "armadilha" aqui não é um fármaco errado
// (o antipsicótico em dose baixa É a conduta correta) — é escalar dose e
// sedação repetidamente SEM aprofundar a investigação orgânica, que a
// própria Emergencia (surto-psicotico-agudo.ts) descreve como obrigatória
// em todo primeiro episódio. riscoIminente aqui carrega tanto risco de
// lesão (agitação/heteroagressão) quanto o risco de uma causa orgânica
// grave (ex.: encefalite autoimune) não sendo reconhecida a tempo.
export const surtoPsicoticoCameraDeRua: CasoSimuladorEmergencia = {
  id: "surto-psicotico-camera-de-rua",

  emergenciaBaseId: "surto-psicotico-agudo",

  arquetipo: "vitais",

  nomeAnedotico: "As Câmeras da Rua",

  historiaClinica:
    "Bruno, 19 anos, sem nenhum antecedente psiquiátrico conhecido, foi trazido pela família depois de 3 dias falando sozinho e dizendo que as câmeras da rua o vigiam. Dormiu muito pouco nesse período. Na última hora ficou agressivo com o pai e quebrou objetos em casa. No exame, além do discurso desorganizado, ele está desorientado no tempo — o que chama sua atenção, porque não é típico de um primeiro surto psicótico 'puro'.",

  sinaisVitaisIniciais: {
    frequenciaCardiaca: 118,
    pressaoArterial: { sistolica: 145, diastolica: 92 },
    temperatura: 37.6,
    saturacaoO2: 97,
    nivelConsciencia: "confuso",
    agitacaoPsicomotora: 8,
    riscoIminente: 5,
  },

  regrasDeEvolucaoNatural: [
    {
      condicao: "Agitação e risco de lesão progredindo sem controle, possível causa orgânica não investigada evoluindo em paralelo",
      efeitoPorTurno: {
        frequenciaCardiaca: 5,
        pressaoArterial: { sistolica: 3, diastolica: 2 },
        temperatura: 0.3,
        agitacaoPsicomotora: 0.7,
        riscoIminente: 1.1,
      },
    },
  ],

  acoesDisponiveis: [
    {
      // Rebalanceado: era repetivel:true com custoTempo:0 e reduzia
      // riscoIminente — clicada repetidamente, sozinha estabilizava o
      // caso, sem nenhuma medicação ou investigação real (bug real
      // encontrado em teste). Agora é uma decisão de uma vez só e não
      // mexe mais em riscoIminente — ajuda a agitação/FC/temperatura/PA
      // (sintomático), mas não resolve a gravidade de base sozinha.
      id: "ambiente-calmo",
      label: "Levar para ambiente calmo, com baixo estímulo",
      categoria: "suporte",
      custoTempo: 0,
      efeitoImediato: {
        agitacaoPsicomotora: -1,
        frequenciaCardiaca: -3,
        temperatura: -0.3,
        pressaoArterial: { sistolica: -2, diastolica: -1 },
      },
      repetivel: false,
    },
    {
      id: "antipsicotico-dose-baixa",
      label: "Iniciar antipsicótico em dose baixa",
      categoria: "medicacao",
      medicamentoId: "risperidona",
      custoTempo: 1,
      // temperatura incluída: parte da febre discreta aqui é gerada
      // pela própria hiperatividade psicomotora sustentada — controlar
      // a agitação também modera esse componente. Sem isso, nenhuma
      // ação repetível deste caso conta a febre, e ela sobe sem parar
      // até bater o limiar de óbito mesmo com a conduta correta.
      efeitoImediato: { agitacaoPsicomotora: -3, frequenciaCardiaca: -4, temperatura: -0.3, riscoIminente: -3 },
      repetivel: true,
    },
    {
      id: "investigacao-organica",
      label: "Solicitar investigação orgânica (labs gerais, triagem toxicológica, neuroimagem)",
      categoria: "exame",
      custoTempo: 1,
      efeitoImediato: { riscoIminente: -1 },
      resultadoTexto:
        "Labs gerais e triagem toxicológica normais. A neuroimagem ainda está pendente, mas o EEG mostra lentificação difusa discreta — achado inespecífico, mas que reforça manter a investigação de causa orgânica em aberto e já ajuda a direcionar a conduta.",
      repetivel: false,
    },
    {
      id: "avaliacao-risco-seguranca",
      label: "Avaliar risco de suicídio e de heteroagressão",
      categoria: "exame",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto:
        "Sem ideação suicida no momento. Risco de heteroagressão presente enquanto a agitação não for controlada — reforça a indicação de ambiente seguro e, se necessário, contenção.",
      repetivel: false,
    },
    {
      id: "contencao-mecanica",
      label: "Contenção mecânica",
      categoria: "contencao",
      custoTempo: 1,
      efeitoImediato: { agitacaoPsicomotora: -2, riscoIminente: -1 },
      condicaoDeUso: "Último recurso, quando medidas menos restritivas falharam ou há risco iminente de lesão.",
      repetivel: false,
    },
    {
      id: "escalar-antipsicotico-ignorando-piora",
      label: "Aumentar a dose e sedar mais, sem aprofundar a investigação — parece só a psicose piorando",
      categoria: "medicacao",
      medicamentoId: "haloperidol",
      custoTempo: 1,
      efeitoImediato: { agitacaoPsicomotora: -2 },
      condicaoDeUso:
        "Tentador quando a agitação não cede rápido — mas ignorar a confusão e a febre discretas pra insistir só na sedação atrasa o diagnóstico de uma causa orgânica grave por trás do quadro.",
      riscoSeIncorreta: {
        temperatura: 1.2,
        agitacaoPsicomotora: 2,
        riscoIminente: 1.5,
      },
      // "grave": o dano aqui é o atraso cumulativo/probabilístico no
      // diagnóstico de uma causa orgânica (ex.: encefalite autoimune),
      // não uma toxicidade farmacológica aguda — bem diferente das
      // contraindicações agudas de outros casos do módulo. Perceber o
      // erro e retomar a investigação a tempo ainda é recuperável.
      gravidadeErro: "grave",
      repetivel: false,
    },
    {
      id: "envolver-familia",
      label: "Envolver a família na história clínica e no plano de cuidado",
      categoria: "comunicacao",
      custoTempo: 1,
      efeitoImediato: {},
      resultadoTexto:
        "A família confirma que Bruno nunca teve nada parecido antes e que a mudança de comportamento começou de forma bem abrupta há 3 dias — reforça a urgência da investigação orgânica.",
      repetivel: false,
    },
    {
      id: "acionar-equipe-apoio",
      label: "Chamar apoio de mais profissionais da equipe",
      categoria: "comunicacao",
      custoTempo: 1,
      efeitoImediato: { agitacaoPsicomotora: -1 },
      resultadoTexto: "Mais dois profissionais chegam pra ajudar a manter o ambiente seguro.",
      repetivel: false,
    },
  ],

  turnosMaximos: 9,

  hipotesesDiferenciais: [
    {
      id: "surto-psicotico-agudo",
      label: "Surto psicótico agudo — com investigação orgânica mantida em aberto",
      correta: true,
      porque: "Sem antecedente psiquiátrico, 3 dias de sintomas psicóticos com insônia e agressividade é compatível com primeiro episódio — MAS a desorientação temporal chama atenção por ser atípica de psicose funcional pura, então a conduta correta trata o quadro E mantém a investigação orgânica aberta, não fecha o diagnóstico prematuramente.",
    },
    {
      id: "encefalite-autoimune",
      label: "Encefalite autoimune (ex.: anti-NMDAR)",
      correta: false,
      porque: "É exatamente a hipótese que a desorientação e a febre discreta obrigam a descartar — mas fechar esse diagnóstico agora seria prematuro: os exames complementares (neuroimagem, EEG completo, pesquisa de anticorpos) ainda estão pendentes, só a lentificação inespecífica no EEG já apareceu.",
    },
    {
      id: "intoxicacao-substancia",
      label: "Intoxicação por substância psicoativa",
      correta: false,
      porque: "Era uma hipótese razoável antes dos exames, mas a triagem toxicológica já veio negativa — não sustenta mais essa hipótese como principal.",
    },
    {
      id: "abstinencia-alcoolica-outras",
      label: "Abstinência alcoólica ou de outra substância",
      correta: false,
      porque: "Não há relato de uso de álcool ou outra substância na história, e faltam os sinais autonômicos marcantes (sudorese profusa, tremor grosseiro) que tipicamente acompanham abstinência grave.",
    },
  ],

  limiaresDesfecho: {
    // temperatura saiu do alvo de estabilização: é achado secundário
    // discreto aqui (não uma síndrome hipertérmica primária como NMS/
    // catatonia/serotoninérgica), e nenhuma ação deste caso a reduz de
    // forma repetível — só "ambiente calmo", de uso único — tornando um
    // alvo de queda contínua inatingível dentro de turnosMaximos. Segue
    // protegida pelo limiar de óbito/piora abaixo.
    estabilizacao: {
      agitacaoPsicomotora: 2,
    },
    obito: {
      temperatura: 40,
      frequenciaCardiaca: 160,
      nivelConsciencia: "coma",
    },
    piora: {
      agitacaoPsicomotora: 9,
      temperatura: 39,
    },
  },
};
