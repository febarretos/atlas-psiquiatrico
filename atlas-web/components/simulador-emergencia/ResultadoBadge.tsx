"use client";

import { useEffect, useState } from "react";

import Badge from "../Badge";
import { obterMelhorResultado, type EntradaHistoricoSimulador } from "../../lib/historicoSimuladorEmergencia";

// Client-only: lê o histórico local (localStorage) do caso e mostra o
// melhor resultado já alcançado — antes disso, a listagem não distinguia
// "nunca jogado" de "já dominado" (achado de auditoria de produto).
// useState+useEffect é o padrão certo aqui, não useSyncExternalStore:
// isto não é uma assinatura de store reativo (localStorage não notifica
// mudanças feitas pela própria aba, e não há nada pra atualizar depois
// do mount) — é uma leitura única de dado client-only, mesma categoria
// de "isMounted" que next-themes e afins usam. O servidor renderiza
// null (sem acesso a localStorage) e o badge aparece assim que o efeito
// roda no cliente — um flash de conteúdo é aceitável aqui, não é dado
// crítico acima da dobra.
export default function ResultadoBadge({ casoId }: { casoId: string }) {
  const [melhor, setMelhor] = useState<EntradaHistoricoSimulador | null>(null);

  useEffect(() => {
    // Exceção deliberada: leitura única de localStorage no mount, sem
    // assinatura de store nem dado que mude durante a vida do
    // componente — a regra react-hooks/set-state-in-effect assume o
    // caso de store reativo, que não é este.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMelhor(obterMelhorResultado(casoId) ?? null);
  }, [casoId]);

  if (!melhor) return null;

  if (melhor.desfecho === "estabilizacao") {
    return <Badge color="green">✓ estabilizado em {melhor.turnosUsados} turnos</Badge>;
  }
  if (melhor.desfecho === "tempo-esgotado") {
    return <Badge color="yellow">tempo esgotado</Badge>;
  }
  return <Badge color="red">óbito</Badge>;
}
