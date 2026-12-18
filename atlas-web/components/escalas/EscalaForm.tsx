"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { interpretarEscala, tituloEscore } from "../../lib/interpretarEscala";
import Badge from "../Badge";
import BotaoCopiarProntuario from "../BotaoCopiarProntuario";
import InfoCard from "../InfoCard";
import ProtecaoHistorico, { useHistorico } from "./ProtecaoHistorico";
import HistoricoEscala from "./HistoricoEscala";

import { Escala } from "../../data/escalas/types";
import { fluxogramas } from "../../data/fluxogramas";
import { escutar, estado, salvarEntrada } from "../../lib/historicoEscalas";
import { gerarTextoEscala } from "../../lib/gerarTextoProntuario";
import { encontrarVinculoEscalaFluxograma } from "../../lib/escalaFluxogramaLinks";

interface Props {
  escala: Escala;
}

export default function EscalaForm({ escala }: Props) {
  // Guarda o índice da opção escolhida (não o valor), pois opções distintas
  // de um mesmo item podem compartilhar o mesmo valor de pontuação (ex: AQ-10).
  const [respostas, setRespostas] = useState<Record<string, number>>({});
  const modo = useHistorico();
  const [falha,setFalha] = useState(false);
  const [gravando,setGravando] = useState(false);
  const [pacienteLabel, setPacienteLabel] = useState("");
  const [historicoVersao, setHistoricoVersao] = useState(0);
  const [salvo, setSalvo] = useState(false);
  const [escolaridadeAnos, setEscolaridadeAnos] = useState<number | undefined>(undefined);

  useEffect(() => escutar(() => {
    if (estado() !== "aberto") {
      setPacienteLabel("");
      setSalvo(false);
    }
  }), []);

  function responder(itemId: string, indiceOpcao: number) {
    setRespostas((atual) => ({
      ...atual,
      [itemId]: indiceOpcao,
    }));
    setSalvo(false);
  }

  function reiniciar() {
    setRespostas({});
    setPacienteLabel("");
    setSalvo(false);
    setEscolaridadeAnos(undefined);
  }

  const totalItens = escala.itens.length;

  const itensRespondidos = useMemo(() => {
    return escala.itens.filter((item) => respostas[item.id] !== undefined)
      .length;
  }, [escala.itens, respostas]);

  const completo = itensRespondidos === totalItens;

  const pontuacao = useMemo(() => {
    const valores = escala.itens.map((item) => {
      const indiceEscolhido = respostas[item.id];

      return indiceEscolhido !== undefined
        ? item.opcoes[indiceEscolhido]?.valor ?? 0
        : 0;
    });

    if (escala.modoDePontuacao === "maiorItemPositivo") {
      return Math.max(0, ...valores);
    }

    return valores.reduce((soma, valor) => soma + valor, 0);
  }, [escala.itens, escala.modoDePontuacao, respostas]);

  const faixaEscolaridade = useMemo(() => {
    if (!escala.ajusteEscolaridade || escolaridadeAnos === undefined) return undefined;
    return escala.ajusteEscolaridade.find(
      (f) => escolaridadeAnos >= f.anosMin && escolaridadeAnos <= f.anosMax
    );
  }, [escala.ajusteEscolaridade, escolaridadeAnos]);

  // Exige escolaridade antes de calcular a faixa sempre que a escala declara
  // `ajusteEscolaridade` — o corte de escalas como MEEM/MoCA depende
  // documentadamente da escolaridade do paciente, e mostrar uma faixa
  // calculada sobre a pontuação bruta sem esse ajuste pode gerar
  // falso-positivo/falso-negativo no selo de interpretação.
  const aguardandoEscolaridade =
    escala.ajusteEscolaridade !== undefined && escolaridadeAnos === undefined;

  const faixa = completo ? interpretarEscala(escala, pontuacao, respostas, faixaEscolaridade) : undefined;
  const detalhada = ["meem","moca","asrs6","asrs18","mdq"].includes(escala.id);
  const resumo = faixa && detalhada ? [faixa.label, faixa.descricao].filter(Boolean).join(". ") : "";

  const pontuacaoMaxima = useMemo(
    () => Math.max(0, ...escala.faixas.map((f) => f.max)),
    [escala.faixas]
  );

  const vinculoFluxograma = useMemo(() => {
    if (!faixa) return undefined;
    return encontrarVinculoEscalaFluxograma(escala.id, faixa.cor);
  }, [escala.id, faixa]);

  const fluxogramaVinculado = vinculoFluxograma
    ? fluxogramas.find((f) => f.id === vinculoFluxograma.fluxogramaId)
    : undefined;

  async function salvarNoHistorico() {
    if (!completo || !faixa || !pacienteLabel.trim()) return;

    setFalha(false);
    setGravando(true);
    try {
      await salvarEntrada({
      escalaId: escala.id,
      pacienteLabel: pacienteLabel.trim(),
      pontuacao,
      faixaLabel: resumo || faixa.label,
      faixaCor: faixa.cor,
    });

    setSalvo(true);
    setHistoricoVersao((v) => v + 1);
    } catch { setFalha(true); } finally { setGravando(false); }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 print:hidden">
        {escala.itens.map((item, index) => (
          <div
            key={item.id}
            className="rounded-xl border border-rule bg-panel p-5"
          >
            <p className="mb-4 text-base font-medium text-ink">
              <span className="mr-2 text-ink-3">{index + 1}.</span>
              {item.texto}
            </p>

            <div className="flex flex-col gap-2">
              {item.opcoes.map((opcao, indiceOpcao) => {
                const inputId = `${item.id}-${indiceOpcao}`;
                const selecionado = respostas[item.id] === indiceOpcao;

                return (
                  <label
                    key={inputId}
                    htmlFor={inputId}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
                      selecionado
                        ? "border-accent bg-accent-soft"
                        : "border-rule bg-paper hover:border-accent-border"
                    }`}
                  >
                    <input
                      id={inputId}
                      type="radio"
                      name={item.id}
                      value={indiceOpcao}
                      checked={selecionado}
                      onChange={() => responder(item.id, indiceOpcao)}
                      className="h-4 w-4 accent-accent"
                    />

                    <span className="flex-1 text-sm text-ink-2">
                      {opcao.label}
                    </span>

                    <span className="text-xs font-semibold text-ink-3">
                      {escala.id === "mdq" && index >= 13 ? null : opcao.valor}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Versão enxuta e limpa para impressão/PDF — evita imprimir os radio
          buttons interativos, mostrando só a pergunta e a resposta escolhida. */}
      {completo && (
        <div className="hidden print:block">
          <h3 className="mb-3 text-lg font-bold text-black">
            Respostas
          </h3>

          <ol className="list-decimal space-y-1 pl-5 text-sm text-black">
            {escala.itens.map((item) => {
              const indiceEscolhido = respostas[item.id];
              const opcao =
                indiceEscolhido !== undefined
                  ? item.opcoes[indiceEscolhido]
                  : undefined;

              return (
                <li key={item.id}>
                  {item.texto} — <strong>{opcao?.label ?? "-"}</strong>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <div className="rounded-xl border border-rule bg-panel p-6 print:border-none print:bg-white print:p-0 print:text-black">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <h3 className="text-xl font-bold text-ink">Resultado</h3>

          <div className="flex items-center gap-2">
            {completo && faixa && (
              <BotaoCopiarProntuario
                texto={resumo ? `${escala.sigla}. ${tituloEscore(escala.id)}: ${pontuacao}. ${resumo}` : gerarTextoEscala(
                  escala,
                  escala.itens.map((item) => item.opcoes[respostas[item.id]]?.valor ?? 0),
                  pontuacao,
                  faixa
                )}
              />
            )}

            {completo && faixa && (
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg border border-rule bg-paper px-4 py-2 text-sm font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
              >
                Imprimir / Exportar PDF
              </button>
            )}

            <button
              type="button"
              onClick={reiniciar}
              className="rounded-lg border border-rule bg-paper px-4 py-2 text-sm font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
            >
              Reiniciar
            </button>
          </div>
        </div>

        {completo && escala.ajusteEscolaridade && (
          <div className="mb-5 print:hidden">
            <label className="mb-2 block text-sm font-medium text-ink-2">
              Escolaridade do paciente (necessária para calcular a faixa corretamente)
            </label>
            <select
              value={escolaridadeAnos ?? ""}
              aria-label="Escolaridade do paciente"
              onChange={(e) => {
                setSalvo(false);
                setEscolaridadeAnos(e.target.value === "" ? undefined : Number(e.target.value));
              }}
              className="w-full max-w-xs rounded-lg border border-rule bg-paper px-4 py-2.5 text-ink outline-none transition-colors focus:border-accent md:w-auto"
            >
              <option value="">Selecionar anos de estudo...</option>
              {escala.ajusteEscolaridade.map((f) => (
                <option key={f.rotulo} value={f.anosMin}>
                  {f.rotulo}
                </option>
              ))}
            </select>
          </div>
        )}

        {completo ? (
          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard
              titulo={tituloEscore(escala.id)}
              valor={
                <span className="text-2xl font-bold text-ink print:text-black">
                  {pontuacao}
                </span>
              }
            />

            <InfoCard
              titulo="Interpretação"
              valor={
                aguardandoEscolaridade ? (
                  <span className="text-sm text-ink-2">
                    Informe a escolaridade acima para calcular a faixa — o ponto de corte desta
                    escala depende dela.
                  </span>
                ) : faixa ? (
                  <div className="flex flex-col gap-2">
                    <span className="min-w-0 whitespace-normal break-words"><Badge color={faixa.cor}>{faixa.label}</Badge></span>

                    {faixa.descricao && (
                      <span className="text-sm text-ink-2 print:text-black">
                        {faixa.descricao}
                      </span>
                    )}

                    {fluxogramaVinculado && vinculoFluxograma && (
                      <Link
                        href={`/fluxogramas/${vinculoFluxograma.fluxogramaId}?no=${vinculoFluxograma.nodeId}`}
                        className="text-sm font-semibold text-accent transition-colors hover:text-accent-hover print:hidden"
                      >
                        → Ver conduta no fluxograma de {fluxogramaVinculado.titulo}
                      </Link>
                    )}
                  </div>
                ) : (
                  <span className="text-sm text-ink-2">
                    Pontuação fora das faixas cadastradas.
                  </span>
                )
              }
            />
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-rule bg-paper p-6 text-center text-ink-2">
            Faltam {totalItens - itensRespondidos} de {totalItens} item(ns)
            para responder. A pontuação será calculada quando todos os itens
            forem preenchidos.
          </div>
        )}

        {escala.notaInterpretacao && (
          <p className="mt-5 text-sm leading-6 text-ink-2 print:text-black">
            <strong className="text-ink-2 print:text-black">Nota: </strong>
            {escala.notaInterpretacao}
          </p>
        )}

        <p className="mt-6 border-t border-rule pt-4 text-xs text-ink-3 print:border-slate-300">
          Este resultado é uma ferramenta de apoio à triagem clínica e não
          substitui avaliação médica.
        </p>

        <div className="mt-5 print:hidden"><ProtecaoHistorico /></div>
        {modo==="aberto" && completo && (
          <div className="mt-6 flex flex-wrap items-end gap-3 border-t border-rule pt-6 print:hidden">
            <div className="flex flex-1 flex-col gap-2">
              <label className="text-sm font-medium text-ink-2">
                Código anônimo para o histórico neste navegador
              </label>

              <p className="text-xs text-ink-2">
                Os resultados são criptografados neste navegador e permanecem após sair.
                Evite dados identificáveis e dispositivos compartilhados.
              </p>
              <input
                type="text"
                value={pacienteLabel}
                onChange={(e) => {
                  setPacienteLabel(e.target.value);
                  setSalvo(false);
                }}
                placeholder="Ex.: A7K9"
                aria-label="Código anônimo do histórico"
                maxLength={48}
                autoComplete="off"
                className="rounded-lg border border-rule bg-paper px-4 py-3 text-ink outline-none transition-colors focus:border-accent"
              />
            </div>

            <button
              type="button"
              onClick={salvarNoHistorico}
              disabled={gravando || salvo || !faixa || !pacienteLabel.trim()}
              className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {gravando ? "Salvando…" : salvo ? "Salvo ✓" : "Salvar no histórico"}
            </button>
          </div>
        )}
      </div>

      {falha && <p role="alert">Falha ao salvar. Verifique o espaço disponível e se o histórico está desbloqueado.</p>}
      {modo==="aberto" && <HistoricoEscala
        escalaId={escala.id}
        pontuacaoMaxima={pontuacaoMaxima}
        versao={historicoVersao}
      />}
    </div>
  );
}
