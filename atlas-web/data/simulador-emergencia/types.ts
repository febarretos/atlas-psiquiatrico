// Semântica do motor (ver lib/motorSimuladorEmergencia.ts para a
// implementação) — documentada aqui porque o pseudocódigo original desse
// schema não distingue "delta" de "valor absoluto":
//
// 1. Todo campo NUMÉRICO de SinaisVitais (frequenciaCardiaca, temperatura,
//    saturacaoO2, agitacaoPsicomotora, rigidezMuscular, riscoIminente, e
//    pressaoArterial.sistolica/diastolica) é tratado como DELTA aditivo
//    em efeitoPorTurno/efeitoImediato/riscoSeIncorreta — soma-se ao
//    valor atual, nunca substitui.
// 2. nivelConsciencia NÃO é mais um campo que efeitoImediato/
//    riscoSeIncorreta/efeitoPorTurno define — é DERIVADO a cada
//    recálculo de sinais vitais por calcularNivelConsciencia (ver
//    lib/motorSimuladorEmergencia.ts), a partir de riscoIminente,
//    temperatura, saturacaoO2 e rigidezMuscular. Um valor eventualmente
//    presente em EfeitoSinaisVitais.nivelConsciencia nesses três lugares
//    é ignorado pelo motor. A ÚNICA exceção é limiaresDesfecho (item 5
//    abaixo): ali nivelConsciencia continua sendo um valor-alvo válido,
//    porque é um LIMIAR sendo comparado contra o valor já derivado, não
//    um efeito sendo aplicado.
// 3. riscoSeIncorreta é aplicado de forma INCONDICIONAL sempre que essa
//    ação específica é escolhida — não há avaliação de contexto em tempo
//    real. Por isso uma ação que só é errada em certos contextos (ex.:
//    "aumentar o antipsicótico") não deve ser modelada com
//    riscoSeIncorreta num caso onde ela é a conduta correta; o campo
//    existe pra ações que são incorretas *neste caso específico*, ponto.
//    condicaoDeUso é só texto informativo pro jogador — não é avaliado
//    pelo motor.
// 4. regrasDeEvolucaoNatural são aplicadas a cada turno decorrido
//    (representam a progressão da doença não tratada) — `condicao` é só
//    o rótulo legível mostrado no log, não uma condição avaliada pelo
//    motor. A ÚNICA condição que o motor de fato avalia é `paraApos`
//    (ver RegraEvolucao abaixo): se o id de ação ali já estiver em
//    acoesJaUsadas, a regra para de ser aplicada a partir do turno
//    seguinte. Regras sem `paraApos` continuam incondicionais.
// 5. limiaresDesfecho: a direção de "piorou o suficiente" de cada campo é
//    inferida comparando o limiar contra sinaisVitaisIniciais (limiar
//    maior que o inicial = "subir é ruim/é a meta", limiar menor = "descer
//    é ruim/é a meta"). nivelConsciencia usa uma ordem fixa de gravidade
//    (alerta < sonolento < confuso < torporoso < coma).

export interface PressaoArterial {
  sistolica: number;
  diastolica: number;
}

// Um achado clínico específico do caso (ex.: QRS na overdose de
// tricíclicos, litemia na intoxicação por lítio) — existe pra dar à
// ação de exame que o revela (ver AcaoDisponivel.parametroClinicoRevelado)
// um valor real que muda com o tratamento, em vez de um resultadoTexto
// fixo que nunca reflete a resposta às condutas tomadas.
export interface ParametroClinico {
  label: string;
  valor: number;
  unidade: string;
  casasDecimais?: number; // default 0 se omitido
}

export interface SinaisVitais {
  frequenciaCardiaca: number;
  pressaoArterial: PressaoArterial;
  temperatura: number; // °C — crítico pra NMS, síndrome serotoninérgica, DT
  saturacaoO2: number; // %
  nivelConsciencia: "alerta" | "sonolento" | "confuso" | "torporoso" | "coma";
  agitacaoPsicomotora: number; // 0-10
  rigidezMuscular?: number; // 0-10 — relevante pra NMS/catatonia
  riscoIminente: number; // 0-10 — "termômetro" geral; 0 = estabilizado, 10 = óbito
  // Achados específicos do caso (chave livre, ex.: "qrs", "litemia",
  // "clonus", "ck") — opcional, a maioria dos casos não usa nenhum.
  parametrosClinicos?: Record<string, ParametroClinico>;
}

