import type { CasoSimuladorEmergencia as Caso } from "../data/simulador-emergencia/types";

// Os objetivos avaliam a sequência da vinheta. Não são ordens de prescrição.
const referencias = {
  "ps": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9122152/",
  "cat": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10101189/",
  "al": "https://www.asam.org/docs/default-source/quality-science/the_asam_clinical_practice_guideline_on_alcohol-1.pdf?sfvrsn%3Dba255c2_2%252C13%252C17%252C38=",
  "ag": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7593430/",
  "lith": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246/",
  "tc": "https://www.rch.org.au/clinicalguide/guideline_index/Tricyclic_Antidepressant_%28TCA%29_Poisoning/",

} as const;
type Objetivo = [descricao: string, ...alternativas: string[]];
type Plano = { fonte: keyof typeof referencias; metas: Objetivo[]; pergunta:string; resposta:string; distratores:string[] };
const planos: Record<string,Plano> = {
  "nms-plantao-sexta": {
    fonte:"ps", metas:[
      ["Interromper o agente suspeito","suspender-antipsicotico"],
      ["Oferecer suporte térmico e volêmico","hidratacao-resfriamento"],
      ["Investigar lesão muscular e função renal","exames-laboratoriais"],
      ["Mobilizar cuidados intensivos","acionar-uti"],
    ], pergunta:"Qual evolução merece atenção mesmo após melhorar a agitação?",
    resposta:"Persistência de hipertermia e lesão muscular com risco renal.",
    distratores:["Apenas o retorno da sintomatologia psicótica prévia.","Apenas a resolução dos sintomas extrapiramidais."],
  },
  "serotonina-tramadol-lombalgia": {
    fonte:"ps", metas:[
      ["Retirar os agentes suspeitos","suspender-serotoninergicos"],
      ["Examinar reflexos e clônus","avaliar-clonus-hiperreflexia"],
      ["Iniciar suporte e resfriamento","hidratacao-resfriamento"],
      ["Abordar a agitação ou escalar o suporte","lorazepam-agitacao","sedacao-intubacao","acionar-uti"],
    ], pergunta:"Qual dado do exame ajuda a distinguir o toxíndrome?",
    resposta:"Clônus e hiper-reflexia no contexto da exposição.",
    distratores:["Taquicardia isolada após a chegada.","Febre isolada, sem considerar os medicamentos."],
  },
  "surto-psicotico-camera-de-rua": {
    fonte:"ag", metas:[
      ["Organizar um ambiente seguro","ambiente-calmo","acionar-equipe-apoio"],
      ["Avaliar o risco imediato","avaliacao-risco-seguranca"],
      ["Investigar causas orgânicas","investigacao-organica"],
    ], pergunta:"O que uma redução da agitação permite concluir?",
    resposta:"Pode facilitar a entrevista, mas a causa e o risco ainda precisam ser avaliados.",
    distratores:["A resposta confirma um transtorno psicótico primário.","A ausência de agressividade exclui risco para si."],
  },
  "delirium-tremens-fratura-femur": {
    fonte:"al", metas:[
      ["Tratar a abstinência grave","benzodiazepinico-titulado"],
      ["Garantir monitorização","monitorizacao-continua"],
      ["Abordar o risco de deficiência de tiamina","reposicao-tiamina"],
      ["Corrigir os distúrbios eletrolíticos do caso","correcao-eletrolitica"],
    ], pergunta:"Por que a CIWA-Ar tem limitações neste cenário?",
    resposta:"O delirium compromete a comunicação necessária a vários itens.",
    distratores:["A CIWA-Ar exige a dosagem prévia de etanol.","A escala só se aplica antes da interrupção do álcool."],
  },
  "intoxicacao-litio-deidratacao-grave": {
    fonte:"lith", metas:[
      ["Interromper o lítio","suspender-litio"],
      ["Abordar a desidratação","hidratacao-venosa-vigorosa"],
      ["Obter litemia e função renal","solicitar-litemia-funcao-renal"],
      ["Discutir depuração extracorpórea com a equipe especializada","solicitar-hemodialise-uti"],
    ], pergunta:"O que orienta a discussão sobre depuração extracorpórea?",
    resposta:"Estado neurológico, função renal, exposição e trajetória da litemia.",
    distratores:["Somente a primeira concentração sérica disponível.","Somente o tempo decorrido desde a última dose."],
  },
  "overdose-triciclicos-plantao-urgencia": {
    fonte:"tc", metas:[
      ["Avaliar suporte respiratório","suporte-oxigenio","protecao-via-aerea-iot"],
      ["Investigar a condução cardíaca","ecg-seriado"],
      ["Tratar a cardiotoxicidade simulada","bicarbonato-sodio"],
      ["Escalar o cuidado","chamar-uti"],
    ], pergunta:"Qual alteração do ECG é central para esta discussão?",
    resposta:"Alargamento do QRS em contexto de bloqueio de canais de sódio.",
    distratores:["Variação respiratória dos intervalos RR.","Taquicardia sinusal como único marcador de gravidade."],
  },
  "catatonia-maligna-plantao": {
    fonte:"cat", metas:[
      ["Examinar os sinais motores","exame-fisico-neurologico"],
      ["Iniciar suporte clínico","hidratacao-e-resfriamento"],
      ["Abordar a catatonia","administrar-lorazepam-iv","solicitar-ect-urgencia"],
      ["Investigar complicações sistêmicas","solicitar-exames-laboratoriais"],
    ], pergunta:"Qual é a prioridade se persistirem instabilidade e sinais motores?",
    resposta:"Reavaliar urgentemente a resposta e discutir ECT com a equipe especializada.",
    distratores:["Considerar que a imobilidade confirma melhora.","Aguardar apenas a próxima dosagem de CK para decidir a gravidade."],
  },
  "tempestade-acatisica-ps": {
    fonte:"ps", metas:[
      ["Caracterizar a inquietação motora","aplicar-escala-bars"],
      ["Rever o agente precipitante","suspender-antipsicotico"],
      ["Oferecer suporte e segurança","ambiente-seguro-suporte"],
    ], pergunta:"Qual dado reforça a hipótese neste caso?",
    resposta:"Inquietação subjetiva e necessidade de movimento após exposição ao antipsicótico.",
    distratores:["Apenas a presença de insônia na noite anterior.","A frequência cardíaca isolada, independentemente da história."],
  },
  "plantao-noturno-distonia": {
    fonte:"ps", metas:[
      ["Avaliar a via aérea","avaliar-via-aerea"],
      ["Rever a exposição ao agente causal","suspender-haloperidol"],
      ["Tratar o espasmo descrito","administrar-biperideno"],
    ], pergunta:"Qual sinal exige atenção imediata na reavaliação?",
    resposta:"Estridor ou dificuldade respiratória por possível envolvimento laríngeo.",
    distratores:["Sonolência habitual no fim do dia, sem outros sinais.","Receio de nova crise sem alterações respiratórias."],
  },
  "agitacao-psicomotora-aguda-plantao-noturno": {
    fonte:"ag", metas:[
      ["Tentar comunicação e redução de estímulos quando viável","de-escalacao-verbal"],
      ["Pesquisar causa clínica reversível","glicemia-capilar"],
      ["Mobilizar apoio e monitorização para a agitação persistente","seguranca-equipe"],
    ], pergunta:"Qual é o alvo inicial do manejo da agitação?",
    resposta:"Recuperar segurança e permitir avaliação com o mínimo de coerção necessário.",
    distratores:["Induzir sono profundo como critério de sucesso.","Estabelecer um diagnóstico psiquiátrico definitivo antes de avaliar causas clínicas."],
  },
};

export function planoCaso(caso:Caso) {
  const plano = planos[caso.id];
  if (!plano) throw new Error("Caso sem roteiro de revisão: " + caso.id);
  return {...plano,url:referencias[plano.fonte]};
}
export function revisarMetas(caso:Caso, usadas:ReadonlySet<string>) {
  return planoCaso(caso).metas.map(([descricao,...ids])=>({
    descricao, realizada:ids.some(id=>usadas.has(id)),
  }));
}
