import { CasoClinico } from "./types";

// Caso escrito à mão (NÃO gerado pelo Gemini/script), mesmo padrão
// narrativo de vo-jardim.ts e a-ligacao-de-despedida.ts. Arquétipo
// "disposição/segurança" da reforma do Simulador de Emergência (Fase
// 8): psicose puerperal não é uma emergência hemodinâmica — a decisão
// central é de avaliação de risco (suicídio E infanticídio) e
// disposição (internação, quase sempre indicada), por isso usa
// CasoClinico/CasoInterativoPlayer em vez do motor de sinais vitais.
// Fisiopatologia/conduta de referência: data/emergencias/psicose-puerperal.ts.
export const oBebeTrocado: CasoClinico = {
  id: "o-bebe-trocado",

  titulo: "O Bebê Trocado",

  categoria: "Emergências Psiquiátricas",

  apresentacaoInicial:
    "Camila, 29 anos, 10 dias pós-parto do primeiro filho, é trazida pelo marido à emergência depois de três noites sem dormir, repetindo que 'esse bebê não é o nosso'.",

  noInicialId: "entrevista-inicial",

  nos: [
    {
      id: "entrevista-inicial",
      turno: "entrevista",
      narrativa:
        "Camila, 29 anos, está no décimo dia pós-parto do primeiro filho. O marido, Bruno, a trouxe à emergência depois de uma noite em que ela ficou repetindo, olhando para o berço: 'Esse não é o nosso bebê. Trocaram ele.' Camila está com os olhos vidrados, fala rápido e alterna entre rir e chorar em poucos minutos. Bruno diz, desesperado: 'Ela não dorme há três dias, doutor. Eu não sei mais o que fazer.'",
      opcoes: [
        {
          texto: "Perguntar diretamente e com calma: 'Camila, você já pensou em fazer algo para se machucar, ou para machucar o bebê?'",
          consequencia:
            "Camila para, olha assustada, e depois sussurra: 'Eu... às vezes penso que preciso salvá-lo antes que troquem ele de novo. Não sei o que isso significa.'",
          qualidadeDecisao: "ideal",
          proximoNoId: "avaliacao-risco-completa",
        },
        {
          texto: "Perguntar primeiro sobre o sono e o parto, deixando a questão da segurança para depois.",
          consequencia:
            "Camila fala sobre a insônia extrema, mas a fala sobre 'trocarem o bebê' e o risco associado ficam sem investigação direta por enquanto.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "avaliacao-risco-parcial",
        },
        {
          texto: "Tranquilizar Bruno dizendo que é só o 'baby blues', comum após o parto, e que vai passar sozinho.",
          consequencia:
            "Bruno insiste, alarmado: 'Isso não é só cansaço, doutor, ela está falando coisas que não fazem sentido.'",
          qualidadeDecisao: "problematica",
          proximoNoId: "conduta-insuficiente",
        },
        {
          texto:
            "Pedir para examinar Camila a sós por alguns minutos, com Bruno por perto na sala, para avaliar o conteúdo do pensamento sem a tensão da presença dele.",
          consequencia: "Sozinha, Camila fala mais abertamente sobre vozes que ouve à noite 'avisando' sobre o bebê.",
          qualidadeDecisao: "ideal",
          proximoNoId: "avaliacao-risco-completa",
        },
      ],
    },
    {
      id: "avaliacao-risco-completa",
      turno: "exames",
      narrativa:
        "Camila confirma alucinações auditivas há dois dias e o delírio de que o bebê foi trocado. Bruno conta que o pai de Camila teve 'um surto' anos atrás e foi internado — ele nunca soube o diagnóstico exato.",
      opcoes: [
        {
          texto:
            "Avaliar explicitamente o risco de dano ao bebê e de suicídio, e orientar que o bebê não fique a sós com Camila até a avaliação estar completa e a internação decidida.",
          consequencia:
            "Bruno concorda em ficar com o bebê continuamente, aliviado por ter uma orientação clara do que fazer agora.",
          qualidadeDecisao: "ideal",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto:
            "Completar a avaliação psicopatológica (humor, sono, conteúdo do pensamento) mas não abordar explicitamente a supervisão do bebê nesse momento.",
          consequencia: "A avaliação fica robusta, mas ninguém combinou ainda quem fica com o bebê enquanto isso.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto: "Assumir que, como Camila claramente ama o bebê e chora ao falar dele, o risco de dano é baixo.",
          consequencia:
            "O vínculo afetivo aparente não é o mesmo que ausência de risco — essa suposição nunca chega a ser testada diretamente.",
          qualidadeDecisao: "problematica",
          proximoNoId: "conduta-insuficiente",
        },
      ],
    },
    {
      id: "avaliacao-risco-parcial",
      turno: "exames",
      narrativa:
        "Camila fala sobre a insônia extrema e o quanto está exausta, mas volta, angustiada, ao mesmo assunto: 'Vocês têm que verificar, esse bebê não é igualzinho ao que eu vi na hora do parto.'",
      opcoes: [
        {
          texto: "Voltar atrás e perguntar diretamente sobre o conteúdo do delírio e qualquer pensamento de fazer algo a respeito.",
          consequencia:
            "Camila revela, mais calma por ser levada a sério: 'Eu pensei em levar ele de volta pro hospital sozinha, de madrugada, pra trocarem de volta.'",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto: "Focar o plano de conduta só na insônia, prescrevendo algo para o sono e agendando retorno ambulatorial.",
          consequencia: "O delírio sobre o bebê trocado nunca chega a ser formalmente avaliado quanto a risco.",
          qualidadeDecisao: "problematica",
          proximoNoId: "conduta-insuficiente",
        },
      ],
    },
    {
      id: "conduta-protetiva",
      turno: "conduta",
      narrativa:
        "Com sintomas psicóticos francos de início agudo no puerpério, história familiar sugestiva de transtorno bipolar e delírio centrado no bebê, o quadro é compatível com psicose puerperal — uma emergência psiquiátrica com risco real e coexistente de suicídio e infanticídio.",
      opcoes: [
        {
          texto:
            "Indicar internação psiquiátrica (idealmente em unidade que permita avaliação conjunta mãe-bebê), iniciar tratamento farmacológico apropriado e manter supervisão constante até estabilização.",
          consequencia: "Bruno, apesar do medo, concorda: 'Se é isso que ela precisa agora, a gente faz.'",
          qualidadeDecisao: "ideal",
          medicamentoId: "risperidona",
          proximoNoId: "evolucao-boa",
        },
        {
          texto:
            "Propor observação prolongada na emergência com Bruno e o bebê sempre supervisionados, adiando a decisão de internação para reavaliação em 24h.",
          consequencia:
            "A supervisão evita qualquer intercorrência nas próximas horas, mas adia uma decisão que provavelmente já está indicada agora.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "evolucao-critica",
        },
        {
          texto:
            "Orientar tratamento ambulatorial com retorno em alguns dias, já que Bruno se mostra presente e capaz de cuidar da situação em casa.",
          consequencia:
            "Diante da gravidade do quadro (sintomas psicóticos agudos + delírio sobre o bebê + história familiar de transtorno bipolar), isso subestima um risco que a literatura descreve como exigindo internação na quase totalidade dos casos.",
          qualidadeDecisao: "problematica",
          proximoNoId: "evolucao-critica",
        },
      ],
    },
    {
      id: "conduta-insuficiente",
      turno: "conduta",
      narrativa:
        "Sem uma avaliação de risco explícita para o bebê, a decisão sobre a conduta é tomada sem que ninguém tenha perguntado diretamente sobre pensamentos de dano — nem a Camila, nem sobre um plano concreto de supervisão.",
      opcoes: [
        {
          texto: "Perceber a lacuna e voltar para perguntar diretamente sobre pensamentos de causar dano ao bebê antes de qualquer decisão final.",
          consequencia:
            "Ainda dá tempo — Camila acaba revelando o plano de 'levar o bebê de volta ao hospital sozinha, de madrugada'.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "conduta-protetiva",
        },
        {
          texto: "Concluir o atendimento com alta e orientação de acompanhamento ambulatorial de rotina.",
          consequencia:
            "Camila e o bebê vão para casa sem qualquer plano de supervisão ou tratamento para o quadro psicótico agudo.",
          qualidadeDecisao: "problematica",
          proximoNoId: "evolucao-critica",
        },
      ],
    },
    {
      id: "evolucao-critica",
      turno: "evolucao",
      narrativa:
        "Sem internação nem supervisão estruturada, Bruno liga na madrugada seguinte, em pânico: Camila saiu de casa com o bebê no colo dizendo que ia 'devolver ele e pegar o de verdade', e ele não sabe para onde ela foi.",
      opcoes: [
        {
          texto:
            "Orientar Bruno a acionar a polícia/SAMU imediatamente com a descrição de Camila e do bebê, e a verificar primeiro o hospital onde o parto aconteceu.",
          consequencia:
            "Camila é encontrada horas depois, desorientada mas com o bebê fisicamente ileso, na entrada do hospital do parto — a equipe consegue trazer os dois de volta a tempo.",
          qualidadeDecisao: "ideal",
          proximoNoId: "desfecho-quase",
        },
        {
          texto: "Orientar Bruno a esperar em casa e ligar novamente se ela não voltar em algumas horas.",
          consequencia: "A janela crítica para localizar Camila e o bebê em segurança se perde.",
          qualidadeDecisao: "problematica",
          proximoNoId: "desfecho-tragico",
        },
      ],
    },
    {
      id: "evolucao-boa",
      turno: "evolucao",
      narrativa:
        "Internada, Camila recebe antipsicótico e é mantida em observação constante. No quarto dia, ela chora ao ver o bebê no colo de Bruno durante a visita: 'Eu sei que é ele agora. Eu sei que é o nosso.' O delírio começa a ceder.",
      opcoes: [
        {
          texto:
            "Manter a internação até remissão consistente dos sintomas psicóticos, ajustar a medicação considerando a amamentação de forma individualizada, e planejar a alta com rede de apoio e acompanhamento psiquiátrico próximo.",
          consequencia: "A alta, quando acontece, vem com um plano real — não só a melhora do momento.",
          qualidadeDecisao: "ideal",
          proximoNoId: "desfecho-bom",
        },
        {
          texto:
            "Dar alta assim que ela verbaliza que 'já sabe que é o bebê dela', sem consolidar o plano de acompanhamento nem orientar claramente a família sobre sinais de alerta de recaída.",
          consequencia: "Camila sai mais cedo do que o ideal, e a família fica sem saber exatamente o que observar depois.",
          qualidadeDecisao: "aceitavel",
          proximoNoId: "desfecho-quase",
        },
      ],
    },
    {
      id: "desfecho-bom",
      turno: "desfecho",
      narrativa:
        "Seis semanas depois, Camila está em acompanhamento psiquiátrico regular, com o tratamento ajustado após a confirmação de um primeiro episódio de transtorno bipolar desencadeado pelo puerpério. Ela e Bruno decidiram, junto com a equipe, um plano de monitoramento próximo para gestações futuras. Numa consulta de retorno, ela diz: 'Ainda tenho medo de lembrar daqueles dias, mas hoje eu sei, sem sombra de dúvida, que ele é meu filho.' O reconhecimento precoce dos sintomas psicóticos — e a pergunta direta sobre risco ao bebê — foi o que fez a diferença.",
      opcoes: [],
    },
    {
      id: "desfecho-quase",
      turno: "desfecho",
      narrativa:
        "Camila e o bebê saem ilesos do momento mais agudo, mas o caminho até a segurança foi mais acidentado do que precisava ser — a internação e o plano de supervisão só vieram depois de um susto que poderia ter terminado de forma irreversível. O tratamento segue, mas a família carrega a lembrança de quão perto isso chegou de dar errado.",
      opcoes: [],
    },
    {
      id: "desfecho-tragico",
      turno: "desfecho",
      narrativa:
        "O que começou como um delírio sobre um bebê trocado terminou em uma tragédia que a internação psiquiátrica precoce poderia ter evitado. Este desfecho é o lembrete mais duro do módulo: psicose puerperal é uma das poucas emergências psiquiátricas em que a internação não é uma entre várias opções razoáveis — é a conduta esperada na quase totalidade dos casos, precisamente porque o risco de dano ao bebê pode coexistir com um vínculo afetivo aparentemente preservado, e a avaliação superficial não é capaz de diferenciar os dois.",
      opcoes: [],
    },
  ],

  diagnosticoFinal:
    "Psicose puerperal — emergência psiquiátrica de início agudo no pós-parto, com delírio centrado no bebê, alucinações auditivas e história familiar sugestiva de transtorno bipolar, carregando risco real e coexistente de suicídio e infanticídio.",

  diagnosticoId: "bipolar-tipo-1",

  medicamentosRelacionados: ["risperidona"],

  pontosDeEnsino: [
    "Psicose puerperal tem início tipicamente nas primeiras 2-4 semanas pós-parto (podendo começar já em 48-72h) e não deve ser confundida com o baby blues nem com depressão pós-parto sem sintomas psicóticos — quadros muito mais comuns e de gravidade bem menor.",
    "Avaliação de segurança precisa ser explícita e direcionada tanto a risco de suicídio quanto de infanticídio — perguntar diretamente sobre pensamentos de dano ao bebê, mesmo quando o vínculo afetivo com a criança parece preservado.",
    "História pessoal ou familiar de transtorno bipolar é o fator de risco isolado mais fortemente associado à psicose puerperal.",
    "Internação psiquiátrica é indicada na quase totalidade dos casos — a supervisão constante da díade mãe-bebê até a avaliação de risco estar completa não é opcional.",
  ],

  referencias: [
    "Sit D, Rothschild AJ, Wisner KL. A review of postpartum psychosis. J Womens Health. 2006.",
    "NICE Guideline — Antenatal and Postnatal Mental Health: Clinical Management and Service Guidance.",
    "Kaplan & Sadock's Comprehensive Textbook of Psychiatry",
  ],
};