// Delta aditivo pros campos numéricos (ver semântica acima).
// pressaoArterial aqui é Partial<PressaoArterial> pra permitir alterar só
// a sistólica, só a diastólica, ou ambas. nivelConsciencia só é
// significativo quando este tipo é usado como limiaresDesfecho (valor-
// alvo) — em efeitoImediato/riscoSeIncorreta/efeitoPorTurno, o motor
// ignora esse campo mesmo que esteja presente (ver item 2 acima).
export interface EfeitoSinaisVitais {
  frequenciaCardiaca?: number;
  pressaoArterial?: Partial<PressaoArterial>;
  temperatura?: number;
  saturacaoO2?: number;
  nivelConsciencia?: SinaisVitais["nivelConsciencia"];
  agitacaoPsicomotora?: number;
  rigidezMuscular?: number;
  riscoIminente?: number;
  // Delta aditivo aplicado ao .valor de cada parametrosClinicos[chave]
  // correspondente — chave precisa já existir em
  // sinaisVitaisIniciais.parametrosClinicos do caso.
  parametrosClinicos?: Record<string, number>;
}

export interface RegraEvolucao {
  // Descrição legível do processo fisiológico — mostrada no log do jogo,
  // não avaliada pelo motor (ver item 4 acima).
  condicao: string;
  efeitoPorTurno: EfeitoSinaisVitais;

  // Id de AcaoDisponivel que, uma vez escolhido, desativa esta regra a
  // partir do turno seguinte — pra regras que representam progressão da
  // doença NÃO TRATADA (ex.: "abstinência progredindo sem
  // benzodiazepínico"), que deixam de fazer sentido fisiológico depois
  // que o tratamento correto foi dado. Omitir quando a regra representa
  // um processo que continua independentemente de qualquer ação do
  // jogador (ex.: efeito residual de uma toxina já absorvida).
  paraApos?: string;
}

export interface AcaoDisponivel {
  id: string;
  label: string;
  categoria: "medicacao" | "exame" | "suporte" | "contencao" | "comunicacao";

  // Id de data/medicamentos — omitir quando o fármaco correto não está
  // modelado no app (ex.: bromocriptina), sem inventar um id.
  medicamentoId?: string;

  custoTempo: number; // turnos consumidos ao escolher esta ação
  efeitoImediato: EfeitoSinaisVitais;

  // Texto informativo pro jogador (ex.: "indicado se temperatura > 39°C")
  // — não avaliado pelo motor, ver item 3 acima.
  condicaoDeUso?: string;

  // Texto fixo mostrado no histórico quando esta ação é escolhida — o
  // "resultado" narrativo da ação (ex.: valor de um exame pedido, resposta
  // da UTI, reação da família). Puramente narrativo: não afeta
  // SinaisVitais nem é avaliado pelo motor. Principalmente relevante pra
  // ações de exame/comunicação, cujo efeitoImediato costuma ser {} — sem
  // isso, a ação não dá nenhum feedback visível ao jogador.
  resultadoTexto?: string;

  // OBRIGATÓRIO — sem valor padrão, pra forçar decidir isso
  // conscientemente pra toda ação nova (um bug real já passou batido
  // quando isso era opcional: "ambiente calmo", custoTempo 0, marcada
  // repetivel:true, resolveu um caso sozinha só de ser clicada
  // repetidamente). Se true, a UI permite escolher esta ação mais de uma
  // vez na mesma partida e mostra um contador de dose. Regra de autoria:
  // ações de categoria "suporte"/"comunicacao"/"contencao" são quase
  // sempre false — são decisões pontuais (ex.: "ambiente calmo",
  // "chamar a UTI"), não doses tituláveis. "medicacao" PODE ser true
  // (ex.: redose de benzodiazepínico), mas só quando custoTempo custa
  // caro o suficiente pra não virar spam grátis — nunca combine
  // repetivel:true com custoTempo:0. "exame" costuma ser false, exceto
  // reavaliações seriadas legítimas (ex.: escala CIWA-Ar) que não têm
  // efeitoImediato sobre sinais vitais, então não têm como virar exploit.
  // Não é avaliado pelo motor (lib/motorSimuladorEmergencia.ts): a
  // restrição é só de interface, o motor sempre processa a ação recebida.
  repetivel: boolean;

  // Presente SÓ em ações que são incorretas *neste caso específico* —
  // aplicado sempre que a ação é escolhida, sem checagem de contexto.
  riscoSeIncorreta?: EfeitoSinaisVitais;

