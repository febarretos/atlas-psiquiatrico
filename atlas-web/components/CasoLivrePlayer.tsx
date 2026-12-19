"use client";

import { useState } from "react";
import Link from "next/link";

import Badge from "./Badge";

import type { CasoLivre } from "../lib/casoLivreSchema";
import type { AvaliacaoRespostaLivreResposta } from "../lib/avaliarRespostaLivreSchema";
import { chamarComRetryDeQuota } from "../lib/chamarComRetryDeQuota";
import { medicamentos } from "../data/medicamentos";
import { diagnosticos } from "../data/diagnosticos";
import { dominiosPsicopatologicos } from "../data/psicopatologia";

interface Props {
  caso: CasoLivre;
}

interface Tentativa {
  resposta: string;
  avaliacao: AvaliacaoRespostaLivreResposta;
}

interface RespostaIncorreta {
  etapa: string;
  perguntaFeita: string;
  respostaDoUsuario: string;
  gabaritoInterno: string;
  feedback: string;
}

export default function CasoLivrePlayer({ caso }: Props) {
  const [etapaAtual, setEtapaAtual] = useState(0);
  const [tentativas, setTentativas] = useState<Record<number, Tentativa[]>>({});
  const [respostasIncorretas, setRespostasIncorretas] = useState<RespostaIncorreta[]>([]);
  const [rascunho, setRascunho] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [aguardandoSegundos, setAguardandoSegundos] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [concluido, setConcluido] = useState(false);

  const ultimaEtapa = etapaAtual === caso.perguntasAbertas.length - 1;

  async function enviarResposta() {
    if (!rascunho.trim()) return;
    const etapa = caso.perguntasAbertas[etapaAtual];

    setEnviando(true);
    setErro(null);
    setAguardandoSegundos(null);

    try {
      const { resposta, dados } = await chamarComRetryDeQuota(
        () =>
          fetch("/api/avaliar-resposta-livre", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              contexto: [caso.vinheta,...caso.perguntasAbertas.slice(0,etapaAtual+1).map(p=>p.contextoAdicional)].filter(Boolean).join("\n"),
              pergunta: etapa.pergunta,
              gabaritoInterno: etapa.gabaritoInterno,
              respostaDoUsuario: rascunho,
            }),
          }),
        setAguardandoSegundos
      );

      const corpo = dados as { erro?: string; mensagem?: string } | null;

      if (!resposta.ok) {
        throw new Error(corpo?.erro ?? corpo?.mensagem ?? `Erro ${resposta.status}`);
      }

      const avaliacao = dados as AvaliacaoRespostaLivreResposta;
      setTentativas((prev) => ({
        ...prev,
        [etapaAtual]: [...(prev[etapaAtual] ?? []), { resposta: rascunho, avaliacao }],
      }));

      if (!avaliacao.correto) {
        setRespostasIncorretas((prev) => [
          ...prev,
          {
            etapa: etapa.etapa,
            perguntaFeita: etapa.pergunta,
            respostaDoUsuario: rascunho,
            gabaritoInterno: avaliacao.gabaritoInterno ?? etapa.gabaritoInterno,
            feedback: avaliacao.feedback,
          },
        ]);
      }

      setRascunho("");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro desconhecido ao avaliar a resposta.");
    } finally {
      setEnviando(false);
      setAguardandoSegundos(null);
    }
  }

  function avancar() {
    if (ultimaEtapa) {
      setConcluido(true);
      return;
    }
    setEtapaAtual((i) => i + 1);
  }

  function reiniciar() {
    setEtapaAtual(0);
    setTentativas({});
    setRespostasIncorretas([]);
    setRascunho("");
    setErro(null);
    setConcluido(false);
  }

  const diagnosticoLink = caso.diagnosticoId
    ? diagnosticos.find((d) => d.id === caso.diagnosticoId)
    : undefined;

  const medicamentosLink = (caso.medicamentosRelacionados ?? [])
    .map((id) => medicamentos.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => !!m);

  const achadosLink = (caso.achadosPsicopatologicos ?? [])
    .map((ref) => {
      const dominio = dominiosPsicopatologicos.find((d) => d.id === ref.dominioId);
      const achado = dominio?.achados.find((a) => a.id === ref.achadoId);
      return dominio && achado ? { dominio, achado } : null;
    })
    .filter((v): v is NonNullable<typeof v> => !!v);

  return (
    <div>
      <div className="mb-6 rounded-xl border border-rule bg-panel p-6">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
          Apresentação do caso
        </div>

        <p className="text-ink-2">{caso.vinheta}</p>
      </div>

      <div className="space-y-6">
        {caso.perguntasAbertas.slice(0, etapaAtual + 1).map((p, i) => {
          const tentativasDaEtapa = tentativas[i] ?? [];
          const ultimaTentativa = tentativasDaEtapa[tentativasDaEtapa.length - 1];
          const liberado = !!ultimaTentativa;
          const ehAtual = i === etapaAtual && !concluido;

          return (
            <div
              key={`${p.etapa}-${i}`}
              className="rounded-xl border border-rule bg-panel p-6"
            >
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                {p.etapa}
              </div>

              {p.contextoAdicional && (
                <p className="mb-4 rounded-xl border-l-4 border-accent bg-accent-soft p-4 text-sm italic text-ink-2">
                  {p.contextoAdicional}
                </p>
              )}

              <h3 className="mb-4 text-lg font-semibold text-ink">{p.pergunta}</h3>

              {tentativasDaEtapa.map((t, idx) => (
                <div key={idx} className="mb-3 space-y-2">
                  <div className="rounded-xl border border-rule bg-paper p-4 text-ink-2">
                    {t.resposta}
                  </div>

                  <div
                    className={`rounded-lg border p-4 text-sm leading-6 ${
                      t.avaliacao.correto
                        ? "border-ok-border bg-ok-bg text-ok"
                        : "border-warn-border bg-warn-bg text-warn"
                    }`}
                  >
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider">
                      Preceptor
                    </span>
                    {t.avaliacao.feedback}
                  </div>

                  {!t.avaliacao.correto && (
                    <div className="rounded-xl border border-rule bg-paper p-4 text-sm leading-6 text-ink-2">
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink-3">
                        Resposta esperada
                      </span>
                      {t.avaliacao.gabaritoInterno ?? p.gabaritoInterno}
                    </div>
                  )}
                </div>
              ))}

              {ehAtual && !liberado && (
                <div className="mt-2">
                  <p className="mb-2 text-sm text-ink-2">
                    A resposta será enviada ao Google Gemini para avaliação. Use apenas dados fictícios do caso simulado.
                  </p>
                  <textarea
                    value={rascunho}
                    onChange={(e) => setRascunho(e.target.value)}
                    rows={4}
                    maxLength={4000} placeholder="Justifique com os achados da consulta…"
                    disabled={enviando}
                    className="w-full rounded-lg border border-rule bg-paper p-4 text-ink outline-none focus:border-accent"
                  />

                  {aguardandoSegundos !== null && (
                    <div className="mt-2 rounded-lg border border-warn-border bg-warn-bg p-3 text-sm text-warn">
                      Muitas gerações seguidas — aguardando {aguardandoSegundos}s antes de
                      tentar de novo...
                    </div>
                  )}

                  {erro && (
                    <div className="mt-2 rounded-lg border border-alert-border bg-alert-bg p-3 text-sm text-alert">
                      {erro}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={enviarResposta}
                    disabled={enviando || !rascunho.trim()}
                    className="mt-3 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {enviando
                      ? aguardandoSegundos !== null
                        ? `Aguardando ${aguardandoSegundos}s…`
                        : "Avaliando…"
                      : "Enviar resposta"}
                  </button>
                </div>
              )}

              {ehAtual && liberado && (
                <button
                  type="button"
                  onClick={avancar}
                  className="mt-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  {ultimaEtapa ? "Ver síntese do caso →" : "Próxima etapa →"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {concluido && (
        <div className="mt-6 rounded-xl border border-accent-border bg-panel p-6">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-accent">
            Síntese do caso
          </div>

          <h3 className="mb-4 text-xl font-bold text-ink">{caso.diagnosticoFinal}</h3>

          {(diagnosticoLink || medicamentosLink.length > 0 || achadosLink.length > 0) && (
            <div className="mb-5 flex flex-wrap gap-2">
              {diagnosticoLink && (
                <Link href={`/diagnosticos/${diagnosticoLink.id}`}>
                  <Badge color="blue">{diagnosticoLink.nome}</Badge>
                </Link>
              )}

              {medicamentosLink.map((m) => (
                <Link key={m.id} href={`/medicamentos/${encodeURIComponent(m.nome)}`}>
                  <Badge color="green">{m.nome}</Badge>
                </Link>
              ))}

              {achadosLink.map(({ dominio, achado }) => (
                <Link key={achado.id} href={`/psicopatologia/${dominio.id}`}>
                  <Badge color="gray">{achado.nome}</Badge>
                </Link>
              ))}
            </div>
          )}

          {respostasIncorretas.length === 0 ? (
            <div className="mb-5 rounded-lg border border-ok-border bg-ok-bg p-4 text-sm font-medium text-ok">
              Você acertou todas as etapas de primeira — nenhum erro para revisar.
            </div>
          ) : (
            <div className="mb-5">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-3">
                Revisão dos erros ({respostasIncorretas.length})
              </div>

              <div className="flex flex-col gap-3">
                {respostasIncorretas.map((r, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-warn-border bg-warn-bg p-4"
                  >
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-warn">
                      {r.etapa}
                    </div>

                    <p className="mb-2 text-sm font-medium text-ink">{r.perguntaFeita}</p>

                    <p className="mb-2 text-sm text-ink-2">
                      <span className="font-semibold text-ink-2">Sua resposta: </span>
                      {r.respostaDoUsuario}
                    </p>

                    <p className="mb-2 text-sm text-ink-2">
                      <span className="font-semibold text-ink-2">Resposta esperada: </span>
                      {r.gabaritoInterno}
                    </p>

                    <p className="text-sm leading-6 text-warn">
                      <span className="font-semibold">Feedback: </span>
                      {r.feedback}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-3">
            Pontos de ensino
          </div>

          <ul className="mb-5 list-disc space-y-1.5 pl-6 text-ink-2">
            {caso.pontosDeEnsino.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <button
            type="button"
            onClick={reiniciar}
            className="rounded-lg border border-rule px-4 py-2 text-sm font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
          >
            Refazer caso
          </button>
        </div>
      )}
    </div>
  );
}
