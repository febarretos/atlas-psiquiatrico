import { CasoClinico } from "./types";

// Caso escrito à mão (NÃO gerado pelo Gemini/script), mesmo padrão
// narrativo de vo-jardim.ts. Arquétipo "disposição/segurança" da
// reforma do Simulador de Emergência (Fase 8): risco de suicídio agudo
// não é uma emergência hemodinâmica — não há sinais vitais evoluindo
// turno a turno, a decisão central é de avaliação de risco e
// disposição (internar vs. plano de segurança ambulatorial), por isso
// usa CasoClinico/CasoInterativoPlayer em vez do motor de sinais vitais
// de lib/motorSimuladorEmergencia.ts. Fisiopatologia/conduta de
// referência: data/emergencias/risco-suicidio-agudo.ts.
export const aLigacaoDeDespedida: CasoClinico = {
  id: "a-ligacao-de-despedida",

  titulo: "A Ligação de Despedida",

  categoria: "Emergências Psiquiátricas",

  apresentacaoInicial:
    "Marcos, 42 anos, engenheiro, é trazido à emergência pelo irmão depois de uma ligação de despedida seguida de horas sem contato — chega calmo, minimizando o ocorrido como 'um dia ruim'.",

  noInicialId: "entrevista-inicial",

  nos: [
    {
      id: "entrevista-inicial",
      turno: "entrevista",
      narrativa:
        "Marcos, 42 anos, engenheiro, é trazido à emergência pelo irmão Rafael. Rafael conta, visivelmente abalado: 'Ele me ligou hoje à tarde, agradecendo por tudo, dizendo que eu sempre fui um bom irmão. Fiquei estranho, tentei ligar de novo três vezes e ele não atendeu mais. Fui até a casa dele.' Marcos, sentado na maca, está com a barba por fazer, olheiras fundas, e responde com frases curtas: 'Tá tudo bem, foi só um dia ruim. Meu irmão exagera.'",
      opcoes: [
        {
          texto:
            "Pedir para Rafael esperar do lado de fora e perguntar diretamente a Marcos: 'Você pensou em se matar hoje?'",
          consequencia:
            "Marcos hesita, olha para baixo, e depois de um silêncio longo: 'Pensei sim. Já tinha decidido, inclusive.' A pergunta direta abre a porta que a fala vaga não abria.",
          qualidadeDecisao: "ideal",
          proximoNoId: "avaliacao-risco-completa",
        },
        {
          texto: "Perguntar de forma mais indireta: 'Você tem se sentido muito sobrecarregado ultimamente?'",
          consequencia:
            "Marcos concorda em termos vagos ('tem sido difícil'), mas não menciona nada sobre a ligação de despedida.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "avaliacao-risco-parcial",
        },
        {
          texto:
            "Aceitar a explicação de Marcos sobre o 'dia ruim' e dizer a Rafael que ele parece estar exagerando.",
          consequencia:
            "Rafael insiste, desconfiado, mas você já começa a preencher os dados de alta.",
          qualidadeDecisao: "problematica",
          proximoNoId: "conduta-insuficiente",
        },
        {
          texto:
            "Elogiar a atitude de Rafael em trazê-lo e perguntar a Marcos, sem rodeios, sobre o conteúdo da ligação de despedida.",
          consequencia:
            "Marcos admite, visivelmente aliviado por ser confrontado: 'Eu ia... eu tinha decidido hoje.'",
          qualidadeDecisao: "ideal",
          proximoNoId: "avaliacao-risco-completa",
        },
      ],
    },
    {
      id: "avaliacao-risco-completa",
      turno: "exames",
      narrativa:
        "Com a porta aberta, Marcos conta mais: perdeu o emprego há uma semana, a separação 'foi o fim de tudo', e hoje decidiu que 'não tinha mais sentido continuar'. Ele confirma que tem um plano específico e diz, olhando para você: 'Não vou mentir pro senhor, eu tenho a arma do meu pai em casa, calibre 38. Já tinha carregado ela hoje à tarde.'",
      opcoes: [
        {
          texto:
            "Perguntar diretamente se a arma ainda está acessível e articular com o irmão a remoção segura imediata, além de completar a avaliação de fatores protetores.",
          consequencia:
            "Rafael, chamado de volta, concorda em ir buscar a arma agora, com apoio de um vizinho policial aposentado.",
          qualidadeDecisao: "ideal",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto:
            "Completar a avaliação de risco (fatores protetores, desesperança, histórico prévio) mas deixar a questão da arma para depois, focando primeiro em acalmar Marcos.",
          consequencia:
            "A avaliação fica mais completa, mas a arma carregada continua em casa enquanto a conversa segue.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto:
            "Assumir que, como ele veio à emergência 'por vontade própria com o irmão', o risco já está mitigado, e seguir para a alta com orientação de retorno ambulatorial.",
          consequencia: "Ninguém volta a falar sobre a arma em casa.",
          qualidadeDecisao: "problematica",
          proximoNoId: "conduta-insuficiente",
        },
      ],
    },
    {
      id: "avaliacao-risco-parcial",
      turno: "exames",
      narrativa:
        "Marcos confirma que está 'sobrecarregado', mas minimiza: 'Não é nada demais, só um mau momento.' Rafael, do lado de fora, insiste com a enfermagem que algo está muito errado.",
      opcoes: [
        {
          texto: "Voltar atrás e perguntar diretamente sobre a ligação de despedida que motivou a vinda à emergência.",
          consequencia: "Marcos, confrontado com o fato concreto, admite: 'Tá bom... eu ia fazer isso hoje.'",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto: "Aceitar a versão de Marcos e liberar com orientação para procurar acompanhamento ambulatorial se precisar.",
          consequencia: "A ligação de despedida nunca é mencionada de novo.",
          qualidadeDecisao: "problematica",
          proximoNoId: "conduta-insuficiente",
        },
      ],
    },
    {
      id: "conduta-protetiva",
      turno: "conduta",
      narrativa:
        "Com plano específico, meio letal disponível em casa e fatores precipitantes recentes (perda de emprego e separação conjugal), o risco é classificado como agudo e iminente.",
      opcoes: [
        {
          texto:
            "Recomendar internação (voluntária, buscando a adesão de Marcos com a ajuda do irmão) e garantir que a arma seja removida da residência.",
          consequencia: "Marcos, exausto, aceita internar-se: 'Talvez seja bom parar um pouco.'",
          qualidadeDecisao: "ideal",
          proximoNoId: "evolucao-boa",
        },
        {
          texto:
            "Propor observação prolongada na emergência com reavaliação em algumas horas, mantendo o irmão por perto, sem indicar internação formal ainda.",
          consequencia:
            "Marcos permanece estável durante a observação, mas o plano de segurança de longo prazo fica em aberto.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "evolucao-tensa",
        },
        {
          texto:
            "Elaborar um plano de segurança por escrito e liberar Marcos para casa aos cuidados do irmão, sem internação.",
          consequencia:
            "Dado o risco iminente já identificado (plano específico + meio letal acessível + comportamento preparatório em curso), essa conduta subestima a gravidade do momento.",
          qualidadeDecisao: "problematica",
          proximoNoId: "evolucao-critica",
        },
      ],
    },
    {
      id: "conduta-insuficiente",
      turno: "conduta",
      narrativa:
        "Sem uma avaliação de risco completa, a decisão sobre a conduta é tomada sem considerar plano, meio ou intenção — elementos que nunca chegaram a ser perguntados diretamente.",
      opcoes: [
        {
          texto: "Perceber a lacuna antes da alta e voltar para completar a avaliação de risco com Marcos.",
          consequencia:
            "Ainda dá tempo — Marcos acaba revelando o plano e a arma em casa quando questionado diretamente.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto: "Concluir o atendimento e liberar Marcos para casa com o irmão, sem reavaliação.",
          consequencia: "Marcos vai embora com a arma ainda em casa e o plano intacto.",
          qualidadeDecisao: "problematica",
          proximoNoId: "evolucao-critica",
        },
      ],
    },
    {
      id: "evolucao-critica",
      turno: "evolucao",
      narrativa:
        "Duas horas depois de deixar a emergência, Rafael liga desesperado: não consegue mais contato com Marcos, e o carro dele não está na garagem.",
      opcoes: [
        {
          texto:
            "Orientar Rafael a acionar o SAMU/polícia imediatamente e a verificar primeiro a casa dos pais, onde a arma foi originalmente guardada.",
          consequencia:
            "Rafael chega a tempo — encontra o irmão ainda hesitante na garagem da casa dos pais, e consegue trazê-lo de volta à emergência antes que algo irreversível aconteça.",
          qualidadeDecisao: "ideal",
          proximoNoId: "desfecho-quase",
        },
        {
          texto: "Orientar Rafael a aguardar em casa e ligar novamente se não tiver notícias em algumas horas.",
          consequencia: "A janela crítica de intervenção se perde.",
          qualidadeDecisao: "problematica",
          proximoNoId: "desfecho-tragico",
        },
      ],
    },
    {
      id: "evolucao-boa",
      turno: "evolucao",
      narrativa:
        "Internado, Marcos passa os primeiros dias em silêncio, mas aos poucos começa a participar dos grupos terapêuticos. No terceiro dia, ele diz à equipe: 'Ainda não sei se vou ficar bem, mas hoje eu não queria morrer. Isso já é diferente de ontem.'",
      opcoes: [
        {
          texto:
            "Manter a internação até estabilização mais consistente, iniciar tratamento para o quadro depressivo de base e planejar a alta com plano de segurança detalhado e acompanhamento ambulatorial precoce.",
          consequencia: "A alta, quando acontece, vem com uma rede de proteção real, não só um encaminhamento no papel.",
          qualidadeDecisao: "ideal",
          medicamentoId: "sertralina",
          proximoNoId: "desfecho-bom",
        },
        {
          texto: "Dar alta assim que ele verbaliza melhora subjetiva, sem consolidar o plano de tratamento ambulatorial.",
          consequencia: "Marcos sai mais cedo do que o ideal, com o acompanhamento externo ainda mal amarrado.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "desfecho-quase",
        },
      ],
    },
    {
      id: "evolucao-tensa",
      turno: "evolucao",
      narrativa:
        "Sem internação formal, Marcos passa a noite em observação. Pela manhã, parece mais calmo e pede para ir para casa. Rafael, exausto, também acha que 'talvez já tenha passado'.",
      opcoes: [
        {
          texto:
            "Reavaliar o risco novamente antes de qualquer decisão, com a mesma seriedade da primeira avaliação — 'parecer calmo' não é o mesmo que estar seguro.",
          consequencia:
            "Na reavaliação, Marcos ainda hesita ao ser perguntado sobre a arma — ela nunca foi removida da casa. Isso muda a decisão.",
          qualidadeDecisao: "ideal",
          proximoNoId: "reavaliacao-final",
        },
        {
          texto: "Aceitar a melhora aparente e liberar Marcos para casa.",
          consequencia:
            "A arma carregada continua na residência, e o fator de risco mais concreto do caso nunca foi endereçado.",
          qualidadeDecisao: "problematica",
          proximoNoId: "evolucao-critica",
        },
      ],
    },
    {
      id: "reavaliacao-final",
      turno: "evolucao",
      narrativa: "Ao ser reavaliado, Marcos confirma que ainda pensa em morrer e que a arma continua acessível. Rafael diz que não consegue garantir supervisão em casa. Como conduzir a situação agora?",
      opcoes: [
        {
          texto:"Manter a proteção no serviço, articular internação com Marcos e a equipe e providenciar restrição segura de acesso ao meio letal.",
          consequencia:"Marcos aceita a internação, e a equipe coordena com a rede de apoio a restrição de acesso à arma.",
          qualidadeDecisao:"ideal",
          proximoNoId:"evolucao-boa",
        },
        {
          texto:"Liberar Marcos com retorno ambulatorial agendado e contato telefônico com Rafael.",
          consequencia:"Persistem a ideação, o acesso ao meio letal e a dificuldade de supervisão.",
          qualidadeDecisao:"problematica",
          proximoNoId:"evolucao-critica",
        },
      ],
    },
    {
      id: "desfecho-bom",
      turno: "desfecho",
      narrativa:
        "Um mês depois, Marcos está em acompanhamento ambulatorial regular, morando temporariamente com Rafael. A arma do pai ficou guardada na casa dos pais, fora de seu acesso. Ele ainda tem dias difíceis, mas diz, numa consulta de retorno: 'Antes eu não conseguia nem imaginar chegar até aqui.' O risco agudo foi reconhecido a tempo — porque alguém perguntou diretamente, e continuou perguntando.",
      opcoes: [],
    },
    {
      id: "desfecho-quase",
      turno: "desfecho",
      narrativa:
        "Marcos sobrevive ao momento mais agudo, mas o caminho até a segurança foi mais acidentado do que precisava ser — a arma só foi removida depois de um susto que quase terminou de forma irreversível. Ele segue em tratamento, mas a família carrega a lembrança de quão perto isso chegou de dar errado.",
      opcoes: [],
    },
    {
      id: "desfecho-tragico",
      turno: "desfecho",
      narrativa:
        "O plano que Marcos verbalizou na ligação de despedida se concretizou antes que a equipe ou a família conseguissem intervir. Este desfecho é o lembrete mais duro do módulo: perguntar diretamente sobre ideação, plano e meios não é invasivo — é, com frequência, a única coisa que realmente muda o desfecho. E quando um meio letal específico é identificado, removê-lo fisicamente do alcance não é opcional — é a intervenção mais concretamente eficaz que existe.",
      opcoes: [],
    },
  ],

  diagnosticoFinal:
    "Risco de suicídio agudo com plano específico e meio letal disponível (arma de fogo em casa), precipitado por perda de emprego e separação conjugal recentes — não uma entidade diagnóstica isolada, mas uma condição transversal exigindo avaliação de risco estruturada e ação imediata sobre o acesso ao meio letal.",

  medicamentosRelacionados: ["sertralina"],

  pontosDeEnsino: [
    "Perguntar diretamente sobre ideação, plano e intenção suicida não aumenta o risco — na prática, costuma aliviar o paciente e é o único jeito confiável de identificar risco real por trás de uma fala vaga ('foi só um dia ruim').",
    "Acesso a um meio letal específico (arma de fogo, grande quantidade de medicamento) muda a categoria de risco — perguntar sobre isso e agir para remover o acesso é uma das intervenções mais concretamente eficazes na prevenção de suicídio.",
    "'Parecer calmo' ou 'ter vindo por vontade própria' não são evidência de que o risco passou — a reavaliação precisa manter o mesmo rigor da primeira avaliação, não relaxar por impressão clínica superficial.",
    "Tentativa de suicídio prévia e comportamento preparatório recente (ligação de despedida, resolver pendências) são preditores fortes de risco iminente, mais do que a apresentação do paciente no momento da entrevista.",
  ],

  referencias: [
    "Betz e Boudreaux. Managing Suicidal Patients in the Emergency Department. https://pmc.ncbi.nlm.nih.gov/articles/PMC4724471/",
    "American Psychiatric Association (APA). Practice Guideline for the Assessment and Treatment of Patients with Suicidal Behaviors.",
    "Posner K, et al. The Columbia-Suicide Severity Rating Scale (C-SSRS). Am J Psychiatry. 2011.",
    "World Health Organization (WHO). Preventing suicide: a resource for primary health care workers.",
  ],
};
