import { CasoSimuladorEmergencia } from "./types";

export const tempestadeAcatisicaPs: CasoSimuladorEmergencia = {
  "id": "tempestade-acatisica-ps",
  "emergenciaBaseId": "acatisia-grave",
  "arquetipo": "vitais",
  "nomeAnedotico": "Plantão da Madrugada: A Agonia de Não Conseguir Parar",
  "historiaClinica": "Marcos, 34 anos, diagnosticado com esquizofrenia, foi trazido ao pronto-socorro pela irmã após aumento da dose de Haloperidol para 15 mg/dia há 3 dias. O paciente está extremamente angustiado, deambulando sem parar pelo corredor e incapaz de sentar-se por mais de cinco segundos. Chora desesperado, dizendo que sente uma agonia insuportável no corpo e uma 'urgência incontrolável nas pernas', ameaçando se jogar na frente dos carros para 'fazer aquela sensação parar'. A equipe da triagem, achando tratar-se de agudização psicótica, aplicou Haloperidol 5 mg IM há 1 hora, precipitando uma tempestade acatísica com taquicardia, pico pressórico e risco iminente de suicídio impulsivo.",
  "sinaisVitaisIniciais": {
    "frequenciaCardiaca": 118,
    "pressaoArterial": {
      "sistolica": 145,
      "diastolica": 92
    },
    "temperatura": 37.4,
    "saturacaoO2": 98,
    "nivelConsciencia": "alerta",
    "agitacaoPsicomotora": 8,
    "riscoIminente": 6
  },
  "regrasDeEvolucaoNatural": [
    {
      // A geração original tinha "sistolica": 30000000000000004 (3e16) —
      // resquício do mesmo bug de "Infinity" que travou 2 tentativas
      // anteriores do gerador pra este caso; corrigido pra um valor
      // clinicamente plausível (ativação adrenérgica leve por sofrimento/
      // acatisia não tratada, não uma crise hipertensiva primária).
      "condicao": "Acatisia grave não tratada e intoxicação por antipsicótico",
      "efeitoPorTurno": {
        "frequenciaCardiaca": 4,
        "pressaoArterial": {
          "sistolica": 3
        },
        "temperatura": 0.1
      }
    }
  ],
  "acoesDisponiveis": [
    {
      "id": "suspender-antipsicotico",
      "label": "Suspender o antipsicótico (Haloperidol)",
      "categoria": "medicacao",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -10,
        "temperatura": -0.2,
        "agitacaoPsicomotora": -1,
        "riscoIminente": -2.5
      },
      "condicaoDeUso": "Suspeita de reação adversa extrapiramidal grave induzida por antipsicóticos.",
      "resultadoTexto": "A administração do haloperidol é imediatamente suspensa. A ocupação dos receptores D2 começará a declinar gradualmente.",
      "repetivel": false,
      "acaoAncora": true
    },
    {
      "id": "administrar-propranolol",
      "label": "Administrar Propranolol 20 mg VO",
      "categoria": "medicacao",
      "medicamentoId": "propranolol",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -15,
        "pressaoArterial": {
          "sistolica": -10,
          "diastolica": -5
        },
        "agitacaoPsicomotora": -2,
        "riscoIminente": -1.5
      },
      "condicaoDeUso": "Acatisia induzida por neurolépticos sem contraindicações de broncoespasmo ou bradicardia.",
      "resultadoTexto": "O propranolol reduz os sintomas autonômicos periféricos e atenua significativamente a inquietação motora e o sofrimento interno.",
      "repetivel": true
    },
    {
      "id": "administrar-lorazepam",
      "label": "Administrar Lorazepam 2 mg SL",
      "categoria": "medicacao",
      "medicamentoId": "lorazepam",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -8,
        "pressaoArterial": {
          "sistolica": -5,
          "diastolica": -3
        },
        "agitacaoPsicomotora": -2,
        "riscoIminente": -1.5
      },
      "condicaoDeUso": "Alívio rápido da ansiedade e do sofrimento agudo na acatisia grave.",
      "resultadoTexto": "O lorazepam proporciona sedação leve e alívio gabaérgico da dor emocional e inquietação física.",
      "repetivel": true
    },
    {
      "id": "aumentar-haloperidol",
      "label": "Administrar Haloperidol 5 mg IM",
      "categoria": "medicacao",
      "medicamentoId": "haloperidol",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Se houver suspeita de agitação psicótica pura.",
      "riscoSeIncorreta": {
        "frequenciaCardiaca": 15,
        "pressaoArterial": {
          "sistolica": 15,
          "diastolica": 10
        },
        "riscoIminente": 3
      },
      "resultadoTexto": "A dose adicional de haloperidol agrava desastrosamente o bloqueio dopaminérgico. O paciente entra em pânico total, correndo pelos corredores em agonia indescritível.",
      "repetivel": false,
      "gravidadeErro": "grave"
    },
    {
      "id": "ambiente-seguro-suporte",
      "label": "Encaminhar para sala quieta com vigilância",
      "categoria": "suporte",
      "custoTempo": 1,
      "efeitoImediato": {
        "riscoIminente": -1
      },
      "condicaoDeUso": "Prevenção de comportamento impulsivo e redução de estressores ambientais.",
      "resultadoTexto": "O paciente é levado a um ambiente calmo sob supervisão direta, protegendo-o de atos impulsivos de autoagressão.",
      "repetivel": false
    },
    {
      "id": "aplicar-escala-bars",
      "label": "Aplicar Escala de Acatisia de Barnes (BARS)",
      "categoria": "exame",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Avaliação objetiva da severidade dos sintomas extrapiramidais.",
      "resultadoTexto": "Pontuação BARS: 5 (Acatisia Grave). Constatada deambulação incessante (pacing) e angústia subjetiva extrema e incapacitante.",
      "repetivel": false
    },
    {
      "id": "administrar-biperideno",
      "label": "Administrar Biperideno 2 mg VO",
      "categoria": "medicacao",
      "medicamentoId": "biperideno",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": 5
      },
      "condicaoDeUso": "Sintomas extrapiramidais parkinsonianos ou distônicos.",
      "riscoSeIncorreta": {
        "frequenciaCardiaca": 5,
        "riscoIminente": 0.5
      },
      "resultadoTexto": "O biperideno produz pouco efeito sobre a acatisia pura, gerando apenas boca seca e leve aumento da frequência cardíaca.",
      "repetivel": false,
      "gravidadeErro": "recuperavel"
    },
    {
      "id": "orientar-familia",
      "label": "Orientar familiares sobre a reação adversa",
      "categoria": "comunicacao",
      "custoTempo": 1,
      // Sem efeito mecânico de propósito: explicar o quadro à família é
      // valioso (alinhamento, redução de tensão no ambiente), mas não é
      // uma conduta terapêutica — dar-lhe efeito em riscoIminente
      // inflaria uma ação de comunicação como se fosse tratamento.
      "efeitoImediato": {},
      "condicaoDeUso": "Alinhamento com acompanhantes e redução do estresse no entorno.",
      "resultadoTexto": "A família é tranquilizada ao entender que o quadro é um efeito colateral medicamentoso tratável, ajudando a conter a agitação sem contenções inadequadas.",
      "repetivel": false
    }
  ],
  "turnosMaximos": 8,
  "hipotesesDiferenciais": [
    {
      "id": "acatisia-grave",
      "label": "Acatisia Grave / Tempestade Acatísica",
      "correta": true,
      "porque": "Associação temporal clara com aumento de antipsicótico de alta potência (haloperidol) e presença do binômio característico: inquietação motora objetiva (deambulação incessante) somada a uma angústia/necessidade subjetiva intolerável de se mover."
    },
    {
      "id": "piora-psicose-agidada",
      "label": "Exacerbação de Psicose com Agitação",
      "correta": false,
      "porque": "A agitação do paciente é centrada na necessidade física incoercível de mover o corpo e no desespero com essa sensação, sem piora de delírios/alucinações ou desorganização do pensamento."
    },
    {
      "id": "transtorno-panico-ansiedade",
      "label": "Crise de Pânico / Ansiedade Aguda",
      "correta": false,
      "porque": "A ansiedade pura não justifica a inquietação motora ininterrupta dos membros inferiores e o pacing mecânico desencadeado imediatamente após a titulação do antipsicótico."
    }
  ],
  "limiaresDesfecho": {
    // Reduzido de FC/PA em valores de normalidade exata (85, 120/80)
    // pro achado que de fato define a resolução da acatisia grave:
    // a agitação psicomotora (o "não conseguir parar de se mexer" que
    // dá nome ao quadro). FC/PA seguem protegidas pelos limiares de
    // óbito/piora abaixo, não fazem mais parte do alvo de vitória —
    // mesmo padrão adotado nos outros casos do módulo após a Fase 3.
    "estabilizacao": {
      "agitacaoPsicomotora": 3,
      "riscoIminente": 0
    },
    "obito": {
      "frequenciaCardiaca": 160,
      "pressaoArterial": {
        "sistolica": 190,
        "diastolica": 115
      },
      "riscoIminente": 10
    },
    "piora": {
      "frequenciaCardiaca": 135,
      "pressaoArterial": {
        "sistolica": 165,
        "diastolica": 105
      },
      "riscoIminente": 8.5
    }
  }
};
