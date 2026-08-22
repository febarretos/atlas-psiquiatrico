import { z } from "zod";

const pressaoArterialSchema = z.object({
  sistolica: z.number(),
  diastolica: z.number(),
});

const nivelConscienciaSchema = z.enum(["alerta", "sonolento", "confuso", "torporoso", "coma"]);

const parametroClinicoSchema = z.object({
  label: z.string().min(1),
  valor: z.number(),
  unidade: z.string().min(1),
  casasDecimais: z.number().int().min(0).max(3).optional(),
});

const sinaisVitaisSchema = z.object({
  frequenciaCardiaca: z.number().min(0).max(300),
  pressaoArterial: pressaoArterialSchema,
  temperatura: z.number().min(25).max(45),
  saturacaoO2: z.number().min(0).max(100),
  nivelConsciencia: nivelConscienciaSchema,
  agitacaoPsicomotora: z.number().min(0).max(10),
  rigidezMuscular: z.number().min(0).max(10).optional(),
  riscoIminente: z.number().min(0).max(10),
  parametrosClinicos: z.record(z.string(), parametroClinicoSchema).optional(),
});

// Delta aditivo (nunca valor absoluto) — usado em efeitoPorTurno/
// efeitoImediato/riscoSeIncorreta. NÃO tem nivelConsciencia: esse campo é
// sempre derivado pelo motor (calcularNivelConsciencia), nunca definido
// diretamente por uma ação — ver o comentário de topo em
// data/simulador-emergencia/types.ts.
const efeitoSinaisVitaisSchema = z.object({
  frequenciaCardiaca: z.number().optional(),
  pressaoArterial: z
    .object({
      sistolica: z.number().optional(),
      diastolica: z.number().optional(),
    })
    .optional(),
  temperatura: z.number().optional(),
  saturacaoO2: z.number().optional(),
  agitacaoPsicomotora: z.number().optional(),
  rigidezMuscular: z.number().optional(),
  riscoIminente: z.number().optional(),
  parametrosClinicos: z.record(z.string(), z.number()).optional(),
});

// Mesma forma de efeitoSinaisVitaisSchema, MAS com nivelConsciencia —
// usado só em limiaresDesfecho, onde o campo é um valor-alvo comparado
// contra o nível já derivado (não um efeito sendo aplicado).
const limiarSinaisVitaisSchema = efeitoSinaisVitaisSchema.extend({
  nivelConsciencia: nivelConscienciaSchema.optional(),
});

const regraEvolucaoSchema = z.object({
  condicao: z.string().min(1),
  efeitoPorTurno: efeitoSinaisVitaisSchema,
});

const hipoteseDiferencialSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  correta: z.boolean(),
  porque: z.string().min(1),
});

const acaoDisponivelSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  categoria: z.enum(["medicacao", "exame", "suporte", "contencao", "comunicacao"]),
  medicamentoId: z.string().min(1).optional(),
  custoTempo: z.number().min(0),
  efeitoImediato: efeitoSinaisVitaisSchema,
  condicaoDeUso: z.string().min(1).optional(),
  riscoSeIncorreta: efeitoSinaisVitaisSchema.optional(),
  resultadoTexto: z.string().min(1).optional(),
  // Obrigatório (sem .optional()) — ver comentário em
  // data/simulador-emergencia/types.ts. Um caso que omite isso é
  // rejeitado na validação, não silenciosamente tratado como false.
  repetivel: z.boolean(),
  // Marca a conduta etiológica-âncora do caso (ex.: "suspender o agente
  // causador") — isenta do teto de suporte/comunicação abaixo, mas
  // sujeita à checagem de magnitude mínima (superRefine): precisa valer
  // pelo menos tanto quanto qualquer adjuvante repetível isolado, senão
  // o adjuvante domina a estratégia ótima. Ver types.ts.
  acaoAncora: z.boolean().optional(),
  // Ver semântica completa em types.ts. Obrigatório junto de
  // riscoSeIncorreta (checado abaixo).
  gravidadeErro: z.enum(["recuperavel", "grave", "fatal"]).optional(),
  // Marca uma ação de exame/comunicação sem efeito em sinais vitais como
  // genuinamente decisiva (revela informação que muda a conduta) — isenta
  // do teto de custoTempo pra ações puramente informativas (superRefine
  // abaixo). Ver types.ts / Fase 4 (parâmetro clínico revelado).
  definePlano: z.boolean().optional(),
  // Chave de sinaisVitaisIniciais.parametrosClinicos revelada por esta
  // ação — ver types.ts.
  parametroClinicoRevelado: z.string().min(1).optional(),
});

