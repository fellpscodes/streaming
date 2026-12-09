import { SiteHeader } from "@/components/SiteHeader";

/** Catálogo, título e configurações: barra fixa e conteúdo com margens. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="page-in mx-auto w-full max-w-[1600px] flex-1 px-[var(--gut)] pb-16 pt-8">{children}</main>
    </>
  );
}
