import type {
  SinaisVitais,
  EfeitoSinaisVitais,
  RegraEvolucao,
  AcaoDisponivel,
  CasoSimuladorEmergencia,
} from "../data/simulador-emergencia/types";

// Motor determinístico do Simulador de Emergência — sem nenhuma chamada
// de API durante o jogo. Ver o comentário de topo em
// data/simulador-emergencia/types.ts para a semântica completa (delta vs
// override, riscoSeIncorreta incondicional etc.). Resumo das decisões de
// desfecho tomadas aqui, por não estarem 100% definidas no schema:
//
// - ÓBITO: riscoIminente >= 10, OU qualquer campo especificado em
//   limiaresDesfecho.obito atinge seu valor (direção inferida comparando
//   o limiar com sinaisVitaisIniciais — ver campoNumericoAtingido). É OR:
//   várias formas independentes de o caso terminar mal.
// - ESTABILIZAÇÃO: riscoIminente <= 0 E todo campo especificado em
//   limiaresDesfecho.estabilizacao atingido (ver avaliarCampos, direção
//   "baixo" — o caso define pra onde cada sinal precisa voltar). Campos
//   omitidos pelo autor não são exigidos. É condição obrigatória, não
//   mais só informativa — a validação de autoria (Fase 2,
//   simuladorEmergenciaGeradoSchema.ts) é responsável por garantir que a
//   combinação de metas seja alcançável dentro de turnosMaximos.
// - TEMPO ESGOTADO: turnoAtual >= turnosMaximos sem ter estabilizado nem
//   morrido, OU turnoAtual > turnosMaximos mesmo que riscoIminente já
//   tenha zerado nesse turno (a ação que fechou o caso não pode ter
//   custado tempo além do prazo) — terceiro desfecho, ruim mas distinto
//   de óbito.
// - NÍVEL DE CONSCIÊNCIA: campo DERIVADO (ver calcularNivelConsciencia),
//   não mais algo que ações definem via efeitoImediato/riscoSeIncorreta —
//   evita o paciente "travar" num nível que só piora (ou só melhora) por
//   causa de uma ação isolada, dessincronizado do resto do quadro.

const ORDEM_CONSCIENCIA: SinaisVitais["nivelConsciencia"][] = [
  "alerta",
  "sonolento",
  "confuso",
  "torporoso",
  "coma",
];

function ordinalConsciencia(nivel: SinaisVitais["nivelConsciencia"]): number {
  return ORDEM_CONSCIENCIA.indexOf(nivel);
}

function clamp(valor: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, valor));
}

// Deriva o nível de consciência a partir dos demais sinais vitais — NÃO é
// mais um campo que ações definem diretamente (ver AVISO em
// data/simulador-emergencia/types.ts). Pondera:
// - riscoIminente (peso 0.5): gravidade geral do quadro, o maior
//   determinante isolado.
// - hipóxia / saturacaoO2 baixa (peso 0.2): rebaixa consciência por
//   privação de O2 ao SNC — efeito fisiológico direto e bem estabelecido.
// - hipertermia extrema (peso 0.15): febre alta por si só pode causar
//   confusão/torpor, mas o efeito é menos direto que hipóxia.
// - rigidezMuscular (peso 0.15): não tem relação fisiológica direta com
//   nível de consciência, mas correlaciona com gravidade geral do quadro
//   nos casos onde é relevante (NMS/catatonia) — por isso entra com peso
//   menor, só como proxy adicional de gravidade.
// Pesos somam 1.0, resultando num escore 0-10 mapeado nas 5 categorias.
export function calcularNivelConsciencia(sinais: SinaisVitais): SinaisVitais["nivelConsciencia"] {
  const severidadeTemperatura = clamp((sinais.temperatura - 37) * 1.5, 0, 10);
  const severidadeHipoxia = clamp((97 - sinais.saturacaoO2) * 1, 0, 10);
  const rigidez = sinais.rigidezMuscular ?? 0;

  const escore =
    sinais.riscoIminente * 0.5 +
    severidadeTemperatura * 0.15 +
    severidadeHipoxia * 0.2 +
    rigidez * 0.15;

  let nivel: SinaisVitais["nivelConsciencia"];
  if (escore >= 8) nivel = "coma";
  else if (escore >= 6) nivel = "torporoso";
  else if (escore >= 4) nivel = "confuso";
  else if (escore >= 2) nivel = "sonolento";
  else nivel = "alerta";

  // Override: a fórmula acima não usa agitacaoPsicomotora (não tem
  // relação fisiológica direta com REBAIXAMENTO de consciência), mas
  // agitação alta É incompatível com "sonolento" — delirium hiperativo
  // (ex.: delirium tremens, síndrome serotoninérgica) é confuso e
  // agitado, nunca sedado. Sem isso, um paciente com agitação 7-8/10
  // podia aparecer como "sonolento" na tela, contradizendo a própria
  // história clínica do caso.
  if (nivel === "sonolento" && sinais.agitacaoPsicomotora >= 6) {
    nivel = "confuso";
  }

  return nivel;
}

