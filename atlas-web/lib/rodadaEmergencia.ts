import type { AcaoDisponivel as Acao, CasoSimuladorEmergencia as Caso } from "../data/simulador-emergencia/types";
import { criarEstadoInicial, escolherAcao, type EstadoJogo } from "./motorSimuladorEmergencia";
import { planoCaso, revisarMetas } from "./objetivosEmergencia";

export type Resultado = "concluido" | "revisar" | "tempo-esgotado" | "critico";
export interface Rodada {
  jogo: EstadoJogo;
  hipotese?: string;
  inicial?: string;
  leituraIncorreta?: boolean;
  revisoes?: number;
  pendente: boolean;
  entregue: boolean;
  resposta?: string;
}
export function iniciar(caso:Caso): Rodada {
  return {jogo:criarEstadoInicial(caso),pendente:false,entregue:false};
}
export function opcoesCaso(caso:Caso): Acao[] {
  const opcoes = caso.acoesDisponiveis.map(a=>({...a}));
  if (caso.id === "agitacao-psicomotora-aguda-plantao-noturno") opcoes.push({
    id:"seguranca-equipe",label:"Acionar equipe de apoio, organizar segurança e monitorização",
    categoria:"suporte",custoTempo:0,efeitoImediato:{},repetivel:false,
    resultadoTexto:"A equipe estabelece uma área segura e mantém observação contínua. Reavalie a agitação e a necessidade de intervenção adicional."
  });
  return opcoes;
}

export function rotuloAcao(a:Acao) {
  if (a.id==="solicitar-hemodialise-uti") return "Discutir indicação de hemodiálise com nefrologia e UTI";
  if (a.id==="benzodiazepinico-titulado") return "Iniciar manejo com benzodiazepínico sob monitorização";
  return a.label.replace(/\s+\d+(?:[.,]\d+)?\s*mg(?:\/kg)?\b/gi,"").split(" — ")[0];
}

export function restricao(r:Rodada,a:Acao) {
  if (r.entregue || !r.hipotese) return "Etapa indisponível";
  if (r.pendente) return "Reavalie o quadro";
  const usadas = r.jogo.acoesJaUsadas;
  if (usadas.has(a.id) && (!a.repetivel || a.categoria!=="exame")) return "Já realizada";
  if (a.id==="carvao-ativado" && !usadas.has("protecao-via-aerea-iot")) return "Via aérea ainda sem proteção neste caso";
  if (["administrar-ziprasidona-im","administrar-haloperidol-prometazina"].includes(a.id)
    && (usadas.has("administrar-ziprasidona-im") || usadas.has("administrar-haloperidol-prometazina"))) return "Estratégia já selecionada";
  return "";
}

export function tendencia(caso:Caso,r:Rodada){
  const antes=r.jogo.log.at(-2)?.sinaisAposAcao ?? caso.sinaisVitaisIniciais;
  const agora=r.jogo.sinaisAtuais;
  const dados = [
    ["FC",Math.round(antes.frequenciaCardiaca),Math.round(agora.frequenciaCardiaca),"bpm"],
    ["PA sistólica",Math.round(antes.pressaoArterial.sistolica),Math.round(agora.pressaoArterial.sistolica),"mmHg"],
    ["SpO₂",Math.round(antes.saturacaoO2),Math.round(agora.saturacaoO2),"%"],
    ["Temperatura",Number(antes.temperatura.toFixed(1)),Number(agora.temperatura.toFixed(1)),"°C"],
    ["Agitação",Number(antes.agitacaoPsicomotora.toFixed(1)),Number(agora.agitacaoPsicomotora.toFixed(1)),"/10"]
  ] as const;
  const i = r.jogo.log.length % dados.length;
  const ordenados=[...dados.slice(i),...dados.slice(0,i)];
  const [nome,de,para,unidade]=ordenados.find(t=>t[1]!==t[2])??dados[i];
  return {nome,de,para,unidade,resposta:para>de?"Aumentou":para<de?"Diminuiu":"Não mudou"};
}

