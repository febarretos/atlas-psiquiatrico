export const CHAVE = "atlas-psiquiatrico:historico-escalas";
export interface EntradaHistorico {
  id: string;
  escalaId: string;
  pacienteLabel: string;
  dataISO: string;
  pontuacao: number;
  faixaLabel: string;
  faixaCor: "blue" | "green" | "yellow" | "red" | "gray";
}

type Envelope = { v: 1; salt: string; iv: string; dados: string };
type Sessao = { chave: CryptoKey; salt: string; entradas: EntradaHistorico[]; original: string };
const encoder = new TextEncoder();
const bytes = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
function base64(b: Uint8Array) {
  let s = "";
  for (let i=0; i<b.length; i+=8192) s += String.fromCharCode(...b.subarray(i,i+8192));
  return btoa(s);
}

function validar(dados: unknown): EntradaHistorico[] {
  if (!Array.isArray(dados) || !dados.every(e => e &&
    [e.id,e.escalaId,e.pacienteLabel,e.dataISO,e.faixaLabel].every(x => typeof x === "string") &&
    Number.isFinite(e.pontuacao) && ["blue","green","yellow","red","gray"].includes(e.faixaCor)
  )) throw Error("Histórico inválido");
  return dados;
}

async function derivar(senha: string, salt: string) {
  const material = await crypto.subtle.importKey("raw",encoder.encode(senha),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:600000,salt:bytes(salt)},
    material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}

async function ler(chave: CryptoKey, envelope: Envelope) {
  if (envelope.v !== 1 || bytes(envelope.iv).length !== 12) throw Error("Formato inválido");
  const claro = await crypto.subtle.decrypt({name:"AES-GCM",iv:bytes(envelope.iv),additionalData:encoder.encode(CHAVE)},
    chave,bytes(envelope.dados));
  return validar(JSON.parse(new TextDecoder().decode(claro)));
}

async function proteger(chave: CryptoKey,salt: string,entradas: EntradaHistorico[]) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const texto = JSON.stringify(validar(entradas));
  const dados = await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:encoder.encode(CHAVE)},chave,encoder.encode(texto));
  const envelope: Envelope = {v:1,salt,iv:base64(iv),dados:base64(new Uint8Array(dados))};
  const original = JSON.stringify(envelope);
  if (JSON.stringify(await ler(chave,JSON.parse(original))) !== texto) throw Error("Falha na verificação");
  return original;
}

export type Estado = "novo" | "anterior" | "bloqueado" | "aberto" | "indisponível";
let sessao: Sessao | null = null;
let geracao = 0;
const ouvintes = new Set<()=>void>();
export function escutar(f:()=>void) { ouvintes.add(f); return () => { ouvintes.delete(f); }; }
function notificar() { for (const f of ouvintes) f(); }
export function bloquear() { sessao = null; geracao++; notificar(); }
export function estado(): Estado {
  try {
    if (!globalThis.crypto?.subtle) return "indisponível";
    const raw = localStorage.getItem(CHAVE);
    if (raw === null) return "novo";
    if (sessao?.original === raw) return "aberto";
    return raw.trimStart().startsWith("[") ? "anterior" : "bloqueado";
  } catch { return "indisponível"; }
}

async function exclusivo<T>(fn:()=>Promise<T>) {
  if (typeof navigator !== "undefined" && navigator.locks) return navigator.locks.request(CHAVE,fn);
  return fn();
}

// O histórico anterior só é substituído por uma única gravação, após conferir a decifragem.
export async function abrir(senha: string, modo: Estado) {
  const epoca = geracao;
  await exclusivo(async()=>{
    if (estado() !== modo || !["novo","anterior","bloqueado"].includes(modo)) throw Error("Estado mudou");
    const raw = localStorage.getItem(CHAVE);
    const salvo = modo === "bloqueado" ? JSON.parse(raw!) as Envelope : null;
    if (modo === "bloqueado" && (!salvo || salvo.v !== 1)) throw Error("Formato inválido");
    if (!salvo && senha.trim().length < 12) throw Error("Senha curta");
    const salt = salvo ? salvo.salt : base64(crypto.getRandomValues(new Uint8Array(16)));
    if (bytes(salt).length !== 16) throw Error("Formato inválido");
    const chave = await derivar(senha,salt);
    const entradas = salvo ? await ler(chave,salvo) : validar(JSON.parse(raw ?? "[]"));
    const original = salvo ? raw! : await proteger(chave,salt,entradas);
    if (epoca !== geracao || raw !== localStorage.getItem(CHAVE)) throw Error("Alteração concorrente");
    if (!salvo) localStorage.setItem(CHAVE,original);
    sessao = { original, entradas, chave, salt };
    notificar();
  });
}

async function alterar(fn:(lista:EntradaHistorico[])=>EntradaHistorico[]) {
  const atual = sessao;
  await exclusivo(async()=>{
    if (!atual || atual !== sessao || estado() !== "aberto") throw Error("Histórico bloqueado");
    const entradas = fn(atual.entradas);
    const original = await proteger(atual.chave,atual.salt,entradas);
    if (atual !== sessao || localStorage.getItem(CHAVE) !== atual.original) throw Error("Estado mudou");
    localStorage.setItem(CHAVE,original);
    sessao = {...atual,entradas,original};
  });
}

export function obterHistoricoDaEscala(escalaId: string): EntradaHistorico[] {
  return (estado()==="aberto" ? sessao?.entradas ?? [] : [])
    .filter(e=>e.escalaId===escalaId).sort((a,b)=>a.dataISO.localeCompare(b.dataISO));
}
export function obterPacientes(escalaId: string) {
  return [...new Set(obterHistoricoDaEscala(escalaId).map(e=>e.pacienteLabel))].sort((a,b)=>a.localeCompare(b));
}
export function salvarEntrada(entrada: Omit<EntradaHistorico,"id"|"dataISO">) {
  return alterar(lista=>[...lista,{...entrada,id:crypto.randomUUID(),dataISO:new Date().toISOString()}]);
}
export function removerEntrada(id:string) {
  return alterar(lista=>lista.filter(e=>e.id!==id));
}
export function removerPaciente(escalaId:string,pacienteLabel:string) {
  return alterar(lista=>lista.filter(e=>e.escalaId!==escalaId || e.pacienteLabel!==pacienteLabel));
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide",bloquear);
  window.addEventListener("storage",e=>{ if (e.key===CHAVE || e.key===null) bloquear(); });
  let timer: ReturnType<typeof setTimeout>;
  const reiniciar = () => {
    clearTimeout(timer);
    if (sessao) timer=setTimeout(bloquear,10*60*1000);
  };
  escutar(reiniciar);
  window.addEventListener("pointerdown",reiniciar);
  window.addEventListener("keydown",reiniciar);
}
