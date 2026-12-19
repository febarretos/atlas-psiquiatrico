"use client";

import { useEffect, useRef } from "react";

import { estadoMonitor } from "../../lib/apresentacaoSimulador";
import type { SinaisVitais } from "../../data/simulador-emergencia/types";
import type { Desfecho } from "../../lib/motorSimuladorEmergencia";
import { ALTURA_MONITOR, LARGURA_MONITOR } from "./monitorConstantes";

export interface PulsoAcao {
  tipo: "boa" | "ruim" | "neutra";
  nonce: number;
}

interface Props {
  sinais: SinaisVitais;
  emAlarme: boolean;
  pulso: PulsoAcao | null;
  mudo: boolean;
  // Fim da rodada silencia o áudio. Apenas óbito produz linha reta.
  desfecho: Desfecho | null;
}

const COR_NORMAL = "#22c55e";
const COR_ALERTA = "#eab308";
const COR_CRITICO = "#ef4444";
const COR_FUNDO = "#0b1220";
const COR_GRADE = "#1e293b";

function clamp(valor: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, valor));
}

function severidade(valor: number, alertaEm: number, criticoEm: number, invertido = false): string {
  if (!invertido) {
    if (valor >= criticoEm) return COR_CRITICO;
    if (valor >= alertaEm) return COR_ALERTA;
    return COR_NORMAL;
  }
  if (valor <= criticoEm) return COR_CRITICO;
  if (valor <= alertaEm) return COR_ALERTA;
  return COR_NORMAL;
}

// Forma estilizada de um complexo P-QRS-T, fase em [0,1) — mesma
// aproximação visual usada na versão anterior em Phaser (não é
// morfologia de ECG clinicamente exata, só reconhecível como "traçado
// de monitor cardíaco").
function formaOnda(fase: number): number {
  if (fase < 0.05) return 0;
  if (fase < 0.12) return Math.sin(((fase - 0.05) / 0.07) * Math.PI) * 0.15;
  if (fase < 0.17) return 0;
  if (fase < 0.19) return -((fase - 0.17) / 0.02) * 0.2;
  if (fase < 0.22) return -0.2 + ((fase - 0.19) / 0.03) * 1.5;
  if (fase < 0.26) return 1.3 - ((fase - 0.22) / 0.04) * 1.7;
  if (fase < 0.3) return -0.4 + ((fase - 0.26) / 0.04) * 0.4;
  if (fase < 0.45) return 0;
  if (fase < 0.6) return Math.sin(((fase - 0.45) / 0.15) * Math.PI) * 0.3;
  return 0;
}

interface EstadoPulso {
  tipo: PulsoAcao["tipo"];
  inicioMs: number;
}

