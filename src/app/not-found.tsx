import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-electric-soft">404</p>
      <h1 className="mt-4 text-4xl font-semibold">Página não encontrada</h1>
      <p className="mt-3 text-muted">O endereço que você acessou não existe ou foi movido.</p>
      <Link href="/" className="mt-8 rounded-full bg-electric px-6 py-3 text-sm font-semibold text-white">
        Voltar ao início
      </Link>
    </main>
  );
}