// Aplica um efeito a um estado de sinais vitais sem mutar o original.
// Campos numéricos somam (delta). nivelConsciencia NÃO é lido de `efeito`
// — é sempre recalculado a partir do resultado via calcularNivelConsciencia,
// mesmo que algum dado antigo ainda traga o campo (ignorado nesse caso).
export function aplicarEfeito(atual: SinaisVitais, efeito: EfeitoSinaisVitais): SinaisVitais {
  const proximo: SinaisVitais = {
    ...atual,
    pressaoArterial: { ...atual.pressaoArterial },
  };

  if (efeito.frequenciaCardiaca !== undefined) {
    proximo.frequenciaCardiaca = Math.max(0, atual.frequenciaCardiaca + efeito.frequenciaCardiaca);
  }
  if (efeito.pressaoArterial?.sistolica !== undefined) {
    proximo.pressaoArterial.sistolica = Math.max(
      0,
      atual.pressaoArterial.sistolica + efeito.pressaoArterial.sistolica
    );
  }
  if (efeito.pressaoArterial?.diastolica !== undefined) {
    proximo.pressaoArterial.diastolica = Math.max(
      0,
      atual.pressaoArterial.diastolica + efeito.pressaoArterial.diastolica
    );
  }
  if (efeito.temperatura !== undefined) {
    proximo.temperatura = atual.temperatura + efeito.temperatura;
  }
  if (efeito.saturacaoO2 !== undefined) {
    proximo.saturacaoO2 = clamp(atual.saturacaoO2 + efeito.saturacaoO2, 0, 100);
  }
  if (efeito.agitacaoPsicomotora !== undefined) {
    proximo.agitacaoPsicomotora = clamp(atual.agitacaoPsicomotora + efeito.agitacaoPsicomotora, 0, 10);
  }
  if (efeito.rigidezMuscular !== undefined) {
    proximo.rigidezMuscular = clamp((atual.rigidezMuscular ?? 0) + efeito.rigidezMuscular, 0, 10);
  }
  if (efeito.riscoIminente !== undefined) {
    proximo.riscoIminente = clamp(atual.riscoIminente + efeito.riscoIminente, 0, 10);
  }
  if (efeito.parametrosClinicos && atual.parametrosClinicos) {
    proximo.parametrosClinicos = { ...atual.parametrosClinicos };
    for (const [chave, delta] of Object.entries(efeito.parametrosClinicos)) {
      const atual2 = proximo.parametrosClinicos[chave];
      if (!atual2) continue; // chave sem correspondência em sinaisVitaisIniciais — ignorada, não é erro de autoria aqui (validado no schema)
      proximo.parametrosClinicos[chave] = { ...atual2, valor: atual2.valor + delta };
    }
  }

  proximo.nivelConsciencia = calcularNivelConsciencia(proximo);

  return proximo;
}

