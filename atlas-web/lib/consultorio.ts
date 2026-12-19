export const perguntas=[
  ["História","Quando isso começou e como evoluiu?"],
  ["Episódio","Pode me contar sobre a última vez, do início ao fim?"],
  ["Contexto","Acontece também quando você está só ou em repouso?"],
  ["Pensamentos","O que mais teme que aconteça nesses momentos?"],
  ["Impacto","O que deixou de fazer e como tenta se proteger?"],
  ["Saúde física","Há sintomas agora? Que avaliações médicas já fez?"],
  ["Exposições","Quais medicamentos, bebidas e outras substâncias costuma usar?"],
  ["Humor","Como estão o ânimo, o interesse e as preocupações entre episódios?"],
  ["Segurança","Chegou a pensar em morrer ou se machucar? Com quem pode contar?"],
  ["Objetivos","O que gostaria de conseguir fazer de novo?"]
];
export const hipoteses=["Transtorno de ansiedade social","Transtorno de pânico","Ansiedade generalizada","Ansiedade atribuída a uma substância"];
export const consultas=[
  {
    nome:"Marina · 29 anos",queixa:"Tenho tremido muito. Estou pensando em pedir demissão.",
    falas:[
      "Já acontecia quando eu apresentava trabalhos na escola. Piorou há oito meses, depois de uma promoção.",
      "Foi na reunião de terça. Quando chegou minha vez, tremi, fiquei vermelha e perdi a linha de raciocínio. Melhorou quando desliguei a câmera.",
      "Sozinha, não. Mas até assinar na frente de alguém ou comer com colegas me deixa tensa.",
      "Que percebam que estou tremendo e me achem incompetente. Depois passo horas revendo o que falei.",
      "Escrevo cada frase antes de falar. Recusei dois projetos e agora almoço sozinha.",
      "Agora estou bem. Meu clínico avaliou o tremor e não achou uma causa até aqui. Não trouxe os exames.",
      "Tomo café de manhã. Às vezes bebo duas taças antes de eventos para me soltar. Isso começou depois do medo. Não tomo remédios nem uso outras drogas.",
      "Ainda gosto das minhas coisas. Fico triste depois das reuniões. Minhas preocupações giram em torno do que os outros vão pensar.",
      "Não pensei em me machucar nem em morrer. Minha irmã sabe e me acompanha quando preciso.",
      "Queria apresentar meus projetos sem inventar uma desculpa para faltar."
    ],
    principal:0, essenciais:[0,2,3,4,6,8],
    discutir:"O receio de avaliação negativa organiza os episódios e a esquiva em múltiplas situações. A resposta autonômica isolada não distingue as hipóteses. Explore também o uso de álcool para enfrentar a exposição.",
    opcoes:["Limitar o acompanhamento ao tremor, sem explorar as faltas.","Discutir TCC individual específica para ansiedade social e definir uma meta funcional com Marina.","Concluir que o álcool é a causa e encerrar a avaliação da ansiedade."],
    plano:1,justificativa:"A meta de voltar a apresentar projetos permite acompanhar o impacto funcional. Quantifique o consumo de álcool e discuta as preferências de tratamento.",
    fonte:"https://www.nice.org.uk/guidance/cg159/chapter/Recommendations",diretriz:"NICE CG159"
  },
  {
    nome:"Rafael · 36 anos",queixa:"Já fui ao pronto atendimento três vezes. Preciso entender o que está acontecendo.",
    falas:[
      "Foram seis episódios nos últimos quatro meses. Há dois meses acordo pensando se vai acontecer outra vez.",
      "Estava lendo. De repente, meu coração disparou, suei, fiquei sem ar e tonto. Em poucos minutos estava no auge. Depois foi passando.",
      "Sim, uma vez acordei assim. Outras vezes aconteceu em casa, sem aviso, inclusive num domingo tranquilo.",
      "Que eu morra ou perca o controle. Tanto faz se alguém estiver olhando.",
      "Parei de correr por medo de acelerar o coração. Confiro o pulso muitas vezes ao dia.",
      "Agora estou sem sintomas. Disseram que o ECG e os exames no pronto atendimento não mostraram alterações agudas. Meu pai teve uma arritmia. Ainda não voltei ao clínico.",
      "Não uso medicação, energéticos ou drogas. Tomo um café por dia e bebo uma cerveja em alguns fins de semana.",
      "Ainda tenho prazer nas coisas. Minha maior preocupação é ter outra crise, não costumo me preocupar com tudo.",
      "Tenho medo de morrer, mas não quero morrer. Nunca tentei me machucar. Minha companheira me ajuda.",
      "Quero voltar a correr e sair sem ficar procurando o hospital mais próximo."
    ],
    principal:1,essenciais:[0,1,2,4,5,6,8],
    discutir:"Episódios inesperados recorrentes, preocupação persistente e mudança de comportamento sustentam a hipótese de pânico. O medo de morrer durante a crise difere de desejo de morte. A história familiar merece investigação e o relato de exames prévios não encerra o diferencial físico.",
    opcoes:["Considerar a investigação encerrada porque houve um ECG prévio.","Orientar que deixe definitivamente de fazer atividades que elevem o pulso.","Rever registros e causas físicas relevantes, combinar seguimento e discutir TCC focada em pânico se a hipótese se sustentar."],
    plano:2,justificativa:"Revise a cronologia, as avaliações anteriores e a história cardíaca. Se houver novos sintomas agudos, avalie a necessidade de atendimento imediato. Não atribua automaticamente uma nova crise à ansiedade.",
    fonte:"https://www.nice.org.uk/guidance/cg113/chapter/recommendations",diretriz:"NICE CG113"
  }
];
export function revisar(c:typeof consultas[number],feitas:number[],h:number,p:number){
  return {faltam:c.essenciais.filter(i=>!feitas.includes(i)),diagnostico:h===c.principal,plano:p===c.plano};
}