export type Evento = {tipo:"hipotese"|"agir"|"responder"; id:string} | {tipo:"reavaliar";id:string}|{tipo:"entregar"};
export function avancar(caso:Caso, r:Rodada, evento:Evento):Rodada {
  if(r.resposta) return r;
  if(r.hipotese && !r.pendente && evento.tipo==="hipotese" && caso.hipotesesDiferenciais.some(h=>h.id===evento.id))
    return {...r,hipotese:evento.id};
  if(r.entregue) {
    if(evento.tipo!=="responder") return r;
    const p = planoCaso(caso);
    return [p.resposta,...p.distratores].includes(evento.id) ? {...r,resposta:evento.id}:r;
  }
  if(!r.hipotese) return evento.tipo==="hipotese" && caso.hipotesesDiferenciais.some(h=>h.id===evento.id)
    ? {...r,hipotese:evento.id,inicial:evento.id}:r;
  if(r.pendente) {
    if(evento.tipo!=="reavaliar") return r;
    if(evento.id===tendencia(caso,r).resposta) return {...r,pendente:false,leituraIncorreta:false};
    return {...r,leituraIncorreta:true,revisoes:(r.revisoes??0)+1};
  }
  if(evento.tipo==="entregar" && r.jogo.log.length) return {...r,entregue:true};
  if(evento.tipo!=="agir") return r;
  const a = opcoesCaso(caso).find(o=>o.id===evento.id);
  if(!a || restricao(r,a)) return r;
  const custo = Math.min(a.custoTempo,caso.turnosMaximos-r.jogo.turnoAtual);
  // Uma solicitação não equivale a um procedimento concluído. Exames iniciais
  // e chamadas de equipe podem ocorrer em paralelo com o cuidado à beira-leito.
  const consulta = a.id==="solicitar-hemodialise-uti";
  const paralela = (a.categoria==="exame" && !r.jogo.acoesJaUsadas.has(a.id)) || consulta;
  const acao = {...a,label:rotuloAcao(a),custoTempo:paralela?0:custo};
  if(consulta) {
    acao.efeitoImediato={};
    acao.resultadoTexto="Nefrologia e UTI acionadas. A discussão não significa que a depuração já ocorreu.";
  }
  if(!paralela && custo<a.custoTempo) {
    acao.efeitoImediato={};
    acao.resultadoTexto="O prazo terminou antes de concluir a intervenção.";
  }
  const jogo=escolherAcao(caso,r.jogo,acao);
  // O cenário fecha por gravidade ou prazo. Nenhum valor isolado equivale a alta.
  const entregue=jogo.desfecho==="obito" || jogo.turnoAtual>=caso.turnosMaximos;
  if(jogo.desfecho==="estabilizacao" && !entregue) jogo.desfecho=null;
  return {...r,jogo,entregue,pendente:!entregue && a.categoria==="medicacao" && !consulta};
}

export function balanco(caso:Caso,r:Rodada) {
  const metas=revisarMetas(caso,r.jogo.acoesJaUsadas);
  const hipotese=caso.hipotesesDiferenciais.find(h=>h.id===r.hipotese);
  const erros=r.jogo.log.filter(e=>e.foiIncorreta);
  const raciocinio=r.resposta===planoCaso(caso).resposta;
  const completo=metas.every(m=>m.realizada) && !erros.length && raciocinio && hipotese?.correta;
  const resultado:Resultado=r.jogo.desfecho==="obito"?"critico":completo?"concluido":
    r.jogo.turnoAtual>=caso.turnosMaximos?"tempo-esgotado":"revisar";
  return {metas,hipotese,erros,raciocinio,resultado};
}

export function achados(caso:Caso,jogo:EstadoJogo) {
  // Valores de laboratório pertencem à coleta. Não mostrar valores futuros
  // até uma nova solicitação. Sinais observáveis permanecem disponíveis.
  return Object.keys(caso.sinaisVitaisIniciais.parametrosClinicos ?? {}).flatMap(chave=>{
    const exame=caso.acoesDisponiveis.find(a=>a.parametroClinicoRevelado===chave);
    const entrada=exame && jogo.log.slice().reverse().find(e=>e.acaoId===exame.id);
    const sinais=exame?entrada?.sinaisAposAcao:jogo.sinaisAtuais;
    const p=sinais?.parametrosClinicos?.[chave];
    return p?[{...p,chave,turno:entrada?.turno}]:[];
  });
}
