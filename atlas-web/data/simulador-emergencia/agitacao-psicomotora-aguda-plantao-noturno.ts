import { CasoSimuladorEmergencia } from "./types";

export const agitacaoPsicomotoraAgudaPlantaoNoturno: CasoSimuladorEmergencia = {
  "id": "agitacao-psicomotora-aguda-plantao-noturno",
  "emergenciaBaseId": "agitacao-psicomotora-aguda",
  "arquetipo": "vitais",
  "nomeAnedotico": "Plantão de sexta-feira no pronto-socorro geral",
  "historiaClinica": "Carlos, 34 anos, foi trazido pela segurança e pela família após apresentar agitação psicomotora súbita e intensa em via pública, proferindo ameaças, quebrando objetos e recusando qualquer abordagem. A família relata histórico de transtorno bipolar com episódios de mania e uso recente de cocaína e álcool em uma festa. Ao assumir o plantão, o paciente encontra-se extremamente hostil, com fala acelerada, invadindo o espaço físico da equipe e com alto risco de agressão iminente. A equipe de enfermagem aguarda sua conduta imediata para garantir a segurança no leito.",
  "sinaisVitaisIniciais": {
    "frequenciaCardiaca": 128,
    "pressaoArterial": {
      "sistolica": 155,
      "diastolica": 95
    },
    "temperatura": 37.8,
    "saturacaoO2": 97,
    "nivelConsciencia": "confuso",
    "agitacaoPsicomotora": 9,
    "riscoIminente": 7
  },
  "regrasDeEvolucaoNatural": [
    {
      "condicao": "Agitação psicomotora aguda e hiperatividade adrenérgica sem contenção ou controle",
      "efeitoPorTurno": {
        "frequenciaCardiaca": 5,
        "pressaoArterial": {
          "sistolica": 10
        },
        "agitacaoPsicomotora": 1,
        "riscoIminente": 1
      }
    }
  ],
  "acoesDisponiveis": [
    {
      "id": "de-escalacao-verbal",
      "label": "Tentar de-escalação verbal com postura calma e não confrontativa",
      "categoria": "comunicacao",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -3,
        "pressaoArterial": {
          "sistolica": -5
        },
        "agitacaoPsicomotora": -1,
        "riscoIminente": -1
      },
      "condicaoDeUso": "Indicado como primeira linha antes de intervenções físicas",
      "resultadoTexto": "Carlos mantém-se hiperativo, gesticulando agressivamente e recusando o diálogo, mas a equipe consegue manter distância segura.",
      "repetivel": false,
      "acaoAncora": false,
      "definePlano": false
    },
    {
      "id": "administrar-ziprasidona-im",
      "label": "Administrar ziprasidona 20 mg IM",
      "categoria": "medicacao",
      "medicamentoId": "ziprasidona",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -15,
        "pressaoArterial": {
          "sistolica": -15
        },
        "agitacaoPsicomotora": -4,
        "riscoIminente": -4
      },
      "condicaoDeUso": "Indicado para contenção química rápida em agitação grave",
      "resultadoTexto": "Medicamento administrado por via intramuscular. O paciente começa a apresentar redução gradual da agitação e relaxamento muscular após 15 minutos.",
      "repetivel": true,
      "acaoAncora": true,
      "definePlano": false
    },
    {
      "id": "administrar-haloperidol-prometazina",
      "label": "Administrar haloperidol 5 mg IM + prometazina 50 mg IM",
      "categoria": "medicacao",
      "medicamentoId": "haloperidol",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -10,
        "pressaoArterial": {
          "sistolica": -10
        },
        "agitacaoPsicomotora": -4,
        "riscoIminente": -3
      },
      "condicaoDeUso": "Indicado para controle de agitação psicótica grave",
      "resultadoTexto": "Associação aplicada no deltoide. O paciente reduz a agitação motora de forma expressiva, facilitando o exame físico.",
      "repetivel": true,
      "acaoAncora": false,
      "definePlano": false
    },
    {
      "id": "glicemia-capilar",
      "label": "Realizar glicemia capilar imediata",
      "categoria": "exame",
      "custoTempo": 0,
      "efeitoImediato": {},
      "condicaoDeUso": "Indicado para afastar causas orgânicas de agitação",
      "resultadoTexto": "Glicemia capilar: 104 mg/dL. Hipoglicemia afastada como causa base do quadro.",
      "repetivel": false,
      "acaoAncora": false,
      "definePlano": true
    },
    {
      "id": "contencao-mecanica",
      "label": "Realizar contenção mecânica em leito com equipe de segurança",
      "categoria": "contencao",
      "custoTempo": 1,
      "efeitoImediato": {
        "agitacaoPsicomotora": -3,
        "riscoIminente": -2
      },
      "condicaoDeUso": "Indicado se risco iminente de agressão física grave e falha de outras vias",
      "resultadoTexto": "Paciente contido mecanicamente em decúbito dorsal com monitorização contínua de sinais vitais, garantindo a integridade física da equipe.",
      "repetivel": false,
      "acaoAncora": false,
      "definePlano": false
    },
    {
      "id": "administrar-diazepam-alta-dose",
      "label": "Administrar diazepam 20 mg IV rápido",
      "categoria": "medicacao",
      "medicamentoId": "diazepam",
      "custoTempo": 1,
      "efeitoImediato": {
        "agitacaoPsicomotora": -5
      },
      "condicaoDeUso": "Indicado para sedação rápida",
      "riscoSeIncorreta": {
        "frequenciaCardiaca": 10,
        "saturacaoO2": -6,
        "agitacaoPsicomotora": -2,
        "riscoIminente": 3
      },
      "resultadoTexto": "Administração realizada. O paciente sedou profundamente, mas apresentou queda súbita da saturação de oxigênio e bradicipneia.",
      "repetivel": false,
      "acaoAncora": false,
      "gravidadeErro": "grave"
    },
    {
      // Substituída na revisão manual: a geração original tinha
      // "aumentar-estimulante" (metilfenidato 20mg VO "pra focar o
      // paciente") como armadilha — clinicamente implausível demais pra
      // valer como escolha tentadora (nenhum clínico cogitaria dar um
      // estimulante a um paciente em crise adrenérgica aguda por cocaína;
      // viola a regra de autoria de que toda armadilha precisa ser
      // plausível, não só decorativa). Trocado pelo contraponto clássico
      // de prova de residência pra intoxicação por cocaína: bloqueio
      // beta-adrenérgico isolado deixa a estimulação alfa sem oposição,
      // causando pico hipertensivo paradoxal — um erro genuinamente
      // tentador (o clínico vê taquicardia/hipertensão no monitor e
      // reflexivamente quer "tratar o número"), não um erro óbvio.
      "id": "administrar-propranolol",
      "label": "Administrar propranolol 40 mg VO para controlar a taquicardia",
      "categoria": "medicacao",
      "medicamentoId": "propranolol",
      "custoTempo": 1,
      "efeitoImediato": {},
      "condicaoDeUso": "Considerar no controle de taquicardia associada à agitação.",
      "riscoSeIncorreta": {
        "frequenciaCardiaca": 5,
        "pressaoArterial": {
          "sistolica": 35,
          "diastolica": 20
        },
        "riscoIminente": 1
      },
      "resultadoTexto": "O bloqueio beta-adrenérgico isolado, num quadro de intoxicação por cocaína, deixa a estimulação alfa-adrenérgica sem oposição. A pressão arterial dispara e o paciente desenvolve dor torácica súbita, com risco de vasoespasmo coronariano.",
      "repetivel": false,
      "acaoAncora": false,
      "gravidadeErro": "grave"
    }
  ],
  "turnosMaximos": 6,
  "hipotesesDiferenciais": [
    {
      "id": "agitacao-psicomotora-aguda",
      "label": "Agitação Psicomotora Aguda / Intoxicação por Substâncias",
      "correta": true,
      "porque": "O quadro de hiperatividade motora intensa associado ao histórico de uso de cocaína e álcool, com sinais vitais alterados e hostilidade, confirma a agitação psicomotora aguda com etiologia mista."
    },
    {
      "id": "catatonia-maligna",
      "label": "Catatonia Maligna",
      "correta": false,
      "porque": "Apresenta agitação e hiperatividade em vez de estupor, negativismo ou catalepsia característicos da catatonia."
    },
    {
      "id": "sindrome-neuroleptica-maligna",
      "label": "Síndrome Neuroléptica Maligna",
      "correta": false,
      "porque": "Embora haja hipertermia leve, o paciente não apresenta rigidez muscular severa generalizada ou uso prévio prolongado de antipsicóticos típicos em altas doses."
    }
  ],
  "limiaresDesfecho": {
    // pressaoArterial e temperatura removidas do alvo de estabilização
    // (a geração original exigia PA<=125/80 e temperatura<=36.8): nenhuma
    // ação do caso reduz pressaoArterial.diastolica ou temperatura — a
    // única evolução que toca diastólica/temperatura é nula, e o único
    // jeito de baixar sistólica é por atrito indireto via medicação, que
    // só converge exatamente no último turno com zero de margem. O alvo
    // original era matematicamente inatingível pra diastólica/temperatura
    // (nenhum mecanismo no caso as move) — mesmo padrão de "meta de sinal
    // vital exato-normal inatingível" já corrigido nos outros casos do
    // módulo. frequenciaCardiaca mantida: convirja com folga real (~2
    // turnos de sobra) via qualquer sequência de tratamento válida,
    // verificado por simulação.
    "estabilizacao": {
      "frequenciaCardiaca": 90,
      "agitacaoPsicomotora": 1,
      "riscoIminente": 0
    },
    "obito": {
      "frequenciaCardiaca": 170,
      "pressaoArterial": {
        "sistolica": 210,
        "diastolica": 130
      },
      "temperatura": 40.5,
      "saturacaoO2": 75,
      // agitacaoPsicomotora removida do bloco de óbito (a geração
      // original tinha 10 aqui): o valor inicial do caso já é 9, e a
      // evolução natural soma +1/turno sem nenhuma ação tocá-la a tempo
      // no MESMO turno — ou seja, literalmente qualquer ação escolhida,
      // incluindo a conduta correta, clampava agitacaoPsicomotora em 10
      // e matava o paciente já no turno 1, mesmo administrando ziprasidona
      // (bug real, verificado por simulação: sequência 100% correta
      // morria antes de qualquer chance de agir). Agitação motora por si
      // só não é a causa fisiológica de óbito nos outros casos do módulo
      // (é proxy comportamental/de risco, não achado letal direto como
      // FC/PA/temperatura/hipóxia/riscoIminente) — mantida só como alarme
      // em "piora" abaixo, que não é um desfecho terminal.
      "riscoIminente": 10
    },
    "piora": {
      "frequenciaCardiaca": 150,
      "agitacaoPsicomotora": 8,
      "riscoIminente": 8
    }
  }
};