// Aplica as regras de evolução natural ainda ativas, uma vez por turno
// decorrido — representam a doença não tratada progredindo. Uma regra
// com `paraApos` definido é pulada quando esse id de ação já está em
// `acoesJaUsadas` (ver comentário em data/simulador-emergencia/types.ts)
// — ex.: parar de agravar "abstinência sem benzodiazepínico" depois que
// o benzodiazepínico foi de fato administrado.
export function aplicarEvolucaoNatural(
  atual: SinaisVitais,
  regras: RegraEvolucao[],
  turnosDecorridos: number,
  acoesJaUsadas: Set<string> = new Set()
): SinaisVitais {
  const regrasAtivas = regras.filter(
    (regra) => regra.paraApos === undefined || !acoesJaUsadas.has(regra.paraApos)
  );

  let resultado = atual;
  for (let i = 0; i < turnosDecorridos; i++) {
    for (const regra of regrasAtivas) {
      resultado = aplicarEfeito(resultado, regra.efeitoPorTurno);
    }
  }
  return resultado;
}

// Tolerância pra erro de ponto flutuante acumulado por somas repetidas
// de deltas decimais (ex.: -1.3 três vezes) — sem isso, um valor que
// deveria ser exatamente 37.5 podia chegar como 37.500000000000014 e
// falhar um "<=" por um resíduo invisível ao jogador, negando uma
// estabilização que de fato foi alcançada.
const EPSILON = 1e-9;

// Direção de "atingiu o limiar" inferida comparando o valor do limiar
// com o valor inicial do caso: limiar acima do inicial => atingir é
// subir até lá (ou além); limiar abaixo => atingir é descer até lá.
function campoNumericoAtingido(atual: number, inicial: number, limiar: number): boolean {
  return limiar >= inicial ? atual >= limiar - EPSILON : atual <= limiar + EPSILON;
}

interface CampoAvaliado {
  campo: string;
  atingiu: boolean;
}

// direcaoConsciencia: "cima" = ordem de gravidade maior conta como
// atingido (usado pra óbito/piora); "baixo" = o oposto (usado só de
// forma informativa pra estabilização, ver verificarDesfecho).
function avaliarCampos(
  atual: SinaisVitais,
  inicial: SinaisVitais,
  limiar: EfeitoSinaisVitais,
  direcaoConsciencia: "cima" | "baixo"
): CampoAvaliado[] {
  const resultado: CampoAvaliado[] = [];

  const checar = (
    campo: string,
    valorAtual: number | undefined,
    valorInicial: number | undefined,
    valorLimiar: number | undefined
  ) => {
    if (valorLimiar === undefined || valorAtual === undefined || valorInicial === undefined) return;
    resultado.push({ campo, atingiu: campoNumericoAtingido(valorAtual, valorInicial, valorLimiar) });
  };

  checar("frequenciaCardiaca", atual.frequenciaCardiaca, inicial.frequenciaCardiaca, limiar.frequenciaCardiaca);
  checar(
    "pressaoArterial.sistolica",
    atual.pressaoArterial.sistolica,
    inicial.pressaoArterial.sistolica,
    limiar.pressaoArterial?.sistolica
  );
  checar(
    "pressaoArterial.diastolica",
    atual.pressaoArterial.diastolica,
    inicial.pressaoArterial.diastolica,
    limiar.pressaoArterial?.diastolica
  );
  checar("temperatura", atual.temperatura, inicial.temperatura, limiar.temperatura);
  checar("saturacaoO2", atual.saturacaoO2, inicial.saturacaoO2, limiar.saturacaoO2);
  checar("agitacaoPsicomotora", atual.agitacaoPsicomotora, inicial.agitacaoPsicomotora, limiar.agitacaoPsicomotora);
  checar("rigidezMuscular", atual.rigidezMuscular, inicial.rigidezMuscular, limiar.rigidezMuscular);
  checar("riscoIminente", atual.riscoIminente, inicial.riscoIminente, limiar.riscoIminente);

  if (limiar.nivelConsciencia !== undefined) {
    const ord = ordinalConsciencia(atual.nivelConsciencia);
    const ordLimiar = ordinalConsciencia(limiar.nivelConsciencia);
    const atingiu = direcaoConsciencia === "cima" ? ord >= ordLimiar : ord <= ordLimiar;
    resultado.push({ campo: "nivelConsciencia", atingiu });
  }

  return resultado;
}

