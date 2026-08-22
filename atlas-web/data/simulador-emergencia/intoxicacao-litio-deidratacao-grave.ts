import { CasoSimuladorEmergencia } from "./types";

export const intoxicacaoLitioDeidratacaoGrave: CasoSimuladorEmergencia = {
  "id": "intoxicacao-litio-deidratacao-grave",
  "emergenciaBaseId": "intoxicacao-litio",
  "arquetipo": "vitais",
  "nomeAnedotico": "O Tremor do Seu Osvaldo",
  "historiaClinica": "Seu Osvaldo, 68 anos, em uso crônico de Carbonato de Lítio (1200mg/dia) para Transtorno Bipolar, apresenta quadro de diarreia e febrícula há 3 dias. Por conta própria e para alívio de dor articular, tomou Diclofenaco por dois dias seguidos. Foi trazido pela família ao pronto-socorro apresentando confusão mental, tremores grosseiros em extremidades, fala arrastada e episódios de mioclonias. Ao dar entrada na sala vermelha, o quadro neurológico e a desidratação já estão francamente instalados.",
  "sinaisVitaisIniciais": {
    "frequenciaCardiaca": 118,
    "pressaoArterial": {
      "sistolica": 90,
      "diastolica": 55
    },
    "temperatura": 37.9,
    "saturacaoO2": 93,
    "nivelConsciencia": "confuso",
    "agitacaoPsicomotora": 6,
    "riscoIminente": 6.5,
    // rigidezMuscular NÃO é usado aqui (era um erro semiológico do
    // desenho original — lítio causa tremor grosseiro/mioclonia/
    // hiper-reflexia, não rigidez em roda denteada, que é achado de
    // NMS/catatonia). tremor e litemia são os achados corretos deste
    // quadro, agora como parâmetros dinâmicos reais em vez de texto
    // fixo no resultado do exame.
    "parametrosClinicos": {
      "tremor": { "label": "Tremor/mioclonias", "valor": 6, "unidade": "/10" },
      "litemia": { "label": "Litemia", "valor": 3.8, "unidade": "mEq/L", "casasDecimais": 1 }
    }
  },
  "regrasDeEvolucaoNatural": [
    {
      "condicao": "Neurotoxicidade progressiva por acúmulo e retenção renal de Lítio",
      "efeitoPorTurno": {
        "frequenciaCardiaca": 4,
        "pressaoArterial": {
          "sistolica": -4
        },
        "temperatura": 0.3,
        "saturacaoO2": -0.6,
        "agitacaoPsicomotora": 0.5,
        "riscoIminente": 0.8,
        "parametrosClinicos": { "tremor": 0.3, "litemia": 0.1 }
      }
    }
  ],
  "acoesDisponiveis": [
    {
      // Conduta etiológica central da intoxicação por lítio — antes desta
      // reforma tinha custoTempo:1/efeito -0.5 contra uma evolução
      // natural de +0.8/turno, ou seja, efeito líquido POSITIVO (o
      // escore piorava ao suspender o lítio). Agora custoTempo:0
      // (ordem instantânea) e magnitude >= o adjuvante repetível mais
      // forte (hemodiálise, -4).
      "id": "suspender-litio",
      "label": "Suspender Lítio e AINE imediatamente",
      "categoria": "suporte",
      "custoTempo": 0,
      "efeitoImediato": {
        "riscoIminente": -4.2,
        "parametrosClinicos": { "tremor": -0.5 }
      },
      "resultadoTexto": "Uso de Lítio e anti-inflamatórios interrompido. Evitada nova absorção enteral do fármaco e insulto renal adicional.",
      "repetivel": false,
      "acaoAncora": true
    },
    {
      "id": "hidratacao-venosa-vigorosa",
      "label": "Hidratação Venosa Vigorosa (Salina 0,9% 1000ml IV em bomba)",
      "categoria": "suporte",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -12,
        "pressaoArterial": {
          "sistolica": 18
        },
        "temperatura": -0.4,
        "riscoIminente": -1
      },
      "condicaoDeUso": "Indicado para restaurar volemia e excreção renal de lítio",
      "resultadoTexto": "Expansão volêmica iniciada. Aumenta a perfusão renal e melhora a pressão arterial, favorecendo a excreção urinária de lítio.",
      // Reidratação vigorosa é um protocolo contínuo, não uma dose
      // única — precisa ser repetivel:true pra dar ao jogador uma forma
      // real de sustentar FC/PA/temperatura enquanto a hemodiálise
      // (custoTempo mais caro) faz o trabalho de remover o lítio.
      "repetivel": true
    },
    {
      "id": "oxigenioterapia",
      "label": "Instalar Cateter de O2 a 3 L/min",
      "categoria": "suporte",
      "custoTempo": 1,
      "efeitoImediato": {
        "saturacaoO2": 5,
        "riscoIminente": -0.4
      },
      "resultadoTexto": "Cateter nasal instalado. Oxigenação tecidual normalizada.",
      // O cateter fica instalado (fluxo pode ser reajustado) — não é
      // uma dose única; precisa ser repetivel:true pra existir alguma
      // forma de sustentar a saturação ao longo de várias horas de
      // manejo (hemodiálise + rebote), já que é a única ação do caso
      // que afeta saturacaoO2.
      "repetivel": true
    },
    {
      "id": "solicitar-litemia-funcao-renal",
      "label": "Solicitar Litemia de Urgência, Função Renal e Eletrólitos",
      "categoria": "exame",
      "custoTempo": 1,
      "efeitoImediato": {},
      "resultadoTexto": "Creatinina: 2,4 mg/dL (Insuficiência Renal Aguda). Ureia: 88 mg/dL. Na: 132 mEq/L, K: 4,9 mEq/L.",
      "definePlano": true,
      "parametroClinicoRevelado": "litemia",
      "repetivel": true
    },
    {
      "id": "solicitar-hemodialise-uti",
      "label": "Acionar Nefrologia e UTI para Hemodiálise de Emergência",
      "categoria": "medicacao",
      "custoTempo": 2,
      "efeitoImediato": {
        "frequenciaCardiaca": -8,
        "agitacaoPsicomotora": -1,
        "riscoIminente": -4,
        "parametrosClinicos": { "litemia": -1.5, "tremor": -0.5 }
      },
      "condicaoDeUso": "Indicado em litemia > 2,5 mEq/L com disfunção renal e alteração neurológica — é o tratamento definitivo, que remove diretamente o lítio do sangue. Pode ser repetida: é comum precisar de mais de uma sessão pelo fenômeno de rebote (redistribuição do lítio tecidual de volta pro sangue após a diálise).",
      "resultadoTexto": "Sessão de hemodiálise realizada. Litemia reduzida significativamente; paciente sob monitorização para rebote.",
      "repetivel": true
    },
    {
      "id": "lorazepam-iv",
      "label": "Administrar Lorazepam 2mg IV para abalos mioclônicos",
      "categoria": "medicacao",
      "medicamentoId": "lorazepam",
      "custoTempo": 1,
      "efeitoImediato": {
        "agitacaoPsicomotora": -2,
        "riscoIminente": -0.8,
        "parametrosClinicos": { "tremor": -1.5 }
      },
      "condicaoDeUso": "Para controle de mioclonias e agitação neuromuscular",
      "resultadoTexto": "Benzodiazepínico administrado. Observada redução na intensidade das mioclonias e no abalo muscular.",
      "repetivel": true
    },
    {
      "id": "explicar-familia-litio",
      "label": "Explicar à família a gravidade do quadro e a suspensão definitiva do lítio",
      "categoria": "comunicacao",
      "custoTempo": 1,
      "efeitoImediato": {},
      "resultadoTexto": "A família relata que Seu Osvaldo também tomou Diclofenaco por conta própria nos últimos 2 dias — informação que reforça a hipótese de lesão renal aguda precipitando a intoxicação.",
      "repetivel": false
    },
    {
      "id": "administrar-haloperidol-erro",
      "label": "Administrar Haloperidol 5mg IV para conter agitação",
      "categoria": "medicacao",
      "medicamentoId": "haloperidol",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Pode parecer razoável se a agitação e a confusão forem lidas como quadro psicótico isolado, não como neurotoxicidade por lítio em curso.",
      "riscoSeIncorreta": {
        "temperatura": 0.8,
        "agitacaoPsicomotora": 2,
        "riscoIminente": 4,
        "parametrosClinicos": { "tremor": 3 }
      },
      // "fatal": mantido no tier mais severo — não por a interação ser
      // dogmaticamente "irreversível" (a redação anterior exagerava
      // isso; ver condicaoDeUso acima), mas porque este caso específico
      // já chega com risco 6,5/10 e neurotoxicidade em curso, e a
      // simulação de recuperação mostrou que, com o conjunto de ações
      // disponíveis neste caso, não há sequência que reverta 5 sinais
      // vitais se degradando ao mesmo tempo (risco, agitação, rigidez,
      // temperatura, PA) dentro de um orçamento de turnos plausível —
      // ao contrário de NMS/serotonina, aqui não há folga real pra
      // classificar esse erro como recuperável sem inflar o caso além
      // do razoável.
      "gravidadeErro": "fatal",
      "repetivel": false
    },
    {
      "id": "administrar-hidroclorotiazida-erro",
      "label": "Administrar Hidroclorotiazida 25mg para forçar diurese",
      "categoria": "medicacao",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Pode parecer razoável se a lógica for 'forçar a eliminação do lítio pela urina' — na prática, diuréticos tiazídicos reduzem a depuração de lítio (aumentam sua reabsorção proximal por contração de volume).",
      "riscoSeIncorreta": {
        "frequenciaCardiaca": 15,
        "pressaoArterial": {
          "sistolica": -15
        },
        "riscoIminente": 1
      },
      // "recuperavel": o efeito é mais lento (reabsorção tubular
      // aumentada leva tempo para elevar a litemia de forma relevante)
      // que uma interação farmacológica aguda — uma dose isolada,
      // corrigida a seguir com suspensão e hidratação, não compromete
      // o desfecho.
      "gravidadeErro": "recuperavel",
      "repetivel": false
    }
  ],
  // Intoxicação por lítio grave com indicação de hemodiálise é, na
  // prática, um curso de várias horas (sessão de diálise + vigilância
  // de rebote) — turnosMaximos maior que os demais casos do módulo
  // reflete isso, não é só folga de jogo.
  "turnosMaximos": 14,
  "hipotesesDiferenciais": [
    {
      "id": "intoxicacao-litio",
      "label": "Intoxicação por lítio",
      "correta": true,
      "porque": "Uso crônico de lítio + fator precipitante claro (diarreia/febrícula reduzindo volume, mais AINE reduzindo a filtração glomerular) + tremor grosseiro, mioclonias e fala arrastada — o padrão neurológico é o de neurotoxicidade por acúmulo de lítio, não de rigidez ou clônus de outras síndromes."
    },
    {
      "id": "delirium-por-desidratacao",
      "label": "Delirium por desidratação/distúrbio metabólico isolado",
      "correta": false,
      "porque": "A desidratação contribui, mas não explica por si só o tremor grosseiro e as mioclonias — esses achados neuromusculares específicos apontam para neurotoxicidade por um fármaco, não só distúrbio hidroeletrolítico."
    },
    {
      "id": "avc-isquemico",
      "label": "AVC isquêmico agudo",
      "correta": false,
      "porque": "Explicaria confusão e fala arrastada, mas não há déficit focal relatado, e o quadro bilateral simétrico (tremor + mioclonias) associado a um fator precipitante farmacocinético claro é atípico para evento vascular focal."
    },
    {
      "id": "sindrome-neuroleptica-maligna",
      "label": "Síndrome Neuroléptica Maligna",
      "correta": false,
      "porque": "Não há antipsicótico na história, e o achado neuromuscular esperado seria rigidez em cano de chumbo com hipertermia marcada, não tremor grosseiro/mioclonias com febrícula discreta."
    }
  ],
  "limiaresDesfecho": {
    // Metas reduzidas de 7 campos (com valores de normalidade exata —
    // FC 80, SpO2 97, consciência "alerta") pro achado que realmente
    // define resolução da neurotoxicidade por lítio: agitação. tremor e
    // litemia (parametrosClinicos) não são checados pelo motor como
    // alvo de vitória — verificarDesfecho/avaliarCampos ainda não lê
    // parametrosClinicos, só os campos fixos de SinaisVitais; eles
    // continuam mostrados na tela como achado narrativo/de progresso
    // real, não como condição mecânica de desfecho. temperatura, FC e
    // PA seguem fora do alvo de estabilização pelo mesmo motivo de
    // antes (não são o achado definidor deste quadro, e a febrícula
    // inicial já discreta invertia a direção inferida pelo motor).
    // Hipotensão grave continua barrada por um limiar de óbito dedicado
    // abaixo, não pelo alvo de vitória.
    "estabilizacao": {
      "agitacaoPsicomotora": 3
    },
    "obito": {
      "frequenciaCardiaca": 160,
      "pressaoArterial": {
        "sistolica": 45
      },
      "temperatura": 41,
      "saturacaoO2": 80,
      "riscoIminente": 10,
      "nivelConsciencia": "coma"
    },
    "piora": {
      "frequenciaCardiaca": 140,
      "temperatura": 39.5,
      "saturacaoO2": 88,
      "riscoIminente": 8.5,
      "nivelConsciencia": "torporoso"
    }
  }
};
