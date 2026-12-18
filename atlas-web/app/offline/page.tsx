export default function OfflinePage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center gap-4 py-24 text-center text-ink">
      <h1 className="text-3xl font-bold">Sem conexão</h1>

      <p className="text-ink-2">
        Página indisponível ou sessão offline expirada. Reconecte-se e abra o Atlas para atualizar a biblioteca.
      </p>
    </main>
  );
}