// Monitor de beira de leito em <canvas> + requestAnimationFrame — troca
// o antigo monitor em Phaser (1,37 MB, sem uso real de física/sprites/
// input) por ~200 linhas sem dependência externa, resolvendo de uma vez
// o buraco de offline (o chunk do Phaser não era precacheado) e o
// congelamento no óbito. A lógica de jogo continua inteiramente em
// lib/motorSimuladorEmergencia.ts; este componente só LÊ o SinaisVitais
// mais recente e desenha/soa em cima disso.
export default function MonitorCanvas({ sinais, emAlarme, pulso, mudo, desfecho }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sinaisRef = useRef(sinais);
  const emAlarmeRef = useRef(emAlarme);
  const mudoRef = useRef(mudo);
  const desfechoRef = useRef(desfecho);
  const pulsoRef = useRef<EstadoPulso | null>(null);
  const ultimoPulsoNonceRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const cicloBatimentoAnteriorRef = useRef(-1);
  const ultimoBeepAlarmeMsRef = useRef(0);

  useEffect(() => {
    sinaisRef.current = sinais;
    emAlarmeRef.current = emAlarme;
    mudoRef.current = mudo;
    desfechoRef.current = desfecho;
  }, [sinais, emAlarme, mudo, desfecho]);

  useEffect(() => {
    if (!pulso) { pulsoRef.current = null; }
    if (pulso && pulso.nonce !== ultimoPulsoNonceRef.current) {
    ultimoPulsoNonceRef.current = pulso.nonce;
    pulsoRef.current = { tipo: pulso.tipo, inicioMs: performance.now() };

    }
    if (mudo) return;
    // Gesto de usuário real (clique numa conduta) — é o que os
    // navegadores exigem antes de liberar áudio.
    if (!audioCtxRef.current) {
      const AudioContextCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return;
      try { audioCtxRef.current = new AudioContextCtor(); } catch { return; }
    }
    if (audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume().catch(() => undefined);
    }
  }, [pulso, mudo]);

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
      audioCtxRef.current = null;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = LARGURA_MONITOR * dpr;
    canvas.height = ALTURA_MONITOR * dpr;
    ctx.scale(dpr, dpr);

    let animId: number;
    let ativo = true;

    function tocarTom(frequenciaHz: number, duracaoMs: number, tipo: OscillatorType, volume: number) {
      const audioCtx = audioCtxRef.current;
      if (desfechoRef.current !== null || mudoRef.current || !audioCtx || audioCtx.state !== "running") return;
      const osc = audioCtx.createOscillator();
      const ganho = audioCtx.createGain();
      osc.type = tipo;
      osc.frequency.value = frequenciaHz;
      ganho.gain.value = volume;
      ganho.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duracaoMs / 1000);
      osc.connect(ganho);
      ganho.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duracaoMs / 1000);
    }

    // Pitch acompanha a saturação de O2, como um oxímetro de pulso real.
    function beepMonitor(saturacaoO2: number) {
      tocarTom(400 + clamp(saturacaoO2, 0, 100) * 5, 90, "sine", 0.05);
    }

    function beepAlarme() {
      tocarTom(1200, 120, "square", 0.05);
    }

    function desenharGrade() {
      ctx!.strokeStyle = COR_GRADE;
      ctx!.globalAlpha = 0.6;
      ctx!.lineWidth = 1;
      ctx!.beginPath();
      for (let x = 0; x < LARGURA_MONITOR; x += 32) {
        ctx!.moveTo(x, 70);
        ctx!.lineTo(x, ALTURA_MONITOR - 8);
      }
      for (let y = 70; y < ALTURA_MONITOR; y += 24) {
        ctx!.moveTo(0, y);
        ctx!.lineTo(LARGURA_MONITOR, y);
      }
      ctx!.stroke();
      ctx!.globalAlpha = 1;
    }

    function desenharTraco(tempoMs: number, morto: boolean) {
      const sinaisAtuais = sinaisRef.current;
      const fc = Math.max(20, sinaisAtuais.frequenciaCardiaca);
      const periodoMs = 60000 / fc;
      const velocidadePxPorMs = LARGURA_MONITOR / 4000; // ~4s visíveis
      const centroY = 120;
      const amplitudePx = morto ? 0 : 32 + Math.min(20, Math.abs(fc - 80) * 0.25);
      const corTraco = morto ? COR_CRITICO : severidade(sinaisAtuais.riscoIminente, 4, 7);

      ctx!.strokeStyle = corTraco;
      ctx!.lineWidth = 2;
      ctx!.beginPath();
      for (let x = 0; x <= LARGURA_MONITOR; x += 2) {
        const t = tempoMs - (LARGURA_MONITOR - x) / velocidadePxPorMs;
        const fase = (((t % periodoMs) + periodoMs) % periodoMs) / periodoMs;
        const y = morto ? centroY : centroY - formaOnda(fase) * amplitudePx;
        if (x === 0) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.stroke();

      if (!morto) {
        const cicloAtual = Math.floor(tempoMs / periodoMs);
        if (cicloAtual !== cicloBatimentoAnteriorRef.current) {
          cicloBatimentoAnteriorRef.current = cicloAtual;
          beepMonitor(sinaisAtuais.saturacaoO2);
        }
      }
    }

    function desenharSpo2() {
      const sinaisAtuais = sinaisRef.current;
      const cor = severidade(sinaisAtuais.saturacaoO2, 95, 90, true);
      const alturaMax = 50;
      const alturaAtual = Math.max(2, (sinaisAtuais.saturacaoO2 / 100) * alturaMax);

      ctx!.fillStyle = "#1e293b";
      ctx!.fillRect(LARGURA_MONITOR - 30, 10, 12, alturaMax);
      ctx!.fillStyle = cor;
      ctx!.fillRect(LARGURA_MONITOR - 30, 10 + (alturaMax - alturaAtual), 12, alturaAtual);
    }

    function desenharCalor(tempoMs: number, morto: boolean) {
      const sinaisAtuais = sinaisRef.current;
      const cor = severidade(sinaisAtuais.temperatura, 38, 39.5);
      const intensidade = clamp((sinaisAtuais.temperatura - 37) / 4, 0, 1);
      const pulsoCalor = morto ? 0 : intensidade > 0 ? 0.35 + Math.sin(tempoMs / 250) * 0.25 * intensidade : 0.12;

      const cx = LARGURA_MONITOR - 40;
      const cy = 60;
      const raio = 22 * (1 + intensidade * 0.6);
      ctx!.beginPath();
      ctx!.arc(cx, cy, raio, 0, Math.PI * 2);
      ctx!.fillStyle = cor;
      ctx!.globalAlpha = clamp(pulsoCalor, 0, 0.9);
      ctx!.fill();
      ctx!.globalAlpha = 1;
    }

    function desenharAlarme(tempoMs: number, morto: boolean) {
      if (morto || !emAlarmeRef.current) return;
      const alfa = 0.4 + Math.sin(tempoMs / 200) * 0.4;
      ctx!.strokeStyle = COR_CRITICO;
      ctx!.globalAlpha = Math.max(0, alfa);
      ctx!.lineWidth = 4;
      ctx!.strokeRect(2, 2, LARGURA_MONITOR - 4, ALTURA_MONITOR - 4);
      ctx!.globalAlpha = 1;

      if (tempoMs - ultimoBeepAlarmeMsRef.current > 450) {
        ultimoBeepAlarmeMsRef.current = tempoMs;
        beepAlarme();
      }
    }

    function desenharPulso(tempoMs: number) {
      const estado = pulsoRef.current;
      if (!estado) return;
      const decorridoMs = tempoMs - estado.inicioMs;
      const duracaoMs = 500;
      if (decorridoMs >= duracaoMs) {
        pulsoRef.current = null;
        return;
      }
      const alfa = 0.35 * (1 - decorridoMs / duracaoMs);
      const cor = estado.tipo === "boa" ? "#22c55e" : estado.tipo === "ruim" ? "#ef4444" : "#38bdf8";
      ctx!.fillStyle = cor;
      ctx!.globalAlpha = alfa;
      ctx!.fillRect(0, 0, LARGURA_MONITOR, ALTURA_MONITOR);
      ctx!.globalAlpha = 1;
    }

    function desenharTextos() {
      const sinaisAtuais = sinaisRef.current;
      ctx!.textBaseline = "top";

      ctx!.font = "22px monospace";
      ctx!.fillStyle = severidade(sinaisAtuais.frequenciaCardiaca, 110, 130);
      ctx!.fillText(`${Math.round(sinaisAtuais.frequenciaCardiaca)} bpm`, 12, 8);

      ctx!.font = "13px monospace";
      ctx!.fillStyle = "#94a3b8";
      ctx!.fillText(
        `PA ${Math.round(sinaisAtuais.pressaoArterial.sistolica)}/${Math.round(sinaisAtuais.pressaoArterial.diastolica)}`,
        12,
        36
      );

      ctx!.font = "16px monospace";
      ctx!.fillStyle = "#38bdf8";
      ctx!.fillText(`${Math.round(sinaisAtuais.saturacaoO2)}%`, LARGURA_MONITOR - 118, 8);

      ctx!.font = "14px monospace";
      ctx!.fillStyle = "#e2e8f0";
      ctx!.fillText(`${sinaisAtuais.temperatura.toFixed(1)}°C`, LARGURA_MONITOR - 70, 48);
    }

    function quadro(tempoMs: number) {
      if (!ativo) return;
      const { linhaReta: morto, ativo: emCurso } = estadoMonitor(desfechoRef.current);

      ctx!.fillStyle = COR_FUNDO;
      ctx!.fillRect(0, 0, LARGURA_MONITOR, ALTURA_MONITOR);

      desenharGrade();
      desenharTraco(tempoMs, morto);
      desenharSpo2();
      desenharCalor(tempoMs, morto);
      if (emCurso) desenharAlarme(tempoMs, morto);
      desenharTextos();
      if (emCurso) desenharPulso(tempoMs);

      animId = requestAnimationFrame(quadro);
    }

    function aoMudarVisibilidade() {
      if (document.visibilityState === "hidden") {
        cancelAnimationFrame(animId);
      } else if (ativo) {
        animId = requestAnimationFrame(quadro);
      }
    }

    animId = requestAnimationFrame(quadro);
    document.addEventListener("visibilitychange", aoMudarVisibilidade);

    return () => {
      ativo = false;
      cancelAnimationFrame(animId);
      document.removeEventListener("visibilitychange", aoMudarVisibilidade);
    };
    // Monta uma única vez; sinais/emAlarme/mudo/desfecho entram via refs.
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="overflow-hidden rounded-xl border border-rule"
      style={{
        width: LARGURA_MONITOR,
        maxWidth: "100%",
        aspectRatio: `${LARGURA_MONITOR} / ${ALTURA_MONITOR}`,
        display: "block",
      }}
    />
  );
}
