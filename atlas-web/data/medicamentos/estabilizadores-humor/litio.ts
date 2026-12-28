import { Medicamento } from "../../types";

export const litio: Medicamento = {
  id: "litio",

  nome: "Lítio",

  nomeComercial: [
    "Carbolitium",
  ],

  classe: "Estabilizador de Humor",

  subclasse: "Sal de lítio",

  mecanismo:
    "Mecanismo de ação ainda não totalmente esclarecido; envolve modulação de vias de segundo mensageiro, inibição da inositol monofosfatase e da glicogênio sintase quinase 3-beta (GSK-3β), com efeitos neurotróficos e estabilizadores da excitabilidade neuronal.",

  posologias: [
    {
      indicacao: "Transtorno Bipolar - Mania Aguda",
      doseInicial: "Individualizar em adultos conforme função renal e resposta. Evitar tomada única no início da fase aguda.",
      doseUsual: "CANMAT/ISBD: litemia de 0,8–1,2 mEq/L em adultos e 0,4–0,8 mEq/L em idosos. A bula descreve Carbolitium CR 900–1.800 mg/dia em duas tomadas. Monitorar a litemia duas vezes por semana até estabilizar.",
      doseMaxima: "Sem teto universal em mg/dia. Ajustar pela litemia e avaliação clínica. A faixa usual não é dose inicial nem limite de segurança.",
    },
    {
      indicacao: "Transtorno Bipolar - Profilaxia/Manutenção",
      doseInicial: "Reavaliar a dose da fase aguda conforme litemia, tolerância e resposta.",
      doseUsual: "CANMAT/ISBD: litemia de 0,6–1,0 mEq/L. Exemplos da bula em adultos: liberação imediata 300 mg três a quatro vezes ao dia ou CR 450 mg duas vezes ao dia, com ajuste individual.",
      doseMaxima: "Sem teto universal em mg/dia. Ajustar pela litemia e avaliação clínica. A faixa usual não é dose inicial nem limite de segurança.",
    },
    {
      indicacao: "Potencialização de Antidepressivos na Depressão Resistente",
      doseInicial: "Individualizar conforme função renal, resposta e litemia na depressão unipolar.",
      doseUsual: "Bula brasileira: litemia de 0,5–1,0 mEq/L. Doses aproximadas de 600–900 mg/dia em duas ou três tomadas na liberação imediata ou 450–900 mg/dia em uma ou duas tomadas na CR.",
      doseMaxima: "Na potencialização, não exceder litemia de 1,0 mEq/L. Sem teto universal em mg/dia.",
    },
  ],

  meiaVida: "18–24 horas (pode ser prolongada em idosos e na insuficiência renal)",

  metabolizacao:
    "Não sofre metabolização hepática. Eliminação praticamente exclusiva por via renal, na forma inalterada, por filtração glomerular e reabsorção tubular proximal.",

  indicacoes: [
    "Transtorno Bipolar - Mania Aguda",
    "Transtorno Bipolar - Profilaxia/Manutenção",
    "Potencialização de Antidepressivos na Depressão Resistente",
  ],

  contraIndicacoes: [
    "Insuficiência renal significativa (evitar ou usar com extrema cautela)",
    "Doença cardiovascular grave e instável",
    "Síndrome de Brugada",
    "Depleção significativa de sódio ou desidratação",
    "Hipersensibilidade ao lítio",
  ],

  vantagens: [
    "Eficácia comprovada na prevenção de recorrências maníacas e depressivas",
    "Ampla experiência clínica acumulada ao longo de décadas",
    "Potente potencializador em depressão resistente",
  ],

  desvantagens: [
    "Janela terapêutica estreita, com risco significativo de toxicidade",
    "Necessidade de monitorização laboratorial frequente",
    "Múltiplas interações medicamentosas clinicamente relevantes",
    "Efeitos adversos renais e tireoidianos a longo prazo",
    "Início de ação mais lento em comparação a outros estabilizadores",
  ],

  efeitosAdversos: [
    "Tremor de extremidades",
    "Poliúria e polidipsia",
    "Ganho de peso",
    "Hipotireoidismo",
    "Diabetes insípida nefrogênica",
    "Alterações cognitivas (lentificação, sensação de embotamento)",
    "Desconforto gastrointestinal e diarreia",
    "Leucocitose benigna",
  ],

  // Não tem mecanismo serotoninérgico direto (inibição de recaptação/IMAO) —
  // o campo é sobre o mecanismo do próprio fármaco, não sobre risco de
  // interação. O potencial de potencializar síndrome serotoninérgica em
  // combinação com ISRS/outros serotoninérgicos está documentado em prosa
  // em `interacoes` abaixo.
  serotoninergico: false,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "Diuréticos tiazídicos (aumentam a litemia)",
    "IECA e antagonistas da angiotensina II (aumentam a litemia)",
    "AINEs, exceto AAS em baixas doses (aumentam a litemia)",
    "Diuréticos poupadores de potássio",
    "Metronidazol",
    "ISRS (risco de síndrome serotoninérgica; associação exige monitorização mais próxima da litemia e de sinais de toxicidade serotoninérgica)",
    "Antipsicóticos, especialmente haloperidol (relatos de síndrome encefalopática com sinais neurológicos por vezes irreversíveis; risco de síndrome neuroléptica maligna também descrito com antipsicóticos atípicos, como risperidona)",
    "Cafeína (a retirada abrupta do consumo habitual pode elevar a litemia; manter ingestão estável)",
    "Verapamil e diltiazem (bloqueadores de canal de cálcio — risco de neurotoxicidade por sinergismo, além de possível alteração do clearance renal do lítio)",
  ],

  ganhoPeso: "Moderado",

  sedacao: "Baixa",

  sexual: "Baixa",

  qt: "Baixo",

  gravidez:
    "Associado a risco aumentado de anomalia de Ebstein (malformação cardíaca) quando utilizado no primeiro trimestre. O uso na gestação deve ser cuidadosamente avaliado, ponderando riscos e benefícios, com monitorização ecocardiográfica fetal quando o tratamento for mantido.",

  gravidezCategoria: "cautela",

  lactacao:
    "Apresenta passagem significativa para o leite materno, com risco de toxicidade no lactente. Geralmente não recomendado durante a amamentação, exceto em situações específicas com monitorização rigorosa da litemia e das funções renal e tireoidiana do lactente.",

  lactacaoCategoria: "evitar",

  renal:
    "A eliminação renal quase exclusiva torna a função renal determinante para a posologia. Contraindicado ou utilizado com extrema cautela na insuficiência renal significativa, exigindo ajuste de dose e monitorização intensiva.",

  ajusteRenalNecessario: true,

  hepatica:
    "Não requer ajuste específico de dose na insuficiência hepática, uma vez que não é metabolizado pelo fígado.",

  observacoes:
    "Doses em mg de carbonato de lítio. Os exemplos da bula brasileira dependem da formulação. Para transtorno bipolar, as metas séricas acima seguem CANMAT/ISBD e são mais estreitas que as da bula para adultos não idosos. Não converter apresentações sem revisar a dose e monitorar a litemia.",

  perolasClinicas: [
    "Antes de iniciar, avaliar função renal e tireoidiana, cálcio e eletrólitos. Reavaliar após mudanças clínicas ou uso de medicamentos que alterem a litemia.",
    "Para controle de rotina, padronizar a coleta em 12 horas após a dose, antes da próxima tomada. A bula admite 8 a 12 horas. Registrar o horário da última dose e da coleta.",
    "Suspeita de toxicidade com vômitos, tremor grosseiro, ataxia ou confusão exige suspender o lítio e providenciar avaliação urgente com litemia, função renal e eletrólitos. Não aguardar o horário da coleta de rotina. Pode haver toxicidade mesmo com litemia aparentemente normal.",
  ],

  referencias: [
    "Eurofarma. Carbolitium e Carbolitium CR, bula profissional, seção 8. https://cdn.eurofarma.com.br/wp-content/uploads/2016/09/carbolitium_bula_profissional_saude_eurofarma-1.pdf",
    "CANMAT/ISBD, atualização de 2023. https://pmc.ncbi.nlm.nih.gov/articles/PMC11058959/",
    "NICE NG222, potencialização com lítio. https://www.nice.org.uk/guidance/ng222/chapter/Recommendations",
    "NHS Specialist Pharmacy Service. https://sps.nhs.uk/monitorings/lithium-monitoring/",
  ],
};
