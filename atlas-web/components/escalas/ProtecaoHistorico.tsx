"use client";

import { useState, useSyncExternalStore } from "react";
import { abrir, bloquear, escutar, estado, type Estado } from "../../lib/historicoEscalas";

export function useHistorico() {
  return useSyncExternalStore(escutar,estado,():Estado|null=>null);
}

export default function ProtecaoHistorico() {
  const modo=useHistorico();
  const [exibir,setExibir]=useState(false);
  const [erro,setErro]=useState("");
  const [ocupado,setOcupado]=useState(false);
  const acao="rounded-lg border border-rule bg-paper px-3 py-2 text-sm font-medium text-ink hover:border-accent disabled:opacity-50";
  const campo="min-w-0 rounded-lg border border-rule bg-paper px-3 py-2 text-base text-ink";
  if (!modo) return null;
  if (modo==="indisponível") return <p className="text-sm print:hidden">Histórico indisponível neste navegador. A escala pode ser usada sem salvar.</p>;
  if (modo==="aberto") return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rule p-4 text-sm text-ink-2 print:hidden">
      Histórico local desbloqueado · bloqueio após 10 minutos sem interação
      <button className={acao} type="button" onClick={bloquear}>Bloquear histórico</button>
    </div>
  );
  const criando=modo!=="bloqueado";
  const titulo=modo==="novo"?"Ativar histórico":criando?"Proteger histórico existente":"Desbloquear histórico";
  return <section className="rounded-xl border border-rule bg-panel p-5 text-sm text-ink-2 print:hidden">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="font-semibold text-ink">Histórico de escalas neste navegador</h3>
      <button className={acao} type="button" aria-expanded={exibir} onClick={()=>{setExibir(!exibir);setErro("");}} disabled={ocupado}>{exibir?"Cancelar":titulo}</button>
    </div>
    {modo==="anterior" && <p className="mt-2">Há resultados antigos sem criptografia. Ao criar a senha, você protege todos eles neste navegador.</p>}
    {exibir && <form key={modo} className="mt-3 grid gap-3" onSubmit={async e=>{
      e.preventDefault();
      const form=e.currentTarget;
      const dados=new FormData(form);
      const senha=String(dados.get("chave")??"");
      if(criando && senha.trim().length<12){setErro("Use pelo menos 12 caracteres.");return;}
      if(criando && senha!==dados.get("confirmar")){setErro("As senhas não coincidem.");return;}
      setOcupado(true);
      setErro("");
      try {
        await abrir(senha,modo);
        form.reset();
        setExibir(false);
      } catch {
        setErro(criando?"Não foi possível proteger os dados. Verifique o espaço e recarregue a página.":"Não foi possível abrir o histórico. Confira a senha ou a integridade dos dados.");
      } finally {setOcupado(false);}
    }}>
      {criando ? <p>Crie uma senha exclusiva para o histórico de todas as escalas. Guarde-a em lugar seguro. Se perder a senha ou limpar os dados do navegador, não será possível recuperar o histórico. Não há cópia no servidor.</p> :
      <p>Use a senha local do histórico de escalas.</p>}
      <input className={campo} name="chave" type="password" aria-label="Senha do histórico" placeholder={criando?"Crie uma senha com pelo menos 12 caracteres":"Senha do histórico"} autoComplete={criando?"new-password":"current-password"} required />
      {criando && <input className={campo} name="confirmar" type="password" aria-label="Confirmar senha do histórico" placeholder="Repita a senha" autoComplete="new-password" required/>}
      {erro && <p className="text-alert" role="alert">{erro}</p>}
      <button type="submit" disabled={ocupado} className="justify-self-start rounded-lg bg-accent px-4 py-2 font-medium text-white">{ocupado?"Verificando…":criando?"Criar senha e criptografar":"Desbloquear"}</button>
    </form>}
  </section>;
}