  // Marca a conduta etiológica-âncora do caso — tipicamente "suspender
  // o agente causador" ou equivalente (ex.: suspender o lítio, suspender
  // o antipsicótico numa NMS). Isenta essa ação do teto de
  // suporte/comunicação em simuladorEmergenciaGeradoSchema.ts, mas
  // exige (mesmo schema) que seu efeito seja estritamente negativo em
  // riscoIminente e de magnitude >= qualquer adjuvante repetível
  // isolado do caso — regra de autoria pra evitar a inversão de
  // hierarquia terapêutica já observada (ex.: dantroleno/ciproeptadina
  // repetíveis valendo mais que retirar a causa).
  acaoAncora?: boolean;

  // Marca uma ação de exame/comunicação sem efeito em sinais vitais
  // (efeitoImediato: {}) como genuinamente decisiva — revela uma
  // informação que muda a conduta (ver parametroClinicoRevelado) — e
  // por isso isenta do teto de custoTempo que o schema aplica a ações
  // puramente informativas (evita o bug de "pedir o ECG que define a
  // conduta converte vitória em óbito/tempo-esgotado").
  definePlano?: boolean;

  // Chave de SinaisVitais.parametrosClinicos que esta ação revela ao
  // jogador — a UI renderiza o valor ATUAL (não um texto congelado) ao
  // lado de resultadoTexto quando presente. Precisa existir em
  // sinaisVitaisIniciais.parametrosClinicos do caso.
  parametroClinicoRevelado?: string;

  // OBRIGATÓRIO sempre que riscoSeIncorreta estiver definido (validado
  // em simuladorEmergenciaGeradoSchema.ts) — calibra o quão punitivo o
  // erro deve ser:
  // - "fatal": mata sozinho, num clique só (comportamento histórico,
  //   reservado a contraindicação genuinamente irreversível nesse
  //   quadro — ex.: reintroduzir o serotoninérgico numa síndrome
  //   serotoninérgica em curso).
  // - "grave": piora forte e visível, mas o resto de uma sequência de
  //   condutas corretas ainda consegue reverter dentro do prazo — dá
  //   uma janela real de "errei, percebi, corrigi".
  // - "recuperavel": piora moderada, facilmente absorvida por 1-2 boas
  //   condutas seguintes — para erros de baixo risco clínico real (ex.:
  //   sequenciamento subótimo, não uma contraindicação).
  // Erro de autoria a evitar: "fatal" em toda armadilha por padrão —
  // isso é o que fazia o jogo virar teste de leitura de rótulo em vez
  // de decisão clínica (achado de auditoria de produto).
  gravidadeErro?: "recuperavel" | "grave" | "fatal";
}

// Uma opção de diagnóstico diferencial mostrada ao jogador ANTES da
// grade de condutas (ver Fase 6 — SimuladorEmergenciaPlayer.tsx). Só
// existe um `arquetipo: "vitais"` hoje; casos de disposição/segurança
// (ex.: risco de suicídio agudo) usam CasoClinico/CasoInterativoPlayer
// em vez deste tipo.
export interface HipoteseDiferencial {
  id: string;
  label: string;
  correta: boolean;
  // Explicação exibida no debrief — por que essa hipótese bate (ou não
  // bate) com a história clínica e os sinais vitais deste caso.
  porque: string;
}

export interface CasoSimuladorEmergencia {
  id: string;

  // Vínculo com data/emergencias (Emergencia.id) — a fisiopatologia real
  // por trás do caso.
  emergenciaBaseId: string;

  // Único valor hoje — motor de sinais vitais. Emergências que não são
  // hemodinâmicas (ex.: risco de suicídio agudo) usam o arquétipo
  // "disposição" via CasoClinico/CasoInterativoPlayer, fora deste tipo.
  arquetipo: "vitais";

  nomeAnedotico: string;

  // Texto narrativo mostrado ao jogador antes/durante a partida — quem é o
  // paciente, o que levou até aqui, por que a crise já está instalada
  // quando o jogador chega. Sem isso o jogador cai direto no monitor de
  // sinais vitais sem nenhum contexto clínico.
  historiaClinica: string;

  sinaisVitaisIniciais: SinaisVitais;

  regrasDeEvolucaoNatural: RegraEvolucao[];

  acoesDisponiveis: AcaoDisponivel[];

  turnosMaximos: number;

  // Mínimo 3, exatamente uma com correta:true — mostradas ao jogador
  // antes da grade de condutas (Fase 6). As distratoras devem ser
  // diagnósticos diferenciais plausíveis de verdade, não opções óbvias.
  hipotesesDiferenciais: HipoteseDiferencial[];

  limiaresDesfecho: {
    estabilizacao: EfeitoSinaisVitais;
    obito: EfeitoSinaisVitais;
    piora: EfeitoSinaisVitais;
  };
}
