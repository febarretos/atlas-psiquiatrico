import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "atlas_session";
export const SESSION_SECONDS = 30 * 24 * 60 * 60;

function sign(data: string, password: string) {
  return createHmac("sha256", password).update("atlas-session-v1:" + data).digest("hex");
}

export function issueSession(password: string, now = Date.now()) {
  if (!password) throw new Error("Senha ausente");
  const data = (now + SESSION_SECONDS * 1000) + "." + randomUUID();
  return data + "." + sign(data,password);
}

export function sessionExpiry(token: string | undefined, password: string, now = Date.now()) {
  if (!password || !token || !/^\d{13}\.[a-f0-9-]{36}\.[a-f0-9]{64}$/.test(token)) return 0;
  const [expiry, nonce, mac] = token.split(".");
  const end = Number(expiry);
  if (end <= now || end > now + SESSION_SECONDS * 1000) return 0;
  return timingSafeEqual(Buffer.from(mac), Buffer.from(sign(expiry + "." + nonce,password))) ? end : 0;
}

export function localDestination(path: string) {
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || Array.from(path).some(c => c.charCodeAt(0) < 32)) return "/";
  const url = new URL(path, "https://atlas.invalid");
  return url.pathname.startsWith("//") ? "/" : url.pathname + url.search + url.hash;
}

const JANELA_MS = 5 * 60 * 1000;
const LIMITE_TENTATIVAS = 10;

// Throttle simples em memória por chave (tipicamente IP) — mitiga tentativa
// de força bruta de senha sem exigir infraestrutura nova (Redis/KV). Não é
// garantia forte (zera a cada cold start/instância nova da função
// serverless), mas é barato e eleva o custo de um ataque automatizado
// ingênuo, que é o cenário real de risco pra uma senha única de acesso.
const tentativasPorChave = new Map<string, { contagem: number; desdeMs: number }>();

export function excedeuLimiteDeTentativas(chave: string): boolean {
  const agora = Date.now();
  const entrada = tentativasPorChave.get(chave);

  if (!entrada || agora - entrada.desdeMs > JANELA_MS) {
    tentativasPorChave.set(chave, { contagem: 1, desdeMs: agora });
    return false;
  }

  entrada.contagem++;
  return entrada.contagem > LIMITE_TENTATIVAS;
}
