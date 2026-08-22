import { CasoSimuladorEmergencia } from "./types";

export const overdoseTriciclicosPlantaoUrgencia: CasoSimuladorEmergencia = {
  "id": "overdose-triciclicos-plantao-urgencia",
  "emergenciaBaseId": "overdose-triciclicos",
  "arquetipo": "vitais",
  "nomeAnedotico": "Plantão Crítico: O Alerta do QRS",
  "historiaClinica": "Carlos, 28 anos, foi encontrado desacordado em seu quarto por familiares, ao lado de cartelas vazias de amitriptilina pertencentes a sua avó, após uma discussão familiar grave. No momento em que você assume o plantão na sala vermelha, o paciente apresenta-se torporoso, com agitação psicomotora intermitente, taquicardia sinusal intensa, mucosas excessivamente secas e midríase, estando o quadro cardiotóxico e anticolinérgico plenamente instalado.",
  "sinaisVitaisIniciais": {
    "frequenciaCardiaca": 135,
    "pressaoArterial": {
      "sistolica": 85,
      "diastolica": 50
    },
    "temperatura": 38.5,
    "saturacaoO2": 91,
    "nivelConsciencia": "torporoso",
    "agitacaoPsicomotora": 6,
    "riscoIminente": 7,
    "parametrosClinicos": {
      "qrs": { "label": "QRS", "valor": 140, "unidade": "ms" }
    }
  },
  "regrasDeEvolucaoNatural": [
    {
      "condicao": "Cardiotoxicidade e acidose não tratadas em overdose de tricíclicos",
      "efeitoPorTurno": {
        "temperatura": 0.2,
        "riscoIminente": 1,
        "parametrosClinicos": { "qrs": 3 }
      }
    }
  ],
  "acoesDisponiveis": [
    {
      "id": "bicarbonato-sodio",
      "label": "Administrar Bicarbonato de Sódio IV",
      "categoria": "medicacao",
      "custoTempo": 1,
      "efeitoImediato": {
        "temperatura": -0.3,
        "riscoIminente": -2.5,
        "parametrosClinicos": { "qrs": -12 }
      },
      "condicaoDeUso": "Indicado para reverter cardiotoxicidade e alargamento do QRS",
      "resultadoTexto": "Bicarbonato de sódio infundido. O pH sérico eleva-se, favorecendo a redução do bloqueio dos canais de sódio cardíacos.",
      "repetivel": true
    },
    {
      "id": "carvao-ativado",
      "label": "Administrar Carvão Ativado por SNG",
      "categoria": "medicacao",
      "custoTempo": 1,
      "efeitoImediato": {
        "riscoIminente": -1
      },
      "condicaoDeUso": "Via aérea protegida e ingestão recente",
      "resultadoTexto": "Carvão ativado administrado com sucesso, reduzindo a absorção gastrointestinal remanescente do fármaco.",
      "repetivel": false
    },
    {
      "id": "suporte-oxigenio",
      "label": "Instalar Oxigenoterapia sob Máscara",
      "categoria": "suporte",
      "custoTempo": 0,
      "efeitoImediato": {
        "saturacaoO2": 5
      },
      "condicaoDeUso": "Saturação de O2 abaixo de 95%",
      "resultadoTexto": "Oxigênio suplementar instalado. A saturação recupera-se para níveis seguros.",
      "repetivel": false
    },
    {
      "id": "solucao-fisiologica",
      "label": "Expandir Volume com Solução Fisiológica IV",
      "categoria": "suporte",
      "custoTempo": 1,
      "efeitoImediato": {
        "pressaoArterial": {
          "sistolica": 15
        }
      },
      "condicaoDeUso": "Hipotensão arterial e má perfusão — expansão volêmica dá suporte à pressão, mas não trata a cardiotoxicidade em si.",
      "resultadoTexto": "Expansão volêmica realizada, promovendo leve melhora nos níveis pressóricos.",
      "repetivel": true
    },
    {
      "id": "ecg-seriado",
      "label": "Solicitar Eletrocardiograma Seriado",
      "categoria": "exame",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Monitorização contínua do intervalo QRS e QT",
      "resultadoTexto": "ECG demonstra taquicardia sinusal e eixo desviado para a direita.",
      // Genuinamente decisiva: o QRS seriado é o que define a
      // indicação e a titulação do bicarbonato na overdose de
      // tricíclicos — não é feedback decorativo. O valor real (não mais
      // texto fixo) é mostrado via parametroClinicoRevelado.
      "definePlano": true,
      "parametroClinicoRevelado": "qrs",
      "repetivel": true
    },
    {
      "id": "protecao-via-aerea-iot",
      "label": "Proteger via aérea (intubação orotraqueal) antes de prosseguir",
      "categoria": "suporte",
      "custoTempo": 1,
      "efeitoImediato": {
        "saturacaoO2": 8,
        "riscoIminente": -1.5
      },
      "condicaoDeUso": "Indicado com rebaixamento importante do nível de consciência — protege contra aspiração e permite descontaminação (carvão ativado) com segurança.",
      "resultadoTexto": "Via aérea protegida. A saturação melhora e a equipe pode prosseguir com descontaminação e demais medidas com segurança.",
      "repetivel": false
    },
    {
      "id": "benzodiazepinico-convulsao",
      "label": "Administrar Lorazepam IV para agitação/risco convulsivo",
      "categoria": "medicacao",
      "medicamentoId": "lorazepam",
      "custoTempo": 1,
      "efeitoImediato": {
        "agitacaoPsicomotora": -3,
        "riscoIminente": -1
      },
      "condicaoDeUso": "Primeira linha para agitação e convulsões na intoxicação por tricíclicos — nunca fenitoína, que agrava o bloqueio de canais de sódio.",
      "resultadoTexto": "Benzodiazepínico administrado. Agitação reduzida, sem depressão respiratória significativa nesta dose.",
      "repetivel": true
    },
    {
      "id": "vasopressor-noradrenalina",
      "label": "Iniciar noradrenalina para hipotensão refratária",
      "categoria": "medicacao",
      "custoTempo": 1,
      "efeitoImediato": {
        "pressaoArterial": {
          "sistolica": 20
        },
        "riscoIminente": -1
      },
      "condicaoDeUso": "Reservado a hipotensão refratária à expansão volêmica — vasopressor de ação direta; evitar agentes que dependem de recaptação de catecolaminas.",
      "resultadoTexto": "Noradrenalina iniciada em bomba de infusão. Pressão arterial responde ao suporte vasopressor direto.",
      "repetivel": true
    },
    {
      "id": "chamar-uti",
      "label": "Solicitar Vaga de UTI com Urgência",
      "categoria": "comunicacao",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Necessidade de suporte avançado contínuo por 24h",
      "resultadoTexto": "A equipe da UTI confirma o leito e o encaminhamento imediato do paciente após estabilização inicial.",
      "repetivel": false
    },
    {
      "id": "manter-antipsicotico",
      "label": "Administrar Antipsicótico Sedativo",
      "categoria": "medicacao",
      "medicamentoId": "haloperidol",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Pode parecer razoável para sedar a agitação intermitente, sem reconhecer o bloqueio de canais de sódio já em curso.",
      "riscoSeIncorreta": {
        "temperatura": 0.5,
        "riscoIminente": 3
      },
      // "fatal": este é o caso mais frágil hemodinamicamente do módulo
      // (PA 85/50 e riscoIminente 7/10 já na chegada) — potencializar o
      // bloqueio de canais de sódio cardíacos com outro agente que
      // também bloqueia esses canais é a combinação mais perigosa entre
      // as 7 armadilhas do módulo, com risco real de arritmia maligna.
      "gravidadeErro": "fatal",
      "repetivel": false
    }
  ],
  // Elevado de 6 pra 8: a titulação de bicarbonato guiada por ECG
  // seriado + suporte hemodinâmico realisticamente não se resolve em
  // poucos minutos — turnosMaximos:6 tornava a meta multiparamétrica da
  // Fase 1 inatingível mesmo com conduta correta.
  "turnosMaximos": 8,
  "hipotesesDiferenciais": [
    {
      "id": "overdose-triciclicos",
      "label": "Overdose de antidepressivos tricíclicos",
      "correta": true,
      "porque": "Cartelas vazias de amitriptilina + tríade cardiotóxica/anticolinérgica (taquicardia, hipotensão, mucosas secas, midríase, rebaixamento de consciência) é o quadro clássico de intoxicação por tricíclicos — o QRS alargado no ECG confirma a cardiotoxicidade por bloqueio de canais de sódio."
    },
    {
      "id": "intoxicacao-anticolinergica-isolada",
      "label": "Síndrome anticolinérgica isolada (sem cardiotoxicidade)",
      "correta": false,
      "porque": "Explicaria mucosas secas e midríase, mas não o QRS alargado nem a hipotensão marcada — a síndrome anticolinérgica pura não costuma cursar com bloqueio de canais de sódio cardíacos."
    },
    {
      "id": "overdose-benzodiazepinicos",
      "label": "Overdose isolada de benzodiazepínicos",
      "correta": false,
      "porque": "Explicaria o torpor, mas não a taquicardia, a midríase, as mucosas secas nem o QRS alargado — benzodiazepínicos isolados tendem a cursar com miose relativa e sinais vitais mais estáveis, não esse quadro cardiotóxico/anticolinérgico."
    },
    {
      "id": "sepse-com-choque",
      "label": "Sepse com choque séptico",
      "correta": false,
      "porque": "Explicaria hipotensão e taquicardia, mas não a midríase, as mucosas secas nem o achado eletrocardiográfico específico — e não há foco infeccioso nem febre alta compatível na história."
    }
  ],
  "limiaresDesfecho": {
    // temperatura saiu do alvo de estabilização: a febre discreta aqui
    // é achado secundário (efeito anticolinérgico leve), não o marcador
    // que define resolução da cardiotoxicidade por tricíclicos (esse é
    // o QRS, ainda não rastreado como parâmetro — ver Fase 4). PA
    // sistólica entrou no lugar, pra impedir declarar "estabilizado"
    // com o paciente ainda hipotenso (85/50 na chegada).
    "estabilizacao": {
      "pressaoArterial": {
        "sistolica": 100
      },
      "riscoIminente": 0
    },
    "obito": {
      "temperatura": 41.5,
      "riscoIminente": 10
    },
    "piora": {
      "temperatura": 40,
      "riscoIminente": 9
    }
  }
};
