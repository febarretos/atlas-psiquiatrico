import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

import { SESSION_COOKIE, issueSession, localDestination, SESSION_SECONDS, excedeuLimiteDeTentativas } from "../../lib/auth";

interface Props {
  searchParams: Promise<{ from?: string; error?: string }>;
}

async function login(formData: FormData) {
  "use server";

  const senha = String(formData.get("senha") ?? "");
  const from = String(formData.get("from") ?? "/");
  const password = process.env.SITE_PASSWORD;

  const cabecalhos = await headers();
  const chaveThrottle = cabecalhos.get("x-forwarded-for") ?? "sem-ip";

  if (excedeuLimiteDeTentativas(chaveThrottle)) {
    redirect(`/login?error=limite&from=${encodeURIComponent(from)}`);
  }

  if (!password || senha !== password) {
    redirect(`/login?error=1&from=${encodeURIComponent(from)}`);
  }

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, issueSession(password), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });

  redirect(localDestination(from));
}

export default async function LoginPage({ searchParams }: Props) {
  const { from = "/", error } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-paper px-4">
      <form
        action={login}
        className="w-full max-w-sm rounded-xl border border-rule bg-panel p-8"
      >
        <h1 className="font-serif text-2xl font-medium text-ink">
          Atlas Psiquiátrico
        </h1>

        <p className="mt-2 text-sm text-ink-2">
          Acesso restrito. Informe a senha para continuar.
        </p>

        <input type="hidden" name="from" value={from} />

        <input
          type="password"
          name="senha"
          autoComplete="current-password"
          placeholder="Senha"
          autoFocus
          required
          className="mt-6 w-full rounded-lg border border-rule bg-paper px-4 py-2 text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none"
        />

        {error === "limite" && (
          <p className="mt-3 text-sm text-alert">
            Muitas tentativas seguidas. Aguarde alguns minutos antes de tentar de novo.
          </p>
        )}

        {error && error !== "limite" && (
          <p className="mt-3 text-sm text-alert">Senha incorreta.</p>
        )}

        <button
          type="submit"
          className="mt-4 w-full rounded-lg bg-accent px-4 py-2 font-medium text-white hover:bg-accent-hover"
        >
          Entrar
        </button>
      </form>
    </main>
  );
}