export type Desfecho = "estabilizacao" | "obito" | "tempo-esgotado";

export function verificarDesfecho(
  caso: CasoSimuladorEmergencia,
  atual: SinaisVitais,
  turnoAtual: number
): Desfecho | null {
  const inicial = caso.sinaisVitaisIniciais;

  if (atual.riscoIminente >= 10) return "obito";

  const camposObito = avaliarCampos(atual, inicial, caso.limiaresDesfecho.obito, "cima");
  if (camposObito.some((c) => c.atingiu)) return "obito";

  // Checado ANTES de estabilização: uma ação cujo custoTempo empurra
  // turnoAtual pra além do prazo não pode "ganhar de última hora" só
  // porque riscoIminente também zerou nesse mesmo turno — bug real que
  // já aconteceu (ex.: hemodiálise no turno 9 de um limite de 8).
  if (turnoAtual > caso.turnosMaximos) return "tempo-esgotado";

  // Estabilização exige riscoIminente <= 0 E, quando o caso especificar
  // metas em limiaresDesfecho.estabilizacao, que TODAS elas tenham sido
  // atingidas — não é mais só riscoIminente. Sem isso, "estabilizado"
  // podia ser declarado com o paciente clinicamente moribundo (PA
  // 18/55, SpO2 84, temperatura 40,6°C), porque as metas autoradas por
  // caso eram tratadas como só informativas.
  if (atual.riscoIminente <= 0) {
    const camposEstabilizacao = avaliarCampos(
      atual,
      inicial,
      caso.limiaresDesfecho.estabilizacao,
      "baixo"
    );
    if (camposEstabilizacao.every((c) => c.atingiu)) return "estabilizacao";
  }

  if (turnoAtual >= caso.turnosMaximos) return "tempo-esgotado";

  return null;
}

// Campos extras (fora do riscoIminente) que já bateram o limiar de
// óbito/estabilização — só pra narrativa da tela de resultado, nunca usado
// pra decidir o desfecho em si.
export function camposConfirmatorios(
  caso: CasoSimuladorEmergencia,
  atual: SinaisVitais,
  tipo: "obito" | "estabilizacao"
): string[] {
  const direcao = tipo === "obito" ? "cima" : "baixo";
  return avaliarCampos(atual, caso.sinaisVitaisIniciais, caso.limiaresDesfecho[tipo], direcao)
    .filter((c) => c.atingiu)
    .map((c) => c.campo);
}

// Estado "em alarme" (pra UI piscar/ficar vermelha) — não é um desfecho,
// só um alerta visual. riscoIminente alto por si só já dispara, mesmo
// que o caso não tenha preenchido limiaresDesfecho.piora.
export function estaEmAlarme(caso: CasoSimuladorEmergencia, atual: SinaisVitais): boolean {
  if (atual.riscoIminente >= 7) return true;
  return avaliarCampos(atual, caso.sinaisVitaisIniciais, caso.limiaresDesfecho.piora, "cima").some(
    (c) => c.atingiu
  );
}

export interface EntradaLog {
  turno: number;
  acaoId: string;
  acaoLabel: string;
  foiIncorreta: boolean;
  // Sinais logo após a evolução natural da doença (progressão do
  // custoTempo decorrido), ANTES do efeito da ação em si — permite à UI
  // mostrar "o quadro evoluiu" e "sua conduta" como dois deltas
  // separados, em vez de um único delta misturado (bug de produto: uma
  // conduta correta podia aparecer com pulso vermelho só porque a
  // doença continuou progredindo no mesmo turno).
  sinaisAposEvolucaoNatural: SinaisVitais;
  sinaisAposAcao: SinaisVitais;
  resultadoTexto?: string;
}