// Campos numéricos "simples" de EfeitoSinaisVitais — pressaoArterial fica
// de fora por ser aninhado (tratado à parte na auditoria abaixo).
const CAMPOS_NUMERICOS_SIMPLES = [
  "frequenciaCardiaca",
  "temperatura",
  "saturacaoO2",
  "agitacaoPsicomotora",
  "rigidezMuscular",
  "riscoIminente",
] as const;

const CAMPO_LABEL: Record<(typeof CAMPOS_NUMERICOS_SIMPLES)[number] | "pressaoArterial.sistolica" | "pressaoArterial.diastolica", string> = {
  frequenciaCardiaca: "frequenciaCardiaca",
  temperatura: "temperatura",
  saturacaoO2: "saturacaoO2",
  agitacaoPsicomotora: "agitacaoPsicomotora",
  rigidezMuscular: "rigidezMuscular",
  riscoIminente: "riscoIminente",
  "pressaoArterial.sistolica": "pressaoArterial.sistolica",
  "pressaoArterial.diastolica": "pressaoArterial.diastolica",
};

// Além da forma (garantida também pelo responseSchema do Gemini, ver
// lib/simuladorEmergenciaGeradoJsonSchema.ts), valida invariantes do
// motor que tornariam o caso injogável: precisa existir pelo menos uma
// ação que reduza riscoIminente (senão é impossível vencer), pelo menos
// uma ação com riscoSeIncorreta (senão a mecânica de erro plausível não
// é usada), riscoIminente inicial não pode já estar nos extremos
// (óbito/vitória instantâneos, sem o jogador chegar a agir), e — a
// auditoria sistêmica descrita na Tarefa 2 — todo campo que a evolução
// natural piora sozinha precisa ter pelo menos uma ação que o melhore no
// sentido oposto, senão o campo fica preso numa mão única.
export const casoSimuladorEmergenciaGeradoSchema = z
  .object({
    id: z.string().min(1),
    emergenciaBaseId: z.string().min(1),
    // Único arquétipo que este gerador produz — casos de disposição/
    // segurança (ex.: risco de suicídio agudo) são autorados à mão como
    // CasoClinico, fora deste schema.
    arquetipo: z.literal("vitais"),
    nomeAnedotico: z.string().min(1),
    historiaClinica: z.string().min(1),
    sinaisVitaisIniciais: sinaisVitaisSchema,
    regrasDeEvolucaoNatural: z.array(regraEvolucaoSchema).min(1),
    acoesDisponiveis: z.array(acaoDisponivelSchema).min(3),
    turnosMaximos: z.number().int().min(1),
    hipotesesDiferenciais: z.array(hipoteseDiferencialSchema).min(3),
    limiaresDesfecho: z.object({
      estabilizacao: limiarSinaisVitaisSchema,
      obito: limiarSinaisVitaisSchema,
      piora: limiarSinaisVitaisSchema,
    }),
  })
  .superRefine((caso, ctx) => {
    const idsAcoes = caso.acoesDisponiveis.map((a) => a.id);
    const duplicados = idsAcoes.filter((id, i, arr) => arr.indexOf(id) !== i);
    if (duplicados.length > 0) {
      ctx.addIssue({
        code: "custom",
        message: `Ids de ação duplicados: ${[...new Set(duplicados)].join(", ")}`,
      });
    }

    const temAcaoQueReduzRisco = caso.acoesDisponiveis.some(
      (a) => (a.efeitoImediato.riscoIminente ?? 0) < 0
    );
    if (!temAcaoQueReduzRisco) {
      ctx.addIssue({
        code: "custom",
        message: "Nenhuma ação reduz riscoIminente — o caso seria impossível de vencer.",
      });
    }

    const temAcaoIncorreta = caso.acoesDisponiveis.some((a) => a.riscoSeIncorreta !== undefined);
    if (!temAcaoIncorreta) {
      ctx.addIssue({
        code: "custom",
        message: "Nenhuma ação tem riscoSeIncorreta definido — a mecânica de escolha errada fica sem uso.",
      });
    }

    if (caso.sinaisVitaisIniciais.riscoIminente >= 10) {
      ctx.addIssue({
        code: "custom",
        message: "riscoIminente inicial já é 10 — o jogo terminaria em óbito antes do jogador poder agir.",
      });
    }
    if (caso.sinaisVitaisIniciais.riscoIminente <= 0) {
      ctx.addIssue({
        code: "custom",
        message: "riscoIminente inicial já é 0 — o jogo terminaria em vitória antes do jogador poder agir.",
      });
    }

    caso.acoesDisponiveis.forEach((acao, index) => {
      const semEfeitoNosSinais = Object.keys(acao.efeitoImediato).length === 0;
      if (semEfeitoNosSinais && !acao.riscoSeIncorreta && !acao.resultadoTexto) {
        ctx.addIssue({
          code: "custom",
          message: `Ação "${acao.id}" não muda nenhum sinal vital e não tem resultadoTexto — o jogador não recebe nenhum feedback ao escolhê-la.`,
          path: ["acoesDisponiveis", index],
        });
      }

      // Bug real que já aconteceu: ação grátis (custoTempo 0, sem
      // evolução natural cobrando o tempo) marcada repetivel:true vira
      // clique infinito — sozinha resolve o caso. Nunca permitir a
      // combinação, pra essa classe de bug não voltar num caso futuro.
      if (acao.repetivel && acao.custoTempo === 0) {
        ctx.addIssue({
          code: "custom",
          message: `Ação "${acao.id}" é repetivel:true com custoTempo:0 — clique infinito sem custo de tempo nenhum. Ações grátis (custoTempo 0) precisam ser repetivel:false.`,
          path: ["acoesDisponiveis", index],
        });
      }

      // gravidadeErro obrigatório junto de riscoSeIncorreta (ver
      // types.ts) — sem isso toda ação-armadilha herda "fatal" por
      // omissão, que é exatamente o padrão que tornava o jogo um teste
      // de leitura de rótulo (achado de auditoria de produto).
      if (acao.riscoSeIncorreta && !acao.gravidadeErro) {
        ctx.addIssue({
          code: "custom",
          message: `Ação "${acao.id}" tem riscoSeIncorreta mas não define gravidadeErro ("recuperavel"|"grave"|"fatal") — obrigatório calibrar conscientemente o quão punitivo o erro é.`,
          path: ["acoesDisponiveis", index],
        });
      }
      if (acao.gravidadeErro && !acao.riscoSeIncorreta) {
        ctx.addIssue({
          code: "custom",
          message: `Ação "${acao.id}" define gravidadeErro sem riscoSeIncorreta — o campo só faz sentido em ações incorretas.`,
          path: ["acoesDisponiveis", index],
        });
      }

      // Ação de exame/comunicação sem efeito em sinais vitais custando
      // tempo caro é estritamente dominada (consome turnos, a doença
      // evolui, e não devolve nada mecanicamente) — bug real que já
      // aconteceu: pedir o ECG que define a conduta na overdose de
      // tricíclicos, ou acionar a UTI na síndrome serotoninérgica,
      // convertia vitória em tempo-esgotado/óbito. definePlano:true é a
      // válvula de escape pra ações que de fato revelam informação
      // decisiva (ver Fase 4 — parametroClinicoRevelado).
      if (
        (acao.categoria === "exame" || acao.categoria === "comunicacao") &&
        semEfeitoNosSinais &&
        acao.custoTempo >= 2 &&
        !acao.definePlano
      ) {
        ctx.addIssue({
          code: "custom",
          message: `Ação "${acao.id}" (exame/comunicação sem efeito em sinais vitais) custa ${acao.custoTempo} turnos sem estar marcada definePlano:true — pode transformar uma vitória em tempo-esgotado ou óbito sem o jogador ganhar nada em troca. Marque definePlano:true se ela revela informação clinicamente decisiva, ou reduza custoTempo para 0-1.`,
          path: ["acoesDisponiveis", index],
        });
      }
    });

    // Checagem de âncora (substitui o teto cego de 40% pra essa ação
    // específica): a conduta etiológica-central do caso precisa ter
    // efeito negativo real, e valer pelo menos tanto quanto qualquer
    // adjuvante repetível isolado — senão o adjuvante (evidência
    // tipicamente mais fraca) domina a estratégia ótima. Bug real que
    // isso corrige: dantroleno/ciproeptadina repetíveis valendo 3x mais
    // que suspender o antipsicótico/serotoninérgico causador.
    const acoesAncora = caso.acoesDisponiveis.filter((a) => a.acaoAncora);
    acoesAncora.forEach((ancora) => {
      const indexAncora = caso.acoesDisponiveis.indexOf(ancora);
      const efeitoAncora = ancora.efeitoImediato.riscoIminente ?? 0;
      if (efeitoAncora >= 0) {
        ctx.addIssue({
          code: "custom",
          message: `Ação-âncora "${ancora.id}" precisa ter efeitoImediato.riscoIminente negativo — ela representa a conduta etiológica central do caso, não pode ter efeito líquido nulo ou positivo.`,
          path: ["acoesDisponiveis", indexAncora],
        });
        return;
      }

      const magnitudeAncora = Math.abs(efeitoAncora);
      const adjuvantesRepetiveis = caso.acoesDisponiveis.filter(
        (a) => a.id !== ancora.id && a.repetivel && (a.efeitoImediato.riscoIminente ?? 0) < 0
      );
      for (const adjuvante of adjuvantesRepetiveis) {
        const magnitudeAdjuvante = Math.abs(adjuvante.efeitoImediato.riscoIminente ?? 0);
        if (magnitudeAdjuvante > magnitudeAncora) {
          ctx.addIssue({
            code: "custom",
            message: `Ação-âncora "${ancora.id}" (magnitude ${magnitudeAncora}) vale menos que o adjuvante repetível "${adjuvante.id}" (magnitude ${magnitudeAdjuvante}) — a conduta etiológica central precisa valer pelo menos tanto quanto qualquer adjuvante clicável várias vezes, senão o adjuvante domina a estratégia ótima.`,
            path: ["acoesDisponiveis", indexAncora],
          });
        }
      }
    });

    // Auditoria de magnitude (Tarefa 2, revisada na reforma): ações de
    // suporte/comunicação isoladas SEM acaoAncora não podem, somadas,
    // valer mais que ~50% do riscoIminente inicial — senão dá pra
    // "vencer" só com medidas de ambiente/conversa, sem nenhuma conduta
    // médica real. Ações marcadas acaoAncora ficam de fora dessa soma
    // (são validadas à parte, acima) — o teto de 40% original forçava
    // até a ação etiológica-âncora legítima (categoria "suporte", ex.:
    // "suspender o lítio") a ficar artificialmente fraca.
    const somaSuporteComunicacao = caso.acoesDisponiveis
      .filter((a) => (a.categoria === "suporte" || a.categoria === "comunicacao") && !a.acaoAncora)
      .reduce((soma, a) => soma + Math.min(0, a.efeitoImediato.riscoIminente ?? 0), 0);
    const limiteSuporte = -0.5 * caso.sinaisVitaisIniciais.riscoIminente;
    if (somaSuporteComunicacao < limiteSuporte) {
      ctx.addIssue({
        code: "custom",
        message: `Ações de suporte/comunicação (sem acaoAncora) somam ${somaSuporteComunicacao} de riscoIminente, mais que ~50% do risco inicial (${caso.sinaisVitaisIniciais.riscoIminente}) — dá pra estabilizar só com medidas de ambiente/conversa, sem nenhuma medicação ou investigação real. Reduza o efeito dessas ações, mova parte do trabalho pra uma ação de medicacao, ou marque a ação etiológica como acaoAncora se for o caso.`,
      });
    }

    const hipotesesCorretas = caso.hipotesesDiferenciais.filter((h) => h.correta);
    if (hipotesesCorretas.length !== 1) {
      ctx.addIssue({
        code: "custom",
        message: `hipotesesDiferenciais precisa ter exatamente 1 opção com correta:true (encontrado: ${hipotesesCorretas.length}).`,
      });
    }

    // Auditoria sistêmica (Tarefa 2): todo campo que a evolução natural
    // move sozinho precisa de pelo menos uma ação (efeitoImediato) que o
    // mova no sentido OPOSTO — senão o campo só piora (ou só melhora) e
    // fica preso numa mão única durante a partida inteira.
    for (const campo of CAMPOS_NUMERICOS_SIMPLES) {
      const direcaoNatural = caso.regrasDeEvolucaoNatural.reduce(
        (soma, regra) => soma + (regra.efeitoPorTurno[campo] ?? 0),
        0
      );
      if (direcaoNatural === 0) continue; // campo não é movido pela doença não tratada — não exigimos cobertura

      const temAcaoNoSentidoOposto = caso.acoesDisponiveis.some((acao) => {
        const valor = acao.efeitoImediato[campo];
        if (valor === undefined) return false;
        return direcaoNatural > 0 ? valor < 0 : valor > 0;
      });

      if (!temAcaoNoSentidoOposto) {
        ctx.addIssue({
          code: "custom",
          message: `Campo "${CAMPO_LABEL[campo]}" ${
            direcaoNatural > 0 ? "só piora" : "só melhora"
          } sozinho a cada turno (regrasDeEvolucaoNatural) e nenhuma ação o move no sentido oposto — fica preso numa mão única durante a partida.`,
        });
      }
    }

    (["sistolica", "diastolica"] as const).forEach((sub) => {
      const direcaoNatural = caso.regrasDeEvolucaoNatural.reduce(
        (soma, regra) => soma + (regra.efeitoPorTurno.pressaoArterial?.[sub] ?? 0),
        0
      );
      if (direcaoNatural === 0) return;

      const temAcaoNoSentidoOposto = caso.acoesDisponiveis.some((acao) => {
        const valor = acao.efeitoImediato.pressaoArterial?.[sub];
        if (valor === undefined) return false;
        return direcaoNatural > 0 ? valor < 0 : valor > 0;
      });

      if (!temAcaoNoSentidoOposto) {
        ctx.addIssue({
          code: "custom",
          message: `Campo "pressaoArterial.${sub}" ${
            direcaoNatural > 0 ? "só piora" : "só melhora"
          } sozinho a cada turno e nenhuma ação o move no sentido oposto — fica preso numa mão única durante a partida.`,
        });
      }
    });
  });

export type CasoSimuladorEmergenciaGerado = z.infer<typeof casoSimuladorEmergenciaGeradoSchema>;
