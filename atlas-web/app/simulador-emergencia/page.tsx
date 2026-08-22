import Badge from "../../components/Badge";
import Card from "../../components/Card";
import ResultadoBadge from "../../components/simulador-emergencia/ResultadoBadge";

import { casosSimuladorEmergencia } from "../../data/simulador-emergencia";
import { casosClinicos } from "../../data/casos-clinicos";

// Emergências que não são hemodinâmicas (risco de suicídio agudo,
// psicose puerperal) não cabem no motor de sinais vitais — não há
// FC/PA/temperatura evoluindo turno a turno, a decisão central é de
// avaliação de risco e disposição. Autoradas como CasoClinico normal
// (ver data/casos-clinicos/a-ligacao-de-despedida.ts e o-bebe-trocado.ts)
// e listadas aqui à parte, linkando pra rota já existente
// /casos-clinicos/[id] — sem motor novo, sem rota nova (Fase 8 da
// reforma do módulo).
const IDS_EMERGENCIAS_COMPORTAMENTAIS = ["a-ligacao-de-despedida", "o-bebe-trocado"];

export default function SimuladorEmergenciaPage() {
  const emergenciasComportamentais = casosClinicos.filter((c) =>
    IDS_EMERGENCIAS_COMPORTAMENTAIS.includes(c.id)
  );

  return (
    <main className="mx-auto max-w-7xl">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-ink">Simulador de Emergência</h1>

        <p className="mt-3 text-ink-2">
          Sinais vitais evoluem a cada turno e a conduta certa precisa vir a tempo. Você entra na
          sala vermelha sem saber o diagnóstico — a primeira decisão é a hipótese clínica, antes de
          qualquer conduta.
        </p>
      </div>

      {casosSimuladorEmergencia.length === 0 ? (
        <div className="rounded-xl border border-dashed border-rule bg-panel p-12 text-center text-ink-2">
          Nenhum caso disponível ainda. Casos são gerados offline com{" "}
          <code className="rounded bg-hover-warm px-1.5 py-0.5 text-ink-2">
            npm run gerar-caso-emergencia
          </code>{" "}
          e revisados antes de entrar aqui.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {casosSimuladorEmergencia.map((caso) => (
            // Sem badge de diagnóstico aqui de propósito — a hipótese é
            // a primeira decisão do caso, não algo que a listagem deveria
            // entregar de graça (achado de auditoria de produto).
            <Card
              key={caso.id}
              titulo={caso.nomeAnedotico}
              href={`/simulador-emergencia/${caso.id}`}
            >
              <div className="flex flex-wrap gap-2">
                <Badge color="gray">{caso.turnosMaximos} turnos</Badge>
                <ResultadoBadge casoId={caso.id} />
              </div>
            </Card>
          ))}
        </div>
      )}

      {emergenciasComportamentais.length > 0 && (
        <div className="mt-14">
          <h2 className="text-2xl font-bold text-ink">Emergências comportamentais</h2>
          <p className="mt-2 text-ink-2">
            Risco de suicídio agudo, psicose puerperal e outras emergências em que a decisão
            central não é sobre sinais vitais, mas sobre avaliação de risco e disposição — usam o
            formato de caso interativo do módulo Casos Clínicos.
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {emergenciasComportamentais.map((caso) => (
              <Card key={caso.id} titulo={caso.titulo} href={`/casos-clinicos/${caso.id}`}>
                <div className="flex flex-wrap gap-2">
                  <Badge color="gray">{caso.categoria}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