export interface EstadoJogo {
  sinaisAtuais: SinaisVitais;
  turnoAtual: number;
  log: EntradaLog[];
  desfecho: Desfecho | null;
  // Ids de ações já escolhidas ao menos uma vez nesta partida — usado
  // pela UI pra desabilitar ações não-repetíveis já usadas (ver
  // AcaoDisponivel.repetivel em data/simulador-emergencia/types.ts) E
  // consultado por escolherAcao (ver comentário lá): o motor também
  // recusa reprocessar uma ação repetivel:false já usada, não depende só
  // da UI bloquear o clique.
  acoesJaUsadas: Set<string>;
}

export function criarEstadoInicial(caso: CasoSimuladorEmergencia): EstadoJogo {
  // nivelConsciencia do caso é recalculado aqui também — garante que o
  // estado inicial nunca fique inconsistente com a fórmula, mesmo que o
  // valor bruto em sinaisVitaisIniciais (dado de autoria) esteja
  // desatualizado.
  const sinaisIniciais: SinaisVitais = {
    ...caso.sinaisVitaisIniciais,
    nivelConsciencia: calcularNivelConsciencia(caso.sinaisVitaisIniciais),
  };

  return {
    sinaisAtuais: sinaisIniciais,
    turnoAtual: 0,
    log: [],
    desfecho: verificarDesfecho(caso, sinaisIniciais, 0),
    acoesJaUsadas: new Set(),
  };
}

// Processa um turno: evolução natural pelo custoTempo da ação, depois o
// efeito da ação (+ riscoSeIncorreta, se a ação tiver um definido —
// aplicado incondicionalmente, ver topo do arquivo). Ignora a chamada se
// o jogo já tiver acabado, OU se a ação é repetivel:false e já foi usada
// antes — essa segunda checagem é enforcement de verdade, não só da UI
// (um bug real já aconteceu por depender só da interface bloquear o
// clique: uma ação ficou mal configurada como repetivel:true e nada no
// motor a impedia de ser reaplicada). Em ambos os casos retorna o MESMO
// objeto `estado` (não uma cópia) — permite comparação por referência
// pra detectar no-op.
export function escolherAcao(
  caso: CasoSimuladorEmergencia,
  estado: EstadoJogo,
  acao: AcaoDisponivel
): EstadoJogo {
  if (estado.desfecho !== null) return estado;
  if (!acao.repetivel && estado.acoesJaUsadas.has(acao.id)) return estado;

  const turnosDecorridos = Math.max(0, acao.custoTempo);

  const sinaisAposEvolucaoNatural = aplicarEvolucaoNatural(
    estado.sinaisAtuais,
    caso.regrasDeEvolucaoNatural,
    turnosDecorridos,
    estado.acoesJaUsadas
  );
  let sinais = aplicarEfeito(sinaisAposEvolucaoNatural, acao.efeitoImediato);

  const foiIncorreta = Boolean(acao.riscoSeIncorreta);
  if (acao.riscoSeIncorreta) {
    sinais = aplicarEfeito(sinais, acao.riscoSeIncorreta);
  }

  const novoTurno = estado.turnoAtual + turnosDecorridos;
  const desfecho = verificarDesfecho(caso, sinais, novoTurno);

  return {
    sinaisAtuais: sinais,
    turnoAtual: novoTurno,
    log: [
      ...estado.log,
      {
        turno: novoTurno,
        acaoId: acao.id,
        acaoLabel: acao.label,
        foiIncorreta,
        sinaisAposEvolucaoNatural,
        sinaisAposAcao: sinais,
        resultadoTexto: acao.resultadoTexto,
      },
    ],
    desfecho,
    acoesJaUsadas: new Set(estado.acoesJaUsadas).add(acao.id),
  };
}
