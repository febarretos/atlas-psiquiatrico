import { CasoSimuladorEmergencia } from "./types";

export const plantaoNoturnoDistonia: CasoSimuladorEmergencia = {
  "id": "plantao-noturno-distonia",
  "emergenciaBaseId": "distonia-aguda",
  "arquetipo": "vitais",
  "nomeAnedotico": "Emergência na sala de observação psiquiátrica",
  "historiaClinica": "Paciente de 21 anos, sexo masculino, trazido ao pronto-socorro por familiares após apresentar, há cerca de 4 horas, rigidez cervical súbita e desvio involuntário dos olhos para cima, acompanhados de intensa angústia. Consta em prontuário que iniciou haloperidol oral há 2 dias para manejo de sintomas psicóticos agudos. Ao assumir o plantão, o paciente encontra-se em crise oculógira franca, com torcicolo acentuado e dificuldade na fala, mantendo-se plenamente consciente, porém extremamente agitado e amedrontado pelo quadro súbito.",
  "sinaisVitaisIniciais": {
    "frequenciaCardiaca": 105,
    "pressaoArterial": {
      "sistolica": 135,
      "diastolica": 85
    },
    "temperatura": 36.8,
    "saturacaoO2": 97,
    "nivelConsciencia": "alerta",
    "agitacaoPsicomotora": 7,
    "rigidezMuscular": 8,
    "riscoIminente": 6
  },
  "regrasDeEvolucaoNatural": [
    {
      "condicao": "Agravamento da distonia e manutenção do estresse agudo",
      "efeitoPorTurno": {
        "frequenciaCardiaca": 3,
        "agitacaoPsicomotora": 1,
        "rigidezMuscular": 1,
        "riscoIminente": 1
      }
    }
  ],
  "acoesDisponiveis": [
    {
      "id": "administrar-biperideno",
      "label": "Administrar biperideno 5 mg IM",
      "categoria": "medicacao",
      "medicamentoId": "biperideno",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -15,
        "agitacaoPsicomotora": -5,
        "rigidezMuscular": -7,
        "riscoIminente": -6
      },
      "condicaoDeUso": "Indicado para reversão rápida de sintomas extrapiramidais agudos",
      "resultadoTexto": "O paciente recebeu biperideno intramuscular. Em poucos minutos, observa-se relaxamento gradual da musculatura cervical, cessação do desvio ocular e retorno do padrão respiratório e postural normal.",
      // repetivel:true (a geração original tinha false): na prática
      // clínica, resposta parcial ao anticolinérgico IM é comum e
      // justifica uma segunda dose em ~30 min — sem isso, rigidezMuscular
      // ficava matematicamente PRESO em 2 pra sempre (a evolução natural
      // soma +1/turno, e o único adjuvante repetível, diazepam, soma -1/
      // turno em rigidezMuscular — ponto fixo exato, nunca chega no alvo
      // de estabilização rigidezMuscular:0). Verificado por simulação.
      "repetivel": true,
      "acaoAncora": true
    },
    {
      "id": "suspender-haloperidol",
      "label": "Suspender o uso do haloperidol",
      "categoria": "medicacao",
      "medicamentoId": "haloperidol",
      "custoTempo": 0,
      "efeitoImediato": {
        "agitacaoPsicomotora": -1,
        "riscoIminente": -1
      },
      "condicaoDeUso": "Medida padrão para interrupção de agentes causadores",
      "resultadoTexto": "Prescrição suspensa no prontuário. Evita-se a perpetuação do estímulo antidopaminérgico.",
      "repetivel": false
    },
    {
      "id": "aumentar-dose-haloperidol",
      "label": "Aumentar a dose do haloperidol para conter a agitação",
      "categoria": "medicacao",
      "medicamentoId": "haloperidol",
      "custoTempo": 1,
      // efeitoImediato zerado (a geração original duplicava a punição
      // aqui E em riscoSeIncorreta — o motor aplica os dois sempre que
      // riscoSeIncorreta existe, então o caso original dava socorro duplo
      // de dano por clique). gravidadeErro rebaixado de "fatal" pra
      // "grave" e riscoSeIncorreta.riscoIminente reduzido de 4 pra 2:
      // piorar a distonia com mais antipsicótico é grave (risco real de
      // espasmo laríngeo), mas raramente mata em um único turno — a
      // versão original matava sempre, em qualquer turno, sem chance de
      // correção (verificado por simulação: 6+1(evolução)+4 >= 10 óbito
      // garantido mesmo no turno 1).
      "efeitoImediato": {},
      "riscoSeIncorreta": {
        "frequenciaCardiaca": 10,
        "agitacaoPsicomotora": 3,
        "rigidezMuscular": 3,
        "riscoIminente": 2
      },
      "resultadoTexto": "A dose adicional de haloperidol agrava a reação extrapiramidal em curso. A rigidez e o desvio ocular pioram, e o paciente entra em pânico com a sensação de piora súbita.",
      "repetivel": false,
      "gravidadeErro": "grave"
    },
    {
      "id": "avaliar-via-aerea",
      "label": "Avaliar permeabilidade de via aérea e padrão respiratório",
      "categoria": "suporte",
      "custoTempo": 0,
      "efeitoImediato": {
        "agitacaoPsicomotora": -1,
        "riscoIminente": -1
      },
      "condicaoDeUso": "Indicado para descartar envolvimento laríngeo",
      "resultadoTexto": "Exame físico direcionado confirma ausência de estridor laríngeo ou sinais de asfixia imediata. Via aérea pérvia.",
      "repetivel": false
    },
    {
      "id": "administrar-diazepam",
      "label": "Administrar diazepam 10 mg IV como adjuvante",
      "categoria": "medicacao",
      "custoTempo": 1,
      "efeitoImediato": {
        "frequenciaCardiaca": -5,
        "agitacaoPsicomotora": -2,
        "rigidezMuscular": -1,
        "riscoIminente": -1
      },
      "condicaoDeUso": "Indicado para alívio complementar da ansiedade e tensão muscular",
      "resultadoTexto": "O paciente apresenta leve sedação com redução adicional da tensão muscular e melhora do estado de ansiedade.",
      "repetivel": true
    },
    {
      "id": "exame-laboratorial-geral",
      "label": "Solicitar eletrólitos e cálcio sérico",
      "categoria": "exame",
      "custoTempo": 1,
      "efeitoImediato": {},
      "resultadoTexto": "Resultados dentro da normalidade, descartando hipocalcemia e confirmando o perfil clínico puramente farmacológico.",
      "repetivel": false,
      "definePlano": true
    },
    {
      "id": "ambiente-tranquilo",
      "label": "Remover o paciente para leito calmo com menor estímulo ambiental",
      "categoria": "suporte",
      "custoTempo": 0,
      "efeitoImediato": {
        "agitacaoPsicomotora": -1,
        "riscoIminente": -1
      },
      "condicaoDeUso": "Indicado para contenção verbal e redução de estímulos externos",
      "resultadoTexto": "O paciente é acomodado em ambiente com baixa luminosidade e menor circulação de pessoas, apresentando discreta redução da ansiedade.",
      "repetivel": false
    },
    {
      "id": "comunicacao-familia",
      "label": "Orientar familiares sobre a natureza benigna do quadro",
      "categoria": "comunicacao",
      "custoTempo": 0,
      "efeitoImediato": {},
      "resultadoTexto": "Familiares compreendem a situação e mantêm-se mais tranquilos ao lado do paciente durante o atendimento.",
      "repetivel": false
    }
  ],
  "turnosMaximos": 5,
  "hipotesesDiferenciais": [
    {
      "id": "distonia-aguda",
      "label": "Distonia Aguda",
      "correta": true,
      "porque": "Quadro caracterizado por contratura muscular involuntária aguda e sustentada (crise oculógira e torcicolo) surgida poucos dias após o início de antipsicótico de alta potência em paciente jovem do sexo masculino, com resposta imediata ao anticolinérgico."
    },
    {
      "id": "tetano",
      "label": "Tétano",
      "correta": false,
      "porque": "Embora curse com rigidez muscular e trismo, a história clínica aponta claramente para exposição recente a antipsicótico e ausência de ferimentos cortocontusos associados."
    },
    {
      "id": "crise-convulsiva",
      "label": "Crise Convulsiva Tônico-Clônica",
      "correta": false,
      "porque": "O paciente mantém consciência preservada sem período pós-ictal característico, apresentando posturas sustentadas típicas de distonia e não abalos rítmicos."
    },
    {
      "id": "hipocalcemia",
      "label": "Hipocalcemia com Tetania",
      "correta": false,
      "porque": "Apresenta contraturas, mas o histórico temporal associado ao uso recente de haloperidol e a ausência de parestesias generalizadas tornam o diagnóstico farmacológico muito mais provável, confirmado pelos exames."
    }
  ],
  "limiaresDesfecho": {
    // frequenciaCardiaca removida do alvo de estabilização (a geração
    // original exigia <=85): verificado por simulação que, no caminho
    // "clicou na armadilha e depois se recuperou direito" (aumentar-dose-
    // haloperidol + 2x biperideno), a FC fica em 94 — clinicamente já
    // resolvido (rigidez 0, agitação 1, risco 0), mas sem orçamento de
    // turnos suficiente pra baixar mais 9 pontos de FC, o que transformava
    // uma recuperação real em tempo-esgotado. A taquicardia aqui é
    // secundária à angústia/dor da distonia, não o achado que define
    // resolução — mesmo padrão adotado nos outros casos do módulo.
    // Continua protegida como piso de segurança abaixo.
    "estabilizacao": {
      "agitacaoPsicomotora": 2,
      "rigidezMuscular": 0,
      "riscoIminente": 0,
      "nivelConsciencia": "alerta"
    },
    "obito": {
      "frequenciaCardiaca": 170,
      "riscoIminente": 10
    },
    "piora": {
      "frequenciaCardiaca": 145,
      "agitacaoPsicomotora": 10,
      "rigidezMuscular": 10,
      "riscoIminente": 10
    }
  }
};
