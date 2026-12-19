import type { Desfecho } from "./motorSimuladorEmergencia";

// A mesma ordem no servidor e no cliente. Mantém as referências das opções
// durante a partida e ao voltar. Reiniciar gira a sequência já misturada.
export function ordemDaRodada<T>(opcoes: readonly T[], chave: string, rodada: number): T[] {
  const lista = [...opcoes];
  let estado = 2166136261;
  for (const letra of chave) estado = Math.imul(estado ^ letra.charCodeAt(0), 16777619);
  for (let i = lista.length - 1; i > 0; --i) {
    estado ^= estado << 13;
    estado ^= estado >>> 17;
    estado ^= estado << 5;
    const j = Math.floor(((estado >>> 0) / 4294967296) * (i + 1));
    [lista[i],lista[j]] = [lista[j],lista[i]];
  }
  if (!lista.length) return lista;
  const inicio = rodada % lista.length;
  return lista.slice(inicio).concat(lista.slice(0,inicio));
}

export function estadoMonitor(desfecho: Desfecho | null) {
  return {
    linhaReta: desfecho === "obito",
    ativo: desfecho === null,
    rotulo: desfecho === "estabilizacao" ? "Estabilização simulada"
      : desfecho === "tempo-esgotado" ? "Tempo esgotado"
      : desfecho === "obito" ? "Óbito simulado" : "Em monitorização",
  };
}

type No = { id: string; opcoes: { proximoNoId: string }[] };
export function resumoCaminhos(caso: {noInicialId:string; nos:No[]}) {
  const nos = new Map(caso.nos.map(n=>[n.id,n]));
  const visitados = new Set<string>();
  let ciclo = false;
  const memo = new Map<string,number[]>();
  function contar(id:string): number[] {
    if (visitados.has(id)) { ciclo = true; return []; }
    const anterior = memo.get(id);
    if (anterior) return anterior;
    const no = nos.get(id);
    if (!no) return [];
    if (!no.opcoes.length) return [0];
    visitados.add(id);
    const tamanhos = no.opcoes.flatMap(o=>contar(o.proximoNoId));
    visitados.delete(id);
    if (!tamanhos.length) return [];
    const limites = [Math.min(...tamanhos)+1,Math.max(...tamanhos)+1];
    memo.set(id,limites);
    return limites;
  }
  const [min,max] = contar(caso.noInicialId);
  if (ciclo) return "Percurso variável";
  if (min === undefined) return "Caso interativo";
  return min === max ? (min === 1 ? "1 decisão" : min+" decisões") : min+" a "+max+" decisões";
}
