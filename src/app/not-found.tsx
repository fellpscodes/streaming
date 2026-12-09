import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = { title: "Não encontrado · Streaming" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="mx-auto flex-1 max-w-md px-4 py-16 text-center">
        <p className="text-5xl font-semibold tabular-nums text-accent-fg">404</p>
        <h1 className="mt-3 text-xl font-semibold">Página não encontrada</h1>
        <p className="mt-2 text-sm text-muted">Esse título ou episódio pode ter sido removido do catálogo.</p>
        <Link href="/catalogo" className="btn mt-6">Ir para o catálogo</Link>
      </main>
    </>
  );
}
